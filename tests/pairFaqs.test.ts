import { describe, expect, it } from "vitest";
import { AFROBEATS_LAST_CHART_SWEEP } from "../app/data/afrobeats";
import { streamsAnchors } from "../app/data/careerStreamsAnchors";
import { boardArtists, longDay, withoutBillboard } from "../app/lib/boardFeeds/shared";
import { artistFeed } from "../app/lib/boardFeeds/artist";
import { boardIndex } from "../app/lib/boardFeeds/board";
import { chartsFeed } from "../app/lib/boardFeeds/charts";
import { rereadClause } from "../app/lib/boardCadence";
import { comparableArtists } from "../app/lib/certUnits";
import { allPairs, canonicalPair, pairSlug } from "../app/lib/comparePairs";
import { biggerAnswer, biggerCopy, certsAnswer, measuresOf, pairLeader, pairSideOf, pairWords, type PairSide, type PairWords } from "../app/lib/pairFaqs";
import { BOARD_DESCRIPTION_MAX, TITLE_MAX } from "../app/lib/searchSnippets";

/**
 * "Who is bigger, Rema or Asake?" and "Who has more certifications?": a
 * comparison's two answers, and the title and description that promise the first
 * (23 Dec 2026). The wording is held on made-up artists, so no award or stream
 * can break it; the rules are held on every comparison there is, with
 * Billboard's rows and without them. That an answer agrees with its own page's
 * table is held in compareFeeds.test.tsx, which draws every page.
 */

const n = (x: number) => x.toLocaleString("en-US");

type Made = Partial<Omit<PairSide, "outside" | "nigeria">> & {
  outside?: Partial<PairSide["outside"]>;
  nigeria?: Partial<PairSide["nigeria"]>;
};
/** An artist with one of everything outside Nigeria, and whatever is given. */
const made = (name: string, { outside, nigeria, ...rest }: Made = {}): PairSide => {
  const out = { total: 1, home: null, units: 10_000, ...outside };
  const ng = { certs: 0, units: 0, ...nigeria };
  return {
    name,
    certs: out.total + ng.certs,
    outside: out,
    nigeria: ng,
    no1s: 1,
    chartEntries: 1,
    awardWins: null,
    streams: null,
    registersReadOn: "2026-10-02",
    ...rest,
  };
};
const APART = { includeNigeria: false, a: 0, b: 0 };
/** How every answer ends: the day of the board's last chart sweep. */
const CHARTS_READ = `chart peaks last re-read in the board's chart sweep of ${longDay(AFROBEATS_LAST_CHART_SWEEP)}.`;
/** The answer without the days its figures were read, which every one ends on. */
const bigger = (a: PairSide, b: PairSide, totals = APART) => biggerAnswer(a, b, totals).replace(/ Registers read .+$/, "");
const copy = (a: PairSide, b: PairSide) => biggerCopy(a, b, measuresOf(a, b));

// 21 December 2026's figures, the example the wording was agreed on.
const REMA = made("Rema", { outside: { total: 51, units: 14_970_451 }, nigeria: { certs: 38, units: 4_325_000 }, no1s: 17, chartEntries: 162, awardWins: 32, streams: { total: 7_133_690_083, readOn: "2026-12-20", by: "ChartMasters" } });
const ASAKE = made("Asake", { outside: { total: 9, units: 1_675_000 }, nigeria: { certs: 73, units: 13_725_000 }, no1s: 24, chartEntries: 139, awardWins: 10, streams: { total: 4_887_000_000, readOn: "2026-12-20", by: "ChartMasters" } });

