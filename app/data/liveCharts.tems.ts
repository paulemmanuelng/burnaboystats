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
  export const liveChartsUpdated = "2026-12-22";
  /** The minute the snapshot was taken, so a reader can tell a 17:20 board
   *  from a fresh one — the job fires a few times a day, not on the hour. */
  export const liveChartsBuiltAt = "2026-12-22T23:12Z";
  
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
            "position": 6,
            "movement": -2
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 11,
            "movement": 0
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 13,
            "movement": -4
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 14,
            "movement": 2
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 16,
            "movement": -2
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 16,
            "movement": -1
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 19,
            "movement": 4
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 22,
            "movement": -8
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 22,
            "movement": 2
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 24,
            "movement": 4
          },
          {
            "country": "MV",
            "name": "Maldives",
            "position": 31,
            "movement": -14
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 31,
            "movement": -2
          },
          {
            "country": "JO",
            "name": "Jordan",
            "position": 36,
            "movement": -12
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 36,
            "movement": 7
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 37,
            "movement": -7
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 39,
            "movement": -7
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 43,
            "movement": 70
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 43,
            "movement": -5
          },
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 44,
            "movement": 101
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 45,
            "movement": 57
          },
          {
            "country": "AZ",
            "name": "Azerbaijan",
            "position": 45,
            "movement": 6
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 48,
            "movement": -23
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 52,
            "movement": 14
          },
          {
            "country": "MN",
            "name": "Mongolia",
            "position": 59,
            "movement": 1
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 60,
            "movement": 3
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 69,
            "movement": -2
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 69,
            "movement": 2
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 74,
            "movement": 12
          },
          {
            "country": "NP",
            "name": "Nepal",
            "position": 75,
            "movement": 52
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 77,
            "movement": 7
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 78,
            "movement": -37
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 79,
            "movement": -16
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 80,
            "movement": 5
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 84,
            "movement": 14
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 84,
            "movement": -40
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 88,
            "movement": -25
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 88,
            "movement": 1
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 91,
            "movement": -11
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 93,
            "movement": 0
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 95,
            "movement": -34
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 95,
            "movement": 4
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 97,
            "movement": 14
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 100,
            "movement": -3
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 100,
            "movement": -1
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 103,
            "movement": 39
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 104,
            "movement": 6
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 106,
            "movement": 29
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 108,
            "movement": 3
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 109,
            "movement": -20
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 111,
            "movement": 17
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 112,
            "movement": 63
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 115,
            "movement": 2
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 116,
            "movement": 3
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 116,
            "movement": -6
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 118,
            "movement": -9
          },
          {
            "country": "LK",
            "name": "Sri Lanka",
            "position": 119,
            "movement": 64
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 123,
            "movement": -38
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 123,
            "movement": -6
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 126,
            "movement": -2
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 130,
            "movement": -59
          },
          {
            "country": "LB",
            "name": "Lebanon",
            "position": 135,
            "movement": 7
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 142,
            "movement": 20
          },
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 143,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 144,
            "movement": -41
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 147,
            "movement": -29
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 149,
            "movement": 8
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 160,
            "movement": -49
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 162,
            "movement": -4
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 167,
            "movement": 2
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 170,
            "movement": 12
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 171,
            "movement": -1
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 174,
            "movement": 3
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 177,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KH",
            "name": "Cambodia",
            "position": 180,
            "movement": 2
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 182,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 184,
            "movement": -67
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 193,
            "movement": -24
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 195,
            "movement": -7
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 198,
            "movement": -2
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
            "position": 32,
            "movement": 0
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 46,
            "movement": 13
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 54,
            "movement": 16
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 67,
            "movement": 28
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 76,
            "movement": 7
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 77,
            "movement": 5
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 77,
            "movement": 3
          },
          {
            "country": "GB",
            "name": "United Kingdom",
            "position": 84,
            "movement": 3
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 87,
            "movement": 17
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 92,
            "movement": 9
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 95,
            "movement": -21
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 96,
            "movement": -6
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 103,
            "movement": 9
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 113,
            "movement": -2
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 116,
            "movement": 15
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 143,
            "movement": 50
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 144,
            "movement": 0
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 145,
            "movement": 7
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 148,
            "movement": 16
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 151,
            "movement": 38
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 153,
            "movement": 7
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 154,
            "movement": null,
            "status": "new"
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 154,
            "movement": 2
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 157,
            "movement": -16
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 173,
            "movement": 8
          },
          {
            "country": "MA",
            "name": "Morocco",
            "position": 186,
            "movement": -28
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
            "position": 54,
            "movement": -2
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 58,
            "movement": 3
          },
          {
            "country": "US",
            "name": "United States",
            "position": 68,
            "movement": -3
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 77,
            "movement": 10
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 81,
            "movement": 0
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 86,
            "movement": -6
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 92,
            "movement": 3
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 98,
            "movement": 1
          },
          {
            "country": "TH",
            "name": "Thailand",
            "position": 99,
            "movement": -1
          },
          {
            "country": "CN",
            "name": "China",
            "position": 100,
            "movement": 7
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 118,
            "movement": -5
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 130,
            "movement": 4
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 154,
            "movement": -20
          },
          {
            "country": "PH",
            "name": "Philippines",
            "position": 172,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 176,
            "movement": -5
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 177,
            "movement": -8
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 178,
            "movement": 13
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 198,
            "movement": -11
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
            "position": 7,
            "movement": -6
          },
          {
            "country": "IN",
            "name": "India",
            "position": 9,
            "movement": 17
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 17,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 33,
            "movement": -18
          },
          {
            "country": "TR",
            "name": "Turkey",
            "position": 81,
            "movement": 48
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 92,
            "movement": -6
          }
        ]
      },
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TH",
            "name": "Thailand",
            "position": 32,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MA",
            "name": "Morocco",
            "position": 70,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 81,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 87,
            "movement": 11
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
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 21,
            "movement": 11
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 25,
            "movement": -7
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 35,
            "movement": 52
          },
          {
            "country": "US",
            "name": "United States",
            "position": 40,
            "movement": 1
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 47,
            "movement": 15
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 57,
            "movement": 21
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 60,
            "movement": 47
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 68,
            "movement": -26
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 76,
            "movement": -14
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 93,
            "movement": 18
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 95,
            "movement": 105
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 95,
            "movement": 22
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 102,
            "movement": 15
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 115,
            "movement": 9
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 116,
            "movement": -47
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 120,
            "movement": 22
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 120,
            "movement": -6
          },
          {
            "country": "SR",
            "name": "Suriname",
            "position": 131,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 140,
            "movement": 46
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 150,
            "movement": 16
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 175,
            "movement": 16
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 184,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 189,
            "movement": null,
            "status": "new"
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 189,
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
    "title": "Me & U",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "LY",
            "name": "Libya",
            "position": 14,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 97,
            "movement": -33
          },
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 117,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 124,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 140,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 150,
            "movement": -13
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 165,
            "movement": 31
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
            "position": 4,
            "movement": 2
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 67,
            "movement": -4
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 154,
            "movement": -18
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
            "position": 66,
            "movement": 0
          },
          {
            "country": "PH",
            "name": "Philippines",
            "position": 164,
            "movement": -32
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
            "country": "CV",
            "name": "Cape Verde",
            "position": 85,
            "movement": 110
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 107,
            "movement": -77
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 146,
            "movement": 10
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 157,
            "movement": -62
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 159,
            "movement": -14
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 167,
            "movement": -53
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 170,
            "movement": -86
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 185,
            "movement": -27
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 192,
            "movement": null,
            "status": "new"
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 194,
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
    "title": "What You Need",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 16,
            "movement": -6
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 49,
            "movement": -31
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 91,
            "movement": 8
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 138,
            "movement": null,
            "status": "new"
          },
          {
            "country": "US",
            "name": "United States",
            "position": 193,
            "movement": -13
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
            "position": 54,
            "movement": -32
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
            "position": 52,
            "movement": -2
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
            "position": 45,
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
            "country": "SB",
            "name": "Solomon Islands",
            "position": 43,
            "movement": -28
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 64,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 98,
            "movement": -35
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 132,
            "movement": -50
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 160,
            "movement": null,
            "status": "new"
          },
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 171,
            "movement": -122
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 185,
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
    "title": "African Love Story",
    "platforms": [
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "ZM",
            "name": "Zambia",
            "position": 2,
            "movement": 1
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 17,
            "movement": -2
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 27,
            "movement": 1
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 170,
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
            "position": 153,
            "movement": 6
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
            "position": 129,
            "movement": -11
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
            "country": "KE",
            "name": "Kenya",
            "position": 138,
            "movement": 30
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 153,
            "movement": -19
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
            "position": 21,
            "movement": -1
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
    "title": "Damages",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "QA",
            "name": "Qatar",
            "position": 84,
            "movement": -20
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 137,
            "movement": -95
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
            "position": 160,
            "movement": 9
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-09",
    "cover": "https://cdn-images.dzcdn.net/images/cover/3d1528266cd1263f06d630c1c73376d5/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Isaka II",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "LR",
            "name": "Liberia",
            "position": 139,
            "movement": 23
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 175,
            "movement": 17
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
            "position": 182,
            "movement": 12
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-04",
    "cover": "https://cdn-images.dzcdn.net/images/cover/d015c74bed325b8928343913858fb3c2/500x500-000000-80-0-0.jpg"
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
            "position": 64,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AG",
            "name": "Antigua and Barbuda",
            "position": 175,
            "movement": -40
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 194,
            "movement": -6
          }
        ]
      }
    ],
    "kind": "album",
    "firstSeen": "2026-12-19",
    "cover": "https://cdn-images.dzcdn.net/images/cover/584f40f4d2b62b611a7ab8561b656ff3/500x500-000000-80-0-0.jpg"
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
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 151,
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
            "country": "BM",
            "name": "Bermuda",
            "position": 142,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "album",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/6d416dc66a55cc8914425c365c1e7b74/500x500-000000-80-0-0.jpg"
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
            "position": 110,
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
    "title": "Fountains",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "KE",
            "name": "Kenya",
            "position": 117,
            "movement": 0
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/ea8f80f2edb20885ac8aed8751716794/500x500-000000-80-0-0.jpg"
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
  