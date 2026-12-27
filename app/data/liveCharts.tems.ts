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
  export const liveChartsUpdated = "2026-12-27";
  /** The minute the snapshot was taken, so a reader can tell a 17:20 board
   *  from a fresh one — the job fires a few times a day, not on the hour. */
  export const liveChartsBuiltAt = "2026-12-27T13:25Z";
  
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
            "position": 9,
            "movement": 3
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 12,
            "movement": 3
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 14,
            "movement": 11
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 18,
            "movement": 27
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 18,
            "movement": -3
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 21,
            "movement": 0
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 21,
            "movement": 4
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 25,
            "movement": 4
          },
          {
            "country": "TM",
            "name": "Turkmenistan",
            "position": 25,
            "movement": 21
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 31,
            "movement": 35
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 35,
            "movement": 11
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 35,
            "movement": 4
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 38,
            "movement": 12
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 39,
            "movement": 16
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 40,
            "movement": 8
          },
          {
            "country": "MN",
            "name": "Mongolia",
            "position": 44,
            "movement": 18
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 46,
            "movement": 8
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 46,
            "movement": 6
          },
          {
            "country": "JO",
            "name": "Jordan",
            "position": 47,
            "movement": 26
          },
          {
            "country": "AZ",
            "name": "Azerbaijan",
            "position": 52,
            "movement": -4
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 52,
            "movement": -15
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 61,
            "movement": 7
          },
          {
            "country": "NP",
            "name": "Nepal",
            "position": 61,
            "movement": 3
          },
          {
            "country": "DZ",
            "name": "Algeria",
            "position": 63,
            "movement": -26
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 65,
            "movement": 26
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 66,
            "movement": -15
          },
          {
            "country": "BT",
            "name": "Bhutan",
            "position": 70,
            "movement": -49
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 78,
            "movement": -6
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 86,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 90,
            "movement": -11
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 91,
            "movement": 39
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 91,
            "movement": 16
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 92,
            "movement": 51
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 99,
            "movement": 1
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 101,
            "movement": 47
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 105,
            "movement": 69
          },
          {
            "country": "LB",
            "name": "Lebanon",
            "position": 106,
            "movement": 2
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 106,
            "movement": -2
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 107,
            "movement": -14
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 108,
            "movement": 17
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 108,
            "movement": -7
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 108,
            "movement": 39
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 110,
            "movement": -2
          },
          {
            "country": "MV",
            "name": "Maldives",
            "position": 112,
            "movement": -45
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 115,
            "movement": 0
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 121,
            "movement": -81
          },
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 121,
            "movement": -8
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 121,
            "movement": 65
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 124,
            "movement": 40
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 128,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 128,
            "movement": 71
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 129,
            "movement": -70
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 129,
            "movement": 21
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 131,
            "movement": 9
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 137,
            "movement": 2
          },
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 140,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MM",
            "name": "Myanmar",
            "position": 143,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 152,
            "movement": -20
          },
          {
            "country": "KH",
            "name": "Cambodia",
            "position": 153,
            "movement": 16
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 155,
            "movement": 2
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 157,
            "movement": -41
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 164,
            "movement": -98
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 167,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 171,
            "movement": 7
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 183,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 187,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AG",
            "name": "Antigua and Barbuda",
            "position": 191,
            "movement": -8
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 196,
            "movement": -11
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
            "position": 55,
            "movement": 2
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 68,
            "movement": -5
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 84,
            "movement": 4
          },
          {
            "country": "TH",
            "name": "Thailand",
            "position": 84,
            "movement": -6
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 92,
            "movement": 0
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 95,
            "movement": -4
          },
          {
            "country": "US",
            "name": "United States",
            "position": 96,
            "movement": -3
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 97,
            "movement": -1
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 106,
            "movement": 0
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 119,
            "movement": 14
          },
          {
            "country": "PH",
            "name": "Philippines",
            "position": 130,
            "movement": 12
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 131,
            "movement": 2
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 133,
            "movement": 5
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 135,
            "movement": 0
          },
          {
            "country": "PE",
            "name": "Peru",
            "position": 137,
            "movement": 32
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 144,
            "movement": 5
          },
          {
            "country": "CN",
            "name": "China",
            "position": 156,
            "movement": -16
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 200,
            "movement": null,
            "status": "new"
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
            "position": 66,
            "movement": -1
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
            "position": 117,
            "movement": 2
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 142,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 147,
            "movement": 1
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 153,
            "movement": -5
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 155,
            "movement": 39
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 158,
            "movement": -29
          },
          {
            "country": "MA",
            "name": "Morocco",
            "position": 165,
            "movement": 3
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 182,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 187,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 189,
            "movement": -16
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 198,
            "movement": -108
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "AM",
            "name": "Armenia",
            "position": 3,
            "movement": 50
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 7,
            "movement": 67
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 13,
            "movement": -2
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 34,
            "movement": -21
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 35,
            "movement": -28
          },
          {
            "country": "IN",
            "name": "India",
            "position": 61,
            "movement": -53
          }
        ]
      },
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "FI",
            "name": "Finland",
            "position": 66,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 76,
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
            "country": "US",
            "name": "United States",
            "position": 37,
            "movement": 44
          },
          {
            "country": "SR",
            "name": "Suriname",
            "position": 39,
            "movement": -14
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 40,
            "movement": 13
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 59,
            "movement": -18
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 78,
            "movement": 32
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 87,
            "movement": 24
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 97,
            "movement": 4
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 112,
            "movement": 1
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 122,
            "movement": -35
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 138,
            "movement": -33
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 141,
            "movement": 1
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 145,
            "movement": -34
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 148,
            "movement": 32
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 160,
            "movement": 31
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 176,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AG",
            "name": "Antigua and Barbuda",
            "position": 198,
            "movement": null,
            "status": "new"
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
            "position": 134,
            "movement": -20
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 149,
            "movement": 0
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 152,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 161,
            "movement": 33
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 185,
            "movement": -11
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 186,
            "movement": 6
          },
          {
            "country": "DZ",
            "name": "Algeria",
            "position": 196,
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
    "title": "What You Need",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 48,
            "movement": -29
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 149,
            "movement": -18
          },
          {
            "country": "US",
            "name": "United States",
            "position": 162,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 187,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 189,
            "movement": -59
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
            "position": 10,
            "movement": -6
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
            "position": 69,
            "movement": 2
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
            "position": 37,
            "movement": -1
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 52,
            "movement": -1
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 134,
            "movement": 16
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
            "position": 135,
            "movement": 30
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
            "position": 63,
            "movement": -12
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-10",
    "cover": "https://cdn-images.dzcdn.net/images/cover/ce05cbc4b96c6856fa0954980a9ea9e5/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Me & U",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 1,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 1,
            "movement": 1
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 25,
            "movement": -5
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 83,
            "movement": -20
          }
        ]
      },
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "AO",
            "name": "Angola",
            "position": 156,
            "movement": -21
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 176,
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
            "country": "ID",
            "name": "Indonesia",
            "position": 89,
            "movement": -7
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/21ffdcad2bde4b25ba9a5a3a53193b05/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "For Broken Ears",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "UG",
            "name": "Uganda",
            "position": 71,
            "movement": 72
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 150,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 153,
            "movement": 13
          },
          {
            "country": "SR",
            "name": "Suriname",
            "position": 176,
            "movement": -105
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 196,
            "movement": -71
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
            "position": 17,
            "movement": -1
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 189,
            "movement": -13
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
            "position": 160,
            "movement": -47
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
            "country": "TD",
            "name": "Chad",
            "position": 96,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SR",
            "name": "Suriname",
            "position": 134,
            "movement": -68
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
            "position": 77,
            "movement": -22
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
            "position": 151,
            "movement": 10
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
            "position": 183,
            "movement": 11
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-04",
    "cover": "https://cdn-images.dzcdn.net/images/cover/d015c74bed325b8928343913858fb3c2/500x500-000000-80-0-0.jpg"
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
            "position": 184,
            "movement": 5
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
            "position": 133,
            "movement": 19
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
            "country": "UG",
            "name": "Uganda",
            "position": 183,
            "movement": null,
            "status": "new"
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
  },
  {
    "title": "African Love Story (From Children of Blood and Bone)",
    "kind": "song",
    "platforms": [
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 81,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "firstSeen": "2026-12-27",
    "cover": "https://cdn-images.dzcdn.net/images/cover/ce05cbc4b96c6856fa0954980a9ea9e5/500x500-000000-80-0-0.jpg"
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
  