/**
 * ChartMasters' Spotify total for each artist with Career Records, read in
 * Paul's ChartMasters account (18 Dec 2026: "fix all with chartmaster stream
 * count"). ChartMasters counts every song an artist is credited on; kworb's
 * page lists fewer. Song for song the two agree, and ChartMasters' figures
 * "through" a day match kworb's page stamped the next day (Rema, 18 Dec:
 * eleven songs equal to the stream).
 *
 * The feed (lib/boardFeeds/career.ts, streamsShown) shows ChartMasters' total.
 * Where kworb's total on that next day is known (kworb), each later kworb
 * reading carries it forward: kworb's total plus the songs only ChartMasters
 * counts, as they stood that day. Until then ChartMasters' own total stands.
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

export const streamsAnchors: Readonly<Record<string, StreamsAnchor | undefined>> = {
  "asake": { spotify: "3a1tBryiczPAZpgoZN9Rzg", total: 4_868_558_150, through: "2026-12-16", kworb: 4_852_426_111 },
  "ayra-starr": { spotify: "3ZpEKRjHaHANcpk10u6Ntq", total: 4_464_773_238, through: "2026-12-16" },
  "davido": { spotify: "0Y3agQaa6g2r0YmHPOO9rh", total: 4_411_718_277, through: "2026-12-16" },
  "fireboy-dml": { spotify: "75VKfyoBlkmrJFDqo1o2VY", total: 2_867_006_527, through: "2026-12-16" },
  "omah-lay": { spotify: "5yOvAmpIR7hVxiS6Ls5DPO", total: 3_969_662_469, through: "2026-12-16" },
  "rema": { spotify: "46pWGuE3dSwY3bMMXGBvVS", total: 7_123_646_346, through: "2026-12-16", kworb: 7_036_608_567 },
  "seyi-vibez": { spotify: "4zmZ8lVLzGc84S4v2B1rLx", total: 2_336_489_948, through: "2026-12-16" },
  "tems": { spotify: "687cZJR45JO7jhk1LHIbgq", total: 6_719_986_489, through: "2026-12-16" },
  "tyla": { spotify: "3SozjO3Lat463tQICI9LcE", total: 5_101_268_322, through: "2026-12-16" },
  "wizkid": { spotify: "3tVQdUvClmAT7URs9V3rsp", total: 12_327_501_151, through: "2026-12-16", kworb: 11_715_226_546 },
};