describe("the agreed wording", () => {
  const read = `Registers read 2 October 2026${rereadClause(["2026-10-02"]).replace(/\u00a0/g, " ")}; ${CHARTS_READ}`;

  it("who is bigger", () => {
    expect(biggerAnswer(REMA, ASAKE, APART)).toBe(
      "Rema leads Asake on 5 of the 6 measures FaveIQ's Afrobeats Board holds for both: certifications (89 to 82), certified units outside Nigeria (at least 14,970,451 to 1,675,000), " +
        "official chart entries (162 to 139), award wins (32 to 10) and Spotify streams (7.13 billion to 4.88 billion, read 20 December 2026). Asake leads on No. 1s on official charts (24 to 17). " +
        `In Nigeria, counted on its own line, Asake leads: at least 13,725,000 certified units to 4,325,000. ${read}`,
    );
  });

  it("who has more certifications", () => {
    expect(certsAnswer(REMA, ASAKE)).toBe("Rema, with 89 to Asake's 82, counting one per title per country at its current level. Outside Nigeria Rema leads 51 to 9; in Nigeria Asake leads 73 to 38.");
  });

  it("the title and the description", () => {
    expect(copy(REMA, ASAKE)).toEqual({
      title: "Rema vs Asake: Who Is Bigger? Rema Leads 5 of 6 Measures",
      description: "Rema leads Asake on 5 of 6 measures: 89 certifications to 82, 162 chart entries to 139, 32 awards to 10. Asake leads on No. 1s, 24 to 17.",
    });
  });

  it("reads the same with the two names the other way round", () => {
    expect(biggerAnswer(ASAKE, REMA, APART)).toBe(biggerAnswer(REMA, ASAKE, APART));
    expect(certsAnswer(ASAKE, REMA)).toBe(certsAnswer(REMA, ASAKE));
    expect(copy(ASAKE, REMA)).toEqual({ title: "Asake vs Rema: Who Is Bigger? Rema Leads 5 of 6 Measures", description: copy(REMA, ASAKE).description });
  });
});

describe("who leads: ahead by two measures, the level ones counted against", () => {
  const measures = (leads: string) => [...leads].map((w, i) => ({ id: (["certs", "units", "no1s", "entries", "awards", "streams"] as const)[i], a: w === "a" ? 2 : 1, b: w === "b" ? 2 : 1, figures: "", fact: null }));
  it.each([
    ["aaaaaa", "a", 6],
    ["aaaabb", "a", 4],
    ["aaaa==", "a", 4],
    ["bbbbba", "b", 5],
    ["aaab", "a", 3],
    ["aaa=", "a", 3],
    ["aa", "a", 2],
    ["aaabb=", null, 0],
    ["aaabbb", null, 0],
    ["aaab==", null, 0],
    ["aab=", null, 0],
    ["aabb", null, 0],
    ["aab", null, 0],
    ["a=", null, 0],
    ["====", null, 0],
  ])("%s", (leads, side, by) => {
    expect(pairLeader("A", "B", measures(leads))).toEqual(side && { side, leads: by, of: leads.length });
  });
});

