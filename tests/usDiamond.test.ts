import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { afrobeatsArtists, artistBySlug, diamondCountriesOf, plaqueLabel, tierCount, topAward, type AfroArtist } from "../app/data/afrobeats";
import { allItems, certHistory, tierOf } from "../app/data/certifications";
import { CERT_PROGRAMS, thresholdFor } from "../app/data/certThresholds";
import { artistBySlug as comparable, comparableArtists, priceArtist, unitsForCert, type ComparableCert } from "../app/lib/certUnits";
import { priceCountry } from "../app/lib/certCountry";
import { awardLabel, awardRank, platinumsWord } from "../app/lib/awardName";
import { CERT_HEADER, certificationRows } from "../app/lib/dataDownloads";
import { artistFeed } from "../app/lib/boardFeeds/artist";
import { boardFeed } from "../app/lib/boardFeeds/board";
import { compareView } from "../app/lib/boardFeeds/compare";
import { GET as afrobeatsApi } from "../app/api/v1/afrobeats/route";
import { GET as certificationsApi } from "../app/api/v1/certifications/route";

/**
 * Paul, 16 Dec 2026: a US award of 10× Platinum or more is a Diamond, and is
 * printed with RIAA's count — "Diamond (11× Platinum)". Four plaques, read in
 * RIAA's own database:
 *   tab default-award, se=one+dance  default_455530  DRAKE | ONE DANCE (FEAT.
 *                 WIZKID & KYLA) | YOUNG MONEY / CASH MONEY / REPUBLIC RECORDS |
 *                 SINGLE | October 23, 2026 | badge alt "badge DI level 15"
 *   tab default-award, se=tems       default_451587  FUTURE | WAIT FOR U (FEAT.
 *                 DRAKE & TEMS) | July 16, 2026 | badge alt "badge DI level 11"
 *   Latin tab     "Santa" at 16X PLATINO, "Dai Dai" at 19X PLATINO (award
 *                 454813, October 6, 2026, badge title "1X Diamante")
 *
 * How it got here: a plain Diamond until 21 Oct 2026 (10 Sep ruling), then the
 * bare count ("then which means our ruling is wrong, it should be x11 plat";
 * 15× for "One Dance" on 23 Oct), and since 16 Dec both. The plaque is priced
 * at the count by RIAA's rule, N × Platinum, so the change moved no unit.
 */

/** RIAA's own Platinum single, and its Latin programme's Platino. */
const RIAA_PLATINUM = 1_000_000;
const RIAA_PLATINO = 60_000;
/** [artist, title, RIAA's count, programme, Platinum unit, the words printed] */
const RECORDS = [
  ["wizkid", "One Dance", 15, undefined, RIAA_PLATINUM, "Diamond (15× Platinum)"],
  ["tems", "Wait For U", 11, undefined, RIAA_PLATINUM, "Diamond (11× Platinum)"],
  ["ayra-starr", "Santa", 16, "RIAA Latin", RIAA_PLATINO, "Diamante (16× Platino)"],
  ["burna-boy", "Dai Dai", 19, "RIAA Latin", RIAA_PLATINO, "Diamante (19× Platino)"],
] as const;

type Rows = { releases: AfroArtist["releases"] };
const certs = comparableArtists.flatMap((a) => a.releases.flatMap((r) => r.certs.map((c) => ({ artist: a.slug, title: r.title, format: r.format, cert: c }))));
const usOf = (slug: string, title: string) => comparable(slug)!.releases.find((r) => r.title === title)?.certs.find((c) => c.c === "US");
const boardUsOf = (a: Rows, title: string) => a.releases.find((r) => r.title === title)?.certs.find((c) => c.c === "US");

/** An artist's rows with the US plaque on `title` swapped for `us`. */
const withUs = (a: AfroArtist, title: string, us: { level: "Diamond" | "Platinum"; x?: number; platinums?: number }): AfroArtist => ({
  ...a,
  releases: a.releases.map((r) => (r.title === title ? { ...r, certs: r.certs.map((c) => (c.c === "US" ? { c: "US", ...us } : c)) } : r)),
});

/** The artist's hook, computed by its own getter over other rows. */
const hookOver = (a: AfroArtist, rows: Rows) => {
  const get = Object.getOwnPropertyDescriptor(a, "hook")?.get;
  expect(get, `${a.slug}'s hook is read from the data, not typed`).toBeTypeOf("function");
  return get!.call(rows) as string;
};

