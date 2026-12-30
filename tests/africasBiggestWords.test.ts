import { describe, expect, it } from "vitest";
import { GET } from "../app/api/v1/africas-biggest/route";
import type { AfricasBiggestData } from "../app/lib/boardFeeds/africasBiggest";
import { BOARD_DESCRIPTION_MAX, TITLE_MAX } from "../app/lib/searchSnippets";

// 30 Dec 2026, Paul, after box office and the UK chart, Grammy and BET boards
// had gone live under an intro and a search title that still named only
// Billboard, Spotify, YouTube and Apple Music: "The description here and seo
// has to match all new additions like gross, eas etc". The page's own words
// (its intro, its title and description in search, its share card's line)
// name every group it ranks, and every name in them has a leaderboard behind it.
type Data = AfricasBiggestData;
const body = (await GET().json()) as { data: Data };
const d = body.data;
const n = d.groups.flatMap((g) => g.boards).length;

const FIELDS = ["title", "description", "lead", "share"] as const;
type Field = (typeof FIELDS)[number];
const wordsOf = (data: Data): Record<Field, string> => ({ title: data.seo.title, description: data.seo.description, lead: data.lead, share: data.share.line });

/** What each field names for each group. A group that isn't here fails the first test until its words are written. */
const NAMES: Record<string, Partial<Record<Field, string[]>>> = {
  billboard: { description: ["Billboard", "UK charts"], lead: ["Billboard", "UK charts"], share: ["charts"] },
  "spotify-streams": { title: ["Streams"], description: ["Spotify"], lead: ["Spotify"], share: ["streams"] },
  "spotify-charts": { description: ["Spotify"], lead: ["Spotify"], share: ["charts"] },
  youtube: { description: ["YouTube"], lead: ["YouTube"], share: ["streams"] },
  "apple-music": { lead: ["Apple Music"], share: ["charts"] },
  sales: { title: ["Sales", "Box Office"], description: ["album sales", "box office"], lead: ["album sales", "box office"], share: ["sales", "box office"] },
  awards: { title: ["Awards"], description: ["Grammys", "BET Awards"], lead: ["Grammys", "BET Awards"], share: ["awards"] },
};

/** The names `text` leaves out of those its field must hold for the page's groups. */
const missing = (text: string, field: Field, data: Data = d) =>
  [...new Set(data.groups.flatMap((g) => NAMES[g.id]?.[field] ?? []))].filter((name) => !text.includes(name));

const hasBoard = (data: Data, id: string) => data.groups.some((g) => g.boards.some((b) => b.id === id));
const hasGroup = (data: Data, id: string) => data.groups.some((g) => g.id === id && g.boards.length > 0);

/** Every name the words may use, and what on the page stands behind it. */
const BACKED: { name: string; pattern: RegExp; backed: (data: Data) => boolean }[] = [
  { name: "Billboard", pattern: /\bBillboard\b/i, backed: (x) => x.groups.some((g) => g.id === "billboard" && g.boards.some((b) => b.title.includes("Billboard"))) },
  { name: "UK charts", pattern: /\bUK charts?\b/i, backed: (x) => hasBoard(x, "most-uk-singles-weeks") },
  { name: "Spotify", pattern: /\bSpotify\b/i, backed: (x) => hasGroup(x, "spotify-streams") || hasGroup(x, "spotify-charts") },
  { name: "YouTube", pattern: /\bYouTube\b/i, backed: (x) => hasGroup(x, "youtube") },
  { name: "Apple Music", pattern: /\bApple Music\b/i, backed: (x) => hasGroup(x, "apple-music") },
  { name: "charts", pattern: /\bcharts\b/i, backed: (x) => hasGroup(x, "billboard") || hasGroup(x, "spotify-charts") },
  { name: "streams", pattern: /\bstreams\b/i, backed: (x) => hasGroup(x, "spotify-streams") },
  { name: "sales", pattern: /\bsales\b/i, backed: (x) => hasBoard(x, "best-selling-african-artist-eas") },
  { name: "box office", pattern: /\bbox office\b/i, backed: (x) => hasBoard(x, "most-reported-box-office") },
  { name: "Grammys", pattern: /\bGrammys?\b/i, backed: (x) => hasBoard(x, "most-grammy-wins") },
  { name: "BET Awards", pattern: /\bBET Awards\b/i, backed: (x) => hasBoard(x, "most-bet-wins") },
  { name: "awards", pattern: /\bawards\b/i, backed: (x) => hasGroup(x, "awards") },
];