describe("the odd cases", () => {
  it("no leader: what each leads on, and what is level", () => {
    const a = made("Davido", { outside: { total: 31, units: 5_125_000 }, nigeria: { certs: 61, units: 6_675_000 }, no1s: 17, chartEntries: 146, awardWins: 48, streams: { total: 4_429_000_000, readOn: "2026-12-17", by: "ChartMasters" } });
    expect(bigger(a, { ...REMA, no1s: 17 })).toBe(
      "It depends on what you count. Of the 6 measures FaveIQ's Afrobeats Board holds for both, Rema leads on 3: certified units outside Nigeria (at least 14,970,451 to 5,125,000), " +
        "official chart entries (162 to 146) and Spotify streams (7.13 billion to 4.42 billion, read 17 and 20 December 2026). Davido leads on 2: certifications (92 to 89) and award wins (48 to 32). " +
        "They are level on No. 1s on official charts (17 each). In Nigeria, counted on its own line, Davido leads: at least 6,675,000 certified units to 4,325,000.",
    );
    expect(copy(a, REMA)).toEqual({
      title: "Davido vs Rema: Who Is Bigger? Plaques, Charts & Awards",
      description: "Davido or Rema? It depends on the measure: Rema leads on units outside Nigeria, chart entries and streams; Davido on certifications and awards.",
    });
  });

  it("every measure level, or all but one: the answer and the description say so", () => {
    const [a, b] = [made("ODUMODUBLVCK"), made("Adekunle Gold")];
    expect(bigger(a, b)).toBe(
      "They are level on all 4 measures FaveIQ's Afrobeats Board holds for both: certifications (1 each), certified units outside Nigeria (at least 10,000 each), No. 1s on official charts (1 each) and official chart entries (1 each).",
    );
    expect(copy(a, b)).toEqual({ title: "ODUMODUBLVCK vs Adekunle Gold: Who Is Bigger?", description: "ODUMODUBLVCK or Adekunle Gold? They are level on all 4 measures." });
    const one = made("Adekunle Gold", { no1s: 2 });
    expect(bigger(a, one)).toContain("Adekunle Gold leads on 1: No. 1s on official charts (2 to 1). They are level on certifications (1 each), certified units");
    expect(copy(a, one).description).toBe("ODUMODUBLVCK or Adekunle Gold? It depends on the measure: Adekunle Gold leads on No. 1s (2 to 1). They are level on the other 3.");
  });

  it("a level measure beside a leader is said, in the answer and the description", () => {
    const [a, b] = [made("Tems", { outside: { total: 80, units: 9 }, chartEntries: 138, no1s: 7 }), made("BNXN", { outside: { total: 67, units: 8 }, chartEntries: 111, no1s: 7 })];
    expect(bigger(a, b)).toContain("Tems leads BNXN on 3 of the 4 measures FaveIQ's Afrobeats Board holds for both: ");
    expect(bigger(a, b)).toContain(" They are level on No. 1s on official charts (7 each).");
    expect(copy(a, b).description).toBe("Tems leads BNXN on 3 of 4 measures: 80 certifications to 67, 138 chart entries to 111. They are level on No. 1s.");
  });

  it("a measure neither has anything in is left out, and the title doesn't name it", () => {
    const [a, b] = [made("Oxlade", { outside: { total: 15, units: 9 }, no1s: 0, chartEntries: 32 }), made("Tiwa Savage", { outside: { total: 12, units: 8 }, no1s: 0, chartEntries: 35 })];
    expect(bigger(a, b)).toContain("Of the 3 measures ");
    expect(`${bigger(a, b)} ${JSON.stringify(copy(a, b))}`).not.toMatch(/No\. 1|award/i);
    expect(copy(a, b).title).toBe("Oxlade vs Tiwa Savage: Who Is Bigger? Charts & Plaques");
    // Short names leave room for one more word, and still it isn't there.
    const [x, y] = [made("Rema", { no1s: 0, chartEntries: 2 }), made("Tems", { no1s: 0, outside: { units: 20_000 } })];
    expect(copy(x, y).title).toBe("Rema vs Tems: Who Is Bigger? Charts & Plaques");
    expect(copy(x, { ...y, no1s: 1 }).title).toBe("Rema vs Tems: Who Is Bigger? Plaques, Charts & No. 1s");
  });

  it("one artist with none of something the other has", () => {
    const [a, b] = [made("Wizkid", { no1s: 25 }), made("Oxlade", { no1s: 0, outside: { total: 0, units: 0 }, nigeria: { certs: 1, units: 25_000 } })];
    expect(bigger(a, b)).toContain("certified units outside Nigeria (at least 10,000 to none)");
    expect(bigger(a, b)).toContain("No. 1s on official charts (25 to none)");
    // One who holds only awards with no published level has "0" units that can be counted, not none.
    expect(bigger(a, { ...b, outside: { total: 2, home: null, units: 0 } })).toContain("certified units outside Nigeria (at least 10,000 to 0)");
  });

  it("award wins and streams only where the Board holds them for both", () => {
    const streams = { total: 2e9, readOn: "2026-12-17", by: "ChartMasters" as const };
    for (const only of [{ awardWins: 3 }, { streams }]) {
      const said = bigger(made("Rema", { ...only, chartEntries: 9 }), made("BNXN"));
      expect(said).not.toMatch(/award wins|Spotify/);
      expect(said).toContain("Of the 4 measures ");
    }
    // An awards page with no win on it is no win, and says so.
    expect(bigger(made("Rema", { awardWins: 3 }), made("Asake", { awardWins: 0 }))).toContain("award wins (3 to none)");
  });

  // ChartMasters counts every song an artist is credited on, kworb fewer, so one says nothing beside the other.
  it("streams only by the same count", () => {
    const by = (name: string, count: "ChartMasters" | "Kworb") => made(name, { chartEntries: 9, streams: { total: 2e9, readOn: "2026-12-20", by: count } });
    expect(bigger(by("Rema", "ChartMasters"), by("MOLIY", "Kworb"))).not.toContain("Spotify");
    for (const count of ["ChartMasters", "Kworb"] as const) expect(bigger(by("Rema", count), by("MOLIY", count))).toContain("Spotify streams (2.00 billion each");
  });

  it("two measures and one leader: each of the 2, not all 2", () => {
    const only = { outside: { total: 0, units: 0 }, no1s: 0 };
    const [a, b] = [made("Seyi Vibez", { ...only, nigeria: { certs: 9, units: 900_000 }, chartEntries: 9 }), made("Black Sherif", { ...only, nigeria: { certs: 2, units: 100_000 }, chartEntries: 2 })];
    expect(bigger(a, b)).toBe(
      "Seyi Vibez leads Black Sherif on each of the 2 measures FaveIQ's Afrobeats Board holds for both: certifications (9 to 2) and official chart entries (9 to 2). " +
        "In Nigeria, where all their certifications were awarded, Seyi Vibez leads: at least 900,000 certified units to 100,000.",
    );
    expect(copy(a, b).description).toBe("Seyi Vibez leads Black Sherif on each of the 2 measures: 9 certifications to 2, 9 chart entries to 2.");
    expect(certsAnswer(a, b)).toBe("Seyi Vibez, with 9 to Black Sherif's 2, counting one per title per country at its current level. All of them were awarded in Nigeria.");
  });

  it("Nigeria: apart, included in the page's own totals, or held by neither", () => {
    const [a, b] = [made("Davido", { nigeria: { certs: 6, units: 600_000 } }), made("Asake", { nigeria: { certs: 9, units: 900_000 } })];
    expect(bigger(a, b)).toMatch(/ In Nigeria, counted on its own line, Asake leads: at least 900,000 certified units to 600,000\.$/);
    // A page whose totals hold Nigeria can't say it is counted apart: it gives those totals.
    expect(bigger(a, b, { includeNigeria: true, a: 5_600_000, b: 2_900_000 })).toMatch(/ With Nigeria included, Davido leads: at least 5,600,000 certified units to 2,900,000\.$/);
    expect(bigger(a, { ...b, nigeria: a.nigeria })).toMatch(/ In Nigeria, counted on its own line, they are level: at least 600,000 certified units each\.$/);
    expect(bigger(a, made("MOLIY"))).toMatch(/Davido leads: at least 600,000 certified units to none\.$/);
    expect(bigger(made("MOLIY"), made("Amaarae"))).not.toContain("In Nigeria");
  });

  it("streams: rounded down, in full where they would round to the same words, and every day named", () => {
    const said = (x: number, y: number, on = ["2026-12-20", "2026-12-20"]) =>
      bigger(made("A", { streams: { total: x, readOn: on[0], by: "ChartMasters" } }), made("B", { streams: { total: y, readOn: on[1], by: "ChartMasters" } })).match(/Spotify streams \((.+?)\)/)![1];
    expect(said(4_889_999_999, 980_999_999)).toBe("4.88 billion to 980 million, read 20 December 2026");
    expect(said(4_461_000_000, 4_469_000_000)).toBe("4,469,000,000 to 4,461,000,000, read 20 December 2026");
    expect(said(2e9, 2e9)).toBe("2.00 billion each, read 20 December 2026");
    expect(said(2e9, 1e9, ["2026-12-20", "2026-12-17"])).toBe("2.00 billion to 1.00 billion, read 17 and 20 December 2026");
    expect(said(2e9, 1e9, ["2026-11-30", "2026-12-02"])).toBe("2.00 billion to 1.00 billion, read 30 November 2026 and 2 December 2026");
    // Two years, same month.
    expect(said(2e9, 1e9, ["2027-12-20", "2026-12-20"])).toBe("2.00 billion to 1.00 billion, read 20 December 2026 and 20 December 2027");
  });

  it("both artists' days where their registers were read on different ones", () => {
    const later = made("Tyla", { registersReadOn: "2026-11-02" });
    const said = biggerAnswer(made("Rema"), later, APART);
    expect(said).toContain("Registers read 2 October 2026 (Rema) and 2 November 2026 (Tyla)");
    expect(said.endsWith(`; ${CHARTS_READ}`)).toBe(true);
    // On one line on the page; inside an answer the date breaks where it likes.
    expect(said).not.toContain("\u00a0");
  });

  it("the day an artist's own chart rows were read, where they joined after the board's chart sweep", () => {
    const joined = (name: string) => made(name, { chartsReadOn: "2026-12-23" });
    const swept = CHARTS_READ.slice(0, -1);
    expect(biggerAnswer(made("Rema"), joined("MOLIY"), APART).endsWith(`; ${swept} (Rema) and read 23 December 2026 (MOLIY).`)).toBe(true);
    expect(biggerAnswer(joined("Mr Eazi"), made("Rema"), APART).endsWith(`; chart peaks read 23 December 2026 (Mr Eazi) and ${swept.replace("chart peaks ", "")} (Rema).`)).toBe(true);
    expect(biggerAnswer(joined("MOLIY"), joined("Amaarae"), APART).endsWith("; chart peaks read 23 December 2026.")).toBe(true);
  });

  describe("who has more certifications", () => {
    const rule = "counting one per title per country at its current level";
    const held = (name: string, outside: number, nigeria: number, home: PairSide["outside"]["home"] = null) => made(name, { outside: { total: outside, home }, nigeria: { certs: nigeria } });
    it.each([
      ["one artist ahead in both is named once", held("Wizkid", 93, 71), held("Davido", 31, 61), `Wizkid, with 164 to Davido's 92, ${rule}. Outside Nigeria Wizkid leads 93 to 31, and in Nigeria 71 to 61.`],
      ["level in one of them", held("Asake", 9, 73), held("Fireboy DML", 9, 28), `Asake, with 82 to Fireboy DML's 37, ${rule}. Outside Nigeria they are level on 9 each; in Nigeria Asake leads 73 to 28.`],
      ["level over all", held("Rema", 9, 1), held("Tems", 4, 6), `They are level on 10 each, ${rule}. Outside Nigeria Rema leads 9 to 4; in Nigeria Tems leads 6 to 1.`],
      ["none outside Nigeria for one", held("Tems", 72, 8), held("Seyi Vibez", 0, 102), `Seyi Vibez, with 102 to Tems' 80, ${rule}. Outside Nigeria Tems has 72 and Seyi Vibez none; in Nigeria Seyi Vibez leads 102 to 8.`],
      ["none in Nigeria for either", held("MOLIY", 3, 0), held("Amaarae", 2, 0), `MOLIY, with 3 to Amaarae's 2, ${rule}. All of them were awarded outside Nigeria.`],
      ["none at all for one", held("MOLIY", 3, 0), held("Amaarae", 0, 0), `MOLIY, with 3, ${rule}; Amaarae has none. All of them were awarded outside Nigeria.`],
      ["none at all for either", held("MOLIY", 0, 0), held("Amaarae", 0, 0), "Neither has one on the Afrobeats Board."],
      [
        "home certifications are counted within the figure beside them",
        held("Tyla", 79, 2, { country: "South Africa", total: 14 }),
        held("Rema", 51, 38),
        `Rema, with 89 to Tyla's 81, ${rule}. Outside Nigeria Tyla leads 79 to 51 (14 of Tyla's 79 are home certifications, from South Africa); in Nigeria Rema leads 38 to 2.`,
      ],
      [
        "two artists with home certifications, and none in Nigeria",
        held("Tyla", 5, 0, { country: "South Africa", total: 1 }),
        held("Tems", 4, 0, { country: "South Africa", total: 2 }),
        `Tyla, with 5 to Tems' 4, ${rule}. All of them were awarded outside Nigeria (1 of Tyla's 5 is a home certification, from South Africa; 2 of Tems' 4 are home certifications, from South Africa).`,
      ],
    ])("%s", (_, a, b, said) => {
      expect(certsAnswer(a, b)).toBe(said);
      expect(certsAnswer(b, a)).toBe(said);
    });
  });
});

