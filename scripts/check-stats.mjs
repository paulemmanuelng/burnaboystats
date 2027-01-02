#!/usr/bin/env node
// Stats monitor — fetches public stat sources and compares them to the site's
// baselines in watched-metrics.json. It DOES NOT edit any site data; it just
// reports drift so a human can verify and update. Designed to run in CI
// (.github/workflows/stats-monitor.yml) but also runnable locally:
//
//   node scripts/check-stats.mjs
//
// Exit code is always 0 (drift is a signal, not a failure). When run in CI it
// writes a Markdown report to drift-report.md and sets `has_drift` so the
// workflow can open/update a GitHub issue.

import { readFile, writeFile, appendFile } from "node:fs/promises";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import {
  extractKworbListeners,
  extractKworbTotalStreams,
  extractYouTubeViews,
  extractKworbYouTubeVideo,
  extractKworbYouTubeTotal,
  extractKworbSongStreams,
  evaluateMetric,
  isActionable,
  certWatchStatus,
} from "./stats-lib.mjs";

const dir = path.dirname(fileURLToPath(import.meta.url));

/** Pages whose figures are read by a person, with the cadence each is meant to
 *  be re-read on. `slack` is the grace the weekly issue allows before it says
 *  anything, so a reading a few days late is not an alert every Monday. */
const HAND_READS = [
  {
    label: "Where the world listens — top 50 Spotify cities",
    file: "app/data/listeners.ts",
    re: /LISTENERS_READ_ON = "([\d-]+)"/,
    everyDays: 30,
    // Three days, so the weekly issue asks first and the CI alarm at 45 days
    // is genuinely the backstop it says it is — they used to fire on the same
    // day, which made one of them noise.
    slack: 3,
    how: "Re-read ChartMasters' Artist Global Impact page signed in, then `node scripts/listeners-apply.mjs --snippet` and apply the capture.",
  },
  {
    // Measured from the CHART's date, not the reading's: the totals are "as of"
    // an issue, and Billboard dates each issue on a Saturday. A new issue lands
    // every week and any row still on the chart grows by one, so seven days is
    // the cadence. One day's slack makes this Monday issue the first to ask, 9
    // days after the chart date — the next issue has been out since Tuesday —
    // and the CI alarm in tests/hot100Weeks.test.tsx the backstop, from day 11.
    label: "Most weeks on the Billboard Hot 100 — African artists, top 5 (/records/africas-biggest)",
    file: "app/data/hot100Weeks.ts",
    re: /HOT100_CHART_DATE = "([\d-]+)"/,
    everyDays: 7,
    slack: 1,
    how: "Open the latest Hot 100 (billboard.com/charts/hot-100/): add a week to each row in app/data/hot100Weeks.ts still on it, add a row for any African act newly on it (credit as Billboard prints it), set `stillCharting` from that chart, then set HOT100_CHART_DATE to its date and HOT100_READ_ON to today.",
  },
  {
    // Added 2 Jan 2027 on Paul's yes. Measured from the READING's date: the
    // file keeps no chart date. The 30 Dec 2026 reading was of the chart dated
    // 2 Jan 2027 ("Dai Dai" week 31, "Raindance" week 55, no other African act
    // on it, per Paul's screenshots and word of 2 Jan). Both songs were still
    // charting, so those two totals grow with every new issue, the cadence is
    // a week, and one day's slack makes a Monday issue the first to ask, six
    // days after the next chart came out (the Hot 100's rhythm above).
    label: "Most weeks on the Billboard Global 200 — African artists, top 5 (/records/africas-biggest)",
    file: "app/data/global200Weeks.ts",
    re: /GLOBAL_200_READ_ON = "([\d-]+)"/,
    everyDays: 7,
    slack: 1,
    how: "Open the latest Billboard Global 200 (billboard.com/charts/billboard-global-200/): add a week to each song in app/data/global200Weeks.ts still on it, add any song by an African artist newly on it (and the artist, if their total now makes the top five), then set GLOBAL_200_READ_ON to today and move the figures pinned in tests/africasBiggestGlobal200Weeks.test.ts.",
  },
];

