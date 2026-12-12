import { describe, it, expect } from "vitest";
import { generatedDocs } from "../app/lib/searchIndex.generated";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { searchDocs, searchIndex } from "../app/lib/searchIndex";

describe("searchDocs", () => {
  it("returns nothing for an empty query", () => {
    expect(searchDocs("")).toEqual([]);
    expect(searchDocs("   ")).toEqual([]);
  });

  it("matches a page by its title", () => {
    const top = searchDocs("certifications")[0];
    expect(top.path).toBe("/certifications");
  });

  it("matches a page by a keyword that isn't in the title", () => {
    expect(searchDocs("grammy")[0].path).toBe("/records/awards");
    expect(searchDocs("ferrari")[0].path).toBe("/records/cars");
    expect(searchDocs("net worth").some((d) => d.path === "/records/cars")).toBe(true);
  });

  it("is case-insensitive", () => {
    expect(searchDocs("BILLBOARD")[0].path).toBe("/records/charts");
  });

  it("ranks an exact title above a keyword-only match", () => {
    // "awards" is the Awards page title; it should lead.
    expect(searchDocs("awards")[0].path).toBe("/records/awards");
  });

  it("respects the result limit", () => {
    expect(searchDocs("a", 3).length).toBeLessThanOrEqual(3);
  });

  it("has a unique path for every indexed page", () => {
    const paths = searchIndex.map((d) => d.path);
    expect(new Set(paths).size).toBe(paths.length);
  });
});

// The board's search docs were first inserted at the TOP of the index, which
// broke "billboard" — score() ties resolve on array order, so Wizkid's chart
// page displaced Burna Boy's. This site is about Burna Boy: a generic query
// stays on his pages, and the board earns its traffic on artist names.
describe("The Afrobeats Board in search", () => {
  // This asserted only the FIRST result, and passed while ranks 2-8 were
  // entirely board pages: a search for "charts" offered ten other artists'
  // boards and pushed /records/charts to twelfth, and "spotify" returned nine
  // board pages and none of his. The palette shows eight, so eight is what has
  // to be checked.
  it("never displaces Burna Boy's own pages on a generic query", () => {
    const HIS = {
      charts: "/records/charts",
      chart: "/records/charts",
      billboard: "/records/charts",
      spotify: "/live-charts",
      "apple music": "/live-charts",
      live: "/live-charts",
      certifications: "/certifications",
      gold: "/certifications",
      platinum: "/certifications",
    };
    for (const [q, his] of Object.entries(HIS)) {
      const top = searchDocs(q, 8).map((d) => d.path);
      expect(top[0].startsWith("/afrobeats"), `"${q}" leads with ${top[0]}`).toBe(false);
      expect(top, `"${q}" should still surface ${his}; got ${top.join(", ")}`).toContain(his);
    }
  });

  // Launch day (S2): the board moved to faveiq.com/afrobeats, and its docs
  // left the search with it (app/lib/faveiqMove.ts). An artist's name now
  // finds what this site holds about them: their records beside Burna Boy's,
  // never a page that answers with a redirect.
  it("finds no board page, now the board lives on FaveIQ", () => {
    for (const q of ["wizkid", "tems", "ayra starr", "asake", "seyi vibez", "wizkid chart history", "tyla charts"])
      expect(searchDocs(q, 100).filter((d) => d.path.startsWith("/afrobeats")).map((d) => d.path), q).toEqual([]);
    expect(searchIndex.some((d) => d.path === "/afrobeats" || d.path.startsWith("/afrobeats/"))).toBe(false);
  });
});

// The /search page and the palette both keyed their lists on `d.path`, which is
// deliberately NOT unique — 91 docs point at /certifications alone. React could
// not match old rows to new ones across a re-render, so it kept stale rows alive
// beside fresh ones: typing one query over another grew the list to 270 visible
// rows against a LIMIT of 60. In dev that came with a duplicate-key warning; in
// a production build React strips the warning and only the corruption ships.
//
// Deduping by path is NOT the fix and must not be introduced — it would collapse
// 47 distinct award-body docs into a single row and destroy the record-level
// search the generated index exists to provide.
describe("the result cap and the promises the empty state makes", () => {
  // LIMIT was 60 with a comment saying "the index is under 50 docs" — it was
  // 327, so "certifications" printed "60 results" and dropped the rest with
  // their filter chips. The cap has to clear the whole merged index.
  it("the results component's LIMIT clears the merged index", () => {
    const src = readFileSync(join(process.cwd(), "app/components/SearchResults.tsx"), "utf8");
    const limit = Number(src.match(/const LIMIT = (\d+);/)![1]);
    expect(limit).toBeGreaterThanOrEqual(searchIndex.length + generatedDocs.length);
    expect(searchDocs("certifications", limit).length).toBe(searchDocs("certifications", 100000).length);
  });

  it("every compare pair with a page here is findable, not only the featured nine", () => {
    expect(searchDocs("burna boy vs davido", 5).some((d) => d.path === "/compare/burna-boy-vs-davido")).toBe(true);
    // The other pairs moved to FaveIQ on launch day (S2); only Burna Boy's stay here.
    expect(searchDocs("wizkid vs davido", 50).some((d) => d.path === "/compare/davido-vs-wizkid" || d.path === "/compare/wizkid-vs-davido")).toBe(false);
  });

  it("every searchStats key is a path the merged index carries", async () => {
    const { searchStats } = await import("../app/lib/searchStats");
    const paths = new Set([...searchIndex, ...generatedDocs].map((d) => d.path));
    const orphans = Object.keys(searchStats).filter((k) => !paths.has(k));
    expect(orphans).toEqual([]);
  });
});

