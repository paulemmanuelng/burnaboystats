/**
 * The box-office board's title and description: the feed's (FaveIQ's
 * /afrobeats/box-office <title>, share title and meta description) and
 * ./FullBoard.tsx's, whose card's alt is the title too. One string each.
 *
 * The title named the board's No. 1 night's artist, derived ("Highest-Grossing
 * African Shows — Burna Boy Leads": Paul, 6 Oct 2026, while this was Burna
 * Boy's site), and the description the No. 1 night itself. The board is every
 * African artist's, on a general site, and Paul, 30 Dec 2026, asked for a
 * neutral title: "yes do what's best for the page". So neither names an
 * artist. The title is the page's own heading and the board's name; the
 * description describes the whole field, every figure counted from the data.
 * The board ranks single nights, not tours, so "tours" is only in the
 * description, where every night's tour is. The title is at most 60
 * characters, what Google shows (tests/debug1005Rulings.test.tsx).
 */
export const SHOWS_BOARD_TITLE = "Highest-Grossing African Shows — Afrobeats Box Office";

const counted = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/** The field in the descriptions' words: "93 shows by 10 artists". */
export const showsBoardField = (shows: number, artists: number): string =>
  `${counted(shows, "show", "shows")} by ${counted(artists, "artist", "artists")}`;

/** The meta description: the field's counts, no artist. */
export const showsBoardDescription = (shows: number, artists: number): string =>
  `Every verified single-show gross by an African artist — ${showsBoardField(shows, artists)}, ranked by box-office gross, with their venues, tours and tickets.`;