describe("a US award of 10× Platinum or more is a Diamond with RIAA's count", () => {
  it("holds the four rows RIAA prints, at the count it prints", () => {
    for (const [slug, title, count, body] of RECORDS)
      expect(usOf(slug, title), `${slug} — ${title}`).toEqual({ c: "US", level: "Diamond", platinums: count, ...(body ? { body } : {}) });
  });

  it("and no other row on the board files one of those recordings' US plaque differently", () => {
    for (const [, title, count] of RECORDS)
      for (const row of certs.filter((x) => x.title === title && x.cert.c === "US"))
        expect(row.cert, `${row.artist} — ${title}`).toMatchObject({ level: "Diamond", platinums: count });
  });

  it("is the whole list: every US Diamond has its count, and no US Platinum is left at 10× or more", () => {
    const us = certs.filter((x) => x.cert.c === "US");
    expect(us.filter((x) => x.cert.level === "Diamond").map((x) => x.title).sort()).toEqual(RECORDS.map(([, t]) => t).sort());
    const stray = (rows: { cert: ComparableCert }[]) => rows.filter((x) => x.cert.level === "Platinum" && (x.cert.x ?? 1) >= 10);
    expect(stray(us)).toEqual([]);
    // Negative control: the two rows as the site served them until 16 Dec 2026.
    expect(stray([{ cert: { c: "US", level: "Platinum", x: 15 } }, { cert: { c: "US", level: "Platinum", x: 11 } }])).toHaveLength(2);
  });

  it("the count belongs to the RIAA's two programmes: 10 or more, on a Diamond, never beside a multiple", () => {
    const counted = certs.filter((x) => x.cert.platinums !== undefined);
    expect(counted).toHaveLength(RECORDS.length);
    for (const { cert, title } of counted) {
      expect(cert.c, title).toBe("US");
      expect(cert.level, title).toBe("Diamond");
      expect(cert.platinums, title).toBeGreaterThanOrEqual(10);
      expect(cert.x, title).toBeUndefined();
      expect([undefined, "RIAA Latin"], title).toContain(cert.body);
    }
    // A body with no Diamond of its own keeps its multiple: New Zealand's 11×,
    // Australia's 17× on the same "One Dance", South Africa's 19×.
    const abroad = certs.filter((x) => x.cert.c !== "US" && x.cert.level === "Platinum" && (x.cert.x ?? 1) >= 10).map((x) => `${x.title} ${x.cert.c} ${awardLabel(x.cert)}`);
    expect(abroad).toEqual(expect.arrayContaining(["One Dance NZ 11× Platinum", "One Dance AU 17× Platinum", "All Eyes on Me ZA 19× Platinum"]));
  });

  it("is in his certification log at the same count, its 2× and 6× steps unchanged", () => {
    const steps = certHistory.filter((e) => e.title === "Dai Dai" && e.country === "US");
    expect(steps.map((e) => awardLabel(e))).toEqual(["2× Platino", "6× Platino", "Diamante (19× Platino)"]);
  });
});

describe("the words", () => {
  it("names the Diamond, then the count in brackets, in the programme's own words", () => {
    for (const [slug, title, , , , words] of RECORDS) expect(awardLabel(usOf(slug, title)!), title).toBe(words);
    expect(awardLabel({ level: "Diamond" })).toBe("Diamond");
    expect(awardLabel({ level: "Diamond", x: 2 })).toBe("2× Diamond");
    expect(platinumsWord({})).toBe("");
    // The Latin programme's marker still follows: "Diamante (16× Platino) · Latin".
    expect(plaqueLabel(boardUsOf(artistBySlug("ayra-starr")!, "Santa")!)).toBe("Diamante (16× Platino) · Latin");
  });

  it("ranks with any other single Diamond, above every Platinum, below a 2× Diamond", () => {
    for (const [slug, title] of RECORDS) {
      const rank = awardRank(usOf(slug, title)!);
      expect(rank, title).toBe(awardRank({ level: "Diamond" }));
      expect(rank, title).toBeGreaterThan(awardRank({ level: "Platinum", x: 19 }));
      expect(rank, title).toBeLessThan(awardRank({ level: "Diamond", x: 2 }));
    }
    // RIAA's own band: its Latin level 24 reads "2X Diamante".
    expect(awardRank({ level: "Diamond", platinums: 24 })).toBe(awardRank({ level: "Diamond", x: 2 }));
  });

  it("counts as a Diamond, not a Platinum", () => {
    expect(tierCount(artistBySlug("tems")!, "Diamond")).toBe(1);
    expect(plaqueLabel(topAward(artistBySlug("tems")!)!)).toBe("Diamond (11× Platinum)");
    expect(plaqueLabel(topAward(artistBySlug("wizkid")!)!)).toBe("Diamond (15× Platinum)");
    expect(allItems.flatMap((r) => r.certs).filter((c) => tierOf(c.level) === "diamond" && c.c === "US")).toHaveLength(1);
  });
});

