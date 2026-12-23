import rows from "./careerStreamsAnchors.json";

/**
 * ChartMasters' Spotify total for each artist with Career Records, read in
 * Paul's ChartMasters account (18 Dec 2026: "fix all with chartmaster stream
 * count"). ChartMasters counts every song an artist is credited on; kworb's
 * page lists fewer, though it can list a song twice under two track ids
 * (MOLIY's Sad Girlz Luv Money remix, 23 Dec 2026), and then its total is the
 * higher one. Song for song the two agree, and ChartMasters' figures
 * "through" a day match kworb's page stamped the next day (Rema, 18 Dec:
 * eleven songs equal to the stream).
 *
 * The feed (lib/boardFeeds/career.ts, streamsShown) shows ChartMasters' total.
 * Where kworb's total on that next day is known (kworb), each later kworb
 * reading carries it forward: kworb's total plus the songs only ChartMasters
 * counts, as they stood that day. The Stats live run keeps kworb's total for
 * each page date it sees (careerStreams.json, totals), so a row without kworb
 * pairs itself once that page has been read. Until then ChartMasters' own
 * total stands.
 * The rows are in careerStreamsAnchors.json, so the Stats live run
 * (scripts/build-career-streams.mjs) can read them: once it reads kworb's page
 * stamped the day after a row's `through`, it pins that page's total to the
 * artist's careerStreams.json row (paired), so the pairing outlasts the 14
 * page dates it keeps.
 * An artist without a row shows kworb's own total, and the words say whose it
 * is: those whose ChartMasters pages weren't read when their career pages
 * were made (Paul, 23 Dec 2026: "just use kworb for now"). A comparison never
 * sets one count beside the other (lib/pairFaqs.ts). They are listed in
 * tests/careerStreamsAnchors.test.ts, and each leaves the list with its reading.
 * The record of each reading and pairing: ~/burnaboy-work/career-next/
 * streams-offset-2026-12-18/README.md. A new reading replaces the row.
 */
export type StreamsAnchor = {
  /** The artist's Spotify id, as in careerStreams.json: the page ChartMasters was read on. */
  spotify: string;
  /** ChartMasters' total: every song the artist is credited on. */
  total: number;
  /** The last day ChartMasters' figures count ("Streams updated through"). */
  through: string;
  /** kworb's total on its page stamped the day after `through`, where it was read. */
  kworb?: number;
};

export const streamsAnchors: Readonly<Record<string, StreamsAnchor | undefined>> = rows;
