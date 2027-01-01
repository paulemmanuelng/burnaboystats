// GENERATED FILE — do not edit by hand.
  // Appended to by scripts/build-live-charts.mjs --artist=mr-eazi on every sweep.
  //
  // The long memory of Mr Eazi's WORLDWIDE chart positions. The live
  // snapshot beside it knows only today; this knows every day it has watched, so
  // a run — "Dai Dai" at No. 1 on Spotify's global daily chart for 26 days — can
  // be plotted rather than only counted. One row per release, platform and day
  // (the day's latest reading). Collection began 2026-12-23;
  // entries older than 430 days are dropped.
  
  export interface RunPoint {
    date: string; // ISO "YYYY-MM-DD"
    release: string;
    /** Present only on an album's row; absent means a song. */
    kind?: "album";
    platform: string;
    position: number;
  }
  
  export const runHistory: RunPoint[] = [
  {
    "date": "2026-12-23",
    "release": "Sugar Daddy",
    "platform": "Shazam",
    "position": 78
  },
  {
    "date": "2026-12-26",
    "release": "Sugar Daddy",
    "platform": "Shazam",
    "position": 109
  },
  {
    "date": "2026-12-27",
    "release": "Sugar Daddy",
    "platform": "Shazam",
    "position": 122
  },
  {
    "date": "2026-12-28",
    "release": "Sugar Daddy",
    "platform": "Shazam",
    "position": 130
  },
  {
    "date": "2026-12-29",
    "release": "Sugar Daddy",
    "platform": "Shazam",
    "position": 130
  },
  {
    "date": "2026-12-30",
    "release": "Sugar Daddy",
    "platform": "Shazam",
    "position": 167
  },
  {
    "date": "2026-12-31",
    "release": "Sugar Daddy",
    "platform": "Shazam",
    "position": 185
  },
  {
    "date": "2027-01-01",
    "release": "Sugar Daddy",
    "platform": "Shazam",
    "position": 185
  }
];
  
  /** The dated series for one release on one platform, oldest first. A song's
   *  unless `kind` says album: a title track and its album share the name. */
  export const runSeries = (release: string, platform: string, kind: "song" | "album" = "song") =>
    runHistory
      .filter((r) => r.release === release && r.platform === platform && (r.kind ?? "song") === kind)
      .map((r) => ({ date: r.date, value: r.position }));
  
  /** How many days the history actually covers — a chart should say so rather
   *  than implying it has watched a run from its first day. */
  export const runHistoryDays = new Set(runHistory.map((r) => r.date)).size;
  