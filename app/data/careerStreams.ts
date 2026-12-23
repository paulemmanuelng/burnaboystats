import readings from "./careerStreams.json";

/**
 * The Spotify songs past 100 million plays of each artist with a Career
 * Records page, and the total of the songs kworb lists for the artist: kworb's
 * page of those songs, read by scripts/build-career-streams.mjs on every Stats
 * live run. Nothing here is typed by hand but the artist's Spotify id; the
 * feed (lib/boardFeeds/career.ts) names and groups the songs.
 */
export type CareerStreams = {
  /** The artist's Spotify id: the page that is read. */
  spotify: string;
  /** The day the page is stamped. */
  updated: string;
  /** Every stream of every song kworb lists for the artist: fewer than the artist is credited on (careerStreamsAnchors.ts). */
  total: number;
  songs: readonly { id: string; title: string; streams: number }[];
  /** kworb's total by page date, the last 14 the run has seen (scripts/stats-lib.mjs, totalsByDay). */
  totals?: Readonly<Record<string, number>>;
  /** kworb's total on the day after a ChartMasters reading's last day, pinned once a run read that page (scripts/stats-lib.mjs, pairedTotal). */
  paired?: { day: string; total: number };
};

export const careerStreams: Readonly<Record<string, CareerStreams | undefined>> = readings;