describe("the units are the count's, so none moved", () => {
  it("is worth N × RIAA's Platinum, past its Diamond by (N − 10)", () => {
    expect(thresholdFor("US", "single", "Platinum")).toBe(RIAA_PLATINUM);
    expect(thresholdFor("US", "single", "Diamond")).toBe(10 * RIAA_PLATINUM);
    expect(CERT_PROGRAMS["RIAA Latin"].single.platinum).toBe(RIAA_PLATINO);
    expect(CERT_PROGRAMS["RIAA Latin"].single.diamond).toBe(10 * RIAA_PLATINO);
    for (const [slug, title, count, body, platinum] of RECORDS) {
      const units = unitsForCert(usOf(slug, title)!, "single").units!;
      expect(units, title).toBe(count * platinum);
      expect(units - unitsForCert({ c: "US", level: "Diamond", body }, "single").units!, title).toBe((count - 10) * platinum);
    }
  });

  it("prices every artist and the US board exactly as the bare count did", () => {
    for (const [slug, title, count, body, platinum] of RECORDS) {
      const now = usOf(slug, title)!;
      const was: ComparableCert = { c: "US", level: "Platinum", x: count, ...(body ? { body } : {}) };
      expect(unitsForCert(now, "single"), title).toEqual(unitsForCert(was, "single"));
      const a = comparable(slug)!;
      const before = { ...a, releases: a.releases.map((r) => (r.title === title ? { ...r, certs: r.certs.map((c) => (c.c === "US" ? was : c)) } : r)) };
      for (const includeFeatures of [true, false])
        for (const includeNigeria of [true, false])
          expect(priceArtist(a, { includeFeatures, includeNigeria }).total, slug).toBe(priceArtist(before, { includeFeatures, includeNigeria }).total);
      // Negative control: a Diamond without its count is short by (N − 10).
      const bare = { ...a, releases: a.releases.map((r) => (r.title === title ? { ...r, certs: r.certs.map((c) => (c.c === "US" ? { c: "US", level: "Diamond" as const, ...(body ? { body } : {}) } : c)) } : r)) };
      const opts = { includeFeatures: true, includeNigeria: true };
      expect(priceArtist(a, opts).total - priceArtist(bare, opts).total, slug).toBe((count - 10) * platinum);
    }
  });
});

describe("every surface that prints the award carries the count", () => {
  const strip = (v: unknown): unknown[] => (Array.isArray(v) ? v.flatMap(strip) : v && typeof v === "object" ? [v, ...Object.values(v).flatMap(strip)] : []);
  const plaques = (body: unknown) => strip(body).filter((o) => (o as { platinums?: number }).platinums) as { platinums: number; level: string; label?: string }[];

  it("the Board's feeds: each artist's page, the board's top award, the US page", () => {
    for (const [slug, title, count, , , words] of RECORDS) {
      const found = plaques(artistFeed(slug));
      expect(found.length, title).toBeGreaterThan(0);
      for (const p of found) expect(p, title).toMatchObject({ platinums: count, level: "Diamond", label: expect.stringContaining(words) });
    }
    const board = JSON.stringify(boardFeed());
    expect(board).toContain("Diamond (11× Platinum)");
    expect(board).toContain("Diamond (15× Platinum)");
    expect(board).not.toMatch(/"1[15]× Platinum"/);
    const us = plaques(compareView({ mode: "country", country: "united-states" }, { path: "/compare/in/united-states", leaf: "US" }));
    expect([...new Set(us.map((p) => p.platinums))].sort()).toEqual([11, 15, 16, 19]);
  });

  it("the US line of /compare, and the country board's chip", () => {
    for (const [slug, title, count, body] of RECORDS) {
      const line = priceArtist(comparable(slug)!, { includeFeatures: true, includeNigeria: true }).byCountry.find((l) => l.country === "US" && (l.program ?? undefined) === body)!;
      expect(line.top, title).toMatchObject({ title, level: "Diamond", platinums: count });
      const program = priceCountry("US", { includeFeatures: true, includeNigeria: true }).programs.find((p) => (p.program ?? undefined) === body)!;
      expect(program.lines.find((l) => l.artist.slug === slug)!.top, title).toMatchObject({ title, platinums: count });
    }
  });

  it("the open data: both JSON routes and the CSV, in its own last column", async () => {
    const json = async (res: Response) => JSON.stringify(await res.json());
    const board = await json(afrobeatsApi());
    for (const [slug, , count] of RECORDS) if (slug !== "burna-boy") expect(board, slug).toContain(`"level":"Diamond","multiplier":1,"platinums":${count}`);
    expect(await json(certificationsApi())).toContain('"level":"Diamond","multiplier":1,"platinums":19');
    expect(CERT_HEADER.at(-1)).toBe("platinum_count");
    const col = (row: unknown[], name: (typeof CERT_HEADER)[number]) => row[CERT_HEADER.indexOf(name)];
    const counted = certificationRows.filter((r) => col(r, "platinum_count") !== null);
    expect(counted.map((r) => [col(r, "release"), col(r, "platinum_count"), col(r, "level"), col(r, "certified_units")]).sort()).toEqual(
      RECORDS.map(([, title, count, , platinum]) => [title, count, "Diamond", count * platinum]).sort(),
    );
  });
});

