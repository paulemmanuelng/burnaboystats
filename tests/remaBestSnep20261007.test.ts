import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import {
  AFROBEATS_EDITED_ON,
  artistBySlug,
  chartEntries,
  chartNo1s,
  chartPageStamp,
  chartTerritories,
} from "../app/data/afrobeats";
import { updates } from "../app/data/updates";

/**
 * 7 Oct 2026: Rema's "Best" (Tiakola, Rema) enters SNEP's Top Singles at
 * No. 30 — week 40 of 2026, tracking 25 Sep–2 Oct, read on SNEP's chart page
 * and its own PDF of the week (docs/sweeps/rema-chart-peaks-v1.md, "Re-read
 * 7 Oct 2026"). A debut (weeks 37–39 carry no "BEST" row), and week 40 was the
 * newest chart SNEP listed, so the peak is open: re-read week 41 (~9 Oct) and
 * later before the note is closed — this file will then need its peak moved.
 */
const read = (p: string) => readFileSync(join(process.cwd(), p), "utf8");
const rema = artistBySlug("rema")!;
const best = rema.charts.find((r) => r.title === "Best" && r.kind === "Singles");

describe("Rema: \"Best\" FR 30 (SNEP week 40, read 7 Oct 2026)", () => {
  it("is one French single row, filed under the plain title", () => {
    expect(best).toBeTruthy();
    // 18 Dec 2026: TurnTable's Top 100 charted it in Nigeria too (No. 80, from
    // 1 Oct 2026), on the same row (docs/sweeps/turntable-refresh-2026-12-18.md).
    expect(best!.entries.map((e) => [e.c, e.peak])).toEqual([["FR", 30], ["NG", 80]]);
  });

  it("carries an open-run note dated to the read, naming the chart's own credit", () => {
    const note = best!.entries[0].note ?? "";
    expect(note).toMatch(/^Peak still open — /);
    expect(note).toContain("7 Oct 2026");
    expect(note).toContain("Tiakola, Rema");
    expect(note).toContain("week 40");
  });

  it("moves entries only: France was already his and No. 30 is not a No. 1", () => {
    // 161 at the French read; 162 since the Nigerian entry of 18 Dec 2026; 169 with the rows of the Board research of 23 Dec 2026 (docs/sweeps/board-research-2026-12-23.md).
    expect(rema.chartPublished).toEqual({ entries: 169, territories: 56, no1s: 19 });
    expect(chartEntries(rema)).toBe(169);
    expect(chartTerritories(rema)).toBe(56);
    expect(chartNo1s(rema)).toBe(19);
    const withoutBest = rema.charts.filter((r) => r !== best);
    expect(new Set(withoutBest.flatMap((r) => r.entries.map((e) => e.c))).has("FR")).toBe(true);
  });

  it("is his third-best French single, behind Calm Down and Toxic", () => {
    const fr = rema.charts
      .filter((r) => r.kind === "Singles")
      .flatMap((r) => r.entries.filter((e) => e.c === "FR").map((e) => [r.title, e.peak] as const))
      .sort((a, b) => a[1] - b[1])
      .map(([t]) => t);
    expect(fr.slice(0, 3)).toEqual(["Calm Down", "Toxic", "Best"]);
  });

  it("adds no plaque and no /updates line (a chart row; the feed is Burna Boy only)", () => {
    expect(rema.releases.some((r) => r.title === "Best")).toBe(false);
    // Until 12 Dec 2026 this asked for no line naming Tiakola at all. Burna
    // Boy's own single with him, "Hello", is a feed line now, so the guard
    // names Rema's song: a line about "Best" with Rema or Tiakola in it.
    const aboutBest = (text: string) => /[“"]Best[”"]/.test(text) && /\b(rema|tiakola)\b/i.test(text);
    expect(updates.filter((u) => aboutBest(u.text))).toEqual([]);
    // Controls: the line this guard exists to stop is caught; the shipped
    // "Hello" line, which names Tiakola, is not.
    expect(aboutBest("Rema and Tiakola's “Best” enters France's Top Singles at No. 30")).toBe(true);
    const hello = updates.find((u) => u.href === "/music/hello");
    expect(hello?.text).toMatch(/Tiakola/);
    expect(aboutBest(hello!.text)).toBe(false);
  });

  it("dates both chart-printing pages to the read, without moving verifiedOn", () => {
    // 16 Dec 2026: his Russian row ("Calm Down", 16) names TopHit's radio chart,
    // so his pages were edited again, with no read behind it. The Board research of 23 Dec 2026 edited them last.
    expect(AFROBEATS_EDITED_ON.rema).toBe("2026-12-23");
    // The 7 Oct chart edit stamped both pages 2026-10-07 and left verifiedOn at
    // 2026-09-25. Paul's hand read of RiSA on 11 Nov 2026 ("Baby (Is It A
    // Crime)" 🇿🇦 Gold) moved verifiedOn past the edit, so the pages take that
    // read's day now. ARIA's year-to-date list, read 15 Nov 2026 ("Secondhand"
    // 🇦🇺 Gold, AFROBEATS_VERIFIED_ON_29), moved it on again, and RMNZ's
    // register, read 18 Nov 2026 ("Calm Down" 🇳🇿 5× Platinum,
    // AFROBEATS_VERIFIED_ON_30), once more; and Audiogest's emailed reply to a
    // fan, relayed by Paul on 23 Nov 2026 ("Soundgasm" 🇵🇹 Gold,
    // AFROBEATS_VERIFIED_ON_33), again; and IFPI Danmark's register, read 25
    // Nov 2026 ("Calm Down" 🇩🇰 2× Platinum, AFROBEATS_VERIFIED_ON_34); and
    // CFC's list for Central America, read 17 Dec 2026 ("Bubalu" Platinum,
    // AFROBEATS_VERIFIED_ON_39), past the 16 Dec edit too; and AFP's November 2026
    // card, read 29 Dec 2026 ("Charm" 🇵🇹 Gold, AFROBEATS_VERIFIED_ON_43).
    expect(chartPageStamp({ slug: "rema", verifiedOn: "2026-09-25" })).toBe("2026-12-23");
    expect(rema.verifiedOn).toBe("2026-12-29");
    // The TurnTable refresh of 18 Dec 2026 (his "Best" NG No. 80) dated it past that, and the Board research of 23 Dec 2026 again;
    // AFP's November 2026 card, read 29 Dec 2026, moved verifiedOn past the edit, so the pages take that read's day.
    expect(chartPageStamp(rema)).toBe("2026-12-29");
  });

  it("negative control: the lines that shipped before the read are gone", () => {
    // The literal strings on origin/main at 5f3cca84 (7 Oct 2026).
    expect(read("app/data/afrobeats.ts")).not.toContain("chartPublished: { entries: 160, territories: 55, no1s: 17 },");
    expect(read("app/lib/searchIndex.ts")).not.toContain(
      "Every Rema official chart entry and peak — 160 entries and 17 No. 1 placements, country by country.",
    );
    // The corrected line left the search with Rema's chart page, which moved
    // to FaveIQ on launch day (S2); the figure it printed lives in the data.
  });
});
