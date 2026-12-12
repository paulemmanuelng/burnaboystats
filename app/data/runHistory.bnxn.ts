// GENERATED FILE — do not edit by hand.
  // Appended to by scripts/build-live-charts.mjs --artist=bnxn on every sweep.
  //
  // The long memory of BNXN's WORLDWIDE chart positions. The live
  // snapshot beside it knows only today; this knows every day it has watched, so
  // a run — "Dai Dai" at No. 1 on Spotify's global daily chart for 26 days — can
  // be plotted rather than only counted. One row per release, platform and day
  // (the day's latest reading). Collection began 2026-09-24;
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
    "date": "2026-09-24",
    "release": "Online",
    "platform": "Shazam",
    "position": 174
  },
  {
    "date": "2026-11-14",
    "release": "If You Like",
    "platform": "Shazam",
    "position": 200
  },
  {
    "date": "2026-11-20",
    "release": "Oh My",
    "platform": "Shazam",
    "position": 91
  },
  {
    "date": "2026-11-21",
    "release": "Oh My",
    "platform": "Shazam",
    "position": 62
  },
  {
    "date": "2026-11-22",
    "release": "Oh My",
    "platform": "Shazam",
    "position": 49
  },
  {
    "date": "2026-11-23",
    "release": "Oh My",
    "platform": "Shazam",
    "position": 42
  },
  {
    "date": "2026-11-24",
    "release": "Oh My",
    "platform": "Shazam",
    "position": 40
  },
  {
    "date": "2026-11-25",
    "release": "Oh My",
    "platform": "Shazam",
    "position": 40
  },
  {
    "date": "2026-11-26",
    "release": "Oh My",
    "platform": "Shazam",
    "position": 46
  },
  {
    "date": "2026-11-27",
    "release": "Oh My",
    "platform": "Shazam",
    "position": 56
  },
  {
    "date": "2026-11-28",
    "release": "Oh My",
    "platform": "Shazam",
    "position": 73
  },
  {
    "date": "2026-11-29",
    "release": "Oh My",
    "platform": "Shazam",
    "position": 88
  },
  {
    "date": "2026-11-30",
    "release": "Oh My",
    "platform": "Shazam",
    "position": 112
  },
  {
    "date": "2026-12-01",
    "release": "Oh My",
    "platform": "Shazam",
    "position": 112
  },
  {
    "date": "2026-12-02",
    "release": "Oh My",
    "platform": "Shazam",
    "position": 131
  },
  {
    "date": "2026-12-03",
    "release": "Oh My",
    "platform": "Shazam",
    "position": 162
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
  