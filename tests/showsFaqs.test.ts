import { describe, expect, it } from "vitest";

import { revenueShows, revenueStands, type RevenueShow, type RevenueStand } from "../app/data/tourRevenue";
import { boxOfficeFeed } from "../app/lib/boardFeeds/boxOffice";
import { numberWord } from "../app/lib/homeData";
import { runYear } from "../app/lib/multiNightRuns";
import { owner } from "../app/lib/plural";
import { usdFull } from "../app/lib/revenueByCountry";
import { REVENUE_PUBLISHERS } from "../app/lib/revenueSource";
import { showsBoard } from "../app/lib/showsBoard";
import { showsBoardFaqs } from "../app/lib/showsFaqs";

// The box office's common questions (app/lib/showsFaqs.ts), sent in the
// feed for FaveIQ's "Common questions" and FAQPage: every answer is the
// rows', so these checks read the rows, never a typed figure.

const ranked = [...revenueShows].sort((a, b) => b.revenue - a.revenue);
const feedShows = boxOfficeFeed().data.shows;
/** The board's order: as each artist first appears down the ranked list. */
const order = [...new Set(feedShows.map((s) => s.artist))];
/** Artists with multi-night runs and no single night: asked about after the others, in the runs' order. */
const runsOnly = [...new Set(revenueStands.map((r) => r.artist))].filter((artist) => !order.includes(artist));
/** An artist's runs, as the board lists them. */
const runsOf = (artist: string, stands: readonly RevenueStand[] = revenueStands) => stands.filter((r) => r.artist === artist);
const faqs = showsBoardFaqs();
const ownQ = (artist: string) => `What is ${owner(artist)} highest-grossing show?`;
const answer = (q: string) => faqs.find((f) => f.q === q)?.a ?? "";

/** What no answer may say: this site's name, or the first person the board's pages dropped. */
const NOT_SAID = /burnaboystats|burna boy stats|\bI have\b|\bmy\b/i;