describe("titles and descriptions fit, whoever joins", () => {
  // The two longest names of the five who join next, in every result two artists can have.
  const [X, Y] = ["ODUMODUBLVCK", "Adekunle Gold"];
  const results = (keys: number) => Array.from({ length: 3 ** keys }, (_, i) => [...i.toString(3).padStart(keys, "0")].map(Number));
  const big = [1_234, 98_765_432, 120, 1_345, 1_234, 98_765_432_109];
  const pairOf = (result: number[]): [PairSide, PairSide] => {
    // 0: the first leads, 1: the second does, 2: level.
    const [x, y] = [0, 1].map((side) => result.map((r, i) => (r === 2 || r === side ? big[i] : big[i] - 1)));
    const of = (name: string, f: number[]) =>
      made(name, { certs: f[0], outside: { total: 9, units: f[1] }, no1s: f[2], chartEntries: f[3], ...(f.length > 4 ? { awardWins: f[4], streams: { total: f[5], readOn: "2026-12-20", by: "ChartMasters" } } : {}) });
    return [of(X, x), of(Y, y)];
  };

  it.each([4, 6])("every result over %i measures", (keys) => {
    const wrong: string[] = [];
    for (const result of results(keys)) {
      const [a, b] = pairOf(result);
      const { title, description } = copy(a, b);
      const lead = pairLeader(a.name, b.name, measuresOf(a, b));
      const [top, other] = lead?.side === "b" ? [Y, X] : [X, Y];
      const opens = lead ? `${top} leads ${other} on ${lead.leads === lead.of ? `all ${lead.of}` : `${lead.leads} of ${lead.of}`} measures: ` : `${X} or ${Y}? `;
      // Beside a leader, what the other artist leads on. Without one, a reader told what one
      // artist leads on would take the rest for the other's: where it isn't, they are level.
      const [some, others] = [result.includes(0), result.includes(1)];
      const also = lead ? (some && others ? `${other} leads on ` : "") : some && others ? ` ${Y} ` : "They are level on ";
      const fits = title.length <= TITLE_MAX && description.length <= BOARD_DESCRIPTION_MAX;
      if (!fits || !title.startsWith(`${X} vs ${Y}: Who Is Bigger?`) || !description.startsWith(opens) || !description.includes(also) || / on [.,;]/.test(description)) wrong.push(`${title} | ${description}`);
    }
    expect(wrong).toEqual([]);
  });
});

