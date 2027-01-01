// GENERATED FILE — do not edit by hand.
  // Rebuilt several times a day by scripts/build-live-charts.mjs --artist=fally-ipupa from kworb's artist page.
  //
  // PLATFORM chart data for Fally Ipupa: where each release is sitting RIGHT
  // NOW on Spotify, Apple Music, iTunes, Deezer, Shazam and YouTube country
  // charts. This is not official-chart data — the official national peaks that
  // feed the site's headline totals live elsewhere, and the two are kept apart
  // on purpose.
  
  import { countriesOf } from "../lib/liveChartMeta";
  
  export interface LiveEntry {
    country: string; // ISO alpha-2
    name: string;
    position: number;
    // Movement against the chart's previous edition: 0 = no change, null = the
    // source flagged a new/re-entry, absent = the source reports no movement for
    // this platform at all (YouTube). Absent and null are different facts.
    movement?: number | null;
    /** Why there is no movement: the source flagged a new entry or a re-entry. */
    status?: "new" | "re";
  }
  
  export interface LivePlatform {
    platform: string;
    numberOnes: number;
    entries: LiveEntry[];
  }
  
  export interface LiveRelease {
    title: string;
    kind: "song" | "album";
    /** Release artwork, resolved at build time. Absent means unresolved — the
     *  page draws a monogram rather than borrowing another release's cover. */
    cover?: string;
    /** The snapshot date (ISO) this release first appeared on this board,
     *  carried from run to run. A new release's missing cover has a 7-day
     *  grace before it counts against the artwork floor (scripts/live-artists.mjs).
     *  "2026-01-01" means it was already here when the date began to be
     *  recorded (18 Oct 2026). Absent on a file whose covers are not resolved
     *  at build time. Bookkeeping only: the live-charts API leaves it out
     *  (withApiCountryCodes, app/lib/liveChartMeta.ts). */
    firstSeen?: string;
    platforms: LivePlatform[];
  }
  
  /** When this snapshot was taken (ISO date). */
  export const liveChartsUpdated = "2027-01-01";
  /** The minute the snapshot was taken, so a reader can tell a 17:20 board
   *  from a fresh one — the job fires a few times a day, not on the hour. */
  export const liveChartsBuiltAt = "2027-01-01T07:00Z";
  
  /** Every platform represented in the current snapshot. */
  export const livePlatforms: string[] = ["Apple Music","Deezer","Shazam","YouTube","iTunes"];
  
  export const liveCharts: LiveRelease[] = [
  {
    "title": "XX : Délirium",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 2,
        "entries": [
          {
            "country": "TD",
            "name": "Chad",
            "position": 1,
            "movement": 17
          },
          {
            "country": "TN",
            "name": "Tunisia",
            "position": 1,
            "movement": 1
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 3,
            "movement": 1
          },
          {
            "country": "GW",
            "name": "Guinea-Bissau",
            "position": 4,
            "movement": -3
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 6,
            "movement": 4
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 12,
            "movement": 15
          },
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 12,
            "movement": -1
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 14,
            "movement": 35
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 31,
            "movement": -2
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 43,
            "movement": -7
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 58,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 62,
            "movement": 24
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 64,
            "movement": 6
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 77,
            "movement": 7
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 87,
            "movement": 12
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 91,
            "movement": 77
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 116,
            "movement": -17
          },
          {
            "country": "FR",
            "name": "France",
            "position": 163,
            "movement": -14
          }
        ]
      }
    ],
    "kind": "album",
    "firstSeen": "2026-12-31",
    "cover": "https://i.scdn.co/image/ab67616d00001e021a43d9bad13b796e8f49fee1"
  },
  {
    "title": "Formule 7",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "GW",
            "name": "Guinea-Bissau",
            "position": 3,
            "movement": 2
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 5,
            "movement": 3
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 10,
            "movement": 24
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 14,
            "movement": 9
          },
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 22,
            "movement": -1
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 25,
            "movement": 42
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 45,
            "movement": -4
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 57,
            "movement": -8
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 57,
            "movement": -9
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 91,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 92,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 135,
            "movement": 48
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 148,
            "movement": null,
            "status": "new"
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 42,
            "movement": 1
          }
        ]
      }
    ],
    "kind": "album",
    "firstSeen": "2026-12-31",
    "cover": "https://i.scdn.co/image/ab67616d00001e02e12bb62655e72073a6fbb630"
  },
  {
    "title": "XX",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "GW",
            "name": "Guinea-Bissau",
            "position": 5,
            "movement": 9
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 12,
            "movement": 1
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 15,
            "movement": -6
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 19,
            "movement": -2
          },
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 30,
            "movement": -5
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 35,
            "movement": -21
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 54,
            "movement": 50
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 61,
            "movement": 10
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 66,
            "movement": -43
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 71,
            "movement": -9
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 104,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 168,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "album",
    "firstSeen": "2026-12-31",
    "cover": "https://i.scdn.co/image/ab67616d00001e0211776a43f15f712fdda0d6f8"
  },
  {
    "title": "Deux êtres",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 26,
            "movement": 7
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 37,
            "movement": 5
          },
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 110,
            "movement": -8
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 115,
            "movement": -41
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 134,
            "movement": null,
            "status": "new"
          }
        ]
      },
      {
        "platform": "YouTube",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 2,
            "movement": -1
          },
          {
            "country": "CD",
            "name": "Dem. Rep. of the Congo",
            "position": 4,
            "movement": 0
          },
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 16,
            "movement": -1
          }
        ]
      },
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 25,
            "movement": -3
          },
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 35,
            "movement": -1
          }
        ]
      },
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 75,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/909f0192583b9a5d73dad28229647332/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Doucement",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TD",
            "name": "Chad",
            "position": 2,
            "movement": 50
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 38,
            "movement": 4
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 65,
            "movement": -16
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 92,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 106,
            "movement": -42
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 128,
            "movement": 33
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 198,
            "movement": null,
            "status": "new"
          }
        ]
      },
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 98,
            "movement": 4
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 200,
            "movement": null,
            "status": "new"
          }
        ]
      },
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SN",
            "name": "Senegal",
            "position": 17,
            "movement": 51
          },
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 33,
            "movement": 1
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://i.scdn.co/image/ab67616d00001e02ff4048cd2b32080916d46cc6"
  },
  {
    "title": "Lost",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 49,
            "movement": 1
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 71,
            "movement": -50
          },
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 129,
            "movement": -17
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 180,
            "movement": null,
            "status": "new"
          }
        ]
      },
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 17,
            "movement": 2
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 48,
            "movement": 0
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 177,
            "movement": null,
            "status": "new"
          }
        ]
      },
      {
        "platform": "YouTube",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CD",
            "name": "Dem. Rep. of the Congo",
            "position": 8,
            "movement": -3
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 11,
            "movement": -4
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/09422f55197ec57417a5742ce5801f13/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Tokooos II Gold",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "GW",
            "name": "Guinea-Bissau",
            "position": 11,
            "movement": -5
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 15,
            "movement": -6
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 50,
            "movement": -8
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 61,
            "movement": -3
          },
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 65,
            "movement": 5
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 82,
            "movement": -9
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 120,
            "movement": 57
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 163,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 169,
            "movement": -64
          }
        ]
      }
    ],
    "kind": "album",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/d82029320d51d4377cebab3e85199b6f/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Alliance",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "GW",
            "name": "Guinea-Bissau",
            "position": 42,
            "movement": 121
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 47,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 90,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 90,
            "movement": 19
          },
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 176,
            "movement": -17
          }
        ]
      },
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 138,
            "movement": -9
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 154,
            "movement": -1
          }
        ]
      },
      {
        "platform": "YouTube",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 14,
            "movement": -2
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/3fe8bab2b533ba57ae8fe55465cb2710/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Tokooos",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TD",
            "name": "Chad",
            "position": 21,
            "movement": 0
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 27,
            "movement": 11
          },
          {
            "country": "GW",
            "name": "Guinea-Bissau",
            "position": 29,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 57,
            "movement": 20
          },
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 60,
            "movement": 9
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 94,
            "movement": -41
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 102,
            "movement": 96
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 125,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "album",
    "firstSeen": "2026-12-31",
    "cover": "https://i.scdn.co/image/ab67616d00001e02b3fe6859a8dfa45482b971b1"
  },
  {
    "title": "Pépélé",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 38,
            "movement": -3
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 135,
            "movement": -60
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 158,
            "movement": -29
          }
        ]
      },
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 30,
            "movement": -5
          },
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 63,
            "movement": -1
          }
        ]
      },
      {
        "platform": "YouTube",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 12,
            "movement": -4
          },
          {
            "country": "CD",
            "name": "Dem. Rep. of the Congo",
            "position": 20,
            "movement": -5
          }
        ]
      },
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 10,
            "movement": 32
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/09422f55197ec57417a5742ce5801f13/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Delirium",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 39,
            "movement": 19
          },
          {
            "country": "TN",
            "name": "Tunisia",
            "position": 65,
            "movement": 96
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 139,
            "movement": -16
          },
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 175,
            "movement": -19
          }
        ]
      },
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 55,
            "movement": -1
          },
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 68,
            "movement": -3
          }
        ]
      },
      {
        "platform": "YouTube",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CD",
            "name": "Dem. Rep. of the Congo",
            "position": 3,
            "movement": -1
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/e35f11a02995caf3b2d3b60e48bbb63b/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Mayday",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "GW",
            "name": "Guinea-Bissau",
            "position": 23,
            "movement": -2
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 132,
            "movement": 3
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 157,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 197,
            "movement": null,
            "status": "new"
          }
        ]
      },
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "ZM",
            "name": "Zambia",
            "position": 100,
            "movement": -4
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 114,
            "movement": -1
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 153,
            "movement": -8
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/3fe8bab2b533ba57ae8fe55465cb2710/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Control",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TD",
            "name": "Chad",
            "position": 59,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 70,
            "movement": -17
          },
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 90,
            "movement": -15
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 94,
            "movement": -43
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 107,
            "movement": -21
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 124,
            "movement": 7
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 35,
            "movement": 0
          }
        ]
      }
    ],
    "kind": "album",
    "firstSeen": "2026-12-31",
    "cover": "https://i.scdn.co/image/ab67616d00001e02d818e52afbec6a30eb33c986"
  },
  {
    "title": "Miss Lolo",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TD",
            "name": "Chad",
            "position": 21,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GW",
            "name": "Guinea-Bissau",
            "position": 49,
            "movement": -44
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 60,
            "movement": 8
          }
        ]
      },
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 82,
            "movement": -6
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 85,
            "movement": -11
          }
        ]
      },
      {
        "platform": "YouTube",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 10,
            "movement": 0
          },
          {
            "country": "CD",
            "name": "Dem. Rep. of the Congo",
            "position": 18,
            "movement": -8
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/e35f11a02995caf3b2d3b60e48bbb63b/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Je n'aime que toi",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 40,
            "movement": -3
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 127,
            "movement": -25
          },
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 157,
            "movement": 9
          },
          {
            "country": "TN",
            "name": "Tunisia",
            "position": 170,
            "movement": -77
          }
        ]
      },
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 11,
            "movement": -1
          },
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 16,
            "movement": 1
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/e35f11a02995caf3b2d3b60e48bbb63b/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Jam",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 43,
            "movement": 24
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 66,
            "movement": 19
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 87,
            "movement": -14
          }
        ]
      },
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "ZM",
            "name": "Zambia",
            "position": 193,
            "movement": null,
            "status": "new"
          }
        ]
      },
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 59,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/09422f55197ec57417a5742ce5801f13/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Power \"Kosa Leka\", Vol. 1",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 33,
            "movement": 23
          },
          {
            "country": "GW",
            "name": "Guinea-Bissau",
            "position": 39,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 105,
            "movement": 0
          },
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 109,
            "movement": -10
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 126,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "album",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/1458fcba064daafe1f48caec6e1e0342/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Arsenal de belles mélodies",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 28,
            "movement": 18
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 51,
            "movement": -15
          },
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 94,
            "movement": -9
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 167,
            "movement": null,
            "status": "new"
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 69,
            "movement": 0
          }
        ]
      }
    ],
    "kind": "album",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/f44c79f35ac5c1fd5b809b84e87ac6c1/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Kitamata",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TN",
            "name": "Tunisia",
            "position": 102,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 188,
            "movement": null,
            "status": "new"
          }
        ]
      },
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 166,
            "movement": -2
          }
        ]
      },
      {
        "platform": "YouTube",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CD",
            "name": "Dem. Rep. of the Congo",
            "position": 2,
            "movement": 1
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/e35f11a02995caf3b2d3b60e48bbb63b/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Droit chemin",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 20,
            "movement": 44
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 72,
            "movement": 27
          },
          {
            "country": "GW",
            "name": "Guinea-Bissau",
            "position": 85,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 88,
            "movement": -2
          }
        ]
      }
    ],
    "kind": "album",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/f2ff8af71901375e4e018410edba3b54/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Afsana",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TD",
            "name": "Chad",
            "position": 61,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 128,
            "movement": 52
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 6,
            "movement": -1
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/3fe8bab2b533ba57ae8fe55465cb2710/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Amore",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "GW",
            "name": "Guinea-Bissau",
            "position": 77,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 191,
            "movement": null,
            "status": "new"
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "GM",
            "name": "Gambia",
            "position": 30,
            "movement": 0
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/93f97fc8b4bf3246af1c38906b8662da/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Ma diva",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 168,
            "movement": null,
            "status": "new"
          }
        ]
      },
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 107,
            "movement": -6
          }
        ]
      },
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 91,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/09422f55197ec57417a5742ce5801f13/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Sans Limite",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TN",
            "name": "Tunisia",
            "position": 104,
            "movement": null,
            "status": "new"
          }
        ]
      },
      {
        "platform": "YouTube",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CD",
            "name": "Dem. Rep. of the Congo",
            "position": 7,
            "movement": -1
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/e35f11a02995caf3b2d3b60e48bbb63b/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Un Jour",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 41,
            "movement": 10
          },
          {
            "country": "TN",
            "name": "Tunisia",
            "position": 76,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/e35f11a02995caf3b2d3b60e48bbb63b/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "S U I S - M O I",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 86,
            "movement": -20
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 97,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://i.scdn.co/image/ab67616d00001e02f788f9cd52aac713e2816301"
  },
  {
    "title": "Complices",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TN",
            "name": "Tunisia",
            "position": 67,
            "movement": 115
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 200,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/e35f11a02995caf3b2d3b60e48bbb63b/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Binôme",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TN",
            "name": "Tunisia",
            "position": 70,
            "movement": null,
            "status": "new"
          }
        ]
      },
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 181,
            "movement": -8
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/e35f11a02995caf3b2d3b60e48bbb63b/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Wanna Dance",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TD",
            "name": "Chad",
            "position": 159,
            "movement": null,
            "status": "new"
          }
        ]
      },
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 92,
            "movement": -45
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/e35f11a02995caf3b2d3b60e48bbb63b/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Na Ye Te",
    "platforms": [
      {
        "platform": "YouTube",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CD",
            "name": "Dem. Rep. of the Congo",
            "position": 6,
            "movement": 2
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 17,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/e35f11a02995caf3b2d3b60e48bbb63b/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Figure de style",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TN",
            "name": "Tunisia",
            "position": 64,
            "movement": 45
          }
        ]
      },
      {
        "platform": "YouTube",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CD",
            "name": "Dem. Rep. of the Congo",
            "position": 9,
            "movement": -2
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/e35f11a02995caf3b2d3b60e48bbb63b/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Bonheur parfait",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TN",
            "name": "Tunisia",
            "position": 33,
            "movement": 57
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/e35f11a02995caf3b2d3b60e48bbb63b/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Raison de vivre",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TN",
            "name": "Tunisia",
            "position": 63,
            "movement": 28
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/e35f11a02995caf3b2d3b60e48bbb63b/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Euphorie",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TN",
            "name": "Tunisia",
            "position": 69,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/e35f11a02995caf3b2d3b60e48bbb63b/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Ndoki",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "GW",
            "name": "Guinea-Bissau",
            "position": 73,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/1458fcba064daafe1f48caec6e1e0342/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Un coup",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "GW",
            "name": "Guinea-Bissau",
            "position": 74,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/93f97fc8b4bf3246af1c38906b8662da/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "cœur Amoureux",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 82,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2027-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/3fe8bab2b533ba57ae8fe55465cb2710/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Service",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "GW",
            "name": "Guinea-Bissau",
            "position": 85,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/1458fcba064daafe1f48caec6e1e0342/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Faya Benz",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TN",
            "name": "Tunisia",
            "position": 87,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/e35f11a02995caf3b2d3b60e48bbb63b/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Bakanja",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "GW",
            "name": "Guinea-Bissau",
            "position": 90,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/f2ff8af71901375e4e018410edba3b54/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Bad Boy",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TD",
            "name": "Chad",
            "position": 90,
            "movement": -65
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://i.scdn.co/image/ab67616d00001e02db3de60185c03e939569d9ee"
  },
  {
    "title": "À Kinshasa",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 45,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/ac0ec199892ba83b2f8969a592530a79/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Victoire",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TN",
            "name": "Tunisia",
            "position": 100,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/e35f11a02995caf3b2d3b60e48bbb63b/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "207",
    "platforms": [
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 75,
            "movement": 2
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/64f2f24b275dca4c692f61f65c9001a8/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Likolo",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TD",
            "name": "Chad",
            "position": 113,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://i.scdn.co/image/ab67616d00001e02f440c667aa267f688ad27dff"
  },
  {
    "title": "Juste une danse",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TD",
            "name": "Chad",
            "position": 150,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/59bafac51ad27cc365786688cf1c3219/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Sans illusion",
    "platforms": [
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 119,
            "movement": -5
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/e35f11a02995caf3b2d3b60e48bbb63b/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Mo perso",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TN",
            "name": "Tunisia",
            "position": 156,
            "movement": -61
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/e35f11a02995caf3b2d3b60e48bbb63b/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "SL",
    "platforms": [
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 122,
            "movement": 6
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/3fe8bab2b533ba57ae8fe55465cb2710/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Esengo",
    "platforms": [
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 127,
            "movement": -14
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/045fbe65beaac9fba8612f92dcfee8cf/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Advienne que pourra",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TN",
            "name": "Tunisia",
            "position": 167,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/e35f11a02995caf3b2d3b60e48bbb63b/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Mal accompagné",
    "platforms": [
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 140,
            "movement": -4
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/3fe8bab2b533ba57ae8fe55465cb2710/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "MH",
    "platforms": [
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 145,
            "movement": -10
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/3fe8bab2b533ba57ae8fe55465cb2710/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Amour Assassin",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 191,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/1458fcba064daafe1f48caec6e1e0342/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Nourrisson",
    "platforms": [
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 169,
            "movement": 2
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/1458fcba064daafe1f48caec6e1e0342/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Inama",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 143,
            "movement": -2
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/045fbe65beaac9fba8612f92dcfee8cf/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Palabre",
    "platforms": [
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 189,
            "movement": -10
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/e35f11a02995caf3b2d3b60e48bbb63b/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Fally Ipupa : Live à l'Olympia",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TD",
            "name": "Chad",
            "position": 46,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "album",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/909f0192583b9a5d73dad28229647332/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Tokooos II",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 31,
            "movement": 0
          }
        ]
      }
    ],
    "kind": "album",
    "firstSeen": "2026-12-31",
    "cover": "https://i.scdn.co/image/ab67616d00001e02e653503a1acad0fbbdddc1ba"
  }
];
  
  /** Totals, derived so they can never disagree with the data above. */
  export const livePlacementCount = liveCharts.reduce(
    (n, r) => n + r.platforms.reduce((m, p) => m + p.entries.length, 0),
    0
  );
  export const liveNumberOnes = liveCharts.reduce(
    (n, r) => n + r.platforms.reduce((m, p) => m + p.numberOnes, 0),
    0
  );
  // Counted by the site's own rule (app/lib/liveChartMeta.ts): kworb labels
  // Britain "UK" on five platforms and "GB" on Spotify's, and emits "WW" for
  // its worldwide chart. A raw code count claimed the UK twice and the world
  // as a nation — the share card said 151 countries where the page said 149.
  export const liveCountryCount = countriesOf(
    liveCharts.flatMap((r) => r.platforms.flatMap((p) => p.entries))
  );
  
  /** Placements per platform, biggest first — powers the summary row. */
  export const livePlatformTotals: { platform: string; placements: number; numberOnes: number }[] =
    livePlatforms
      .map((platform) => {
        const blocks = liveCharts.flatMap((r) => r.platforms.filter((p) => p.platform === platform));
        return {
          platform,
          placements: blocks.reduce((n, p) => n + p.entries.length, 0),
          numberOnes: blocks.reduce((n, p) => n + p.numberOnes, 0),
        };
      })
      .sort((a, b) => b.placements - a.placements);
  