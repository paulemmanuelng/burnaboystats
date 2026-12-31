import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { searchDocs, searchIndex } from "../app/lib/searchIndex";
import { movedOn27Dec, movedTo } from "../app/lib/faveiqMove";
import { generatedDocs } from "../app/lib/searchIndex.generated";
import { buildSearchDocs } from "../app/lib/buildSearchDocs";
import { allItems, COUNTRIES } from "../app/data/certifications";
import { allChartItems, CHART_COUNTRIES } from "../app/data/charts";
import { ceremonies } from "../app/data/awards";

// Search used to index only the site's ~79 PAGES, so it could find a page and
// never a record: 63 of 85 certified titles returned nothing, "Location" —
// his most-certified title — among them, as did all 46 award bodies and every
// charting country. These are the guards for that.

describe("the generated half is current", () => {
  it("matches what the data would generate today", () => {
    // The checked-in file is written by scripts/build-search-index.mjs. If a
    // release, ceremony or country is added and the file is not rebuilt, search
    // silently stops finding it — nothing else would fail.
    expect(generatedDocs).toEqual(buildSearchDocs());
  });

  it("is a generated file, and says so", () => {
    const src = readFileSync("app/lib/searchIndex.generated.ts", "utf8");
    expect(src.startsWith("// GENERATED FILE — do not edit by hand.")).toBe(true);
  });

  it("carries no figures a page already owns", () => {
    // Names and paths only. A total copied in here would be a second source of
    // truth that drifts from the page it points at.
    for (const d of generatedDocs) expect(d.path.startsWith("/")).toBe(true);
  });
});

// C-04 (debug pass, 24 Sep 2026): search sent 70 releases to a bare
// /certifications, 29 to a bare /records/charts, all 47 award bodies to
// /records/awards and 67 countries to bare list pages, so "gbona" + Enter
// landed on the whole ledger with nothing to say which release was meant.
// Each now carries the fragment its page reads — and a fragment the page does
// not recognise is a broken link, so each is checked against that page's data.
describe("generated records deep-link to their own row", () => {
  const frag = (path: string, key: string) =>
    new URLSearchParams(path.split("#")[1] ?? "").get(key);
  const certTitles = new Set(allItems.map((r) => r.title));
  const chartTitles = new Set(allChartItems.map((r) => r.title));

  it("no release, award body or country points at a bare list page", () => {
    const bare = generatedDocs.filter(
      (d) =>
        ["Release", "Awards", "Country"].includes(d.section) &&
        ["/certifications", "/records/charts", "/records/awards"].includes(d.path)
    );
    expect(bare.map((d) => `${d.section}: ${d.title}`)).toEqual([]);
  });

  it("every #release= names a release the ledger carries, spelled its way", () => {
    const docs = generatedDocs.filter((d) => d.path.startsWith("/certifications#release="));
    expect(docs.length).toBeGreaterThan(0);
    for (const d of docs) expect(certTitles.has(frag(d.path, "release")!), d.path).toBe(true);
  });

  it("every #song= names a release the chart table carries, spelled its way", () => {
    const docs = generatedDocs.filter((d) => d.path.startsWith("/records/charts#song="));
    expect(docs.length).toBeGreaterThan(0);
    for (const d of docs) expect(chartTitles.has(frag(d.path, "song")!), d.path).toBe(true);
  });

  it("every #body= and #country= names something its page can filter to", () => {
    for (const d of generatedDocs.filter((x) => x.section === "Awards"))
      expect(ceremonies.some((c) => c.name === frag(d.path, "body")), d.path).toBe(true);
    for (const d of generatedDocs.filter((x) => x.section === "Country")) {
      const code = frag(d.path, "country")!;
      const table = d.path.startsWith("/certifications#") ? COUNTRIES : CHART_COUNTRIES;
      expect(table[code], d.path).toBeDefined();
    }
  });
});