// ── Every comparison there is ──────────────────────────────────────────────

type Any = any;
const PAIRS = allPairs().map(([x, y]) => {
  const [a, b] = canonicalPair(x, y);
  return { a, b, slug: pairSlug(a, b), words: pairWords(a, b) };
});
const ASKS = PAIRS.filter((p): p is typeof p & { words: PairWords } => p.words !== null);
const VERSIONS = [
  ["with Billboard's rows", "all"],
  ["without them", "withoutBillboard"],
] as const;
const read = (w: PairWords, v: "all" | "withoutBillboard") => ({ ...(v === "all" ? { title: w.title, description: w.description } : w.withoutBillboard), who: w.faqs[0].a[v], certs: w.faqs[1].a[v] });
/** "certifications (89 to 82)": a measure's two figures in the first answer, the leader's first. */
const figuresIn = (who: string, label: string) => who.match(new RegExp(`${label.replace(/[.]/g, "\\.")} \\(([^)]+)\\)`))?.[1];
const SIDES = new Map(comparableArtists.map((a) => [a.slug, pairSideOf(a)]));
const sidesOf = (a: { slug: string }, b: { slug: string }) => [SIDES.get(a.slug)!, SIDES.get(b.slug)!] as const;
const INDEX = boardIndex().data;
const PATHS = new Set([...INDEX.pages, ...INDEX.careerPages].map((p) => p.path));

