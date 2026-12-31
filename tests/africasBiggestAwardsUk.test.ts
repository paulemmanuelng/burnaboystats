import { describe, expect, it } from "vitest";
import { GET } from "../app/api/v1/africas-biggest/route";
import { AB_GROUPS, type AfricasBiggestData } from "../app/lib/boardFeeds/africasBiggest";
import { AWARD_SHOWS, OFF_BOARD_AWARD_WINS } from "../app/data/awardShowWins";
import { careerFor } from "../app/data/careers";
import { UK_CHART_READ_ON, UK_SINGLES_CHART_WEEKS } from "../app/data/ukSinglesChartWeeks";

// 30 Dec 2026, Paul: more of what makes an artist Africa's biggest. Three
// leaderboards from that day's reading, each figure read at its source: the
// Official Charts Company, the Recording Academy and BET.
const body = (await GET().json()) as { dataAsOf: string; data: AfricasBiggestData };
const d = body.data;
const all = d.groups.flatMap((g) => g.boards);
const board = (id: string) => {
  const b = all.find((x) => x.id === id);
  if (!b) throw new Error(`no ${id}`);
  return b;
};
const lines = (id: string) => board(id).rows.map((r) => `${r.rank}${r.tie ? "=" : ""} ${r.flag} ${r.name} ${r.value}${r.line ? ` (${r.line})` : ""}`);
const READ_30_DEC = { label: "Read", iso: "2026-12-30", long: "30 Dec 2026" };

/** Wins on a Career page at the named ceremonies. */
const careerWins = (slug: string, ceremonies: readonly string[]) =>
  (careerFor(slug)?.awards ?? [])
    .filter((a) => ceremonies.includes(a.ceremony))
    .flatMap((a) => a.results)
    .filter((r) => r.won).length;

