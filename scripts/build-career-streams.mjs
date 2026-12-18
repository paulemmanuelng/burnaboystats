#!/usr/bin/env node
// Refreshes app/data/careerStreams.json: every Spotify song past 100 million
// plays for each artist with a Career Records page (app/data/careers.ts), and
// the artist's total across every credit, as kworb reads them off Spotify.
//
// One request per artist in that file: their own kworb songs page
// (kworb.net/spotify/artist/<id>_songs.html). A song joins the list the run
// after kworb shows it past the mark, with no hand edit; the grouping and the
// wording happen in app/lib/boardFeeds/career.ts, so this script only reads.
// An artist joins by having a row in the file: { "<slug>": { "spotify": "<id>" } }.
//
// Every write is gated like the 500M board's (gate500mReading in
// stats-lib.mjs): a page that fails to fetch or parse, is older than the
// reading kept, or shows a song lower than it was keeps the PREVIOUS reading,
// and the run exits 1 after writing the rest. More than half the pages failing
// writes nothing. The file changes only when a page does: no run date is kept.
//
//   node scripts/build-career-streams.mjs               # fetch and write
//   node scripts/build-career-streams.mjs --dry         # fetch, report, write nothing
//   node scripts/build-career-streams.mjs --pages=DIR   # read DIR/<id>.html instead of fetching

import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { extractKworbSongsTable, gate500mReading, oneRecording500m, pairedTotal, totalsByDay } from "./stats-lib.mjs";

const FILE = new URL("../app/data/careerStreams.json", import.meta.url);
// ChartMasters' readings (app/data/careerStreamsAnchors.ts says what they are).
const ANCHORS = new URL("../app/data/careerStreamsAnchors.json", import.meta.url);
const FLOOR = 100_000_000;
const UA = { "user-agent": "burnaboystats-bot" };
const DRY = process.argv.includes("--dry");
const PAGES = process.argv.find((a) => a.startsWith("--pages="))?.slice("--pages=".length);
const pageUrl = (id) => `https://kworb.net/spotify/artist/${id}_songs.html`;

/** One page's HTML, from disk with --pages or from kworb. Null on any failure. */
async function pageHtml(id) {
  try {
    if (PAGES) return await readFile(join(PAGES, `${id}.html`), "utf8");
    const res = await fetch(pageUrl(id), { headers: UA });
    if (!res.ok) {
      console.error(`  ${id}: HTTP ${res.status}`);
      return null;
    }
    return await res.text();
  } catch (err) {
    console.error(`  ${id}: ${err?.message ?? err}`);
    return null;
  }
}

/** The page's own total: the "Streams" row's first figure, every credit. */
const totalOf = (html) => {
  const m = String(html ?? "").match(/<tr><td class="text">Streams<\/td><td>([\d,]+)<\/td>/);
  return m ? Number(m[1].replace(/,/g, "")) : null;
};

const previous = JSON.parse(await readFile(FILE, "utf8"));
const anchors = JSON.parse(await readFile(ANCHORS, "utf8"));
const next = {};
const failures = [];
for (const [slug, kept] of Object.entries(previous)) {
  const html = await pageHtml(kept.spotify);
  if (!PAGES) await new Promise((ok) => setTimeout(ok, 300)); // polite: one page at a time
  const table = html === null ? null : extractKworbSongsTable(html);
  const total = totalOf(html);
  const held = kept.updated ? kept : undefined; // a new artist's row has no reading yet
  const reading = table && {
    spotify: kept.spotify,
    updated: table.date,
    total,
    // One recording once, the 500M board's rule: kworb lists every track id.
    songs: oneRecording500m(table.songs)
      .filter((s) => s.streams >= FLOOR)
      .map(({ id, title, streams }) => ({ id, title, streams })),
    // kworb's total by page date, for pairing ChartMasters' count (careerStreamsAnchors.ts).
    totals: totalsByDay(kept.totals, table.date, total),
  };
  // kworb's total on the day after a ChartMasters reading's last day, pinned once read.
  const paired = reading && pairedTotal(anchors[slug], reading.totals, kept.paired);
  if (paired) reading.paired = paired;
  const gate = !reading
    ? { ok: false, reason: `${pageUrl(kept.spotify)} did not fetch or parse` }
    : total === null || total < reading.songs.reduce((n, s) => n + s.streams, 0)
      ? { ok: false, reason: `the page's total reads ${total}` }
      : held && total < held.total
        ? { ok: false, reason: `the total fell from ${held.total.toLocaleString("en-US")} to ${total.toLocaleString("en-US")}` }
        : gate500mReading(held, reading);
  if (!gate.ok) failures.push(`${slug}: ${gate.reason}${held ? `; the ${held.updated} reading stands` : ""}`);
  next[slug] = gate.ok ? reading : kept;
}

for (const f of failures) console.log(`::warning::Career streams: ${f}`);
if (failures.length > Object.keys(previous).length / 2) {
  console.error(`REFUSING TO WRITE: ${failures.length} of ${Object.keys(previous).length} pages failed: a reshaped source, not a reading.`);
  process.exit(1);
}
const same = JSON.stringify(previous) === JSON.stringify(next);
console.log(
  `Career streams: ${Object.entries(next).map(([slug, r]) => `${slug} ${r.songs?.length ?? 0} songs past 100M, read ${r.updated}`).join("; ")}${same ? " (unchanged)" : ""}`,
);
if (!DRY && !same) await writeFile(FILE, `${JSON.stringify(next, null, 1)}\n`, "utf8");
if (failures.length) process.exit(1);
