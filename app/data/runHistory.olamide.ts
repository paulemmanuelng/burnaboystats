// GENERATED FILE — do not edit by hand.
  // Appended to by scripts/build-live-charts.mjs --artist=olamide on every sweep.
  //
  // The long memory of Olamide's WORLDWIDE chart positions. The live
  // snapshot beside it knows only today; this knows every day it has watched, so
  // a run — "Dai Dai" at No. 1 on Spotify's global daily chart for 26 days — can
  // be plotted rather than only counted. One row per release, platform and day
  // (the day's latest reading). Collection began 2026-10-01;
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
    "date": "2026-10-01",
    "release": "Metaverse",
    "platform": "Shazam",
    "position": 178
  },
  {
    "date": "2026-10-02",
    "release": "Metaverse",
    "platform": "Shazam",
    "position": 146
  },
  {
    "date": "2026-10-03",
    "release": "Metaverse",
    "platform": "Shazam",
    "position": 154
  },
  {
    "date": "2026-10-04",
    "release": "Metaverse",
    "platform": "Shazam",
    "position": 182
  },
  {
    "date": "2026-11-25",
    "release": "Jaiye",
    "platform": "Shazam",
    "position": 184
  },
  {
    "date": "2026-11-26",
    "release": "Jaiye",
    "platform": "Shazam",
    "position": 137
  },
  {
    "date": "2026-11-27",
    "release": "Jaiye",
    "platform": "Shazam",
    "position": 127
  },
  {
    "date": "2026-11-28",
    "release": "Jaiye",
    "platform": "Shazam",
    "position": 116
  },
  {
    "date": "2026-11-29",
    "release": "Jaiye",
    "platform": "Shazam",
    "position": 91
  },
  {
    "date": "2026-11-30",
    "release": "Jaiye",
    "platform": "Shazam",
    "position": 78
  },
  {
    "date": "2026-12-01",
    "release": "Jaiye",
    "platform": "Shazam",
    "position": 78
  },
  {
    "date": "2026-12-02",
    "release": "Jaiye",
    "platform": "Shazam",
    "position": 76
  },
  {
    "date": "2026-12-03",
    "release": "Jaiye",
    "platform": "Shazam",
    "position": 83
  },
  {
    "date": "2026-12-04",
    "release": "Jaiye",
    "platform": "Shazam",
    "position": 95
  },
  {
    "date": "2026-12-05",
    "release": "Jaiye",
    "platform": "Shazam",
    "position": 100
  },
  {
    "date": "2026-12-06",
    "release": "Jaiye",
    "platform": "Shazam",
    "position": 112
  },
  {
    "date": "2026-12-07",
    "release": "Jaiye",
    "platform": "Shazam",
    "position": 126
  },
  {
    "date": "2026-12-08",
    "release": "Jaiye",
    "platform": "Shazam",
    "position": 139
  },
  {
    "date": "2026-12-09",
    "release": "Jaiye",
    "platform": "Shazam",
    "position": 154
  },
  {
    "date": "2026-12-10",
    "release": "Jaiye",
    "platform": "Shazam",
    "position": 159
  },
  {
    "date": "2026-12-11",
    "release": "Jaiye",
    "platform": "Shazam",
    "position": 170
  },
  {
    "date": "2026-12-12",
    "release": "Jaiye",
    "platform": "Shazam",
    "position": 181
  },
  {
    "date": "2026-12-13",
    "release": "Jaiye",
    "platform": "Shazam",
    "position": 186
  },
  {
    "date": "2026-12-14",
    "release": "Jaiye",
    "platform": "Shazam",
    "position": 195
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
  