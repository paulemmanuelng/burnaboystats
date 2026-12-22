import { describe, it, expect } from "vitest";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { afrobeatsArtists, certCount, chartEntries } from "../app/data/afrobeats";
import { allChartItems } from "../app/data/charts";
import { artistFaqs } from "../app/lib/boardFaqs";

// The sweep documents in docs/sweeps/ are the evidence for every figure on the
// Afrobeats Board. They lived outside the repo until 21 Aug 2026, which meant
// the site published 742 plaques whose source existed only on one laptop —
// answering "where did this number come from" meant a filesystem search.
//
// Committing them fixes that only for as long as they agree with the data. A
// document that silently drifts from the figure it is supposed to justify is
// worse than no document, because it looks like provenance while backing a
// number nobody checked. These tests hold the two together.

const DIR = join(process.cwd(), "docs", "sweeps");
const certDoc = (slug: string) => join(DIR, `${slug}-certifications-v1.md`);
const peakDoc = (slug: string) => join(DIR, `${slug}-chart-peaks-v1.md`);

/**
 * Chart-entry totals that deliberately DIFFER from their document, with the
 * reason. Wizkid's file counts "Dynamite" at South Africa #45; Tyla's later
 * sweep removed it as below TOSAC's published depth for that release window,
 * and Wizkid's own file deletes "Money & Love" ZA #98 for exactly that reason.
 * Applying his own rule to his own row gives 153, so the board says 153 and the
 * document still says 154. Recorded here rather than left as a failing test, so
 * that a future reader cannot "fix" the board back to a number its own
 * methodology rejects.
 */
const DOCUMENTED_ENTRY_DIVERGENCES: Record<string, { doc: number; data: number; why: string }> = {
  // 238/237 until 2 Oct 2026; the charts sweep added three rows to both
  // (Checklist LT and SK, One Dance GR), so the divergence is still one row.
  wizkid: { doc: 241, data: 242, why: '"Dynamite" ZA #45 removed under the same depth rule the file applies to "Money & Love" ZA #98; and 2 rows from the Board research of 23 Dec 2026 (docs/sweeps/board-research-2026-12-23.md)' },
  // The TurnTable refresh of 18 Dec 2026 (docs/sweeps/turntable-refresh-2026-12-18.md)
  // added Nigerian rows after these documents were written.
  olamide: { doc: 106, data: 114, why: "eight Nigerian rows from the TurnTable refresh of 18 Dec 2026" },
  bnxn: { doc: 104, data: 111, why: "seven Nigerian rows from the TurnTable refresh of 18 Dec 2026" },
  rema: { doc: 161, data: 168, why: "“Best” NG No. 80 from the TurnTable refresh of 18 Dec 2026; and 6 rows from the Board research of 23 Dec 2026 (docs/sweeps/board-research-2026-12-23.md)" },
  "omah-lay": { doc: 98, data: 102, why: "two Nigerian rows from the TurnTable refresh of 18 Dec 2026; and 2 rows from the Board research of 23 Dec 2026 (docs/sweeps/board-research-2026-12-23.md)" },
  "fireboy-dml": { doc: 81, data: 86, why: "four Nigerian rows from the TurnTable refresh of 18 Dec 2026; and 1 row from the Board research of 23 Dec 2026 (docs/sweeps/board-research-2026-12-23.md)" },
  "kizz-daniel": { doc: 55, data: 56, why: "one Nigerian row from the TurnTable refresh of 18 Dec 2026" },
  ruger: { doc: 45, data: 46, why: "one Nigerian row from the TurnTable refresh of 18 Dec 2026" },
  "tiwa-savage": { doc: 34, data: 35, why: "one Nigerian row from the TurnTable refresh of 18 Dec 2026" },
  asake: { doc: 139, data: 142, why: "3 rows from the Board research of 23 Dec 2026 (docs/sweeps/board-research-2026-12-23.md)" },
  "ayra-starr": { doc: 111, data: 113, why: "2 rows from the Board research of 23 Dec 2026 (docs/sweeps/board-research-2026-12-23.md)" },
  ckay: { doc: 70, data: 76, why: "6 rows from the Board research of 23 Dec 2026 (docs/sweeps/board-research-2026-12-23.md)" },
  davido: { doc: 146, data: 151, why: "5 rows from the Board research of 23 Dec 2026 (docs/sweeps/board-research-2026-12-23.md)" },
  oxlade: { doc: 32, data: 34, why: "2 rows from the Board research of 23 Dec 2026 (docs/sweeps/board-research-2026-12-23.md)" },
  "seyi-vibez": { doc: 129, data: 130, why: "1 row from the Board research of 23 Dec 2026 (docs/sweeps/board-research-2026-12-23.md)" },
  tems: { doc: 138, data: 140, why: "2 rows from the Board research of 23 Dec 2026 (docs/sweeps/board-research-2026-12-23.md)" },
  tyla: { doc: 187, data: 188, why: "1 row from the Board research of 23 Dec 2026 (docs/sweeps/board-research-2026-12-23.md)" },
};