/** The names in `text` that nothing on the page stands behind. */
const unbacked = (text: string, data: Data = d) => BACKED.filter(({ pattern, backed }) => pattern.test(text) && !backed(data)).map(({ name }) => name);

const numbers = (text: string) => text.match(/\d[\d,.]*/g) ?? [];

describe("Africa's Biggest's words name what it ranks", () => {
  it("every group on the page has words written for it", () => {
    expect(d.groups.map((g) => g.id).filter((id) => !(id in NAMES))).toEqual([]);
  });

  for (const field of FIELDS) {
    it(`the ${field} names every group it should`, () => {
      expect(missing(wordsOf(d)[field], field), wordsOf(d)[field]).toEqual([]);
    });

    it(`every name in the ${field} has a leaderboard behind it`, () => {
      expect(unbacked(wordsOf(d)[field]), wordsOf(d)[field]).toEqual([]);
    });
  }

  it("the title keeps the page's name first and fits a search result", () => {
    expect(d.seo.title.startsWith("Africa’s Biggest Artists"), d.seo.title).toBe(true);
    expect(d.seo.title.length, d.seo.title).toBeLessThanOrEqual(TITLE_MAX);
  });

  it("the description opens on the page's question, counts its leaderboards and fits a search result", () => {
    expect(d.seo.description.startsWith(`${d.answer.question} ${n} leaderboards: `), d.seo.description).toBe(true);
    expect(d.seo.description.length, d.seo.description).toBeLessThanOrEqual(BOARD_DESCRIPTION_MAX);
  });

  it("no figure is typed into the words: the only number is the count of leaderboards", () => {
    expect(numbers(d.seo.title)).toEqual([]);
    expect(numbers(d.lead)).toEqual([]);
    expect(numbers(d.seo.description)).toEqual([String(n)]);
    expect(numbers(d.share.line)).toEqual([String(n)]);
    expect(d.share.line.startsWith(`${n} leaderboards: `), d.share.line).toBe(true);
  });

  it("the words the page had before the new leaderboards fail (negative control)", () => {
    // The live words until 30 Dec 2026, as the feed sent them.
    const before: Record<Field, string> = {
      title: "Africa’s Biggest Artists — Billboard, Spotify & YouTube",
      description: `Who leads Africa on Billboard, Spotify, YouTube and Apple Music: ${n} leaderboards, each with what it counts, where it was read and when.`,
      lead: "Who leads Africa on Billboard, Spotify, YouTube and Apple Music. Every leaderboard says what it counts, where it was read and when.",
      share: `${n} leaderboards: Billboard, Spotify, YouTube, Apple Music`,
    };
    // In the page's group order: sales and box office first since 30 Dec 2026.
    expect(missing(before.title, "title")).toEqual(["Sales", "Box Office", "Streams", "Awards"]);
    expect(missing(before.description, "description")).toEqual(["album sales", "box office", "UK charts", "Grammys", "BET Awards"]);
    expect(missing(before.lead, "lead")).toEqual(["album sales", "box office", "UK charts", "Grammys", "BET Awards"]);
    expect(missing(before.share, "share")).toEqual(["sales", "box office", "charts", "streams", "awards"]);
  });

  it("a name whose leaderboards leave the page fails (negative control)", () => {
    const noAwards: Data = { ...d, groups: d.groups.filter((g) => g.id !== "awards") };
    expect(unbacked(d.seo.description, noAwards)).toEqual(["Grammys", "BET Awards", "awards"]);
    expect(unbacked(d.lead, noAwards)).toEqual(["Grammys", "BET Awards", "awards"]);
    expect(unbacked(d.share.line, noAwards)).toEqual(["awards"]);
    const noSales: Data = { ...d, groups: d.groups.filter((g) => g.id !== "sales") };
    expect(unbacked(d.seo.title, noSales)).toEqual(["sales", "box office"]);
  });
});
