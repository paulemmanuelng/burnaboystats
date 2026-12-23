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
  export const liveChartsUpdated = "2026-12-23";
  /** The minute the snapshot was taken, so a reader can tell a 17:20 board
   *  from a fresh one — the job fires a few times a day, not on the hour. */
  export const liveChartsBuiltAt = "2026-12-23T23:02Z";
  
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
            "position": 8,
            "movement": -2
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 10,
            "movement": 1
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 15,
            "movement": 1
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 15,
            "movement": -1
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 16,
            "movement": 0
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 16,
            "movement": -3
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 19,
            "movement": 3
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 22,
            "movement": -3
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 22,
            "movement": 2
          },
          {
            "country": "MV",
            "name": "Maldives",
            "position": 24,
            "movement": 7
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 27,
            "movement": -5
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 29,
            "movement": 2
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 30,
            "movement": 7
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 32,
            "movement": 11
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 38,
            "movement": 5
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 39,
            "movement": 45
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 40,
            "movement": -4
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 41,
            "movement": 54
          },
          {
            "country": "AZ",
            "name": "Azerbaijan",
            "position": 44,
            "movement": 1
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 47,
            "movement": 76
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 47,
            "movement": -8
          },
          {
            "country": "JO",
            "name": "Jordan",
            "position": 49,
            "movement": -13
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 52,
            "movement": 39
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 56,
            "movement": 37
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 57,
            "movement": -12
          },
          {
            "country": "MN",
            "name": "Mongolia",
            "position": 58,
            "movement": 1
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 61,
            "movement": 8
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 61,
            "movement": -9
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 62,
            "movement": -14
          },
          {
            "country": "LB",
            "name": "Lebanon",
            "position": 62,
            "movement": 73
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 62,
            "movement": -2
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 66,
            "movement": 14
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 69,
            "movement": 0
          },
          {
            "country": "DZ",
            "name": "Algeria",
            "position": 70,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 72,
            "movement": 34
          },
          {
            "country": "NP",
            "name": "Nepal",
            "position": 72,
            "movement": 3
          },
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 74,
            "movement": -30
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 75,
            "movement": 3
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 75,
            "movement": 4
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 76,
            "movement": 24
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 82,
            "movement": -8
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 83,
            "movement": 47
          },
          {
            "country": "TM",
            "name": "Turkmenistan",
            "position": 84,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 86,
            "movement": 23
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 89,
            "movement": 71
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 90,
            "movement": 5
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 91,
            "movement": -3
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 91,
            "movement": 21
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 95,
            "movement": -18
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 97,
            "movement": 3
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 98,
            "movement": -10
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 99,
            "movement": -15
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 100,
            "movement": 4
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 110,
            "movement": -2
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 111,
            "movement": 7
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 120,
            "movement": 29
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 123,
            "movement": 0
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 123,
            "movement": 24
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 126,
            "movement": -10
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 131,
            "movement": -16
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 139,
            "movement": -36
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 142,
            "movement": -16
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 143,
            "movement": 39
          },
          {
            "country": "KH",
            "name": "Cambodia",
            "position": 148,
            "movement": 32
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 153,
            "movement": 24
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 157,
            "movement": -46
          },
          {
            "country": "LA",
            "name": "Laos",
            "position": 157,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 163,
            "movement": 7
          },
          {
            "country": "LK",
            "name": "Sri Lanka",
            "position": 165,
            "movement": -46
          },
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 166,
            "movement": -22
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 167,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 168,
            "movement": -71
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 173,
            "movement": -2
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 184,
            "movement": -68
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 188,
            "movement": 10
          },
          {
            "country": "AG",
            "name": "Antigua and Barbuda",
            "position": 196,
            "movement": null,
            "status": "new"
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 196,
            "movement": -34
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 197,
            "movement": -55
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
            "position": 34,
            "movement": -2
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 51,
            "movement": -5
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 67,
            "movement": -13
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 71,
            "movement": -4
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 86,
            "movement": -9
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 86,
            "movement": -9
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 88,
            "movement": -12
          },
          {
            "country": "GB",
            "name": "United Kingdom",
            "position": 88,
            "movement": -4
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 95,
            "movement": -21
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 99,
            "movement": -12
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 106,
            "movement": -10
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 108,
            "movement": -16
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 110,
            "movement": 3
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 114,
            "movement": -11
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 119,
            "movement": -3
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 145,
            "movement": 0
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 145,
            "movement": -1
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 162,
            "movement": -8
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 165,
            "movement": -12
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 165,
            "movement": -17
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 166,
            "movement": -9
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 170,
            "movement": -19
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 172,
            "movement": -18
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 175,
            "movement": -2
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 181,
            "movement": -38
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
            "position": 53,
            "movement": 1
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 58,
            "movement": 0
          },
          {
            "country": "US",
            "name": "United States",
            "position": 73,
            "movement": -5
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 77,
            "movement": 0
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 77,
            "movement": 4
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 81,
            "movement": 5
          },
          {
            "country": "TH",
            "name": "Thailand",
            "position": 96,
            "movement": 3
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 100,
            "movement": -8
          },
          {
            "country": "CN",
            "name": "China",
            "position": 106,
            "movement": -6
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 109,
            "movement": -11
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 115,
            "movement": 3
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 123,
            "movement": 7
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 131,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 144,
            "movement": 10
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 158,
            "movement": 20
          },
          {
            "country": "PH",
            "name": "Philippines",
            "position": 158,
            "movement": 14
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 171,
            "movement": 6
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 184,
            "movement": -8
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 186,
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
            "country": "CY",
            "name": "Cyprus",
            "position": 2,
            "movement": null,
            "status": "new"
          },
          {
            "country": "IN",
            "name": "India",
            "position": 7,
            "movement": -1
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 9,
            "movement": -2
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 10,
            "movement": 23
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 14,
            "movement": null,
            "status": "new"
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 20,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 98,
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
            "position": 8,
            "movement": 24
          },
          {
            "country": "FI",
            "name": "Finland",
            "position": 50,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 85,
            "movement": 2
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
            "position": 34,
            "movement": -9
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 37,
            "movement": 58
          },
          {
            "country": "US",
            "name": "United States",
            "position": 41,
            "movement": -1
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 42,
            "movement": 5
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 54,
            "movement": 3
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 60,
            "movement": 35
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 60,
            "movement": 0
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 60,
            "movement": -39
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 66,
            "movement": 54
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 84,
            "movement": -16
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 92,
            "movement": -16
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 96,
            "movement": -61
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 109,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 113,
            "movement": 3
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 123,
            "movement": -21
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 127,
            "movement": -12
          },
          {
            "country": "MK",
            "name": "North Macedonia",
            "position": 130,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 144,
            "movement": -24
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 146,
            "movement": -6
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 157,
            "movement": -7
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 189,
            "movement": -96
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 190,
            "movement": null,
            "status": "new"
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 195,
            "movement": -20
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 199,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 199,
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
    "title": "For Broken Ears",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SR",
            "name": "Suriname",
            "position": 9,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 96,
            "movement": 63
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 148,
            "movement": -2
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 152,
            "movement": 18
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 158,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 169,
            "movement": 16
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 181,
            "movement": -14
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 191,
            "movement": -34
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 194,
            "movement": -109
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
    "title": "Me & U",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 103,
            "movement": 21
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 151,
            "movement": -11
          },
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 185,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 186,
            "movement": null,
            "status": "new"
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 2,
        "entries": [
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 1,
            "movement": 66
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 1,
            "movement": 3
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 19,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 179,
            "movement": -25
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
            "position": 88,
            "movement": -22
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/21ffdcad2bde4b25ba9a5a3a53193b05/500x500-000000-80-0-0.jpg"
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
            "movement": 5
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 77,
            "movement": 14
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 152,
            "movement": null,
            "status": "new"
          },
          {
            "country": "US",
            "name": "United States",
            "position": 195,
            "movement": -2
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
            "position": 53,
            "movement": -1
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
            "position": 3,
            "movement": -1
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 18,
            "movement": -1
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 29,
            "movement": -2
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 149,
            "movement": 21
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
            "position": 45,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 158,
            "movement": -29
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
            "position": 149,
            "movement": 4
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
            "country": "GM",
            "name": "Gambia",
            "position": 53,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 100,
            "movement": 38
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
            "movement": -1
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 21,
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
    "title": "Born in the Wild",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 130,
            "movement": -32
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 133,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 178,
            "movement": -18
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
    "title": "Love Is A Kingdom",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TD",
            "name": "Chad",
            "position": 119,
            "movement": -55
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 136,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 148,
            "movement": null,
            "status": "new"
          },
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 153,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 173,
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
    "title": "Isaka II",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 111,
            "movement": 64
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 144,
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
            "position": 178,
            "movement": 4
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
            "position": 111,
            "movement": -1
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 149,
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
            "movement": -10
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
            "position": 100,
            "movement": -16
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
            "position": 110,
            "movement": 7
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 145,
            "movement": null,
            "status": "new"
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
            "country": "SR",
            "name": "Suriname",
            "position": 6,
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
    "title": "What You Need - A COLORS SHOW",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TD",
            "name": "Chad",
            "position": 78,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-23",
    "cover": "https://cdn-images.dzcdn.net/images/cover/8e6a8bc36abf9401abf57794db386b13/500x500-000000-80-0-0.jpg"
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
  