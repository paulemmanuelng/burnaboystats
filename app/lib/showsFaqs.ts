/**
 * The box-office board's common questions: the feed's `faqs` (FaveIQ's
 * /afrobeats/box-office prints them as its "Common questions" and its
 * FAQPage). They are the questions people search a show's money with, each
 * answered from the rows: every name, venue, gross, ticket count, rank and
 * count is the data's, so a new night that changes the order changes the
 * answers, and no figure is typed here.
 *
 * Paul, 30 Dec 2026, asked that anyone on the board can be found by the words
 * people search tours and grosses with. So: the highest-grossing concert by an
 * African artist; who has grossed $1 million or more from one show; then one
 * question per artist, "What is Davido's highest-grossing show?", in the
 * board's order (as each first appears down the ranked list, so by each one's
 * biggest night), and every artist on the board gets one; whether a gross is
 * what the artist was paid (people search a star's price per show, and a gross
 * is the ticket money, not the fee); and where the figures come from. No
 * artist is put first by hand: the order is the board's.
 */

import { revenueShows, type RevenueShow } from "../data/tourRevenue";
import { numberWord } from "./homeData";
import { count, listed, owner } from "./plural";
import { usdFull } from "./revenueByCountry";
import { REVENUE_AS_OF, REVENUE_SOURCE } from "./revenueSource";

export type ShowsFaq = { q: string; a: string };

/** One artist on the board: their biggest night, its rank, and their nights. */
type OnBoard = { best: RevenueShow; rank: number; shows: number; gross: number; millionPlus: number };

/** Where and when: "London Stadium, London, in 2024". */
const night = (s: RevenueShow) => `${s.venue}, ${s.city}, in ${s.year}`;

/** The gross, and its tickets where reported: "$6,147,209 from 58,973 tickets". */
const took = (s: RevenueShow) => `${usdFull(s.revenue)}${s.tickets ? ` from ${s.tickets} tickets` : ""}`;

/** The board's questions with their answers, from the rows (the board's own, unless a test passes others). */
export function showsBoardFaqs(rows: readonly RevenueShow[] = revenueShows): ShowsFaq[] {
  if (rows.length === 0) return [];
  // The board's order: by gross, highest first, the rows' own order on a tie
  // (the feed's ranks are the same, ./boardFeeds/boxOffice.ts).
  const ranked = [...rows].sort((a, b) => b.revenue - a.revenue);
  const top = ranked[0];
  const artists = new Map<string, OnBoard>();
  ranked.forEach((s, i) => {
    const million = s.revenue >= 1e6 ? 1 : 0;
    const seen = artists.get(s.artist);
    if (seen === undefined) {
      artists.set(s.artist, { best: s, rank: i + 1, shows: 1, gross: s.revenue, millionPlus: million });
      return;
    }
    seen.shows += 1;
    seen.gross += s.revenue;
    seen.millionPlus += million;
  });
  const field = [...artists.entries()];

  const millionClub = field.filter(([, a]) => a.millionPlus > 0);
  const millionNights = millionClub.reduce((sum, [, a]) => sum + a.millionPlus, 0);
  const club = millionClub.map(([artist, a], i) => `${artist} (${i === 0 ? count(a.millionPlus, "show", "shows") : a.millionPlus})`);
  const millionAnswer =
    millionClub.length === 0
      ? `None on the board yet: its biggest reported gross is ${usdFull(top.revenue)}.`
      : millionClub.length === 1
        ? `One artist: ${millionClub[0][0]}, with ${count(millionNights, "show", "shows")}.`
        : `${numberWord(millionClub.length)} artists, with ${millionNights} shows between them: ${listed(club)}.`;

  return [
    {
      q: "What is the highest-grossing concert by an African artist?",
      a: `${owner(top.artist)} show at ${night(top)}: ${took(top)} (${top.tour}), No. 1 of the ${ranked.length} reported single-show grosses by African artists on the board.`,
    },
    { q: "Which African artists have grossed $1 million or more from one show?", a: millionAnswer },
    ...field.map(([artist, a]) => ({
      q: `What is ${owner(artist)} highest-grossing show?`,
      a:
        `${took(a.best)} at ${night(a.best)} (${a.best.tour}), No. ${a.rank} of the ${ranked.length} shows on the board. ` +
        (a.shows === 1 ? `It is ${owner(artist)} only show on the board.` : `${artist} has ${a.shows} shows on the board, ${usdFull(a.gross)} in all.`),
    })),
    {
      q: "Is a show's gross what the artist was paid?",
      a: "No. A gross is all the ticket money a show took, as reported to Billboard Boxscore or Pollstar. The artist is paid a share of it, set by their deal with the promoter, and that figure is rarely made public.",
    },
    { q: "Where do these box-office figures come from?", a: `${REVENUE_SOURCE}. Last read in ${REVENUE_AS_OF}.` },
  ];
}