describe("every comparison but Burna Boy's asks and answers", () => {
  it("his are read on this site and don't; every other one does", () => {
    const others = comparableArtists.length - 1;
    expect(ASKS).toHaveLength((others * (others - 1)) / 2);
    for (const { a, b, words } of PAIRS) expect(words === null, `${a.name} and ${b.name}`).toBe([a.slug, b.slug].includes("burna-boy"));
  });

  it.each(VERSIONS)("%s: the title promises what the answer holds, for the artist it names", (_, v) => {
    let named = 0;
    for (const { a, b, slug, words } of ASKS) {
      const { title, description, who } = read(words, v);
      const counted = who.match(/^(.+?) leads (.+?) on (?:(\d+) of the (\d+)|all (\d+)|each of the (\d+)) measures FaveIQ's Afrobeats Board holds for both: /);
      const [leads, of] = counted ? [Number(counted[3] ?? counted[5] ?? counted[6]), Number(counted[4] ?? counted[5] ?? counted[6])] : [0, 0];
      const inTitle = title.match(/\? (.+) Leads (\d+) of (\d+)(?: Measures)?$/);
      if (inTitle) {
        named += 1;
        expect([inTitle[1], Number(inTitle[2]), Number(inTitle[3])], slug).toEqual([counted?.[1], leads, of]);
      }
      if (counted) {
        expect([a.name, b.name], slug).toContain(counted[1]);
        // Two more than the other artist's leads and the level ones together.
        expect(leads - (of - leads), slug).toBeGreaterThanOrEqual(2);
        expect(description.startsWith(`${counted[1]} leads ${counted[2]} on ${leads === of ? `all ${of}` : `${leads} of ${of}`} measures: `), `${slug}: ${description}`).toBe(true);
      } else {
        expect(who.startsWith("It depends on what you count. "), slug).toBe(true);
        expect(description.startsWith(`${a.name} or ${b.name}? `), slug).toBe(true);
      }
      // What a title without a leader lists, the answer counts.
      for (const [word, label] of [["Awards", "award wins"], ["No. 1s", "No. 1s on official charts"], ["Plaques", "certifications"], ["Charts", "official chart entries"]])
        if (title.includes(word)) expect(figuresIn(who, label), `${slug}: ${word}`).toBeDefined();
    }
    expect(named).toBeGreaterThan(ASKS.length / 2);
  });

  it.each(VERSIONS)("%s: the measures add up, and each is given once", (_, v) => {
    for (const { a, b, slug, words } of ASKS) {
      const { who } = read(words, v);
      const labels = ["certifications", "certified units outside Nigeria", "No. 1s on official charts", "official chart entries", "award wins", "Spotify streams"];
      const given = labels.filter((l) => figuresIn(who, l) !== undefined);
      const of = Number(who.match(/(\d+) measures FaveIQ's/)![1]);
      expect(given, slug).toHaveLength(of);
      for (const l of given) expect(who.split(`${l} (`), `${slug}: ${l}`).toHaveLength(2);
      const bothHaveAwards = [a, b].every((x) => PATHS.has(`/afrobeats/${x.slug}/career/awards`));
      expect(figuresIn(who, "award wins") !== undefined, `${slug}: award wins`).toBe(bothHaveAwards);
      const bothHaveStreams = [a, b].every((x) => PATHS.has(`/afrobeats/${x.slug}/career/streaming`));
      const sameCount = Boolean(streamsAnchors[a.slug]) === Boolean(streamsAnchors[b.slug]);
      expect(figuresIn(who, "Spotify streams") !== undefined, `${slug}: Spotify streams`).toBe(bothHaveStreams && sameCount);
    }
  });

  it.each(VERSIONS)("%s: titles and descriptions fit, and no two of anything are alike", (_, v) => {
    const all = ASKS.map(({ words }) => read(words, v));
    for (const { title, description } of all) {
      expect(title.length, title).toBeLessThanOrEqual(TITLE_MAX);
      expect(description.length, description).toBeLessThanOrEqual(BOARD_DESCRIPTION_MAX);
    }
    for (const kind of ["title", "description", "who", "certs"] as const) expect(new Set(all.map((x) => x[kind])).size, kind).toBe(ASKS.length);
  });

  it.each(VERSIONS)("%s: plain words, FaveIQ named once, and a certified unit always a floor", (_, v) => {
    for (const { slug, words } of ASKS) {
      const { title, description, who, certs } = read(words, v);
      for (const said of [title, description, who, certs]) {
        expect(said, slug).not.toMatch(/\b(better|richer|winner|unofficial|fan-made|international|right now|burnaboystats|live board)\b/i);
        expect(said, slug).not.toMatch(/ {2}|undefined|null|NaN|\(\)|s's\b|, and and|\.\.|\u00a0/);
      }
      expect(who.split("FaveIQ"), slug).toHaveLength(2);
      expect(`${title} ${description} ${certs}`, slug).not.toContain("FaveIQ");
      // "(at least 14,970,451 to 1,675,000)", "leads: at least 13,725,000 certified units to 4,325,000".
      for (const said of [description, who]) expect(said, slug).not.toMatch(/units outside Nigeria(?:, | \()\d|(?:leads|level): \d/);
    }
  });

  it("a description names everything each artist leads on, or how many", () => {
    const names: Record<string, RegExp> = { certs: /certification/, units: /units outside Nigeria/, no1s: /No\. 1/, entries: /chart entr/, awards: /award/, streams: /streams/ };
    for (const { a, b, slug, words } of ASKS) {
      const measures = measuresOf(...sidesOf(a, b));
      const lead = pairLeader(a.name, b.name, measures);
      const { description } = words;
      const other = lead ? (lead.side === "a" ? b : a).name : null;
      const theirs = measures.filter((m) => (lead ? (lead.side === "a" ? m.b > m.a : m.a > m.b) : m.a !== m.b));
      if (!lead) expect(theirs.filter((m) => !names[m.id].test(description)), `${slug}: ${description}`).toEqual([]);
      else {
        // At least one of the leader's figures, then what the other artist leads on, all of it.
        expect(description, slug).toMatch(/ measures: \d/);
        const tail = description.split(` ${other} leads on `)[1] ?? "";
        expect(theirs.filter((m) => !names[m.id].test(tail)), `${slug}: ${description}`).toEqual([]);
      }
    }
  });
});

describe("the answers agree with the artists' own pages", () => {
  it("certifications, those outside Nigeria and in it add up to them, and award wins", () => {
    for (const a of comparableArtists.filter((x) => x.slug !== "burna-boy")) {
      const [side, own] = [SIDES.get(a.slug)!, artistFeed(a.slug)!.data as Any];
      expect(side.certs, a.name).toBe(side.outside.total + side.nigeria.certs);
      expect(JSON.stringify(own), a.name).toContain(`${side.certs} certifications`);
      if (own.careerCard ?? own.career?.careerCard) expect(side.awardWins, a.name).toBe((own.careerCard ?? own.career.careerCard).awardsWon);
    }
  });

  it("home certifications: the bracket counts within the figure beside it", () => {
    let seen = 0;
    for (const { a, b, slug, words } of ASKS) {
      const said = words.faqs[1].a.all;
      const brackets = [...said.matchAll(/(\d+) of (.+?)['’]s? (\d+) (?:is a|are) home certifications?, from (.+?)[;)]/g)];
      const home = [a, b].filter((x) => SIDES.get(x.slug)!.outside.home);
      expect(brackets.length, `${slug}: ${said}`).toBe(home.length);
      for (const [, part, name, whole] of brackets) {
        seen += 1;
        const x = home.find((h) => h.name.startsWith(name))!;
        const abroad = x.releases.flatMap((r) => r.certs).filter((c) => c.c !== "NG");
        expect(Number(whole), slug).toBe(abroad.length);
        expect(Number(part), slug).toBeLessThan(Number(whole));
        expect(Number(part), slug).toBe(abroad.filter((c) => c.c === "ZA").length);
        // It is the number the sentence has just given: "leads 79 to 51", "has 79".
        expect(said.slice(0, said.indexOf(" (")), slug).toMatch(new RegExp(`\\b(?:leads (?:\\d+ to )?|has |level on )${whole}\\b|\\bto ${whole}\\b`));
      }
    }
    expect(seen).toBeGreaterThan(10);
  });

  it("the days: the chart read each artist's own charts page names, and the artists' own register reads", () => {
    const readOf = new Map(
      comparableArtists.map((a) => {
        const [, how, day] = /(Last re-read in the board's chart sweep of|Read on) (\d{1,2} [A-Z][a-z]+ \d{4})\.$/.exec(chartsFeed(a.slug)!.data.sourceNote.all)!;
        return [a.slug, `${how === "Read on" ? "read" : how.replace("Last", "last")} ${day}`];
      }),
    );
    for (const { a, b, slug, words } of ASKS) {
      const who = words.faqs[0].a.all;
      const [x, y] = [readOf.get(a.slug)!, readOf.get(b.slug)!];
      expect(who.endsWith(`; chart peaks ${x === y ? x : `${x} (${a.name}) and ${y} (${b.name})`}.`), slug).toBe(true);
      expect(who, slug).toContain(`Registers read ${longDay(a.registersReadOn)}`);
    }
  });

  it("without Billboard's rows: only charts change, and never upwards", () => {
    for (const a of boardArtists.filter((x) => x.swept)) {
      const all = SIDES.get(a.slug)!;
      const off = pairSideOf(comparableArtists.find((x) => x.slug === a.slug)!, withoutBillboard(a));
      expect({ ...off, no1s: 0, chartEntries: 0 }, a.name).toEqual({ ...all, no1s: 0, chartEntries: 0 });
      expect(off.no1s, a.name).toBeLessThanOrEqual(all.no1s);
      expect(off.chartEntries, a.name).toBeLessThanOrEqual(all.chartEntries);
    }
    const OFF = new Map(boardArtists.filter((x) => x.swept).map((x) => [x.slug, pairSideOf(comparableArtists.find((c) => c.slug === x.slug)!, withoutBillboard(x)).chartEntries]));
    const entries = (x: number, y: number) => (x === y ? `${n(x)} each` : `${n(Math.max(x, y))} to ${n(Math.min(x, y))}`);
    let fewer = 0;
    for (const { a, b, slug, words } of ASKS) {
      const [all, off] = [words.faqs[0].a.all, words.faqs[0].a.withoutBillboard];
      const [x, y] = sidesOf(a, b);
      expect(figuresIn(all, "official chart entries"), slug).toBe(entries(x.chartEntries, y.chartEntries));
      expect(figuresIn(off, "official chart entries"), slug).toBe(entries(OFF.get(a.slug)!, OFF.get(b.slug)!));
      if (off !== all) fewer += 1;
    }
    expect(fewer).toBeGreaterThan(ASKS.length / 2);
  });

  it("each answer's links go to pages that exist, both artists' charts and then their awards", () => {
    for (const { slug, words } of ASKS) {
      expect(words.faqLinks.filter((l) => !PATHS.has(l.href)), slug).toEqual([]);
      const kinds = words.faqLinks.map((l) => (l.href.endsWith("/charts") ? "charts" : l.href.endsWith("/awards") ? "awards" : l.href));
      expect(kinds.slice(0, 2), slug).toEqual(["charts", "charts"]);
      expect(kinds.slice(2).every((k) => k === "awards"), slug).toBe(true);
      // An answer that counts award wins links to both pages they are listed on.
      if (words.faqs[0].a.all.includes("award wins (")) expect(kinds, slug).toHaveLength(4);
    }
  });
});