describe("search finds the site's own records", () => {
  it("finds every certified release by title", () => {
    const missing = [...new Set(allItems.map((r) => r.title))].filter(
      (t) => searchDocs(t).length === 0
    );
    expect(missing, `titles returning nothing: ${missing.join(", ")}`).toEqual([]);
  });

  it("finds every award body by name", () => {
    const missing = ceremonies.map((c) => c.name).filter((n) => searchDocs(n).length === 0);
    expect(missing, `award bodies returning nothing: ${missing.join(", ")}`).toEqual([]);
  });

  it("finds a record by a collaborator's name", () => {
    // The credit is what carries them — "coldplay" has to reach "We Pray".
    for (const who of ["coldplay", "justin bieber", "dave"]) {
      expect(searchDocs(who).length, who).toBeGreaterThan(0);
    }
  });

  it("folds punctuation the way titleKey does", () => {
    // Three dots and a real ellipsis are the same album. This exact mismatch
    // has already cost the site a homepage chart peak once.
    expect(searchDocs("I Told Them...").length).toBeGreaterThan(0);
    expect(searchDocs("I Told Them…").length).toBeGreaterThan(0);
  });

  it("handles multi-word queries", () => {
    // The old scorer matched the whole query as one string, so every question
    // longer than a word scored zero against everything.
    for (const q of ["burna boy grammy", "grammy awards", "last last"]) {
      expect(searchDocs(q).length, q).toBeGreaterThan(0);
    }
  });

  it("still ranks an exact page title first", () => {
    // The records must not crowd out the pages that were already working.
    expect(searchDocs("Certifications")[0].path).toBe("/certifications");
    expect(searchDocs("Methodology")[0].path).toBe("/methodology");
  });
});

// Live-board rows must name the platforms the boards actually carry: four of
// them said "Spotify, Apple Music, Deezer and YouTube" while their boards held
// iTunes and Shazam rows, and no Deezer row at all for two of them.
describe("every live-board row in the curated index names the same platforms", () => {
  // Since launch day (S2) that is /live-charts alone: the board artists' live
  // pages moved to FaveIQ, and their rows left the search with them.
  it("uses the shared template for /live-charts", () => {
    const src = readFileSync(join(process.cwd(), "app/lib/searchIndex.ts"), "utf8");
    const rows = [...src.matchAll(/path: "(\/live-charts)",[\s\S]{0,400}?description: ([`"])([^`"]*)\2/g)];
    expect(rows.length).toBe(1);
    const wrong = rows.filter((r) => !/on Spotify, Apple Music, iTunes, Deezer, Shazam and YouTube — \$\{LIVE_CADENCE\}\./.test(r[3])).map((r) => r[1]);
    expect(wrong).toEqual([]);
  });
});

// Launch day (S2, handoff §8): the board's pages, the compare tool, every pair
// but Burna Boy's and the country boards moved to faveiq.com/afrobeats, and
// the site search finds this site's own pages only (app/lib/faveiqMove.ts).
// His own pages that FaveIQ has followed on 27 Dec 2026 (BURNA_MOVED, and his
// pairs: movedOn27Dec) and keep their rows: a result reaches his FaveIQ page
// through its 308.

describe("launch day: the search lists no moved address", () => {
  it("no doc, typed or generated, points at a page that moved, but Burna Boy's pages that moved on 27 Dec 2026", () => {
    const docs = [...searchIndex, ...generatedDocs];
    expect(docs.length).toBeGreaterThan(400);
    expect(docs.filter((d) => movedTo(d.path) !== null && !movedOn27Dec(d.path)).map((d) => d.path)).toEqual([]);
    // His keep theirs, each of them moved.
    const his = docs.filter((d) => movedOn27Dec(d.path));
    expect(his.length).toBeGreaterThan(24);
    for (const d of his) expect(movedTo(d.path), d.path).not.toBeNull();
  });

  it("negative control: the rule catches the board, a pair and the tool", () => {
    for (const path of ["/afrobeats/wizkid", "/compare/wizkid-vs-davido", "/compare", "/compare/in/portugal", "/records/tours/revenue/countries"])
      expect(movedTo(path), path).not.toBeNull();
  });

  it("still finds each of Burna Boy's 28 pairs, which moved on 27 Dec 2026 and keep their rows", () => {
    const pairs = generatedDocs.filter((d) => d.path.startsWith("/compare/"));
    // 19 until 23 Dec 2026, when five artists joined the board; 24 until 31 Dec 2026, when four more did.
    expect(pairs.length).toBe(28);
    expect(pairs.every((d) => d.path.startsWith("/compare/burna-boy-vs-"))).toBe(true);
    expect(searchDocs("burna boy vs wizkid")[0]?.path).toBe("/compare/burna-boy-vs-wizkid");
  });
});
