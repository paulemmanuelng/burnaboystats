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
  export const liveChartsUpdated = "2026-11-29";
  /** The minute the snapshot was taken, so a reader can tell a 17:20 board
   *  from a fresh one — the job fires a few times a day, not on the hour. */
  export const liveChartsBuiltAt = "2026-11-29T20:37Z";
  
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
            "country": "TM",
            "name": "Turkmenistan",
            "position": 6,
            "movement": 8
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 9,
            "movement": 85
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 11,
            "movement": 15
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 12,
            "movement": -5
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 14,
            "movement": 1
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 17,
            "movement": 125
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 19,
            "movement": -7
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 23,
            "movement": -11
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 24,
            "movement": -3
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 26,
            "movement": 3
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 26,
            "movement": -4
          },
          {
            "country": "BN",
            "name": "Brunei Darussalam",
            "position": 27,
            "movement": 49
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 28,
            "movement": -1
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 39,
            "movement": 38
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 40,
            "movement": 7
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 41,
            "movement": -5
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 42,
            "movement": 1
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 43,
            "movement": 0
          },
          {
            "country": "LY",
            "name": "Libya",
            "position": 46,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 49,
            "movement": -4
          },
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 50,
            "movement": 84
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 50,
            "movement": -21
          },
          {
            "country": "MN",
            "name": "Mongolia",
            "position": 52,
            "movement": 10
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 53,
            "movement": 14
          },
          {
            "country": "JO",
            "name": "Jordan",
            "position": 54,
            "movement": 6
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 57,
            "movement": 3
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 59,
            "movement": -10
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 61,
            "movement": 2
          },
          {
            "country": "LB",
            "name": "Lebanon",
            "position": 62,
            "movement": 62
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 63,
            "movement": -6
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 63,
            "movement": 1
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 66,
            "movement": 34
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 70,
            "movement": -2
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 71,
            "movement": -22
          },
          {
            "country": "AZ",
            "name": "Azerbaijan",
            "position": 72,
            "movement": -3
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 72,
            "movement": 0
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 75,
            "movement": 65
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 75,
            "movement": 7
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 83,
            "movement": -15
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 88,
            "movement": 8
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 88,
            "movement": -36
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 88,
            "movement": 11
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 92,
            "movement": -12
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 99,
            "movement": 1
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 102,
            "movement": -35
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 102,
            "movement": 15
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 105,
            "movement": -39
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 107,
            "movement": 54
          },
          {
            "country": "MV",
            "name": "Maldives",
            "position": 111,
            "movement": -76
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 111,
            "movement": -33
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 112,
            "movement": -62
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 114,
            "movement": 14
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 116,
            "movement": 18
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 122,
            "movement": -93
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 122,
            "movement": -1
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 126,
            "movement": 23
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 131,
            "movement": -13
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 133,
            "movement": -3
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 136,
            "movement": -4
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 138,
            "movement": -33
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 142,
            "movement": -23
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 143,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 148,
            "movement": 25
          },
          {
            "country": "DZ",
            "name": "Algeria",
            "position": 156,
            "movement": 38
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 158,
            "movement": 10
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 171,
            "movement": -13
          },
          {
            "country": "AG",
            "name": "Antigua and Barbuda",
            "position": 178,
            "movement": -8
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 182,
            "movement": 0
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 185,
            "movement": -32
          },
          {
            "country": "NE",
            "name": "Niger",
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
            "country": "ID",
            "name": "Indonesia",
            "position": 35,
            "movement": -3
          },
          {
            "country": "US",
            "name": "United States",
            "position": 39,
            "movement": 0
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 44,
            "movement": -4
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 48,
            "movement": 1
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 50,
            "movement": -6
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 65,
            "movement": 5
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 67,
            "movement": 21
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 68,
            "movement": -10
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 81,
            "movement": 6
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 98,
            "movement": 11
          },
          {
            "country": "TH",
            "name": "Thailand",
            "position": 99,
            "movement": -4
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 102,
            "movement": 6
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 110,
            "movement": -16
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 138,
            "movement": -1
          },
          {
            "country": "CN",
            "name": "China",
            "position": 158,
            "movement": 4
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 165,
            "movement": -5
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 172,
            "movement": 0
          },
          {
            "country": "PH",
            "name": "Philippines",
            "position": 176,
            "movement": -22
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 182,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 188,
            "movement": -6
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
            "position": 26,
            "movement": 1
          },
          {
            "country": "GB",
            "name": "United Kingdom",
            "position": 66,
            "movement": -19
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 80,
            "movement": 0
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 84,
            "movement": -8
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 92,
            "movement": -17
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 103,
            "movement": -30
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 103,
            "movement": -12
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 113,
            "movement": -9
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 115,
            "movement": -30
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 115,
            "movement": -7
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 117,
            "movement": -11
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 118,
            "movement": 1
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 123,
            "movement": -35
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 133,
            "movement": 8
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 149,
            "movement": -13
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 173,
            "movement": -28
          },
          {
            "country": "MA",
            "name": "Morocco",
            "position": 179,
            "movement": -4
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 181,
            "movement": -38
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "LV",
            "name": "Latvia",
            "position": 4,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 5,
            "movement": 68
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 12,
            "movement": 0
          },
          {
            "country": "TR",
            "name": "Turkey",
            "position": 15,
            "movement": 1
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 19,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 22,
            "movement": -21
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 35,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 49,
            "movement": -9
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 71,
            "movement": -20
          },
          {
            "country": "IN",
            "name": "India",
            "position": 78,
            "movement": -51
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 80,
            "movement": -71
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 90,
            "movement": -28
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 191,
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
            "country": "PH",
            "name": "Philippines",
            "position": 44,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TN",
            "name": "Tunisia",
            "position": 87,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 88,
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
            "position": 18,
            "movement": -2
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 28,
            "movement": -1
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 42,
            "movement": -9
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 46,
            "movement": 87
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 48,
            "movement": 25
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 51,
            "movement": 14
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 61,
            "movement": -9
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 61,
            "movement": 24
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 73,
            "movement": 2
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 74,
            "movement": 12
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 76,
            "movement": 10
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 100,
            "movement": 7
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 103,
            "movement": -17
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 112,
            "movement": 11
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 115,
            "movement": 37
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 119,
            "movement": 32
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 132,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 134,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 137,
            "movement": 20
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 147,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 156,
            "movement": -13
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 156,
            "movement": 36
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 170,
            "movement": -11
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 173,
            "movement": -47
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 181,
            "movement": null,
            "status": "new"
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 193,
            "movement": -4
          },
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 194,
            "movement": -12
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 196,
            "movement": null,
            "status": "new"
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 199,
            "movement": -41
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
            "position": 8,
            "movement": -2
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 62,
            "movement": 6
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 71,
            "movement": 7
          },
          {
            "country": "US",
            "name": "United States",
            "position": 124,
            "movement": 0
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 78,
            "movement": -31
          },
          {
            "country": "US",
            "name": "United States",
            "position": 175,
            "movement": -5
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
            "position": 21,
            "movement": 1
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
            "position": 100,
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
    "title": "Born in the Wild",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 34,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 149,
            "movement": 48
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 154,
            "movement": -52
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 160,
            "movement": 38
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 167,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 168,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 200,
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
            "position": 83,
            "movement": -5
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 172,
            "movement": -4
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
            "country": "AO",
            "name": "Angola",
            "position": 106,
            "movement": 27
          },
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 133,
            "movement": -75
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 151,
            "movement": 45
          },
          {
            "country": "MG",
            "name": "Madagascar",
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
            "country": "GH",
            "name": "Ghana",
            "position": 28,
            "movement": -8
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 61,
            "movement": -21
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 68,
            "movement": -61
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
            "position": 90,
            "movement": -3
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 167,
            "movement": 17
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
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 80,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 131,
            "movement": 58
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 153,
            "movement": -1
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 155,
            "movement": -31
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 166,
            "movement": -44
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 174,
            "movement": -10
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 193,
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
            "position": 136,
            "movement": -14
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
            "position": 16,
            "movement": 0
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 85,
            "movement": 7
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 174,
            "movement": 7
          }
        ]
      },
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "KE",
            "name": "Kenya",
            "position": 198,
            "movement": -29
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
            "country": "BM",
            "name": "Bermuda",
            "position": 137,
            "movement": null,
            "status": "new"
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 153,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 169,
            "movement": -9
          },
          {
            "country": "LY",
            "name": "Libya",
            "position": 171,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 186,
            "movement": -38
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 199,
            "movement": -19
          }
        ]
      }
    ],
    "kind": "album",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/584f40f4d2b62b611a7ab8561b656ff3/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Free Mind",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "AG",
            "name": "Antigua and Barbuda",
            "position": 179,
            "movement": -44
          },
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 182,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 196,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 199,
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
            "country": "KE",
            "name": "Kenya",
            "position": 88,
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
    "title": "African Love Story",
    "platforms": [
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "ZM",
            "name": "Zambia",
            "position": 89,
            "movement": 18
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 190,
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
            "country": "LR",
            "name": "Liberia",
            "position": 123,
            "movement": 27
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-11-20",
    "cover": "https://cdn-images.dzcdn.net/images/cover/ce05cbc4b96c6856fa0954980a9ea9e5/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Burning",
    "platforms": [
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 11,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-11-29",
    "cover": "https://cdn-images.dzcdn.net/images/cover/aeeee8ad4c59f8b6440d19006f0f06e7/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Wickedest",
    "platforms": [
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "PH",
            "name": "Philippines",
            "position": 19,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-11-29",
    "cover": "https://cdn-images.dzcdn.net/images/cover/aeeee8ad4c59f8b6440d19006f0f06e7/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Love Me JeJe",
    "platforms": [
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 88,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-11-29",
    "cover": "https://cdn-images.dzcdn.net/images/cover/4bfd7acfa6aaa14c1497f19aeb5a0536/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Found",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SR",
            "name": "Suriname",
            "position": 176,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-11-29",
    "cover": "https://cdn-images.dzcdn.net/images/cover/b3aea8ba7c55e2eafd6672ff29668bdb/500x500-000000-80-0-0.jpg"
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
            "position": 126,
            "movement": -13
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/ea8f80f2edb20885ac8aed8751716794/500x500-000000-80-0-0.jpg"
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
            "position": 198,
            "movement": -1
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-11-27",
    "cover": "https://cdn-images.dzcdn.net/images/cover/d015c74bed325b8928343913858fb3c2/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Hold On",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 153,
            "movement": -110
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-11-28",
    "cover": "https://cdn-images.dzcdn.net/images/cover/aeeee8ad4c59f8b6440d19006f0f06e7/500x500-000000-80-0-0.jpg"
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
            "position": 55,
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
  