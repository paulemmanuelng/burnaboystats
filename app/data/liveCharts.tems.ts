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
  export const liveChartsUpdated = "2026-12-20";
  /** The minute the snapshot was taken, so a reader can tell a 17:20 board
   *  from a fresh one — the job fires a few times a day, not on the hour. */
  export const liveChartsBuiltAt = "2026-12-20T12:25Z";
  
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
            "country": "QA",
            "name": "Qatar",
            "position": 5,
            "movement": 9
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 8,
            "movement": 7
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 11,
            "movement": 22
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 12,
            "movement": 4
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 13,
            "movement": 3
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 20,
            "movement": 29
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 22,
            "movement": -2
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 23,
            "movement": 30
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 26,
            "movement": -4
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 27,
            "movement": 7
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 28,
            "movement": -1
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 28,
            "movement": -3
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 30,
            "movement": 3
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 32,
            "movement": -8
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 34,
            "movement": -10
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 37,
            "movement": -15
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 39,
            "movement": -3
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 43,
            "movement": 48
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 43,
            "movement": -4
          },
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 43,
            "movement": -12
          },
          {
            "country": "MN",
            "name": "Mongolia",
            "position": 45,
            "movement": 6
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 46,
            "movement": null,
            "status": "new"
          },
          {
            "country": "JO",
            "name": "Jordan",
            "position": 46,
            "movement": 1
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 49,
            "movement": -10
          },
          {
            "country": "MV",
            "name": "Maldives",
            "position": 52,
            "movement": 46
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 52,
            "movement": -5
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 56,
            "movement": 30
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 59,
            "movement": -4
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 63,
            "movement": -29
          },
          {
            "country": "LB",
            "name": "Lebanon",
            "position": 64,
            "movement": 16
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 64,
            "movement": -10
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 65,
            "movement": -12
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 66,
            "movement": -17
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 68,
            "movement": -5
          },
          {
            "country": "AZ",
            "name": "Azerbaijan",
            "position": 70,
            "movement": 8
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 73,
            "movement": -11
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 75,
            "movement": 9
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 78,
            "movement": -11
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 80,
            "movement": 9
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 80,
            "movement": 1
          },
          {
            "country": "TM",
            "name": "Turkmenistan",
            "position": 80,
            "movement": 8
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 81,
            "movement": 3
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 82,
            "movement": -17
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 83,
            "movement": -10
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 84,
            "movement": -46
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 91,
            "movement": -35
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 97,
            "movement": -6
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 98,
            "movement": -18
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 99,
            "movement": -8
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 99,
            "movement": -25
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 100,
            "movement": -59
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 101,
            "movement": 8
          },
          {
            "country": "BT",
            "name": "Bhutan",
            "position": 102,
            "movement": -41
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 111,
            "movement": -40
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 113,
            "movement": -43
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 125,
            "movement": null,
            "status": "new"
          },
          {
            "country": "DZ",
            "name": "Algeria",
            "position": 126,
            "movement": -95
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 128,
            "movement": 1
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 128,
            "movement": -34
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 130,
            "movement": -21
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 132,
            "movement": -6
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 133,
            "movement": -14
          },
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 135,
            "movement": -17
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 138,
            "movement": -15
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 142,
            "movement": -23
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 145,
            "movement": -21
          },
          {
            "country": "LA",
            "name": "Laos",
            "position": 146,
            "movement": -25
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 153,
            "movement": -112
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 160,
            "movement": -107
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 165,
            "movement": -56
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 168,
            "movement": -6
          },
          {
            "country": "SR",
            "name": "Suriname",
            "position": 171,
            "movement": -160
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 174,
            "movement": -36
          },
          {
            "country": "LK",
            "name": "Sri Lanka",
            "position": 175,
            "movement": -22
          },
          {
            "country": "KH",
            "name": "Cambodia",
            "position": 176,
            "movement": null,
            "status": "new"
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 178,
            "movement": 12
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 185,
            "movement": -2
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 185,
            "movement": -4
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 186,
            "movement": -32
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 191,
            "movement": -88
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 195,
            "movement": -10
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
            "position": 27,
            "movement": 1
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 49,
            "movement": -5
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 58,
            "movement": -4
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 64,
            "movement": -6
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 66,
            "movement": -10
          },
          {
            "country": "GB",
            "name": "United Kingdom",
            "position": 69,
            "movement": -5
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 83,
            "movement": -6
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 85,
            "movement": -10
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 85,
            "movement": -7
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 89,
            "movement": 10
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 93,
            "movement": -1
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 95,
            "movement": -21
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 95,
            "movement": -20
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 105,
            "movement": -5
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 117,
            "movement": -15
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 134,
            "movement": -13
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 137,
            "movement": -6
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 138,
            "movement": -9
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 142,
            "movement": -32
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 143,
            "movement": -3
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 146,
            "movement": -25
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 153,
            "movement": -22
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 154,
            "movement": -28
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 161,
            "movement": -7
          },
          {
            "country": "MA",
            "name": "Morocco",
            "position": 185,
            "movement": -14
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 189,
            "movement": 3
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
            "position": 56,
            "movement": 0
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 61,
            "movement": -1
          },
          {
            "country": "US",
            "name": "United States",
            "position": 65,
            "movement": 1
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 77,
            "movement": -14
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 77,
            "movement": -1
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 93,
            "movement": 2
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 93,
            "movement": -2
          },
          {
            "country": "CN",
            "name": "China",
            "position": 104,
            "movement": 5
          },
          {
            "country": "TH",
            "name": "Thailand",
            "position": 107,
            "movement": 9
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 116,
            "movement": -3
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 124,
            "movement": 4
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 129,
            "movement": -15
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 135,
            "movement": -5
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 169,
            "movement": -18
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 175,
            "movement": 4
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 186,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 187,
            "movement": 2
          },
          {
            "country": "MY",
            "name": "Malaysia",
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
            "country": "SZ",
            "name": "Eswatini",
            "position": 3,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 6,
            "movement": 85
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 6,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 9,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 67,
            "movement": -13
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 92,
            "movement": -50
          },
          {
            "country": "IN",
            "name": "India",
            "position": 131,
            "movement": -52
          }
        ]
      },
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 70,
            "movement": 7
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 92,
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
            "country": "BM",
            "name": "Bermuda",
            "position": 17,
            "movement": 12
          },
          {
            "country": "US",
            "name": "United States",
            "position": 39,
            "movement": -6
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 56,
            "movement": 102
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 59,
            "movement": 11
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 62,
            "movement": -2
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 67,
            "movement": -22
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 69,
            "movement": -17
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 73,
            "movement": -2
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 83,
            "movement": 2
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 83,
            "movement": -5
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 90,
            "movement": -44
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 99,
            "movement": -19
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 104,
            "movement": -9
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 113,
            "movement": 15
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 129,
            "movement": 8
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 141,
            "movement": -63
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 143,
            "movement": 9
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 144,
            "movement": -26
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 147,
            "movement": -22
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 163,
            "movement": -127
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 165,
            "movement": -8
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 166,
            "movement": -21
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 168,
            "movement": -27
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 179,
            "movement": 0
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 182,
            "movement": -20
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 183,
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
    "title": "What You Need",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 10,
            "movement": -4
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 75,
            "movement": 82
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 84,
            "movement": 0
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 91,
            "movement": -29
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 158,
            "movement": 42
          },
          {
            "country": "US",
            "name": "United States",
            "position": 180,
            "movement": 15
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 192,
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
            "country": "GH",
            "name": "Ghana",
            "position": 192,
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
            "position": 47,
            "movement": -3
          }
        ]
      },
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 55,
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
    "title": "For Broken Ears",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "LR",
            "name": "Liberia",
            "position": 42,
            "movement": -37
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 102,
            "movement": 64
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 136,
            "movement": -29
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 141,
            "movement": -20
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 146,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 152,
            "movement": 2
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 163,
            "movement": -15
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 167,
            "movement": -1
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 182,
            "movement": -43
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 182,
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
            "position": 99,
            "movement": 18
          }
        ]
      }
    ],
    "kind": "album",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/53e9db9663c87b34723c17bcf9c2a8e8/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Born in the Wild",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BB",
            "name": "Barbados",
            "position": 74,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 129,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 143,
            "movement": 7
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 158,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 166,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 172,
            "movement": -22
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 188,
            "movement": -27
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 188,
            "movement": -23
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 191,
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
            "position": 70,
            "movement": 10
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 171,
            "movement": 4
          }
        ]
      }
    ],
    "kind": "album",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/66c0e3ff739ce671cee90fea6eb1047c/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Me & U",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "GW",
            "name": "Guinea-Bissau",
            "position": 53,
            "movement": null,
            "status": "new"
          },
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 91,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 120,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 155,
            "movement": 22
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 185,
            "movement": -20
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 57,
            "movement": -23
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 98,
            "movement": -22
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 106,
            "movement": -6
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
            "position": 68,
            "movement": 3
          },
          {
            "country": "PH",
            "name": "Philippines",
            "position": 131,
            "movement": -23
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
            "position": 3,
            "movement": 1
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 16,
            "movement": -1
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 29,
            "movement": 0
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 198,
            "movement": null,
            "status": "new"
          }
        ]
      },
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 132,
            "movement": -28
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 185,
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
            "country": "NG",
            "name": "Nigeria",
            "position": 134,
            "movement": -26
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
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TD",
            "name": "Chad",
            "position": 44,
            "movement": -11
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 170,
            "movement": 7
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
            "position": 7,
            "movement": 0
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 20,
            "movement": 0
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
    "title": "Love Is A Kingdom",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "DM",
            "name": "Dominica",
            "position": 48,
            "movement": null,
            "status": "new"
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 84,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 164,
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
    "title": "Damages",
    "platforms": [
      {
        "platform": "Spotify",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 170,
            "movement": -40
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "QA",
            "name": "Qatar",
            "position": 44,
            "movement": -24
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-09",
    "cover": "https://cdn-images.dzcdn.net/images/cover/3d1528266cd1263f06d630c1c73376d5/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "What You Need - A COLORS SHOW",
    "platforms": [
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 56,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-20",
    "cover": "https://cdn-images.dzcdn.net/images/cover/8e6a8bc36abf9401abf57794db386b13/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Burning",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 71,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-18",
    "cover": "https://cdn-images.dzcdn.net/images/cover/aeeee8ad4c59f8b6440d19006f0f06e7/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Free Mind",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 184,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/53e9db9663c87b34723c17bcf9c2a8e8/500x500-000000-80-0-0.jpg"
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
            "position": 181,
            "movement": -5
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-04",
    "cover": "https://cdn-images.dzcdn.net/images/cover/d015c74bed325b8928343913858fb3c2/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Tales by Moonlight",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BW",
            "name": "Botswana",
            "position": 81,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-20",
    "cover": "https://cdn-images.dzcdn.net/images/cover/6932619172a718164479a76bbba92ff2/500x500-000000-80-0-0.jpg"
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
            "position": 161,
            "movement": 14
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/ea8f80f2edb20885ac8aed8751716794/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Big Daddy",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 186,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-19",
    "cover": "https://cdn-images.dzcdn.net/images/cover/584f40f4d2b62b611a7ab8561b656ff3/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "If Orange Was A Place",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "GM",
            "name": "Gambia",
            "position": 92,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "album",
    "firstSeen": "2026-12-19",
    "cover": "https://cdn-images.dzcdn.net/images/cover/b3aea8ba7c55e2eafd6672ff29668bdb/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Black Panther: Wakanda Forever - Music From and Inspired By",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 52,
            "movement": 0
          }
        ]
      }
    ],
    "kind": "album",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/6d416dc66a55cc8914425c365c1e7b74/500x500-000000-80-0-0.jpg"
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
            "movement": -1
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
  