describe("Africa's Biggest: most weeks on the UK singles chart", () => {
  it("adds up each artist's Official Singles Chart entries: the top five", () => {
    expect(lines("most-uk-singles-weeks")).toEqual([
      "1 🇳🇬 Burna Boy 345 weeks (26 songs)",
      "2 🇳🇬 Wizkid 156 weeks (18 songs)",
      "3 🇳🇬 Tems 134 weeks (6 songs)",
      "4 🇳🇬 Rema 91 weeks (5 songs)",
      "5 🇿🇦 Tyla 80 weeks (7 songs)",
    ]);
    const b = board("most-uk-singles-weeks");
    expect([b.group, b.title, b.kind, b.source]).toEqual(["billboard", "Most weeks on the UK singles chart", "amount", "Official Charts Company"]);
    expect(b.date).toEqual(READ_30_DEC);
    expect(UK_CHART_READ_ON).toBe(READ_30_DEC.iso);
    expect(b.rows.map((r) => r.board)).toEqual(["burna-boy", "wizkid", "tems", "rema", "tyla"]);
    expect(b.rows.map((r) => r.country)).toEqual(["Nigeria", "Nigeria", "Nigeria", "Nigeria", "South Africa"]);
  });

  it("matches the totals read on each artist's page, entry by entry", () => {
    // Typed as the Official Charts Company's pages gave them on 30 Dec 2026,
    // apart from the entries the board adds up.
    const READ: Record<string, [weeks: number, entries: number]> = { "Burna Boy": [345, 26], Wizkid: [156, 18], Tems: [134, 6], Rema: [91, 5], Tyla: [80, 7] };
    expect(Object.fromEntries(UK_SINGLES_CHART_WEEKS.map((a) => [a.name, [a.entries.reduce((n, [, w]) => n + w, 0), a.entries.length]]))).toEqual(READ);
    for (const a of UK_SINGLES_CHART_WEEKS) {
      expect(a.page, a.name).toMatch(/^https:\/\/www\.officialcharts\.com\/artist\//);
      for (const [title, weeks, page] of a.entries) {
        expect(Number.isInteger(weeks) && weeks >= 1, `${a.name}: ${title}`).toBe(true);
        if (page) expect(page, `${a.name}: ${title}`).toMatch(/^https:\/\/www\.officialcharts\.com\/artist\//);
      }
    }
    // Tyla's "She Did It Again" is on the TYLA/ZARA LARSSON page only.
    expect(UK_SINGLES_CHART_WEEKS.find((a) => a.name === "Tyla")!.entries.find(([t]) => t === "She Did It Again")).toEqual([
      "She Did It Again",
      6,
      "https://www.officialcharts.com/artist/tylazara-larsson/",
    ]);
  });

  it("counts a song for each African artist on it, and only songs that credit them", () => {
    const weeksOf = (name: string, title: string) => UK_SINGLES_CHART_WEEKS.find((a) => a.name === name)!.entries.find(([t]) => t === title)?.[1];
    expect([weeksOf("Wizkid", "Essence"), weeksOf("Tems", "Essence")]).toEqual([21, 21]);
    expect([weeksOf("Burna Boy", "Ginger"), weeksOf("Wizkid", "Ginger")]).toEqual([1, 1]);
    // Coldplay's "We Pray": OCC credits it to Coldplay alone.
    expect(weeksOf("Burna Boy", "We Pray")).toBeUndefined();
  });
});

describe("Africa's Biggest: most Grammy Awards", () => {
  it("counts competitive wins as the Recording Academy credits them, the first three places through ties", () => {
    expect(lines("most-grammy-wins")).toEqual([
      "1= 🇧🇯 Angélique Kidjo 5",
      "1= 🇿🇦 Ladysmith Black Mambazo 5",
      "3= 🇲🇱 Ali Farka Touré 3",
      "3= 🇿🇦 Soweto Gospel Choir 3",
      "3= 🇿🇦 Wouter Kellerman 3",
    ]);
    const b = board("most-grammy-wins");
    expect([b.group, b.title, b.source]).toEqual(["awards", "Most Grammy Awards", "Career Records, Recording Academy"]);
    expect(b.date).toEqual(READ_30_DEC);
    expect(b.rows.map((r) => r.country)).toEqual(["Benin", "South Africa", "Mali", "South Africa", "South Africa"]);
    expect(b.rows.every((r) => r.board === null)).toBe(true);
  });

  it("holds every win the Academy's pages list for the five, each row with its page", () => {
    // Typed as the Academy's pages put it on 30 Dec 2026 ("has won five Grammy Awards").
    const READ = { "Angélique Kidjo": 5, "Ladysmith Black Mambazo": 5, "Ali Farka Touré": 3, "Soweto Gospel Choir": 3, "Wouter Kellerman": 3 };
    const grammys = OFF_BOARD_AWARD_WINS.filter((w) => w.show === "grammys");
    const count: Record<string, number> = {};
    for (const w of grammys) count[w.name] = (count[w.name] ?? 0) + 1;
    expect(count).toEqual(READ);
    for (const w of grammys) {
      expect(w.source[0], `${w.name} ${w.year}`).toBe("Recording Academy");
      expect(w.source[1], `${w.name} ${w.year}`).toMatch(/^https:\/\/www\.grammy\.com\/artists\/[a-z-]+\/\d+\/$/);
    }
    expect(new Set(grammys.map((w) => `${w.name} ${w.year} ${w.category}`)).size).toBe(grammys.length);
  });

  it("reads the Board's own winners off their Career pages, all below third place", () => {
    const ceremonies = AWARD_SHOWS.grammys.ceremonies;
    expect(["tems", "tyla", "burna-boy", "wizkid"].map((s) => careerWins(s, ceremonies))).toEqual([2, 2, 1, 1]);
    const names = board("most-grammy-wins").rows.map((r) => r.name);
    for (const n of ["Tems", "Tyla", "Burna Boy", "Wizkid"]) expect(names, n).not.toContain(n);
  });

  it("counts a group as itself, and no honour or British artist", () => {
    const everyName = new Set([...board("most-grammy-wins").rows.map((r) => r.name), ...OFF_BOARD_AWARD_WINS.map((w) => w.name)]);
    // Ladysmith Black Mambazo's founder, credited with the group's wins; Fela
    // Kuti's 2026 Lifetime Achievement Award is an honour; Sade and Seal are British.
    for (const n of ["Joseph Shabalala", "Fela Kuti", "Sade", "Seal"]) expect(everyName.has(n), n).toBe(false);
  });
});

describe("Africa's Biggest: most BET Awards", () => {
  it("counts every BET Award at the show, the international awards included", () => {
    expect(lines("most-bet-wins")).toEqual(["1= 🇳🇬 Burna Boy 4", "1= 🇳🇬 Tems 4", "1= 🇳🇬 Wizkid 4"]);
    const b = board("most-bet-wins");
    expect([b.group, b.title, b.source]).toEqual(["awards", "Most BET Awards", "Career Records"]);
    expect(b.date).toEqual(READ_30_DEC);
    expect(b.rows.map((r) => r.board)).toEqual(["burna-boy", "tems", "wizkid"]);
  });

  it("reads the Board's artists' wins off their Career pages: Davido and Tyla, with two, fall below third place", () => {
    const ceremonies = AWARD_SHOWS.bet.ceremonies;
    expect(["burna-boy", "tems", "wizkid", "davido", "tyla", "ayra-starr"].map((s) => careerWins(s, ceremonies))).toEqual([4, 4, 4, 2, 2, 1]);
    const names = board("most-bet-wins").rows.map((r) => r.name);
    expect(names).not.toContain("Davido");
    expect(names).not.toContain("Tyla");
  });

  it("leaves out the BET Hip Hop Awards, a separate show: counted in, Tems would lead alone on five", () => {
    expect(AWARD_SHOWS.bet.ceremonies).toEqual(["BET Awards"]);
    const both = ["BET Awards", "BET Hip Hop Awards"];
    const counts = ["burna-boy", "tems", "wizkid"].map((s) => careerWins(s, both));
    expect(counts).toEqual([4, 5, 4]);
  });

  it("lists no off-Board winner and no actor: Idris Elba isn't counted", () => {
    expect(OFF_BOARD_AWARD_WINS.filter((w) => w.show === "bet")).toEqual([]);
    expect(all.some((b) => b.rows.some((r) => r.name === "Idris Elba"))).toBe(false);
  });
});

describe("Africa's Biggest: the feed around the three", () => {
  it("keeps the group ids FaveIQ knows: the UK chart joins Billboard, renamed", () => {
    // Sales and box office lead since 30 Dec 2026 (tests/africasBiggestOrder.test.ts).
    expect(d.groups.map((g) => g.id)).toEqual(["sales", "billboard", "spotify-streams", "spotify-charts", "youtube", "apple-music", "awards"]);
    expect(AB_GROUPS.map((g) => g.id)).toEqual(d.groups.map((g) => g.id));
    const billboard = d.groups.find((g) => g.id === "billboard")!;
    expect(billboard.name).toBe("Billboard and UK charts");
    expect(billboard.boards.at(-1)!.id).toBe("most-uk-singles-weeks");
    expect(d.groups.at(-1)!.boards.slice(0, 2).map((b) => b.id)).toEqual(["most-grammy-wins", "most-bet-wins"]);
  });

  it("is last read no earlier than the three boards' 30 Dec 2026 reading, and dated by that read", () => {
    // lastRead is the latest read across every board in the feed, the live ones
    // included, and the stats bot re-reads those several times a day. Pinned to
    // 30 Dec, this stopped the bot's 31 Dec refresh at its verify step, so no
    // live figure could be published. The three boards keep their own 30 Dec
    // reads, checked above.
    expect(d.figures.lastRead.iso >= READ_30_DEC.iso).toBe(true);
    expect(body.dataAsOf).toBe(d.figures.lastRead.iso);
  });

  it("adds a measure for each, and the ties keep the Grammys and BET out of the answer", () => {
    const m = (id: string) => d.measures.find((x) => x.board === id);
    expect(m("most-uk-singles-weeks")).toEqual({ board: "most-uk-singles-weeks", measure: "Most weeks on the UK singles chart", leader: "Burna Boy", figure: "345", next: "Wizkid, 156" });
    expect([m("most-grammy-wins")?.leader, m("most-grammy-wins")?.figure]).toEqual(["Angélique Kidjo and Ladysmith Black Mambazo", "5"]);
    expect([m("most-bet-wins")?.leader, m("most-bet-wins")?.figure]).toEqual(["Burna Boy, Tems and Wizkid", "4"]);
    // Burna Boy's line stays his first lead, the Global 200; no one leads either show alone.
    expect(d.answer.text).toContain("Burna Boy has gone highest on the Billboard Global 200");
    expect(d.answer.text).not.toMatch(/Grammy|BET Awards|UK singles chart/);
  });

  it("answers who has won the most Grammy and BET Awards, in words, from the leaderboards", () => {
    const a = (q: string) => d.questions.find((x) => x.q === q)?.a;
    expect(a("Which African artist has won the most Grammy Awards?")).toBe(
      "Angélique Kidjo and Ladysmith Black Mambazo, with five Grammy Awards each. Ali Farka Touré, Soweto Gospel Choir and Wouter Kellerman have three each.",
    );
    expect(a("Which African artist has won the most BET Awards?")).toBe("Burna Boy, Tems and Wizkid, with four BET Awards each.");
    const qs = d.questions.map((x) => x.q);
    // The award questions close the page's groups, as the Awards group does;
    // sales and box office lead since 30 Dec 2026 (tests/africasBiggestOrder.test.ts).
    expect(qs.indexOf("Which African artist has won the most Grammy Awards?")).toBe(qs.indexOf("Which African album had the biggest first week on Spotify?") + 1);
    expect(qs.indexOf("Which African artist has won the most BET Awards?")).toBe(qs.indexOf("Which African artist has won the most Grammy Awards?") + 1);
    expect(qs.at(-1)).toBe("Who counts as an African artist here?");
  });
});