/**
 * Every extractor a watched metric may name.
 *
 * This list is the SAME list apply-stat-updates.mjs keeps, and it had fallen
 * four entries behind it. `youtube-total-views` names `kworbYouTubeTotal`, which
 * was never registered here — so on every weekly run the lookup below resolved
 * to `undefined`, `?? NaN` turned that into NaN, and evaluateMetric reported the
 * metric as "source unavailable". Which is not actionable. Which means no alert.
 *
 * The page was fine the whole time: it returns HTTP 200 and the extractor reads
 * 3,196,624,195 out of it when it is actually called (checked 4 Sep 2026). That
 * metric exists as a CANARY — kworb's per-video totals froze on 25 Aug 2026 and
 * the watch is there to say when they start moving again — and its total has now
 * risen 9,057,734 above its baseline, exactly the event it was left in place to
 * report, and the monitor could not see it.
 *
 * Two registries for one set of extractors is what did it, so the guard below
 * makes the divergence loud instead of silent.
 */
const extractors = {
  kworbListeners: (html, metric) => {
    const row = extractKworbListeners(html, metric.artistId);
    return row ? row[metric.field] : NaN;
  },
  kworbTotalStreams: (html) => extractKworbTotalStreams(html),
  youtubeViews: (html) => extractYouTubeViews(html),
  kworbYouTubeVideo: (html, metric) => extractKworbYouTubeVideo(html, metric.match),
  kworbYouTubeTotal: (html) => extractKworbYouTubeTotal(html),
  kworbSongStreams: (html, metric) => extractKworbSongStreams(html, metric.match),
  // A ledger (`group`) metric has no single live value — the live bot reads
  // it dated and aligned with its peers. Registered so every extractor a
  // metric can name is implemented in one list; here it reads as unavailable,
  // never as the page's cumulative total against a year-to-date baseline.
  kworbArtistPage: () => NaN,
};