describe("sweep documents back the Afrobeats Board", () => {
  it("ships a certifications and a chart-peaks document for every artist", () => {
    const missing = afrobeatsArtists.flatMap((a) =>
      [certDoc(a.slug), peakDoc(a.slug)].filter((f) => !existsSync(f)).map((f) => `${a.name}: ${f}`),
    );
    expect(missing, "every board artist needs both sweep documents committed").toEqual([]);
  });

  it("states a certification total matching the data, for every artist", () => {
    for (const a of afrobeatsArtists) {
      const m = readFileSync(certDoc(a.slug), "utf8").match(/## Total: \*\*(\d+) certifications\*\*/);
      expect(m, `${a.name}: no "## Total: **N certifications**" line to check against`).not.toBeNull();
      expect(Number(m![1]), `${a.name}: the sweep document and afrobeats.ts disagree on the plaque count`).toBe(certCount(a));
    }
  });

  // The header was guarded and the BODY was not, so four files stated two
  // different plaque totals for the same artist. The first version of this
  // check was then fitted to those four bugs and MISSED A FIFTH: Rema's body
  // said `Rema = **80**.` — period outside the bold — against a header of 82,
  // and the regex required the period inside. It also had no anti-vacuity
  // assertion, so it could have matched nothing anywhere and stayed green.
  //
  // Both are fixed here: more phrasings, and a floor on how many files it
  // actually reads a figure out of.
  it("no body figure contradicts the file's own plaque total", () => {
    // Only phrasings that mean THIS artist's own plaque count. A tier table's
    // gross, or a sentence about Burna Boy's 230, is a different claim.
    const CLAIMS = [
      /\*\*Plaque count \(this file[^)]*\): (\d+)\.?\*\*/g,
      /\*\*(\d+) plaques\*\* \(this file/g,
      // "**Wizkid = 155.**" and "Rema = **82**." — the bold may wrap the whole
      // clause or only the numeral, and the period may fall either side.
      /\*\*[A-Z][a-zA-Z .]+ = (\d+)\.?\*\*/g,
      /\b[A-Z][a-zA-Z ]+ = \*\*(\d+)\*\*\.?/g,
      // Decomposition lines, but ONLY those that name what they decompose. A
      // bare "= **N** ✓" also matches legitimate sub-sums — Rema's 121
      // announcements, Ayra Starr's group splits — and would fail on those.
      // Matched per LINE rather than per segment because the label sits at the
      // start and the total at the end, with "·" between them:
      //   "**Tier split:** Platinum **53** · Gold **14** · Silver **13** = **80** ✓"
      /^.*(?:tier split|country split|per country|sections?:).*?=\s*\*\*(\d+)\*\*\s*✓.*$/gim,
      // The ledger foot: " 82 plaques    ≥121 announcements"
      /^\s*(\d+) plaques\s{2,}/gm,
    ];
    const wrong: string[] = [];
    let filesWithAFigure = 0;
    for (const a of afrobeatsArtists) {
      if (!a.swept) continue;
      const doc = readFileSync(certDoc(a.slug), "utf8");
      const actual = certCount(a);
      let sawOne = false;
      for (const re of CLAIMS) {
        for (const m of doc.matchAll(re)) {
          sawOne = true;
          if (Number(m[1]) !== actual) {
            wrong.push(`${a.name}: body says ${m[1]}, data has ${actual} — "${m[0].trim().slice(0, 60)}"`);
          }
        }
      }
      if (sawOne) filesWithAFigure++;
    }

    // Anti-vacuity. Without this the whole check passes by matching nothing,
    // which is how the Rema defect survived the first version.
    expect(
      filesWithAFigure,
      "the body patterns matched a plaque figure in almost no file — they have gone stale against the documents"
    ).toBeGreaterThanOrEqual(Math.ceil(afrobeatsArtists.filter((a) => a.swept).length / 2));

    expect(
      wrong,
      "a sweep document states a plaque count that its own guarded header contradicts"
    ).toEqual([]);
  });

  // The check above holds the stated TOTAL to the data. It cannot see a
  // decomposition whose parts no longer add up to the total it prints —
  // "Platinum 53 · Gold 13 · Silver 13 = **80**" states the right answer to the
  // wrong sum, and that is how these files drift: someone corrects the headline
  // and leaves the addends. So the arithmetic is checked as arithmetic.
  it("every decomposition's parts add up to the total it states", () => {
    const LINE = /^.*(?:tier split|country split|per country|sections?:).*?=\s*\*\*(\d+)\*\*\s*✓.*$/gim;
    const bad: string[] = [];
    let checked = 0;
    for (const a of afrobeatsArtists) {
      if (!a.swept) continue;
      const doc = readFileSync(certDoc(a.slug), "utf8");
      for (const m of doc.matchAll(LINE)) {
        const line = m[0];
        const stated = Number(m[1]);
        // Match the written arithmetic directly rather than scraping numbers
        // off the line — "a + b + c = **N**", or bold figures separated by "·"
        // where the file writes the split that way. Anything else is left
        // alone: a guess at which numerals are addends is how a check like this
        // starts failing on prose.
        const sums: { parts: number[]; total: number }[] = [];
        for (const e of line.matchAll(/(\d+(?:\s*\+\s*\d+)+)\s*=\s*\*\*(\d+)\*\*/g)) {
          sums.push({ parts: e[1].split("+").map((p) => Number(p.trim())), total: Number(e[2]) });
        }
        if (!sums.length) {
          // "**53** · Gold **14** · Silver **13** = **80** ✓" — every bold
          // figure LEFT of the "=" is an addend, including the last one, which
          // is followed by the equals rather than by another "·".
          const lhs = line.slice(0, line.lastIndexOf("="));
          const dotted = [...lhs.matchAll(/\*\*(\d+)\*\*/g)].map((x) => Number(x[1]));
          if (dotted.length >= 2) sums.push({ parts: dotted, total: stated });
        }
        for (const { parts, total } of sums) {
          checked++;
          const sum = parts.reduce((t, n) => t + n, 0);
          if (sum !== total) {
            bad.push(`${a.name}: ${parts.join(" + ")} = ${sum}, but the line states ${total} — "${line.trim().slice(0, 80)}"`);
          }
        }
      }
    }
    expect(checked, "no decomposition arithmetic was parsed — the phrasings have drifted").toBeGreaterThan(3);
    expect(bad, "a decomposition's parts no longer sum to the total it prints").toEqual([]);
  });

  it("states a chart-entry total matching the data, bar the documented divergence", () => {
    for (const a of afrobeatsArtists) {
      // Phrasing varies across the nine files ("104 + 19 = 123 chart entries",
      // "49 singles + 17 albums = 66 chart entries", "= 118 total chart
      // entries"), so anchor on the sum rather than the whole sentence.
      const m = readFileSync(peakDoc(a.slug), "utf8").match(/=\s*(\d+)\s*(?:total\s+)?chart entries/);
      expect(m, `${a.name}: no "= N chart entries" total to check against`).not.toBeNull();
      const stated = Number(m![1]);
      const known = DOCUMENTED_ENTRY_DIVERGENCES[a.slug];
      if (known) {
        expect(stated, `${a.name}: the divergence record is stale — the document no longer says ${known.doc}`).toBe(known.doc);
        expect(chartEntries(a), `${a.name}: the board no longer says ${known.data} (${known.why})`).toBe(known.data);
      } else {
        expect(stated, `${a.name}: the sweep document and afrobeats.ts disagree on the chart-entry count`).toBe(chartEntries(a));
      }
    }
  });

  it("every sweep document's Burna Boy denominator matches the data", () => {
    /**
     * Eight documents compare their artist against Burna Boy, and every one
     * opens with the same sentence: "Under this identical standard, Burna Boy
     * has N chart entries and M No. 1 placements across K chart countries".
     * All eight said 280 / 48 / 71. The data says 278 / 47 / 69 territories,
     * 67 countries — so four percentages in each cascaded off a stale number,
     * and nothing failed, because a denominator in prose is not executable.
     *
     * COUNTRIES AND TERRITORIES ARE NOT THE SAME WORD here: GLB and GLBX are
     * supranational Billboard charts, so 69 territories is 67 countries. The
     * sentence is checked against whichever noun it actually uses — getting
     * that wrong is how a fix introduces its own error, which it nearly did.
     */
    const entries = allChartItems.reduce((n, r) => n + r.entries.length, 0);
    const no1s = allChartItems.reduce((n, r) => n + r.entries.filter((e) => e.peak === 1).length, 0);
    const codes = new Set(allChartItems.flatMap((r) => r.entries.map((e) => e.c)));
    const territories = codes.size;
    const countries = [...codes].filter((c) => c !== "GLB" && c !== "GLBX").length;

    const RE = /Burna Boy\*{0,2} (?:has|holds) \*{0,2}(\d+) chart entries\*{0,2} and \*{0,2}(\d+) No\. 1 placements\*{0,2} across \*{0,2}(\d+) chart (countries|territories)/g;
    const wrong: string[] = [];
    let found = 0;
    for (const a of afrobeatsArtists) {
      const doc = peakDoc(a.slug);
      if (!existsSync(doc)) continue;
      for (const m of readFileSync(doc, "utf8").matchAll(RE)) {
        found++;
        const [, e, n, k, noun] = m;
        const want = noun === "countries" ? countries : territories;
        if (Number(e) !== entries) wrong.push(`${a.slug}: says ${e} entries, data ${entries}`);
        if (Number(n) !== no1s) wrong.push(`${a.slug}: says ${n} No. 1s, data ${no1s}`);
        if (Number(k) !== want) wrong.push(`${a.slug}: says ${k} chart ${noun}, data ${want}`);
      }
    }
    expect(found, "no Burna Boy denominator sentence matched — have the documents been reworded?").toBeGreaterThan(4);
    expect(wrong, "a sweep document compares its artist against a stale Burna Boy total").toEqual([]);
  });

  it("tells a READER why Nigeria will not match TurnTable, on both layouts", () => {
    // The comment in afrobeats.ts only helps someone reading the repo. The fan
    // who checks the live dashboard and finds the Silvers missing never sees
    // it. This holds the reader-facing explanation in place — and on BOTH
    // layouts, because /methodology renders its closing blocks as hardcoded
    // JSX on desktop and from the `closingSections` array on mobile, so an
    // addition to one ships nothing to the other.
    const CAPTURE = "web.archive.org/web/20260221224010";
    const method = readFileSync(join(process.cwd(), "app", "methodology", "page.tsx"), "utf8");
    const desktop = method.slice(method.indexOf("Closing blocks"));
    const mobileArray = method.slice(0, method.indexOf("export default"));
    expect(desktop, "the desktop closing blocks lost the Nigeria explanation").toContain(CAPTURE);
    expect(mobileArray, "closingSections lost it, so mobile ships without it").toContain(CAPTURE);
    for (const src of [desktop, mobileArray]) expect(src).toContain("500 rows");
  });

  it("asks the Nigeria question on exactly the artists it applies to", () => {
    for (const a of afrobeatsArtists) {
      const silver = a.releases.flatMap((r) => r.certs).filter((c) => c.c === "NG" && c.level === "Silver").length;
      const asked = artistFaqs(a).some((f) => f.q.includes("TurnTable"));
      expect(asked, `${a.name} has ${silver} Nigerian Silver plaques but the FAQ ${asked ? "asks" : "does not ask"} the question`).toBe(silver > 0);
    }
  });

  it("keeps Nigeria's archive-only provenance recorded where the data lives", () => {
    // The question that prompted all of this: Seyi Vibez's 20 Silvers are absent
    // from TurnTable's live dashboard, which caps at 500 rows and serves no
    // Silver at all. If that explanation ever falls out of afrobeats.ts, the
    // next person to check the live register concludes the board is wrong.
    const src = readFileSync(join(process.cwd(), "app", "data", "afrobeats.ts"), "utf8");
    expect(src).toMatch(/500 rows/);
    expect(src).toMatch(/docs\/sweeps\//);
    expect(src.toLowerCase()).toContain("silver");
  });
});
