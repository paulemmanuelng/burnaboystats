// GENERATED FILE — do not edit by hand.
  // Rebuilt several times a day by scripts/build-live-charts.mjs --artist=tems from kworb's artist page.
  //
  // PLATFORM chart data for Tems: where each release is sitting RIGHT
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
  export const liveChartsUpdated = "2026-12-26";
  /** The minute the snapshot was taken, so a reader can tell a 17:20 board
   *  from a fresh one — the job fires a few times a day, not on the hour. */
  export const liveChartsBuiltAt = "2026-12-26T13:12Z";
  
  /** Every platform represented in the current snapshot. */
  export const livePlatforms: string[] = ["Apple Music","Deezer","Shazam","Spotify","Spotify Albums","YouTube","iTunes"];
  
  export const liveCharts: LiveRelease[] = [
  {
    "title": "Raindance",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "OM",
            "name": "Oman",
            "position": 12,
            "movement": -7
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 15,
            "movement": 2
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 15,
            "movement": -5
          },
          {
            "country": "BT",
            "name": "Bhutan",
            "position": 21,
            "movement": 91
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 21,
            "movement": 0
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 25,
            "movement": 0
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 25,
            "movement": -3
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 29,
            "movement": -6
          },
          {
            "country": "DZ",
            "name": "Algeria",
            "position": 37,
            "movement": 15
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 37,
            "movement": -5
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 39,
            "movement": 7
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 40,
            "movement": 39
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 45,
            "movement": -13
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 46,
            "movement": -14
          },
          {
            "country": "TM",
            "name": "Turkmenistan",
            "position": 46,
            "movement": -24
          },
          {
            "country": "AZ",
            "name": "Azerbaijan",
            "position": 48,
            "movement": -7
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 48,
            "movement": -7
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 50,
            "movement": -8
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 51,
            "movement": -11
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 52,
            "movement": -5
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 54,
            "movement": -11
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 55,
            "movement": -13
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 59,
            "movement": -9
          },
          {
            "country": "MN",
            "name": "Mongolia",
            "position": 62,
            "movement": 0
          },
          {
            "country": "NP",
            "name": "Nepal",
            "position": 64,
            "movement": -13
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 66,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 66,
            "movement": -44
          },
          {
            "country": "MV",
            "name": "Maldives",
            "position": 67,
            "movement": 1
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 68,
            "movement": -13
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 72,
            "movement": 9
          },
          {
            "country": "JO",
            "name": "Jordan",
            "position": 73,
            "movement": 14
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 79,
            "movement": -7
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 84,
            "movement": 42
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 91,
            "movement": -36
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 93,
            "movement": -8
          },
          {
            "country": "BN",
            "name": "Brunei Darussalam",
            "position": 95,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 96,
            "movement": -2
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 100,
            "movement": -4
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 101,
            "movement": 70
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 101,
            "movement": -23
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 104,
            "movement": 1
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 107,
            "movement": 55
          },
          {
            "country": "LB",
            "name": "Lebanon",
            "position": 108,
            "movement": -33
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 108,
            "movement": 40
          },
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 113,
            "movement": 77
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 115,
            "movement": 2
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 116,
            "movement": -14
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 125,
            "movement": -21
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 130,
            "movement": -77
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 132,
            "movement": -9
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 139,
            "movement": 40
          },
          {
            "country": "LA",
            "name": "Laos",
            "position": 140,
            "movement": -17
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 140,
            "movement": -30
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 143,
            "movement": -44
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 147,
            "movement": -47
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 148,
            "movement": -65
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 150,
            "movement": -71
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 157,
            "movement": -20
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 164,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 167,
            "movement": -111
          },
          {
            "country": "KH",
            "name": "Cambodia",
            "position": 169,
            "movement": -8
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 174,
            "movement": -24
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 178,
            "movement": -3
          },
          {
            "country": "AG",
            "name": "Antigua and Barbuda",
            "position": 183,
            "movement": -47
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 185,
            "movement": -23
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 186,
            "movement": -105
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 198,
            "movement": -38
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 199,
            "movement": -54
          }
        ]
      },
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "PT",
            "name": "Portugal",
            "position": 57,
            "movement": -3
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 63,
            "movement": -6
          },
          {
            "country": "TH",
            "name": "Thailand",
            "position": 78,
            "movement": 8
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 88,
            "movement": -5
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 91,
            "movement": 13
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 92,
            "movement": -9
          },
          {
            "country": "US",
            "name": "United States",
            "position": 93,
            "movement": -7
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 96,
            "movement": -6
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 106,
            "movement": 5
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 133,
            "movement": -16
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 133,
            "movement": -11
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 135,
            "movement": -3
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 138,
            "movement": 16
          },
          {
            "country": "CN",
            "name": "China",
            "position": 140,
            "movement": -17
          },
          {
            "country": "PH",
            "name": "Philippines",
            "position": 142,
            "movement": 9
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 149,
            "movement": 11
          },
          {
            "country": "PE",
            "name": "Peru",
            "position": 169,
            "movement": 12
          }
        ]
      },
      {
        "platform": "Spotify",
        "numberOnes": 0,
        "entries": [
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 65,
            "movement": -29
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 90,
            "movement": -35
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 100,
            "movement": -5
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 119,
            "movement": -17
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 129,
            "movement": 0
          },
          {
            "country": "GB",
            "name": "United Kingdom",
            "position": 134,
            "movement": -41
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 148,
            "movement": 5
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 148,
            "movement": -34
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 155,
            "movement": -93
          },
          {
            "country": "MA",
            "name": "Morocco",
            "position": 168,
            "movement": 12
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 173,
            "movement": -65
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 183,
            "movement": -64
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 194,
            "movement": -90
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 7,
            "movement": null,
            "status": "new"
          },
          {
            "country": "IN",
            "name": "India",
            "position": 8,
            "movement": -3
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 11,
            "movement": -1
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 11,
            "movement": -8
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 42,
            "movement": -15
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 43,
            "movement": 1
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 49,
            "movement": 27
          }
        ]
      },
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 28,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 50,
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
            "country": "AO",
            "name": "Angola",
            "position": 20,
            "movement": -3
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/02552930a9bbf685ec4f683ff0ca2029/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "WAIT FOR U",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SR",
            "name": "Suriname",
            "position": 25,
            "movement": 37
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 41,
            "movement": -4
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 53,
            "movement": -27
          },
          {
            "country": "US",
            "name": "United States",
            "position": 81,
            "movement": -1
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 87,
            "movement": -15
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 101,
            "movement": -16
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 105,
            "movement": -38
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 110,
            "movement": -13
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 111,
            "movement": -61
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 111,
            "movement": -31
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 113,
            "movement": -64
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 113,
            "movement": -12
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 122,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 142,
            "movement": 18
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 142,
            "movement": null,
            "status": "new"
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 144,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 147,
            "movement": 25
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 180,
            "movement": -29
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 191,
            "movement": -98
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/d1bd3da6698dd5eafc5b4514317039c4/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Born in the Wild",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "KE",
            "name": "Kenya",
            "position": 114,
            "movement": 43
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 149,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 155,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 161,
            "movement": -107
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 174,
            "movement": -34
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 192,
            "movement": -19
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 194,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 200,
            "movement": -78
          }
        ]
      },
      {
        "platform": "Spotify Albums",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 77,
            "movement": -7
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 183,
            "movement": -12
          }
        ]
      }
    ],
    "kind": "album",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/66c0e3ff739ce671cee90fea6eb1047c/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "For Broken Ears",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SR",
            "name": "Suriname",
            "position": 71,
            "movement": -32
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 125,
            "movement": 10
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 143,
            "movement": -18
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 165,
            "movement": -59
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 166,
            "movement": -17
          },
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 175,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 177,
            "movement": null,
            "status": "new"
          }
        ]
      },
      {
        "platform": "Spotify Albums",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 84,
            "movement": 15
          }
        ]
      }
    ],
    "kind": "album",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/53e9db9663c87b34723c17bcf9c2a8e8/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "What You Need",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 19,
            "movement": -6
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 60,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 130,
            "movement": -26
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 131,
            "movement": -14
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 4,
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
            "country": "US",
            "name": "United States",
            "position": 71,
            "movement": -5
          }
        ]
      },
      {
        "platform": "YouTube",
        "numberOnes": 0,
        "entries": [
          {
            "country": "US",
            "name": "United States",
            "position": 7,
            "movement": 1
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/584f40f4d2b62b611a7ab8561b656ff3/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Me & U",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 109,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 135,
            "movement": -57
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 193,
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
            "country": "NG",
            "name": "Nigeria",
            "position": 2,
            "movement": -1
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 20,
            "movement": -8
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 62,
            "movement": -16
          }
        ]
      },
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 82,
            "movement": 10
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/21ffdcad2bde4b25ba9a5a3a53193b05/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "African Love Story",
    "platforms": [
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "ZM",
            "name": "Zambia",
            "position": 5,
            "movement": 0
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 36,
            "movement": -6
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 51,
            "movement": -17
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 150,
            "movement": 3
          }
        ]
      },
      {
        "platform": "Spotify",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 165,
            "movement": -5
          }
        ]
      },
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TD",
            "name": "Chad",
            "position": 51,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-10",
    "cover": "https://cdn-images.dzcdn.net/images/cover/ce05cbc4b96c6856fa0954980a9ea9e5/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Essence",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "GM",
            "name": "Gambia",
            "position": 8,
            "movement": 0
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 16,
            "movement": 0
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 176,
            "movement": 13
          }
        ]
      },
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
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 178,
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
            "country": "NG",
            "name": "Nigeria",
            "position": 84,
            "movement": null,
            "status": "re"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/ee712ec0084d50159ae6564de833ce12/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Black Panther: Wakanda Forever - Music From and Inspired By",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 55,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SR",
            "name": "Suriname",
            "position": 66,
            "movement": -34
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
            "position": 55,
            "movement": -3
          }
        ]
      }
    ],
    "kind": "album",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/6d416dc66a55cc8914425c365c1e7b74/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Isaka II",
    "platforms": [
      {
        "platform": "Spotify",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 161,
            "movement": 16
          }
        ]
      },
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 194,
            "movement": -72
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-04",
    "cover": "https://cdn-images.dzcdn.net/images/cover/d015c74bed325b8928343913858fb3c2/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Free Mind",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 121,
            "movement": -40
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/53e9db9663c87b34723c17bcf9c2a8e8/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Damages",
    "platforms": [
      {
        "platform": "Spotify",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 189,
            "movement": -8
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-09",
    "cover": "https://cdn-images.dzcdn.net/images/cover/3d1528266cd1263f06d630c1c73376d5/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Fountains",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "KE",
            "name": "Kenya",
            "position": 152,
            "movement": -30
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/ea8f80f2edb20885ac8aed8751716794/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Love Is A Kingdom",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TD",
            "name": "Chad",
            "position": 112,
            "movement": 53
          }
        ]
      }
    ],
    "kind": "album",
    "firstSeen": "2026-12-19",
    "cover": "https://cdn-images.dzcdn.net/images/cover/584f40f4d2b62b611a7ab8561b656ff3/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "If Orange Was A Place - EP",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "GD",
            "name": "Grenada",
            "position": 84,
            "movement": 0
          }
        ]
      }
    ],
    "kind": "album",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/b3aea8ba7c55e2eafd6672ff29668bdb/500x500-000000-80-0-0.jpg"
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
  