describe("showsBoardFaqs: the box office's common questions, answered from the rows", () => {
  it("asks about the whole board, then one question per artist in the board's order, then how the figures are made", () => {
    expect(faqs.map((f) => f.q)).toEqual([
      "What is the highest-grossing concert by an African artist?",
      "Which African artists have grossed $1 million or more from one show?",
      ...[...order, ...runsOnly].map(ownQ),
      "Is a show's gross what the artist was paid?",
      "Where do these box-office figures come from?",
    ]);
    // every artist with a night or a run on the board, and no one else
    expect([...order, ...runsOnly].sort()).toEqual([...new Set([...revenueShows, ...revenueStands].map((s) => s.artist))].sort());
  });

  it("names the board's No. 1 night first, with its gross, tickets, tour and the board's count", () => {
    const top = ranked[0];
    expect(faqs[0].a).toBe(
      `${owner(top.artist)} show at ${top.venue}, ${top.city}, in ${top.year}: ${usdFull(top.revenue)} from ${top.tickets} tickets (${top.tour}), No. 1 of the ${revenueShows.length} reported single-show grosses by African artists on the board.`,
    );
  });

  it("counts the $1 million nights as the board does and names every artist who has one, and no other", () => {
    const b = showsBoard();
    const a = faqs[1].a;
    expect(a).toContain(`with ${b.millionPlus} shows between them: `);
    const club = order.filter((artist) => ranked.some((s) => s.artist === artist && s.revenue >= 1e6));
    for (const artist of order) expect(a.includes(`${artist} (`), artist).toBe(club.includes(artist));
  });

  it("answers each artist's question with their biggest night as the feed ranks it, their single nights and total, and their runs", () => {
    for (const artist of order) {
      const nights = ranked.filter((s) => s.artist === artist);
      const best = nights[0];
      const rank = Number(feedShows.find((s) => s.artist === artist)!.rank);
      const total = nights.reduce((sum, s) => sum + s.revenue, 0);
      const tail =
        nights.length === 1
          ? `It is ${owner(artist)} only single night on the board.`
          : `${artist} has ${nights.length} single nights on the board, ${usdFull(total)} between them.`;
      const a = answer(ownQ(artist));
      expect(a.startsWith(`${usdFull(best.revenue)}${best.tickets ? ` from ${best.tickets} tickets` : ""} at ${best.venue}, ${best.city}, in ${best.year} (${best.tour}), No. ${rank} of the ${revenueShows.length} single nights on the board. ${tail}`), artist).toBe(true);
      // Then their runs, which the board lists apart, or nothing.
      const runs = runsOf(artist);
      const rest = a.slice(a.indexOf(tail) + tail.length);
      if (runs.length === 0) expect(rest, artist).toBe("");
      else if (runs.length === 1) {
        const [r] = runs;
        expect(rest, artist).toBe(` ${owner(artist)} ${numberWord(r.shows).toLowerCase()}-night run at ${r.venue}, ${r.city}, in ${runYear(r.dates)}, reported as one figure, took ${usdFull(r.revenue)}.`);
      } else expect(rest, artist).toBe(` ${numberWord(runs.length)} multi-night runs, each reported as one figure, add ${usdFull(runs.reduce((sum, r) => sum + r.revenue, 0))}.`);
    }
  });

  it("never calls a night an artist's only one, or their nights their all, while a run of theirs is on the board", () => {
    // The board lists multi-night runs apart (each reported as one figure for
    // all its nights), so an answer counts single nights and says so.
    for (const f of faqs.slice(2, 2 + order.length + runsOnly.length)) {
      expect(f.a, f.q).not.toMatch(/only show on the board|shows on the board|in all\./);
    }
    for (const artist of [...new Set(revenueStands.map((r) => r.artist))]) expect(answer(ownQ(artist)), artist).toMatch(/-night run at |multi-night runs, each reported as one figure/);
  });

  it("words one run by its venue, more by their count and gross, and asks last about an artist with runs only", () => {
    const run = (venue: string, revenue: number, shows = 2): RevenueStand => ({ artist: "Tyla", venue, city: "Paris", flag: "", tour: "Tyla Tour", dates: "1–2 March 2025", shows, tickets: "20,000", revenue, source: "test" });
    const tyla = (stands: RevenueStand[]) => showsBoardFaqs(revenueShows, stands).find((f) => f.q === ownQ("Tyla"))!.a;
    expect(tyla([])).not.toMatch(/run/);
    expect(tyla([run("Accor Arena", 2_000_000, 3)]).endsWith(" Tyla's three-night run at Accor Arena, Paris, in 2025, reported as one figure, took $2,000,000.")).toBe(true);
    expect(tyla([run("Accor Arena", 2_000_000), run("Zenith", 500_000)]).endsWith(" Two multi-night runs, each reported as one figure, add $2,500,000.")).toBe(true);
    // An artist with runs only: asked after every artist with a night, before the board's two closing questions.
    const only = { ...run("The Dome", 750_000), artist: "Ayra Starr" };
    const asked = showsBoardFaqs(revenueShows, [...revenueStands, only]);
    expect(asked.at(-3)).toEqual({ q: "What is Ayra Starr's highest-grossing show?", a: "Ayra Starr has no single night on the board. Ayra Starr's two-night run at The Dome, Paris, in 2025, reported as one figure, took $750,000." });
    const two = showsBoardFaqs(revenueShows, [...revenueStands, only, { ...only, venue: "Le Zenith", revenue: 250_000 }]);
    expect(two.at(-3)!.a).toBe("Ayra Starr has no single night on the board. Two multi-night runs, each reported as one figure, took $1,000,000 between them.");
  });

  it("follows the data: a bigger night at No. 1 changes the answers and their order", () => {
    const fally = revenueShows.find((s) => s.artist === "Fally Ipupa")!;
    const rows: RevenueShow[] = [{ ...fally, revenue: ranked[0].revenue + 1 }, ...revenueShows];
    const moved = showsBoardFaqs(rows);
    expect(moved[0].a.startsWith(`Fally Ipupa's show at ${fally.venue}, ${fally.city}, in ${fally.year}: `)).toBe(true);
    expect(moved[0].a).toContain(`No. 1 of the ${rows.length} reported`);
    expect(moved[2].q).toBe("What is Fally Ipupa's highest-grossing show?");
    expect(moved[2].a).toContain(`Fally Ipupa has 2 single nights on the board`);
  });

  it("says so when no night reaches $1 million, or one artist's nights alone do, and asks nothing of an empty board", () => {
    const small = ranked.filter((s) => s.revenue < 1e6);
    expect(showsBoardFaqs(small)[1].a).toBe(`None on the board yet: its biggest reported gross is ${usdFull(small[0].revenue)}.`);
    const lead = ranked[0].artist;
    const one = ranked.filter((s) => s.revenue < 1e6 || s.artist === lead);
    const n = one.filter((s) => s.revenue >= 1e6).length;
    expect(showsBoardFaqs(one)[1].a).toBe(`One artist: ${lead}, with ${n} ${n === 1 ? "show" : "shows"}.`);
    expect(showsBoardFaqs([])).toEqual([]);
  });

  it("leaves out a ticket count a row doesn't have", () => {
    const rows: RevenueShow[] = [{ ...ranked[0], tickets: undefined }, ...ranked.slice(1)];
    const a = showsBoardFaqs(rows)[0].a;
    expect(a).toContain(`${usdFull(ranked[0].revenue)} (${ranked[0].tour})`);
    expect(a).not.toMatch(/tickets|undefined/);
  });

  it("names only the board's own sources, and nothing of this site", () => {
    const words = faqs.flatMap((f) => [f.q, f.a]).join("\n");
    expect(words).not.toMatch(NOT_SAID);
    const pay = answer("Is a show's gross what the artist was paid?");
    for (const body of ["Billboard Boxscore", "Pollstar"]) {
      expect(pay).toContain(body);
      expect(REVENUE_PUBLISHERS as readonly string[]).toContain(body);
    }
  });

  it("is what the box-office feed sends", () => {
    expect(boxOfficeFeed().data.faqs).toEqual(faqs);
  });
});

describe("showsBoardFaqs · negative control", () => {
  it("the guard catches this site's cite line and the first person, as shipped elsewhere", () => {
    // The cite line FaveIQ leaves out (Paul, 26 Nov 2026), and the Dataset
    // line FullBoard.tsx still carries.
    expect("cite as 'Data from Burna Boy Stats (burnaboystats.com)'").toMatch(NOT_SAID);
    expect("Every reported single-show gross by an African artist I have verified").toMatch(NOT_SAID);
  });
});
