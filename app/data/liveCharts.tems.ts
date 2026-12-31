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
  export const liveChartsUpdated = "2026-12-31";
  /** The minute the snapshot was taken, so a reader can tell a 17:20 board
   *  from a fresh one — the job fires a few times a day, not on the hour. */
  export const liveChartsBuiltAt = "2026-12-31T19:55Z";
  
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
            "position": 6,
            "movement": 4
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 8,
            "movement": -3
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 12,
            "movement": -4
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 12,
            "movement": -1
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 13,
            "movement": 3
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 15,
            "movement": 9
          },
          {
            "country": "TM",
            "name": "Turkmenistan",
            "position": 15,
            "movement": -8
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 17,
            "movement": 3
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 22,
            "movement": 2
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 22,
            "movement": 5
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 23,
            "movement": -1
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 25,
            "movement": 3
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 25,
            "movement": -2
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 27,
            "movement": 18
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 28,
            "movement": 3
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 30,
            "movement": -10
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 31,
            "movement": 7
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 31,
            "movement": -1
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 32,
            "movement": 9
          },
          {
            "country": "LY",
            "name": "Libya",
            "position": 33,
            "movement": -1
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 33,
            "movement": 3
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 34,
            "movement": -9
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 34,
            "movement": 97
          },
          {
            "country": "MN",
            "name": "Mongolia",
            "position": 39,
            "movement": -6
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 39,
            "movement": -3
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 39,
            "movement": -2
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 43,
            "movement": 1
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 43,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 43,
            "movement": -10
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 46,
            "movement": 14
          },
          {
            "country": "MV",
            "name": "Maldives",
            "position": 47,
            "movement": 58
          },
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 47,
            "movement": 132
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 48,
            "movement": -8
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 50,
            "movement": null,
            "status": "new"
          },
          {
            "country": "JO",
            "name": "Jordan",
            "position": 50,
            "movement": -9
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 53,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 54,
            "movement": -4
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 55,
            "movement": -1
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 58,
            "movement": -19
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 59,
            "movement": -20
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 60,
            "movement": 32
          },
          {
            "country": "AZ",
            "name": "Azerbaijan",
            "position": 61,
            "movement": -19
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 64,
            "movement": -15
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 67,
            "movement": -3
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 68,
            "movement": -34
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 68,
            "movement": -12
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 71,
            "movement": 59
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 76,
            "movement": -1
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 78,
            "movement": 49
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 83,
            "movement": -3
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 84,
            "movement": -8
          },
          {
            "country": "TN",
            "name": "Tunisia",
            "position": 88,
            "movement": null,
            "status": "new"
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 89,
            "movement": 22
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 94,
            "movement": -3
          },
          {
            "country": "LB",
            "name": "Lebanon",
            "position": 96,
            "movement": -37
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 96,
            "movement": -3
          },
          {
            "country": "LA",
            "name": "Laos",
            "position": 97,
            "movement": 28
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 100,
            "movement": -27
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 101,
            "movement": -9
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 103,
            "movement": -22
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 104,
            "movement": 0
          },
          {
            "country": "NP",
            "name": "Nepal",
            "position": 106,
            "movement": 66
          },
          {
            "country": "IS",
            "name": "Iceland",
            "position": 109,
            "movement": null,
            "status": "new"
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 110,
            "movement": 36
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 110,
            "movement": -2
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 111,
            "movement": -1
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 112,
            "movement": -16
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 117,
            "movement": -4
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 119,
            "movement": 21
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 119,
            "movement": 46
          },
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 119,
            "movement": 18
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 119,
            "movement": -15
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 122,
            "movement": -1
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 123,
            "movement": -8
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 126,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 127,
            "movement": 19
          },
          {
            "country": "LK",
            "name": "Sri Lanka",
            "position": 133,
            "movement": 16
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 137,
            "movement": 17
          },
          {
            "country": "DZ",
            "name": "Algeria",
            "position": 143,
            "movement": -61
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 143,
            "movement": 1
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 144,
            "movement": -72
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 144,
            "movement": 14
          },
          {
            "country": "BT",
            "name": "Bhutan",
            "position": 150,
            "movement": -132
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 152,
            "movement": 9
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 154,
            "movement": 26
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 160,
            "movement": -28
          },
          {
            "country": "KH",
            "name": "Cambodia",
            "position": 171,
            "movement": -2
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 174,
            "movement": 18
          },
          {
            "country": "FI",
            "name": "Finland",
            "position": 179,
            "movement": 3
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 180,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 184,
            "movement": -16
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 184,
            "movement": null,
            "status": "new"
          },
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 186,
            "movement": null,
            "status": "new"
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 187,
            "movement": -54
          },
          {
            "country": "SR",
            "name": "Suriname",
            "position": 195,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 196,
            "movement": -38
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
            "position": 18,
            "movement": 3
          },
          {
            "country": "GB",
            "name": "United Kingdom",
            "position": 20,
            "movement": -1
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 21,
            "movement": 2
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 31,
            "movement": 0
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 47,
            "movement": -4
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 50,
            "movement": -1
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 53,
            "movement": -6
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 54,
            "movement": -5
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 60,
            "movement": -3
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 61,
            "movement": -3
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 64,
            "movement": 1
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 66,
            "movement": -1
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 68,
            "movement": -3
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 77,
            "movement": -11
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 79,
            "movement": -5
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 79,
            "movement": -7
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 87,
            "movement": -13
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 91,
            "movement": 3
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 93,
            "movement": -20
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 100,
            "movement": -5
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 102,
            "movement": -23
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 109,
            "movement": -5
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 118,
            "movement": -4
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 140,
            "movement": -11
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 145,
            "movement": -5
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 152,
            "movement": 1
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 159,
            "movement": -6
          },
          {
            "country": "MA",
            "name": "Morocco",
            "position": 167,
            "movement": 3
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
            "position": 56,
            "movement": -1
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 63,
            "movement": 3
          },
          {
            "country": "US",
            "name": "United States",
            "position": 69,
            "movement": 13
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 72,
            "movement": -4
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 76,
            "movement": 5
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 86,
            "movement": 4
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 89,
            "movement": 5
          },
          {
            "country": "TH",
            "name": "Thailand",
            "position": 91,
            "movement": -8
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 98,
            "movement": 10
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 117,
            "movement": -4
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 122,
            "movement": 0
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 125,
            "movement": 19
          },
          {
            "country": "PH",
            "name": "Philippines",
            "position": 127,
            "movement": -12
          },
          {
            "country": "PE",
            "name": "Peru",
            "position": 133,
            "movement": -8
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 142,
            "movement": -3
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 147,
            "movement": 21
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 153,
            "movement": 7
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 188,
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
            "country": "BG",
            "name": "Bulgaria",
            "position": 5,
            "movement": null,
            "status": "new"
          },
          {
            "country": "IN",
            "name": "India",
            "position": 8,
            "movement": 14
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 12,
            "movement": -11
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 16,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 20,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 24,
            "movement": -2
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 32,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 37,
            "movement": -25
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 66,
            "movement": -52
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 87,
            "movement": -24
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 94,
            "movement": -36
          }
        ]
      },
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 11,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TN",
            "name": "Tunisia",
            "position": 43,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 44,
            "movement": 6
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
            "position": 8,
            "movement": 0
          },
          {
            "country": "SR",
            "name": "Suriname",
            "position": 14,
            "movement": 14
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 14,
            "movement": 13
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 19,
            "movement": -5
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 30,
            "movement": 9
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 46,
            "movement": 50
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 50,
            "movement": 42
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 52,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 60,
            "movement": 12
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 78,
            "movement": 92
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 80,
            "movement": 111
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 86,
            "movement": -49
          },
          {
            "country": "LY",
            "name": "Libya",
            "position": 100,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 101,
            "movement": -18
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 102,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 114,
            "movement": -32
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 125,
            "movement": -18
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 129,
            "movement": -35
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 129,
            "movement": -18
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 132,
            "movement": -8
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 150,
            "movement": -28
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 159,
            "movement": -41
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 172,
            "movement": 10
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 176,
            "movement": null,
            "status": "new"
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 181,
            "movement": 16
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 182,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 182,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NP",
            "name": "Nepal",
            "position": 186,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 194,
            "movement": -14
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 200,
            "movement": -12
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
            "position": 72,
            "movement": -16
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
            "position": 9,
            "movement": 2
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 82,
            "movement": 55
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 108,
            "movement": null,
            "status": "new"
          },
          {
            "country": "US",
            "name": "United States",
            "position": 124,
            "movement": 5
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 135,
            "movement": 43
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 148,
            "movement": 25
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
            "position": 34,
            "movement": -5
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 42,
            "movement": -24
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
            "position": 55,
            "movement": 9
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
            "country": "UG",
            "name": "Uganda",
            "position": 139,
            "movement": -54
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 151,
            "movement": 14
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 152,
            "movement": -10
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 152,
            "movement": 23
          },
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 159,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 169,
            "movement": 22
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 179,
            "movement": -28
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 181,
            "movement": -17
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
    "title": "Born in the Wild",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 59,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 92,
            "movement": -33
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 113,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 164,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 169,
            "movement": 2
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 185,
            "movement": -9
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
    "title": "Me & U",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 14,
            "movement": 116
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 38,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 96,
            "movement": -3
          }
        ]
      },
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 100,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 197,
            "movement": -71
          }
        ]
      },
      {
        "platform": "Spotify",
        "numberOnes": 0,
        "entries": [
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 192,
            "movement": -1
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
            "position": 105,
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
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SR",
            "name": "Suriname",
            "position": 169,
            "movement": -67
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 191,
            "movement": -16
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 200,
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
            "position": 91,
            "movement": 1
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
    "title": "African Love Story",
    "platforms": [
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "ZM",
            "name": "Zambia",
            "position": 23,
            "movement": -8
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 45,
            "movement": 3
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 86,
            "movement": -5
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
            "position": 103,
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
            "position": 187,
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
            "position": 128,
            "movement": -121
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-10",
    "cover": "https://cdn-images.dzcdn.net/images/cover/ce05cbc4b96c6856fa0954980a9ea9e5/500x500-000000-80-0-0.jpg"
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
            "position": 50,
            "movement": 61
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 6,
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
    "title": "Isaka II",
    "platforms": [
      {
        "platform": "Spotify",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 188,
            "movement": -18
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
            "position": 116,
            "movement": null,
            "status": "new"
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
            "country": "BF",
            "name": "Burkina Faso",
            "position": 89,
            "movement": -21
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 184,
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
    "title": "Black Panther: Wakanda Forever - Music From and Inspired By",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 142,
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
            "position": 78,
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
    "title": "Love Me JeJe",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 1,
        "entries": [
          {
            "country": "BZ",
            "name": "Belize",
            "position": 1,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
    "cover": "https://cdn-images.dzcdn.net/images/cover/4bfd7acfa6aaa14c1497f19aeb5a0536/500x500-000000-80-0-0.jpg"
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
            "position": 173,
            "movement": 18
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
            "position": 134,
            "movement": 1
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
            "position": 86,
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
  