describe("Wizkid's hook counts One Dance's Diamonds from the row", () => {
  const wizkid = artistBySlug("wizkid")!;

  it("reads the count the row holds: the US, Canada, Germany, France and Brazil", () => {
    const row = wizkid.releases.find((r) => r.title === "One Dance")!;
    expect([...new Set(row.certs.filter((c) => c.level === "Diamond").map((c) => c.c))].sort()).toEqual(["BR", "CA", "DE", "FR", "US"]);
    expect(diamondCountriesOf(wizkid, "One Dance")).toBe("five countries");
    expect(wizkid.hook).toBe("“One Dance” is Diamond in five countries — the deepest certification count on this board after Burna Boy.");
  });

  it("negative control: the same getter over the bare 15× gives the four served until 16 Dec 2026", () => {
    expect(hookOver(wizkid, withUs(wizkid, "One Dance", { level: "Platinum", x: 15 }))).toBe(
      "“One Dance” is Diamond in four countries — the deepest certification count on this board after Burna Boy.",
    );
  });

  it("one country reads singular", () => {
    const one = { releases: [{ title: "X", kind: "Lead singles" as const, certs: [{ c: "FR", level: "Diamond" as const }] }] };
    expect(diamondCountriesOf(one, "X")).toBe("one country");
  });
});

describe("Tems' hook reads her US award from the row", () => {
  const tems = artistBySlug("tems")!;
  /** Past RIAA's 10,000,000-unit Diamond: what "one of only two" claims. */
  const past10m = () =>
    comparableArtists
      .filter((a) => a.releases.some((r) => r.certs.some((c) => c.c === "US" && (unitsForCert(c, r.format).units ?? 0) > 10 * RIAA_PLATINUM)))
      .map((a) => a.slug)
      .sort();

  it("says Diamond (11× Platinum)", () => {
    expect(tems.hook).toBe("Holds a US Diamond (11× Platinum) for “Wait For U” — one of only two US certifications on this board past 10,000,000 units.");
  });

  it("negative control: the same getter over other rows prints those rows' award", () => {
    expect(hookOver(tems, withUs(tems, "Wait For U", { level: "Diamond", platinums: 12 }))).toContain("Holds a US Diamond (12× Platinum) for “Wait For U”");
    expect(hookOver(tems, withUs(tems, "Wait For U", { level: "Platinum", x: 9 }))).toContain("Holds a US 9× Platinum for “Wait For U”");
  });

  it("'one of only two': two US certifications on the whole board, Burna Boy included, are past 10,000,000 units", () => {
    expect(past10m()).toEqual(["tems", "wizkid"]);
    // Counted by record too: one artist could hold two.
    expect(certs.filter((x) => x.cert.c === "US" && (unitsForCert(x.cert, x.format).units ?? 0) > 10 * RIAA_PLATINUM).map((x) => x.title).sort()).toEqual(["One Dance", "Wait For U"]);
  });
});

describe("the longest pill on the phone's ledger", () => {
  it("may take a second line under 340px, where its column is narrower than it is", () => {
    // "Diamante (19× Platino) Latin" is 240px; at 320 the column is 210, and
    // the page was 332 wide until this rule (read on the preview, 16 Dec 2026).
    const css = readFileSync(join(process.cwd(), "app/components/mobileCerts.module.css"), "utf8");
    expect(css).toMatch(/@media \(max-width: 339px\) \{\s*\.badges \.badge \{ white-space: normal; \}\s*\}/);
  });
});

describe("the ruling is written where the rows are", () => {
  it("the data file states the rule that holds, and none it replaced", () => {
    const src = readFileSync(join(process.cwd(), "app/data/afrobeats.ts"), "utf8");
    expect(src).toContain("A US AWARD OF 10× PLATINUM OR MORE IS A DIAMOND, PRINTED WITH RIAA'S COUNT (Paul, 16 Dec 2026).");
    expect(src).toContain("23 Oct 2026: RIAA certified \"One Dance\" 15X PLATINUM — row default_455530");
    // Negative controls: the two rulings before it, as the file carried them.
    expect(src).not.toContain("SETTLED (Paul, 10 Sep 2026): THESE STAY DIAMOND.");
    expect(src).not.toContain("US \"ONE DANCE\" AND \"WAIT FOR U\" CARRY RIAA'S PRINTED N× PLATINUM LEVEL (Paul, 21 Oct 2026).");
  });
});
