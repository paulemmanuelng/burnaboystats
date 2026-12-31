import { renderToStaticMarkup } from "react-dom/server";
import { readFileSync } from "node:fs";
import { join } from "node:path";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), prefetch: vi.fn(), replace: vi.fn(), back: vi.fn() }),
  usePathname: () => "/compare",
  useSearchParams: () => new URLSearchParams(),
  notFound: () => {
    throw new Error("notFound()");
  },
}));
vi.mock("next/link", () => ({
  default: ({ href, children, prefetch: _p, ...rest }: { href: string; children: React.ReactNode; prefetch?: boolean | null }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

import ComparePage from "../../app/compare/page";
import AfrobeatsPage from "../../app/afrobeats/page";
import compareStyles from "../../app/compare/compare.module.css";
import deskStyles from "../../app/afrobeats/afrobeats.module.css";
import phoneStyles from "../../app/components/mobileAfrobeatsHub.module.css";
import { COUNTRIES, CERTS_LAST_FULL_SWEEP, CERTS_VERIFIED_ON, TARGETED_REGISTER_READS } from "../../app/data/certifications";
import { AFROBEATS_LAST_FULL_SWEEP, countryMeta } from "../../app/data/afrobeats";
import { LATEST_REGISTER_READ } from "../../app/lib/boardCadence";
import { comparableArtists } from "../../app/lib/certUnits";
import { allPairs, pairSlug } from "../../app/lib/comparePairs";
import { pageStamp } from "../../app/data/afrobeats";
import sitemap from "../../app/sitemap";
import { siteUrl } from "../../app/site";
import { movedTo } from "../../app/lib/faveiqMove";
import { lastModFor } from "../../app/lib/routeStamps";

/**
 * Question 2 of the 15 Oct 2026 live debug (Paul: "yes to all"). The pair
 * pages and the /afrobeats hub dated the registers by the last FULL sweep
 * alone, "registers read 2 October 2026". Since 8 Oct each register is
 * re-read on its own publishing day (targeted sweeps), so no full sweep will
 * move that date again and it read staler every week. The lines keep the
 * full-sweep date and add the re-reads, with the newest targeted read's day.
 *
 * No per-register read date existed in the data: the board's verifiedOn
 * moves only on a changed plaque, so the 14 Oct Tuesday sweep, 0 new
 * plaques, left no trace on the board's side. TARGETED_REGISTER_READS is
 * that log, and the day printed is derived from it. CERTS_VERIFIED_ON is the
 * other kind of stamp: it moves on every read of Burna Boy's registers, so it
 * is never older than the newest entry (the review of this change caught the
 * hub saying "latest 14 October" beside "last verified 7 October").
 *
 * Shipped on main (a9574c64), served by the dev server on 15 Oct 2026:
 *   pair  "27 countries checked · outside Nigeria · both registers read 2 October 2026"
 *   hub   "The board is re-read at each register sweep — last on 2 October 2026. Burna Boy's registers were last verified 7 October 2026."
 *   phone "Re-read at each sweep, last 2 October 2026 · Burna Boy’s registers last verified 7 October 2026"
 */

const long = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const words = (el: Element | null | undefined) => (el?.textContent ?? "").replace(/ /g, " ").replace(/\s+/g, " ").trim();
const parse = (html: string) => new DOMParser().parseFromString(html, "text/html");
const pair = async (sp: Record<string, string>) => parse(renderToStaticMarkup(await ComparePage({ searchParams: Promise.resolve(sp) })));
/** "re-read on each register's publishing day (latest <day>)" after the full-sweep date. */
const REREAD = /, then re-read on each register's publishing day \(latest (\d{1,2} [A-Z][a-z]+ \d{4})\)/;

describe("Q2: the targeted reads are logged, and the newest is derived", () => {
  it("each read names registers the site cites, on a day after the full sweeps", () => {
    expect(TARGETED_REGISTER_READS.length).toBeGreaterThan(0);
    const today = new Date().toISOString().slice(0, 10);
    for (const r of TARGETED_REGISTER_READS) {
      expect(r.on, r.on).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(r.on > CERTS_LAST_FULL_SWEEP && r.on > AFROBEATS_LAST_FULL_SWEEP, r.on).toBe(true);
      expect(r.on <= today, r.on).toBe(true);
      expect(r.codes.length, r.on).toBeGreaterThan(0);
      // Mexico and Central America certify the board's artists and not Burna Boy, so
      // theirs are in the board's own table.
      for (const c of r.codes) expect((COUNTRIES[c] ?? countryMeta(c)).body, `${r.on} ${c}`).not.toBe(c); // a code no table knows comes back as itself
      expect(new Set(r.codes).size, r.on).toBe(r.codes.length);
    }
    // Oldest first, one entry a day.
    const days = TARGETED_REGISTER_READS.map((r) => r.on);
    expect(days).toEqual([...new Set(days)].sort());
    expect(LATEST_REGISTER_READ).toBe(days.at(-1));
  });

  it("the 14 Oct Tuesday sweep is the first entry: BPI by hand, RMNZ, IFPI Sverige, SNEP, FIMI, Promusicae, ČNS IFPI", () => {
    expect(TARGETED_REGISTER_READS[0]).toEqual({ on: "2026-10-14", codes: ["UK", "NZ", "SE", "FR", "IT", "ES", "CZ", "SK"] });
  });

  it("the 15 Oct Thursday sweep: IFPI Greece, ZPAV, IFPI Austria, IFPI Danmark and the any-day registers", () => {
    expect(TARGETED_REGISTER_READS[1]).toEqual({
      on: "2026-10-15",
      codes: ["GR", "PL", "AT", "DK", "US", "CA", "BR", "CH", "HU", "NO", "NL"],
    });
  });

  it("every logged day has its evidence in docs/sweeps", () => {
    for (const r of TARGETED_REGISTER_READS) {
      // targeted-sweep-<day>.md: a "sweep-<day>.md" is a full sweep's, and
      // two tests read the newest of those as the last full sweep's date.
      const doc = readFileSync(join(process.cwd(), "docs/sweeps", `targeted-sweep-${r.on}.md`), "utf8");
      for (const c of r.codes) expect(doc, `${r.on} ${c}`).toMatch(new RegExp(`^\\| ${c} \\|`, "m"));
    }
  });

  it("CERTS_VERIFIED_ON is never older than the newest logged read: every read covers his registers", () => {
    expect(CERTS_VERIFIED_ON >= LATEST_REGISTER_READ!, `${CERTS_VERIFIED_ON} < ${LATEST_REGISTER_READ}`).toBe(true);
  });
});

describe("Q2: the pair line keeps the full-sweep date and adds the re-reads", () => {
  it("Burna Boy vs Wizkid", async () => {
    const d = await pair({ a: "burna-boy", b: "wizkid" });
    const burna = comparableArtists.find((x) => x.slug === "burna-boy")!;
    const line = words(d.querySelector(`.${compareStyles.scope}`));
    expect(line).toContain(`both registers read ${long(burna.registersReadOn)}, then re-read on each register's publishing day (latest ${long(LATEST_REGISTER_READ!)})`);
    expect(line.match(REREAD)?.[1]).toBe(long(LATEST_REGISTER_READ!));
    expect(line.endsWith(")")).toBe(true);
    // "latest 14 October 2026" never breaks: at 320 the first build left
    // "2026)" alone on the line's last row.
    const raw = d.querySelector(`.${compareStyles.scope}`)!.textContent!;
    expect(raw).toContain(`(latest ${long(LATEST_REGISTER_READ!)})`.replace(/ /g, "\u00a0"));
  });

  it("a board pair says the same, from the same stamp", async () => {
    const d = await pair({ a: "black-sherif", b: "tiwa-savage" });
    const line = words(d.querySelector(`.${compareStyles.scope}`));
    expect(line).toMatch(REREAD);
    expect(line.match(REREAD)?.[1]).toBe(long(LATEST_REGISTER_READ!));
  });

  it("a record pair prints no register line, as before", async () => {
    const d = await pair({ a: "burna-boy", b: "wizkid", mode: "songs" });
    expect(words(d.querySelector(`.${compareStyles.scope}`))).not.toMatch(/registers read|publishing day/);
  });
});

describe("Q2: the hub's cadence line, both layouts", () => {
  const html = () => parse(renderToStaticMarkup(<AfrobeatsPage />));
  const latest = () => long(LATEST_REGISTER_READ!);

  it("desktop", () => {
    const lines = [...html().getElementsByClassName(deskStyles.cadence)];
    expect(lines).toHaveLength(1);
    expect(words(lines[0])).toBe(
      `The board's registers were read in full on ${long(AFROBEATS_LAST_FULL_SWEEP)}, then re-read on each register's publishing day (latest ${latest()}); the five who joined since, on 23 December 2026, and the four on 31 December 2026. Burna Boy's registers were last verified ${long(CERTS_VERIFIED_ON)}.`,
    );
  });

  /** The "(latest …)" day and Burna Boy's "last verified" day a line prints, ISO. */
  const days = (line: string) => {
    const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const iso = (d: string) => {
      const [day, month, year] = d.split(" ");
      return `${year}-${String(MONTHS.indexOf(month) + 1).padStart(2, "0")}-${day.padStart(2, "0")}`;
    };
    const latestDay = line.match(/\(latest (\d{1,2} [A-Z][a-z]+ \d{4})\)/)?.[1];
    const verified = line.match(/registers (?:were )?last verified (\d{1,2} [A-Z][a-z]+ \d{4})/)?.[1];
    return { latest: latestDay && iso(latestDay), verified: verified && iso(verified) };
  };

  it("neither layout says the registers were re-read after the day it says his were last verified", () => {
    const h = html();
    for (const cls of [deskStyles.cadence, phoneStyles.cadence]) {
      const d = days(words(h.getElementsByClassName(cls)[0]));
      expect(d.latest && d.verified, cls).toBeTruthy();
      expect(d.latest! <= d.verified!, `${cls}: latest ${d.latest}, verified ${d.verified}`).toBe(true);
    }
    // Negative control: the line this branch printed before the review, on
    // main's CERTS_VERIFIED_ON of 7 Oct.
    const before = days(
      "The board's registers were read in full on 2 October 2026, then re-read on each register's publishing day (latest 14 October 2026). Burna Boy's registers were last verified 7 October 2026.",
    );
    expect(before.latest! <= before.verified!).toBe(false);
  });

  it("phone", () => {
    const lines = [...html().getElementsByClassName(phoneStyles.cadence)];
    expect(lines).toHaveLength(1);
    expect(words(lines[0])).toBe(
      `Registers read in full ${long(AFROBEATS_LAST_FULL_SWEEP)}, then re-read on each register’s publishing day (latest ${latest()}); the five who joined since, on 23 December 2026, and the four on 31 December 2026 · Burna Boy’s registers last verified ${long(CERTS_VERIFIED_ON)}`,
    );
  });
});

describe("Q2: the hub's Provenance tile and both footers say the same", () => {
  const html = () => parse(renderToStaticMarkup(<AfrobeatsPage />));
  const full = () => long(AFROBEATS_LAST_FULL_SWEEP);
  const latest = () => long(LATEST_REGISTER_READ!);

  it("desktop tile: read in full, then the re-reads", () => {
    const t = words(html().body);
    expect(t).toContain(`Read at source, read in full ${full()}`);
    expect(t).toContain(
      `All 20 artists' registers — RIAA, BPI, SNEP, TurnTable and their equivalents — read in full on ${full()}, then re-read on each register's publishing day (latest ${latest()}); the five who joined since, on 23 December 2026, and the four on 31 December 2026.`,
    );
    expect(t).not.toContain("re-read at each sweep, last on");
  });

  it("desktop and phone footers", () => {
    const t = words(html().body);
    expect(t).toContain(`Every register read in full on ${full()}, then re-read on each register's publishing day (latest ${latest()}); the five who joined since, on 23 December 2026, and the four on 31 December 2026.`);
    expect(t).toContain(`Every register read in full on ${full()}, then re-read on each register’s publishing day (latest ${latest()}); the five who joined since, on 23 December 2026, and the four on 31 December 2026.`);
    expect(t).not.toContain("Every register last re-read");
  });
});

/**
 * Until 22 Dec 2026 every pair page took the newest read's day too, because its
 * registers line prints it. One read for one artist then dated all 190 of them,
 * figures changed or not, so a search engine could learn nothing from the date.
 * A pair is now dated by its own figures (app/lib/pageDates.ts), and the hub,
 * whose cadence line is about the reads, still by the newest one.
 */
describe("Q2: a register read dates the hub, and no comparison whose figures it left alone", () => {
  const rows = sitemap();
  const lastmod = (path: string) => {
    // Moved to FaveIQ on launch day (S2): no sitemap row here, so the date is
    // the stamp that row printed, which still dates FaveIQ's feeds (lastModFor).
    const r = movedTo(path) ? { lastModified: lastModFor(path) } : rows.find((x) => x.url === `${siteUrl}${path}`);
    return r?.lastModified ? new Date(r.lastModified).toISOString().slice(0, 10) : undefined;
  };

  it("the /afrobeats hub is never dated before the newest read it prints", () => {
    const said = lastmod("/afrobeats");
    expect(said !== undefined && said >= LATEST_REGISTER_READ!, `/afrobeats: ${said}`).toBe(true);
  });

  it("a later read moves the hub's day, and no pair page's", async () => {
    const pairs = allPairs();
    const paths = pairs.map(([a, b]) => `/compare/${pairSlug(a, b)}`);
    const before = paths.map((path) => lastModFor(path)!.toISOString().slice(0, 10));
    vi.resetModules();
    const { TARGETED_REGISTER_READS: reads } = await import("../../app/data/certifications");
    const on = "2099-01-02";
    (reads as { on: string; codes: readonly string[] }[]).push({ ...reads.at(-1)!, on });
    const { lastModFor: after } = await import("../../app/lib/routeStamps");
    const { withLatestRead } = await import("../../app/lib/boardCadence");
    expect(after("/afrobeats")!.toISOString().slice(0, 10)).toBe(on);
    expect(paths.map((path) => after(path)!.toISOString().slice(0, 10))).toEqual(before);
    // Negative control: the rule until 22 Dec 2026 gives every pair that day.
    expect(new Set(pairs.map(([a, b]) => withLatestRead([pageStamp(a), pageStamp(b)])))).toEqual(new Set([on]));
  });

  it("a pair's Dataset declares the same day as its sitemap row", async () => {
    for (const sp of [{ a: "burna-boy", b: "wizkid" }, { a: "black-sherif", b: "tiwa-savage" }]) {
      const d = await pair(sp);
      const ld = [...d.querySelectorAll('script[type="application/ld+json"]')].map((x) => JSON.parse(x.textContent!) as Record<string, unknown>);
      const date = ld.find((n) => n["@type"] === "Dataset")?.dateModified as string;
      expect(date, `${sp.a} vs ${sp.b}`).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      const [a, b] = allPairs().find(([x, y]) => new Set([x.slug, y.slug]).has(sp.a) && new Set([x.slug, y.slug]).has(sp.b))!;
      expect(date).toBe(lastmod(`/compare/${pairSlug(a, b)}`));
    }
  });
});

describe("Q2: negative controls, the lines main served", () => {
  it("none of them names a re-read after the full sweep", () => {
    for (const shipped of [
      "27 countries checked · outside Nigeria · both registers read 2 October 2026",
      "The board is re-read at each register sweep — last on 2 October 2026. Burna Boy's registers were last verified 7 October 2026.",
      "Re-read at each sweep, last 2 October 2026 · Burna Boy’s registers last verified 7 October 2026",
      // The Provenance tile and the footers, both layouts.
      "Read at source, re-read 2 October 2026",
      "All 20 artists' registers — RIAA, BPI, SNEP, TurnTable and their equivalents — re-read at each sweep, last on 2 October 2026.",
      "Every register last re-read 2 October 2026.",
    ]) {
      expect(shipped).not.toMatch(REREAD);
      expect(shipped).not.toContain("14 October 2026");
    }
  });
});
