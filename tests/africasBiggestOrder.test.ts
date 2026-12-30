import { describe, expect, it } from "vitest";
import { GET } from "../app/api/v1/africas-biggest/route";
import type { AfricasBiggestData } from "../app/lib/boardFeeds/africasBiggest";

// Paul, 30 Dec 2026: "in the africa biggest, the sales and box office should
// come first, now it is like second to last". FaveIQ draws the groups and
// their rail in the feed's order, so the feed leads with them: its groups, its
// measures table, its questions, and its own words (the intro, the title and
// description in search, and the share card's line).
const d = ((await GET().json()) as { data: AfricasBiggestData }).data;
type Data = AfricasBiggestData;

const SALES_BOARDS = ["best-selling-african-artist-eas", "most-reported-box-office", "biggest-reported-show"];

/** Each table row's group, as its place on the page. */
const places = (data: Data, measures = data.measures) => {
  const groupOf = new Map(data.groups.flatMap((g) => g.boards.map((b): [string, string] => [b.id, g.id])));
  const place = new Map(data.groups.map((g, i): [string, number] => [g.id, i]));
  return measures.map((m) => place.get(groupOf.get(m.board) ?? "") ?? -1);
};
const ascending = (xs: number[]) => xs.every((x, i) => i === 0 || xs[i - 1] <= x);

/** The other groups' names a text gives before it has named both album sales and the box office. */
const OTHERS = ["Billboard", "UK charts", "Spotify", "YouTube", "Apple Music", "Grammys", "BET Awards", "charts", "streams", "awards"];
const ahead = (text: string) => {
  const t = text.toLowerCase();
  const sales = t.indexOf("sales");
  const boxOffice = t.indexOf("box office");
  if (sales < 0 || boxOffice < 0) return ["(sales or box office unnamed)"];
  const both = Math.max(sales, boxOffice);
  return OTHERS.filter((name) => {
    const at = t.indexOf(name.toLowerCase());
    return at >= 0 && at < both;
  });
};
const words = (data: Data) => ({ title: data.seo.title, description: data.seo.description, lead: data.lead, share: data.share.line });

describe("Africa's Biggest: sales and box office come first", () => {
  it("leads the page with the Sales and box office group, the rest in their old order", () => {
    expect(d.groups.map((g) => g.id)).toEqual(["sales", "billboard", "spotify-streams", "spotify-charts", "youtube", "apple-music", "awards"]);
    expect(d.groups[0].name).toBe("Sales and box office");
    expect(d.groups[0].boards.map((b) => b.id)).toEqual(SALES_BOARDS);
  });

  it("runs the measures table in the page's order, its sales and box office rows first", () => {
    expect(ascending(places(d))).toBe(true);
    expect(d.measures.slice(0, 3).map((m) => m.board)).toEqual(SALES_BOARDS);
  });

  it("negative control: the table's old order, sales and box office after Apple Music, fails", () => {
    const sales = d.measures.filter((m) => SALES_BOARDS.includes(m.board));
    const rest = d.measures.filter((m) => !SALES_BOARDS.includes(m.board));
    const awards = new Set(d.groups.find((g) => g.id === "awards")!.boards.map((b) => b.id));
    const cut = rest.findIndex((m) => awards.has(m.board));
    const old = [...rest.slice(0, cut), ...sales, ...rest.slice(cut)];
    expect(ascending(places(d, old))).toBe(false);
  });

  it("asks about sales and box office straight after the page's own question", () => {
    expect(d.questions.slice(0, 3).map((x) => x.q)).toEqual([
      "Who is the biggest artist in Africa?",
      "Who is the best-selling African artist of all time?",
      "Who is the highest-grossing African artist?",
    ]);
    expect(d.questions.at(-1)!.q).toBe("Who counts as an African artist here?");
  });

  it("keeps the answer's own lines: each artist's first lead outside sales, which its closing sentence names", () => {
    expect(d.answer.text).toContain("Burna Boy has gone highest on the Billboard Global 200");
    expect(d.answer.text).not.toMatch(/has sold the most|has the biggest reported box office/);
  });

  it("names album sales and the box office before any other group, in all four of its own words", () => {
    for (const [field, text] of Object.entries(words(d))) expect(ahead(text), field).toEqual([]);
  });

  it("negative control: the words it had before named other groups first", () => {
    // As faveiq.com served them on 30 Dec 2026, from pull request 643.
    const before = {
      title: "Africa’s Biggest Artists: Streams, Sales, Box Office, Awards",
      description: "Who is the biggest artist in Africa? 32 leaderboards: Billboard, UK charts, Spotify, YouTube, album sales, box office, Grammys, BET Awards and more.",
      lead: "Who leads Africa on Billboard, the UK charts, Spotify, YouTube and Apple Music, in album sales, at the box office, and at the Grammys, the BET Awards and more. Every leaderboard says what it counts, where it was read and when.",
      share: "32 leaderboards: charts, streams, sales, box office, awards",
    };
    expect(ahead(before.title)).toEqual(["streams"]);
    expect(ahead(before.description)).toEqual(["Billboard", "UK charts", "Spotify", "YouTube", "charts"]);
    expect(ahead(before.lead)).toEqual(["Billboard", "UK charts", "Spotify", "YouTube", "Apple Music", "charts"]);
    expect(ahead(before.share)).toEqual(["charts", "streams"]);
  });
});