describe("search rows carry a key that identifies the doc, not the destination", () => {
  const keyOf = (d: { section: string; title: string; path: string }) =>
    `${d.section}|${d.title}|${d.path}`;

  it("is unique across every doc in the merged index", () => {
    const all = [...searchIndex, ...generatedDocs];
    const keys = all.map(keyOf);
    const dupes = keys.filter((k, i) => keys.indexOf(k) !== i);
    expect([...new Set(dupes)], "these docs would collide as React keys").toEqual([]);
  });

  it("stays unique on the broad queries that collide worst", () => {
    for (const q of ["award", "certification", "chart", "gold", "grammy", "last last"]) {
      const rows = searchDocs(q, 60);
      const keys = rows.map(keyOf);
      expect(new Set(keys).size, `duplicate React keys for "${q}"`).toBe(rows.length);
    }
  });

  it("still returns many rows per destination — dedupe would gut this", () => {
    // Guards the fix from being "simplified" into a path dedupe later. The
    // destination is the PAGE: since 24 Sep 2026 each award body links to
    // /records/awards#body=<name>, so the fragment is set aside here — the 47
    // bodies are still 47 rows onto one page, which a dedupe on the page
    // would collapse to one.
    const rows = searchDocs("award", 60);
    expect(rows.length).toBeGreaterThan(20);
    expect(new Set(rows.map((d) => d.path.split("#")[0])).size).toBeLessThan(rows.length);
  });

  it("keys the rendered lists on the composite, not on path", () => {
    for (const f of ["app/components/SearchResults.tsx", "app/components/SearchPalette.tsx"]) {
      const src = readFileSync(join(process.cwd(), f), "utf8");
      expect(src, `${f} must not key a list on d.path alone`).not.toMatch(/key=\{d\.path\}/);
      expect(src).toMatch(/key=\{`\$\{d\.section\}\|\$\{d\.title\}\|\$\{d\.path\}`\}/);
    }
  });
});

// C-11 (debug pass, 24 Sep 2026). A generated doc's exact keyword — its own
// name, like "uk" on the United Kingdom — scored below a mere title prefix or
// substring, so "uk" put Ukraine 2nd and the United Kingdom 7th, and "us" led
// with Jerusalema (Remix), whose title merely contains the letters. And a
// plural matched nothing its singular did: "grammys" dropped Grammy Awards.
describe("a record's own name outranks a word that merely contains it", () => {
  const rank = (q: string, title: string) => searchDocs(q, 8).findIndex((d) => d.title === title);

  it("\"uk\" ranks the United Kingdom above Ukraine", () => {
    expect(rank("uk", "United Kingdom")).toBeGreaterThanOrEqual(0);
    expect(rank("uk", "United Kingdom")).toBeLessThan(rank("uk", "Ukraine"));
  });

  it("\"us\" ranks the United States above Jerusalema (Remix)", () => {
    expect(rank("US", "United States")).toBeGreaterThanOrEqual(0);
    expect(rank("US", "United States")).toBeLessThan(rank("US", "Jerusalema (Remix)"));
  });

  it("a category keyword does not flood the palette", () => {
    // "chart" is a keyword of every charting country; only a name is promoted.
    // Until launch day (S2) the board's chart pages filled the palette's tail;
    // they moved to FaveIQ, and the two slots left take the first countries,
    // below every page of his. Never above one, and never more than those two.
    const top = searchDocs("chart", 8);
    const countries = top.filter((d) => d.section === "Country");
    expect(countries.length).toBeLessThanOrEqual(2);
    expect(top.slice(0, top.length - countries.length).some((d) => d.section === "Country")).toBe(false);
    expect(top[0].path).toBe("/records/charts");
  });
});

describe("a plural finds what its singular finds", () => {
  it("\"grammys\" reaches Grammy Awards", () => {
    expect(searchDocs("grammys").some((d) => d.title === "Grammy Awards")).toBe(true);
  });

  it("\"cars\" reaches the cars, not the career pages", () => {
    const hits = searchDocs("cars", 20);
    expect(hits[0].path).toBe("/records/cars");
    expect(hits.some((d) => d.section === "Car")).toBe(true);
    expect(hits.some((d) => d.title.startsWith("Career"))).toBe(false);
  });

  it("the word as typed still leads its singular", () => {
    // Live Charts matches "charts" itself; Chart Analysis only "chart".
    const top = searchDocs("charts", 8).map((d) => d.title);
    expect(top[0]).toBe("Live Charts");
  });
});
