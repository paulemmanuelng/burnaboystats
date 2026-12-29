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
  export const liveChartsUpdated = "2026-12-29";
  /** The minute the snapshot was taken, so a reader can tell a 17:20 board
   *  from a fresh one — the job fires a few times a day, not on the hour. */
  export const liveChartsBuiltAt = "2026-12-29T07:14Z";
  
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
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 7,
            "movement": 8
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 11,
            "movement": 5
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 12,
            "movement": 0
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 14,
            "movement": -5
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 17,
            "movement": -2
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 21,
            "movement": 3
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 23,
            "movement": 3
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 23,
            "movement": 10
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 23,
            "movement": -3
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 27,
            "movement": 24
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 28,
            "movement": 17
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 30,
            "movement": -1
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 31,
            "movement": 13
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 31,
            "movement": 11
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 31,
            "movement": 41
          },
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 34,
            "movement": 108
          },
          {
            "country": "JO",
            "name": "Jordan",
            "position": 36,
            "movement": 14
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 37,
            "movement": 21
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 37,
            "movement": 30
          },
          {
            "country": "MN",
            "name": "Mongolia",
            "position": 38,
            "movement": -3
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 41,
            "movement": 28
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 41,
            "movement": 18
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 43,
            "movement": 21
          },
          {
            "country": "BT",
            "name": "Bhutan",
            "position": 43,
            "movement": 58
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 44,
            "movement": 23
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 45,
            "movement": -5
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 49,
            "movement": 37
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 49,
            "movement": 7
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 50,
            "movement": 82
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 51,
            "movement": -21
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 52,
            "movement": 76
          },
          {
            "country": "AZ",
            "name": "Azerbaijan",
            "position": 55,
            "movement": 2
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 56,
            "movement": -20
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 56,
            "movement": 22
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 56,
            "movement": 2
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 58,
            "movement": 22
          },
          {
            "country": "YE",
            "name": "Yemen",
            "position": 59,
            "movement": -38
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 60,
            "movement": 51
          },
          {
            "country": "TM",
            "name": "Turkmenistan",
            "position": 61,
            "movement": 73
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 64,
            "movement": 8
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 67,
            "movement": 23
          },
          {
            "country": "LB",
            "name": "Lebanon",
            "position": 69,
            "movement": 60
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 71,
            "movement": 93
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 75,
            "movement": 36
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 78,
            "movement": 2
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 79,
            "movement": 22
          },
          {
            "country": "DZ",
            "name": "Algeria",
            "position": 85,
            "movement": 60
          },
          {
            "country": "MV",
            "name": "Maldives",
            "position": 86,
            "movement": -20
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 86,
            "movement": 89
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 86,
            "movement": 43
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 93,
            "movement": 94
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 94,
            "movement": -1
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 96,
            "movement": 4
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 100,
            "movement": 27
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 100,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LY",
            "name": "Libya",
            "position": 100,
            "movement": -1
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 100,
            "movement": 12
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 101,
            "movement": 2
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 101,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NP",
            "name": "Nepal",
            "position": 102,
            "movement": -5
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 106,
            "movement": 23
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 107,
            "movement": 18
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 109,
            "movement": 74
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 111,
            "movement": 55
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 111,
            "movement": -52
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 112,
            "movement": -36
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 113,
            "movement": 59
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 113,
            "movement": 83
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 115,
            "movement": -2
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 119,
            "movement": 10
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 120,
            "movement": 62
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 125,
            "movement": 49
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 136,
            "movement": 16
          },
          {
            "country": "SR",
            "name": "Suriname",
            "position": 140,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 141,
            "movement": 34
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 148,
            "movement": -66
          },
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 150,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 152,
            "movement": 37
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 153,
            "movement": -6
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 155,
            "movement": null,
            "status": "new"
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 155,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 156,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 157,
            "movement": -30
          },
          {
            "country": "LK",
            "name": "Sri Lanka",
            "position": 160,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 163,
            "movement": 11
          },
          {
            "country": "KH",
            "name": "Cambodia",
            "position": 165,
            "movement": 11
          },
          {
            "country": "FI",
            "name": "Finland",
            "position": 172,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 176,
            "movement": -122
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 185,
            "movement": -17
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 194,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 196,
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
            "position": 21,
            "movement": 4
          },
          {
            "country": "GB",
            "name": "United Kingdom",
            "position": 26,
            "movement": 43
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 29,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 50,
            "movement": 29
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 51,
            "movement": 8
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 57,
            "movement": 56
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 60,
            "movement": 22
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 64,
            "movement": 35
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 66,
            "movement": 14
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 67,
            "movement": 29
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 76,
            "movement": 22
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 76,
            "movement": -3
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 86,
            "movement": 38
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 87,
            "movement": 6
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 91,
            "movement": 47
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
            "position": 101,
            "movement": 4
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 102,
            "movement": null,
            "status": "new"
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 103,
            "movement": 88
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 105,
            "movement": 92
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 108,
            "movement": 32
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 113,
            "movement": 39
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 129,
            "movement": -6
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 147,
            "movement": -2
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 152,
            "movement": 32
          },
          {
            "country": "MA",
            "name": "Morocco",
            "position": 170,
            "movement": 3
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 171,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CA",
            "name": "Canada",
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
            "country": "PT",
            "name": "Portugal",
            "position": 58,
            "movement": -3
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 68,
            "movement": 0
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 79,
            "movement": 16
          },
          {
            "country": "TH",
            "name": "Thailand",
            "position": 81,
            "movement": 3
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 87,
            "movement": 5
          },
          {
            "country": "US",
            "name": "United States",
            "position": 94,
            "movement": 2
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 100,
            "movement": -16
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 101,
            "movement": 5
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 101,
            "movement": -4
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 105,
            "movement": 14
          },
          {
            "country": "PH",
            "name": "Philippines",
            "position": 122,
            "movement": 8
          },
          {
            "country": "PE",
            "name": "Peru",
            "position": 126,
            "movement": 11
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 130,
            "movement": 3
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 133,
            "movement": 2
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 139,
            "movement": -8
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 145,
            "movement": -1
          },
          {
            "country": "CN",
            "name": "China",
            "position": 177,
            "movement": -21
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 189,
            "movement": 11
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 193,
            "movement": null,
            "status": "new"
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 1,
        "entries": [
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 1,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 3,
            "movement": 42
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 5,
            "movement": 27
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 12,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 15,
            "movement": -2
          },
          {
            "country": "IN",
            "name": "India",
            "position": 28,
            "movement": -12
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 37,
            "movement": -30
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 46,
            "movement": 10
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 47,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TR",
            "name": "Turkey",
            "position": 51,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 80,
            "movement": -23
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 99,
            "movement": -79
          },
          {
            "country": "IT",
            "name": "Italy",
            "position": 110,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 142,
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
            "position": 64,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 81,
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
            "position": 10,
            "movement": 7
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 21,
            "movement": 65
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 22,
            "movement": -3
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 47,
            "movement": -1
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 58,
            "movement": 31
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 90,
            "movement": -13
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 94,
            "movement": 55
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 95,
            "movement": 96
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 98,
            "movement": 9
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 114,
            "movement": 35
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 127,
            "movement": 31
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 134,
            "movement": 30
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 136,
            "movement": 0
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 155,
            "movement": -67
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 156,
            "movement": -27
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 156,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 163,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 179,
            "movement": null,
            "status": "new"
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 182,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 193,
            "movement": -50
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 196,
            "movement": -11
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
            "position": 27,
            "movement": -21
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
            "position": 11,
            "movement": 12
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 109,
            "movement": 40
          },
          {
            "country": "US",
            "name": "United States",
            "position": 137,
            "movement": 4
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 177,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 197,
            "movement": -3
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
            "position": 23,
            "movement": -8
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
            "position": 66,
            "movement": 3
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
            "position": 12,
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
            "country": "GM",
            "name": "Gambia",
            "position": 89,
            "movement": -77
          },
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 104,
            "movement": -30
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 125,
            "movement": -24
          },
          {
            "country": "DZ",
            "name": "Algeria",
            "position": 140,
            "movement": -16
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 164,
            "movement": -47
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 189,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 195,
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
    "title": "For Broken Ears",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "UG",
            "name": "Uganda",
            "position": 104,
            "movement": -38
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 144,
            "movement": -93
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 148,
            "movement": -109
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 149,
            "movement": -110
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 152,
            "movement": 11
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 160,
            "movement": -10
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 194,
            "movement": 2
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 198,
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
    "title": "Me & U",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TD",
            "name": "Chad",
            "position": 121,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 147,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 150,
            "movement": -16
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 190,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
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
            "country": "NG",
            "name": "Nigeria",
            "position": 17,
            "movement": -16
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 44,
            "movement": -10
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
            "position": 93,
            "movement": -4
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/21ffdcad2bde4b25ba9a5a3a53193b05/500x500-000000-80-0-0.jpg"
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
            "movement": 0
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 89,
            "movement": 2
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 199,
            "movement": -6
          }
        ]
      },
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 34,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 170,
            "movement": -12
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
            "country": "BF",
            "name": "Burkina Faso",
            "position": 24,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 30,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 73,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 100,
            "movement": null,
            "status": "new"
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 143,
            "movement": -105
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 186,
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
    "title": "African Love Story",
    "platforms": [
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "ZM",
            "name": "Zambia",
            "position": 7,
            "movement": -2
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 40,
            "movement": -3
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 66,
            "movement": -14
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 134,
            "movement": 0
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
            "movement": -21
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
            "position": 44,
            "movement": 3
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-10",
    "cover": "https://cdn-images.dzcdn.net/images/cover/ce05cbc4b96c6856fa0954980a9ea9e5/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Burning",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 66,
            "movement": -48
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
            "position": 11,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-27",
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
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 111,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 190,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-27",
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
            "country": "DM",
            "name": "Dominica",
            "position": 104,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 137,
            "movement": -23
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/ea8f80f2edb20885ac8aed8751716794/500x500-000000-80-0-0.jpg"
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
            "position": 176,
            "movement": -94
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
    "title": "Higher",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TD",
            "name": "Chad",
            "position": 125,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-28",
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
            "movement": -11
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
        "platform": "Spotify",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 171,
            "movement": -43
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-04",
    "cover": "https://cdn-images.dzcdn.net/images/cover/d015c74bed325b8928343913858fb3c2/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "I THINK YOU'RE SPECIAL",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 167,
            "movement": -138
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-28",
    "cover": "https://cdn-images.dzcdn.net/images/cover/67541e55a567744d91f140a7d5bc1727/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Looku Looku",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 194,
            "movement": -136
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-28",
    "cover": "https://cdn-images.dzcdn.net/images/cover/8bdc17b8c3975562fbbb659adbfb1fac/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "If Orange Was A Place",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 200,
            "movement": -142
          }
        ]
      }
    ],
    "kind": "album",
    "firstSeen": "2026-12-27",
    "cover": "https://cdn-images.dzcdn.net/images/cover/b3aea8ba7c55e2eafd6672ff29668bdb/500x500-000000-80-0-0.jpg"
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
  