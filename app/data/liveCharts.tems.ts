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
  export const liveChartsUpdated = "2026-12-05";
  /** The minute the snapshot was taken, so a reader can tell a 17:20 board
   *  from a fresh one — the job fires a few times a day, not on the hour. */
  export const liveChartsBuiltAt = "2026-12-05T07:54Z";
  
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
            "position": 4,
            "movement": -1
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 10,
            "movement": -1
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 13,
            "movement": 7
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 14,
            "movement": 3
          },
          {
            "country": "NP",
            "name": "Nepal",
            "position": 15,
            "movement": 22
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 19,
            "movement": 2
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 19,
            "movement": 0
          },
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 19,
            "movement": null,
            "status": "new"
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 21,
            "movement": -8
          },
          {
            "country": "BT",
            "name": "Bhutan",
            "position": 22,
            "movement": 25
          },
          {
            "country": "JO",
            "name": "Jordan",
            "position": 23,
            "movement": 2
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 23,
            "movement": -2
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 23,
            "movement": 2
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 24,
            "movement": -1
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 25,
            "movement": -6
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 25,
            "movement": 0
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 25,
            "movement": -4
          },
          {
            "country": "TM",
            "name": "Turkmenistan",
            "position": 25,
            "movement": -18
          },
          {
            "country": "MV",
            "name": "Maldives",
            "position": 26,
            "movement": 7
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 27,
            "movement": -6
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 27,
            "movement": -2
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 28,
            "movement": -3
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 30,
            "movement": 2
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 30,
            "movement": 6
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 32,
            "movement": -5
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 33,
            "movement": -9
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 35,
            "movement": -9
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 36,
            "movement": -10
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 36,
            "movement": -1
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 37,
            "movement": -6
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 38,
            "movement": -2
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 38,
            "movement": -1
          },
          {
            "country": "AZ",
            "name": "Azerbaijan",
            "position": 39,
            "movement": 6
          },
          {
            "country": "MN",
            "name": "Mongolia",
            "position": 39,
            "movement": -2
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 41,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 41,
            "movement": -3
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 42,
            "movement": -2
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 42,
            "movement": -9
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 42,
            "movement": -16
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 42,
            "movement": 1
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 43,
            "movement": -6
          },
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 44,
            "movement": 133
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 45,
            "movement": -6
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 47,
            "movement": -15
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 49,
            "movement": 5
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 51,
            "movement": 5
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 54,
            "movement": -18
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 54,
            "movement": 4
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 55,
            "movement": -5
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 58,
            "movement": 42
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 64,
            "movement": -19
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 65,
            "movement": 74
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 66,
            "movement": -12
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 67,
            "movement": 8
          },
          {
            "country": "FI",
            "name": "Finland",
            "position": 68,
            "movement": 10
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 70,
            "movement": -45
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 70,
            "movement": -42
          },
          {
            "country": "BN",
            "name": "Brunei Darussalam",
            "position": 72,
            "movement": null,
            "status": "new"
          },
          {
            "country": "IS",
            "name": "Iceland",
            "position": 73,
            "movement": 30
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 74,
            "movement": 2
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 78,
            "movement": 3
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 79,
            "movement": 19
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 81,
            "movement": -2
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 82,
            "movement": -1
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 83,
            "movement": -11
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 85,
            "movement": -2
          },
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 86,
            "movement": -23
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 87,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 88,
            "movement": 20
          },
          {
            "country": "LK",
            "name": "Sri Lanka",
            "position": 94,
            "movement": 16
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 95,
            "movement": -11
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 104,
            "movement": -37
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 104,
            "movement": -38
          },
          {
            "country": "DZ",
            "name": "Algeria",
            "position": 106,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LB",
            "name": "Lebanon",
            "position": 112,
            "movement": -48
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 113,
            "movement": -1
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 118,
            "movement": -28
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 121,
            "movement": -32
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 132,
            "movement": 6
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 134,
            "movement": -10
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 135,
            "movement": -21
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 140,
            "movement": -36
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 146,
            "movement": -11
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 148,
            "movement": 7
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 151,
            "movement": -108
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 154,
            "movement": 5
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 155,
            "movement": 16
          },
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 157,
            "movement": -15
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 158,
            "movement": -60
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 160,
            "movement": -4
          },
          {
            "country": "IT",
            "name": "Italy",
            "position": 161,
            "movement": -28
          },
          {
            "country": "AG",
            "name": "Antigua and Barbuda",
            "position": 162,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 165,
            "movement": null,
            "status": "new"
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 165,
            "movement": -24
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 174,
            "movement": -11
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 178,
            "movement": -18
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 183,
            "movement": -108
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 191,
            "movement": -26
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 193,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 195,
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
            "position": 23,
            "movement": 8
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 27,
            "movement": 11
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 33,
            "movement": 0
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 34,
            "movement": 5
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 35,
            "movement": 14
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 36,
            "movement": 16
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 39,
            "movement": 14
          },
          {
            "country": "GB",
            "name": "United Kingdom",
            "position": 39,
            "movement": 4
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 44,
            "movement": 8
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 55,
            "movement": 25
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 55,
            "movement": 20
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 56,
            "movement": 21
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 64,
            "movement": 2
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 67,
            "movement": 29
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 68,
            "movement": 3
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 72,
            "movement": 28
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 76,
            "movement": 24
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 76,
            "movement": 12
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 80,
            "movement": 0
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 81,
            "movement": 26
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 96,
            "movement": 15
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 101,
            "movement": 21
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 103,
            "movement": 39
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 109,
            "movement": 8
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 136,
            "movement": 20
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 142,
            "movement": 5
          },
          {
            "country": "MA",
            "name": "Morocco",
            "position": 149,
            "movement": 9
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 151,
            "movement": 29
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 158,
            "movement": 23
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 188,
            "movement": 11
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 193,
            "movement": null,
            "status": "new"
          },
          {
            "country": "FI",
            "name": "Finland",
            "position": 193,
            "movement": null,
            "status": "new"
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 194,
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
            "position": 34,
            "movement": -5
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 37,
            "movement": 0
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 41,
            "movement": -5
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 47,
            "movement": -2
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 49,
            "movement": 15
          },
          {
            "country": "EG",
            "name": "Egypt",
            "position": 52,
            "movement": 44
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 55,
            "movement": 0
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 57,
            "movement": -1
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 58,
            "movement": -9
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 75,
            "movement": 3
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 93,
            "movement": -8
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 98,
            "movement": 0
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 101,
            "movement": -11
          },
          {
            "country": "TH",
            "name": "Thailand",
            "position": 105,
            "movement": 0
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 107,
            "movement": -3
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 128,
            "movement": 6
          },
          {
            "country": "CN",
            "name": "China",
            "position": 136,
            "movement": 8
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 143,
            "movement": 8
          },
          {
            "country": "PH",
            "name": "Philippines",
            "position": 151,
            "movement": 15
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 153,
            "movement": -6
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 179,
            "movement": -17
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 182,
            "movement": 0
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 198,
            "movement": -11
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 199,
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
            "country": "TJ",
            "name": "Tajikistan",
            "position": 1,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 3,
            "movement": 1
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 4,
            "movement": null,
            "status": "new"
          },
          {
            "country": "IN",
            "name": "India",
            "position": 8,
            "movement": 23
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 14,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 19,
            "movement": -15
          },
          {
            "country": "TR",
            "name": "Turkey",
            "position": 20,
            "movement": 0
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 22,
            "movement": -21
          },
          {
            "country": "AZ",
            "name": "Azerbaijan",
            "position": 37,
            "movement": -12
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 39,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 46,
            "movement": -14
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 54,
            "movement": 11
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 66,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TH",
            "name": "Thailand",
            "position": 103,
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
            "country": "NG",
            "name": "Nigeria",
            "position": 55,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 63,
            "movement": 10
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 75,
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
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 24,
            "movement": 11
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 38,
            "movement": null,
            "status": "new"
          },
          {
            "country": "US",
            "name": "United States",
            "position": 38,
            "movement": -15
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 50,
            "movement": -13
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 51,
            "movement": 3
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 52,
            "movement": 0
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 52,
            "movement": 60
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 54,
            "movement": 5
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 57,
            "movement": 14
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 71,
            "movement": -11
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 73,
            "movement": -5
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 77,
            "movement": null,
            "status": "new"
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 79,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 84,
            "movement": -24
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 86,
            "movement": -37
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 114,
            "movement": -40
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 120,
            "movement": -20
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 121,
            "movement": 17
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 132,
            "movement": 42
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 135,
            "movement": -70
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 142,
            "movement": -60
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 145,
            "movement": 14
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 147,
            "movement": -24
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 153,
            "movement": -37
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 167,
            "movement": null,
            "status": "new"
          },
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 168,
            "movement": -36
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 168,
            "movement": 10
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 171,
            "movement": -60
          },
          {
            "country": "AG",
            "name": "Antigua and Barbuda",
            "position": 175,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 182,
            "movement": 15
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
            "country": "LR",
            "name": "Liberia",
            "position": 107,
            "movement": -40
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 111,
            "movement": -1
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 134,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 139,
            "movement": -17
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 144,
            "movement": -14
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 151,
            "movement": 9
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 157,
            "movement": 8
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 175,
            "movement": null,
            "status": "new"
          },
          {
            "country": "OM",
            "name": "Oman",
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
            "position": 139,
            "movement": -3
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
            "position": 8,
            "movement": 2
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 58,
            "movement": -11
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 67,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 88,
            "movement": null,
            "status": "new"
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 95,
            "movement": null,
            "status": "new"
          },
          {
            "country": "US",
            "name": "United States",
            "position": 164,
            "movement": -18
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 178,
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
            "position": 27,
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
            "country": "CV",
            "name": "Cape Verde",
            "position": 43,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 167,
            "movement": 9
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 181,
            "movement": 12
          },
          {
            "country": "FJ",
            "name": "Fiji",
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
            "country": "GH",
            "name": "Ghana",
            "position": 5,
            "movement": 99
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 19,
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
            "position": 97,
            "movement": 0
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 130,
            "movement": 11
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
            "position": 167,
            "movement": 2
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/21ffdcad2bde4b25ba9a5a3a53193b05/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Born in the Wild",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 29,
            "movement": 89
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 103,
            "movement": -61
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 111,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 148,
            "movement": 50
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 155,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 166,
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
            "position": 88,
            "movement": -5
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 186,
            "movement": -14
          }
        ]
      }
    ],
    "kind": "album",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/66c0e3ff739ce671cee90fea6eb1047c/500x500-000000-80-0-0.jpg"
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
            "position": 13,
            "movement": -1
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 42,
            "movement": 0
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 73,
            "movement": -6
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 165,
            "movement": 7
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
            "country": "CV",
            "name": "Cape Verde",
            "position": 115,
            "movement": null,
            "status": "new"
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 123,
            "movement": 16
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 154,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 186,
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
    "kind": "album",
    "firstSeen": "2026-01-01",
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
            "country": "SL",
            "name": "Sierra Leone",
            "position": 147,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SC",
            "name": "Seychelles",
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
            "country": "BF",
            "name": "Burkina Faso",
            "position": 54,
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
    "title": "Free Mind",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 39,
            "movement": null,
            "status": "new"
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 80,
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
    "title": "I THINK YOU'RE SPECIAL",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BT",
            "name": "Bhutan",
            "position": 112,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-04",
    "cover": "https://cdn-images.dzcdn.net/images/cover/67541e55a567744d91f140a7d5bc1727/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Damages",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BT",
            "name": "Bhutan",
            "position": 183,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-04",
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
            "position": 177,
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
    "title": "Fountains",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "KE",
            "name": "Kenya",
            "position": 156,
            "movement": -41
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
            "position": 87,
            "movement": -2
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
  