async function fetchText(url) {
  const res = await fetch(url, {
    headers: { "user-agent": "burnaboystats-monitor/1.0 (+https://burnaboystats.com)" },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.text();
}

function fmt(n) {
  return n == null || Number.isNaN(n) ? "—" : Math.round(n).toLocaleString("en-US");
}

/**
 * Read watched-metrics.json, or stop the run and say why.
 *
 * watched-metrics.json is HAND-MAINTAINED — every confirmed figure on the site
 * means a human editing a baseline in it — so the ordinary typo (a trailing
 * comma, an unescaped quote, a lost brace) is a live risk, and a bare
 * `JSON.parse` turns that into a `SyntaxError: Unexpected token }` with no file
 * name and no hint that the stats monitor is what just died.
 *
 * Worse, this script's own `main().catch()` deliberately exits 0 so a monitoring
 * hiccup never reddens CI — correct for an unreachable source, catastrophic
 * here. A malformed config would have printed one line into a log nobody reads
 * and gone green every Monday, and because the monitor's whole output is "all
 * quiet unless something drifted", a monitor that never runs looks exactly like
 * a monitor with nothing to report. Silence is its success state, which is why
 * it is the one script that must never fail quietly.
 *
 * So: exit 1, name the file, name the fault. Same contract as
 * build-live-charts.mjs, which refuses to continue for the same class of reason.
 * An unreachable SOURCE is still handled per-metric below and still exits 0 —
 * that is drift monitoring working, not the monitor breaking.
 */
async function readConfig(file) {
  let text;
  try {
    text = await readFile(file, "utf8");
  } catch (err) {
    console.error(
      `REFUSING TO CONTINUE: could not read ${file} (${err?.code ?? err}). ` +
        `Every baseline this monitor compares against lives in that file; without it ` +
        `there is nothing to check and a green run would mean "no drift found".`
    );
    process.exit(1);
  }
  try {
    return JSON.parse(text);
  } catch (err) {
    console.error(
      `REFUSING TO CONTINUE: ${file} is not valid JSON — ${err.message}. ` +
        `It is edited by hand every time a figure is confirmed, so this is usually a ` +
        `trailing comma or an unescaped quote in a note. Continuing would report zero ` +
        `drift across every watched figure, which is indistinguishable from all-clear.`
    );
    process.exit(1);
  }
}

async function main() {
  const config = await readConfig(path.join(dir, "watched-metrics.json"));

  // Live metrics (followers, peak listeners) are auto-published several times a day by the
  // stats-live workflow — the weekly tripwire only covers the review-gated rest.
  // Ledger (`group`) metrics have no meaning off the live path — see
  // apply-stat-updates.mjs — so they are never reported here.
  const metrics = config.metrics.filter((m) => !m.live && !m.group);

  // A metric naming an extractor this runner does not have is a CONFIG fault,
  // and it will never fix itself. It used to be indistinguishable from a source
  // outage: the lookup returned undefined, `?? NaN` made it NaN, and the metric
  // reported "source unavailable" — a status isActionable() deliberately ignores,
  // because a site being down for a week is not news. So a metric could sit in
  // this file being reported on every Monday and never once be read.
  //
  // Checked up front, before a single fetch, and named individually: "the
  // monitor cannot read this metric" and "the source was down" are different
  // facts and must not share a badge.
  const unknown = metrics.filter((m) => typeof extractors[m.extractor] !== "function");
  if (unknown.length) {
    console.error(
      `REFUSING TO CONTINUE: ${unknown.length} watched metric(s) name an extractor this ` +
        `script does not have — ${unknown.map((m) => `${m.id} → "${m.extractor}"`).join(", ")}. ` +
        `Register it above (scripts/apply-stat-updates.mjs keeps the same list and is the ` +
        `usual place it already exists) or the metric is watched in name only.`
    );
    process.exit(1);
  }

  // Fetch each unique source page once.
  const urls = [...new Set(metrics.map((m) => m.sourceUrl))];
  const pages = new Map();
  for (const url of urls) {
    try {
      pages.set(url, await fetchText(url));
    } catch (err) {
      pages.set(url, { error: err.message });
    }
  }

  const results = metrics.map((metric) => {
    const page = pages.get(metric.sourceUrl);
    if (page && page.error) return { ...metric, live: null, status: "unavailable", reason: page.error };
    let live = NaN;
    try {
      live = extractors[metric.extractor]?.(page, metric) ?? NaN;
    } catch (err) {
      return { ...metric, live: null, status: "unavailable", reason: err.message };
    }
    return evaluateMetric(metric, live);
  });

  const actionable = results.filter((r) => isActionable(r.status));

  // Certification watches — registers polled for a release that is expected to
  // appear. A hit is actionable exactly like drift: verify at the register,
  // then update the site by hand.
  const certWatchResults = [];
  // A watch with `resolved` has already been found and published — polling it
  // again would trip the drift issue every week for a certification that is
  // long since on the site.
  for (const w of (config.certWatches ?? []).filter((c) => !c.resolved)) {
    let status = "unavailable";
    try {
      const res = await fetch(w.endpoint, {
        method: "POST",
        headers: {
          "content-type": "application/x-www-form-urlencoded",
          "user-agent": "burnaboystats-monitor/1.0 (+https://burnaboystats.com)",
        },
        body: w.body,
      });
      const data = res.ok ? await res.json() : null;
      status = certWatchStatus(data?.html ?? "", w.pattern);
    } catch {
      status = "unavailable";
    }
    certWatchResults.push({ ...w, status });
  }
  const certHits = certWatchResults.filter((w) => w.status === "found");

  // HAND-READ PAGES — the ones that go stale on a CALENDAR, not because a
  // source changed shape.
  //
  // Everything above watches a figure the bot can fetch. /music/listeners
  // cannot be fetched: its top-50 cities come from ChartMasters' member-only
  // tool on a fan's shared account, which must never be automated from CI. So
  // it is read by a person, and the only thing that can make it rot is nobody
  // remembering. Nothing was watching that. The weekly issue is the right
  // place for it — it fires on a schedule whether or not anyone pushes.
  const handReads = HAND_READS.map((h) => {
    let on = null;
    try {
      on = (readFileSync(path.join(process.cwd(), h.file), "utf8").match(h.re) ?? [])[1] ?? null;
    } catch {
      /* the file moved — reported as unavailable below */
    }
    // Both ends as UTC midnight: a reading made this morning against a
    // midday stamp came out as "-1d old".
    const today = new Date().toISOString().slice(0, 10);
    const days = on ? Math.max(0, Math.round((Date.parse(today) - Date.parse(on)) / 86_400_000)) : null;
    return { ...h, on, days, stale: days != null && days > h.everyDays + h.slack };
  });
  const staleReads = handReads.filter((h) => h.stale || h.on === null);

  // Build a report table.
  const lines = [];
  lines.push("| Metric | Baseline | Live | Change | Status |");
  lines.push("| --- | --- | --- | --- | --- |");
  for (const r of results) {
    const change =
      r.drift != null ? `${(r.drift * 100).toFixed(1)}%`
      : r.delta != null ? `${r.delta} place${r.delta === 1 ? "" : "s"} ${r.live > r.baseline ? "down" : "up"}`
      : r.status === "new-peak" ? "new high"
      : "—";
    const badge =
      r.status === "drift" ? "⚠️ drift"
      : r.status === "new-peak" ? "🚀 new peak"
      : r.status === "rank-change" ? "🔀 rank move"
      : r.status === "unavailable" ? "⏭️ source unavailable"
      : r.status === "unbaselined" ? "ℹ️ unbaselined"
      : "✅ ok";
    lines.push(`| ${r.label} | ${fmt(r.baseline)} | ${fmt(r.live)} | ${change} | ${badge} |`);
  }
  for (const w of certWatchResults) {
    const badge =
      w.status === "found" ? "🏅 in the register — verify & add"
      : w.status === "unavailable" ? "⏭️ register unavailable"
      : "✅ not listed yet";
    lines.push(`| ${w.label} | — | — | — | ${badge} |`);
  }
  for (const h of handReads) {
    const badge =
      h.on === null ? "⏭️ read date not found"
      : h.stale ? `⚠️ read ${h.days} days ago — re-read`
      : "✅ current";
    lines.push(`| ${h.label} | every ${h.everyDays}d | ${h.on ?? "—"} | ${h.days ?? "—"}d old | ${badge} |`);
  }
  const table = lines.join("\n");

  let report = `## 📊 Burna Boy Stats — data monitor\n\n`;
  if (actionable.length || certHits.length || staleReads.length) {
    report += `**${actionable.length + certHits.length + staleReads.length} item(s) need a look.** Verify against the primary source, then update the site (and the baseline in \`scripts/watched-metrics.json\`).\n\n`;
  } else {
    report += `All watched figures are within tolerance. Nothing to do.\n\n`;
  }
  report += table + "\n\n";
  for (const r of actionable) {
    report += `- **${r.label}**: site baseline ${fmt(r.baseline)} → source shows ${fmt(r.live)}. ${r.note ?? ""} (Source: ${r.sourceName} — ${r.sourceUrl})\n`;
  }
  for (const w of certHits) {
    report += `- **${w.label}** is now IN the register. ${w.note ?? ""} (Register: ${w.sourceName} — ${w.sourceUrl})\n`;
  }
  for (const h of staleReads) {
    report += h.on === null
      ? `- **${h.label}**: could not find the read date in \`${h.file}\` — has the export been renamed?\n`
      : `- **${h.label}** was last read ${h.days} days ago (${h.on}), and is meant to be re-read every ${h.everyDays}. ${h.how}\n`;
  }

  console.log(report);

  // Wire up CI outputs.
  if (process.env.GITHUB_STEP_SUMMARY) {
    await appendFile(process.env.GITHUB_STEP_SUMMARY, report);
  }
  if (process.env.GITHUB_OUTPUT) {
    await appendFile(process.env.GITHUB_OUTPUT, `has_drift=${actionable.length > 0 || certHits.length > 0 || staleReads.length > 0}\n`);
  }
  await writeFile(path.join(process.cwd(), "drift-report.md"), report);
}

main().catch((err) => {
  // Never fail the pipeline for a monitoring hiccup — just log it.
  console.error("Stats monitor error:", err);
  process.exit(0);
});
