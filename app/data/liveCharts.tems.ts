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
  export const liveChartsUpdated = "2026-12-12";
  /** The minute the snapshot was taken, so a reader can tell a 17:20 board
   *  from a fresh one — the job fires a few times a day, not on the hour. */
  export const liveChartsBuiltAt = "2026-12-12T09:40Z";
  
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
            "position": 7,
            "movement": -2
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 11,
            "movement": 2
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 13,
            "movement": 0
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 14,
            "movement": -7
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 14,
            "movement": -3
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 16,
            "movement": -2
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 18,
            "movement": 8
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 18,
            "movement": 9
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 20,
            "movement": -3
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 21,
            "movement": 11
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 23,
            "movement": 5
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 26,
            "movement": 14
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 26,
            "movement": 14
          },
          {
            "country": "TM",
            "name": "Turkmenistan",
            "position": 27,
            "movement": -15
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 28,
            "movement": -7
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 29,
            "movement": 2
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 30,
            "movement": -1
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 31,
            "movement": -10
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 32,
            "movement": -4
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 32,
            "movement": -16
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 33,
            "movement": -18
          },
          {
            "country": "SR",
            "name": "Suriname",
            "position": 35,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 36,
            "movement": -5
          },
          {
            "country": "DZ",
            "name": "Algeria",
            "position": 38,
            "movement": -20
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 38,
            "movement": -11
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 39,
            "movement": 1
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 40,
            "movement": 2
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 42,
            "movement": -1
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 42,
            "movement": -3
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 43,
            "movement": -8
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 43,
            "movement": 2
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 45,
            "movement": 13
          },
          {
            "country": "AZ",
            "name": "Azerbaijan",
            "position": 45,
            "movement": 6
          },
          {
            "country": "JO",
            "name": "Jordan",
            "position": 45,
            "movement": 5
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 45,
            "movement": 10
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 46,
            "movement": 16
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 47,
            "movement": -11
          },
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 48,
            "movement": 152
          },
          {
            "country": "MN",
            "name": "Mongolia",
            "position": 49,
            "movement": -3
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 50,
            "movement": -1
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 51,
            "movement": 97
          },
          {
            "country": "MV",
            "name": "Maldives",
            "position": 51,
            "movement": -27
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 52,
            "movement": -11
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 52,
            "movement": -46
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 53,
            "movement": -5
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 58,
            "movement": -3
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 61,
            "movement": 1
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 61,
            "movement": -9
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 62,
            "movement": 26
          },
          {
            "country": "LA",
            "name": "Laos",
            "position": 62,
            "movement": 81
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 64,
            "movement": -19
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 67,
            "movement": -1
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 70,
            "movement": 1
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 74,
            "movement": 8
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 77,
            "movement": -16
          },
          {
            "country": "LY",
            "name": "Libya",
            "position": 77,
            "movement": -57
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 81,
            "movement": -5
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 86,
            "movement": -22
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 87,
            "movement": 12
          },
          {
            "country": "BN",
            "name": "Brunei Darussalam",
            "position": 89,
            "movement": 9
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 95,
            "movement": -10
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 97,
            "movement": -27
          },
          {
            "country": "FI",
            "name": "Finland",
            "position": 100,
            "movement": -16
          },
          {
            "country": "IS",
            "name": "Iceland",
            "position": 100,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LB",
            "name": "Lebanon",
            "position": 100,
            "movement": -4
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 102,
            "movement": -4
          },
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 106,
            "movement": 7
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 110,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LK",
            "name": "Sri Lanka",
            "position": 114,
            "movement": -5
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 115,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 116,
            "movement": 0
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 117,
            "movement": -17
          },
          {
            "country": "BT",
            "name": "Bhutan",
            "position": 118,
            "movement": -44
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 119,
            "movement": 1
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 121,
            "movement": -32
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 127,
            "movement": -12
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 129,
            "movement": 6
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 137,
            "movement": 40
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 137,
            "movement": 9
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 139,
            "movement": -12
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 144,
            "movement": -47
          },
          {
            "country": "NP",
            "name": "Nepal",
            "position": 150,
            "movement": -130
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 152,
            "movement": -57
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 153,
            "movement": -13
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 153,
            "movement": -16
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 157,
            "movement": -20
          },
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 164,
            "movement": -9
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 170,
            "movement": -7
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 172,
            "movement": -5
          },
          {
            "country": "IT",
            "name": "Italy",
            "position": 189,
            "movement": -14
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 190,
            "movement": -38
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 192,
            "movement": -7
          },
          {
            "country": "AG",
            "name": "Antigua and Barbuda",
            "position": 193,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 193,
            "movement": -101
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 199,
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
            "country": "ZA",
            "name": "South Africa",
            "position": 37,
            "movement": -1
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 37,
            "movement": -12
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 40,
            "movement": -4
          },
          {
            "country": "GB",
            "name": "United Kingdom",
            "position": 56,
            "movement": -13
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 57,
            "movement": -6
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 58,
            "movement": -6
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 67,
            "movement": -3
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 70,
            "movement": -9
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 74,
            "movement": 6
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 85,
            "movement": -24
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 87,
            "movement": -27
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 94,
            "movement": -11
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 95,
            "movement": -24
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 98,
            "movement": -20
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 106,
            "movement": -1
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 112,
            "movement": -17
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 114,
            "movement": -15
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 115,
            "movement": -16
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 123,
            "movement": -31
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 127,
            "movement": -22
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 128,
            "movement": -19
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 136,
            "movement": -25
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 139,
            "movement": -25
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 155,
            "movement": -33
          },
          {
            "country": "MA",
            "name": "Morocco",
            "position": 164,
            "movement": -21
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 187,
            "movement": -38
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
            "position": 48,
            "movement": -1
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 52,
            "movement": 0
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 59,
            "movement": -1
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 63,
            "movement": -14
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 63,
            "movement": -3
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 67,
            "movement": 2
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 92,
            "movement": -11
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 93,
            "movement": 5
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 95,
            "movement": -2
          },
          {
            "country": "TH",
            "name": "Thailand",
            "position": 97,
            "movement": 0
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 121,
            "movement": -6
          },
          {
            "country": "CN",
            "name": "China",
            "position": 126,
            "movement": -7
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 130,
            "movement": 6
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 160,
            "movement": 3
          },
          {
            "country": "PH",
            "name": "Philippines",
            "position": 165,
            "movement": -2
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 167,
            "movement": -20
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 173,
            "movement": -3
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 175,
            "movement": -10
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 177,
            "movement": -21
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 180,
            "movement": 0
          },
          {
            "country": "EG",
            "name": "Egypt",
            "position": 191,
            "movement": 1
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 1,
        "entries": [
          {
            "country": "AM",
            "name": "Armenia",
            "position": 1,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 6,
            "movement": -5
          },
          {
            "country": "IN",
            "name": "India",
            "position": 10,
            "movement": 17
          },
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 29,
            "movement": -24
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 33,
            "movement": 15
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 35,
            "movement": -1
          },
          {
            "country": "NI",
            "name": "Nicaragua",
            "position": 59,
            "movement": -11
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 69,
            "movement": -4
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 71,
            "movement": -18
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 82,
            "movement": 2
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 93,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TR",
            "name": "Turkey",
            "position": 139,
            "movement": -42
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 173,
            "movement": -7
          }
        ]
      },
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TN",
            "name": "Tunisia",
            "position": 16,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MA",
            "name": "Morocco",
            "position": 25,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 58,
            "movement": null,
            "status": "new"
          },
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 85,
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
            "country": "KY",
            "name": "Cayman Islands",
            "position": 20,
            "movement": 41
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 35,
            "movement": -15
          },
          {
            "country": "US",
            "name": "United States",
            "position": 36,
            "movement": 1
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 46,
            "movement": 1
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 50,
            "movement": 29
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 57,
            "movement": 34
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 59,
            "movement": -29
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 60,
            "movement": -11
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 65,
            "movement": -13
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 69,
            "movement": 15
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 77,
            "movement": -16
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 95,
            "movement": -14
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 95,
            "movement": 48
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 97,
            "movement": 18
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 104,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 123,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 138,
            "movement": -15
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 139,
            "movement": -13
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 142,
            "movement": -39
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 142,
            "movement": 5
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 143,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 151,
            "movement": -50
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 162,
            "movement": -46
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 165,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 171,
            "movement": null,
            "status": "new"
          },
          {
            "country": "DZ",
            "name": "Algeria",
            "position": 176,
            "movement": null,
            "status": "new"
          },
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 183,
            "movement": -15
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 195,
            "movement": -45
          }
        ]
      },
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "EE",
            "name": "Estonia",
            "position": 18,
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
            "country": "SL",
            "name": "Sierra Leone",
            "position": 60,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 80,
            "movement": -59
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 121,
            "movement": 27
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 126,
            "movement": -39
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 139,
            "movement": -16
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 142,
            "movement": -2
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 149,
            "movement": -28
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 187,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 189,
            "movement": 7
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 190,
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
            "position": 117,
            "movement": 22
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
            "position": 10,
            "movement": -5
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 85,
            "movement": 5
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 108,
            "movement": -8
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 136,
            "movement": null,
            "status": "new"
          },
          {
            "country": "US",
            "name": "United States",
            "position": 179,
            "movement": 0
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
            "position": 25,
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
            "position": 30,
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
    "title": "Born in the Wild",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 124,
            "movement": -26
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 141,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 144,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 176,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 180,
            "movement": 14
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 190,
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
            "position": 80,
            "movement": 8
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 175,
            "movement": 11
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
            "position": 12,
            "movement": 0
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 48,
            "movement": -5
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 83,
            "movement": -2
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 173,
            "movement": -14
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
            "position": 86,
            "movement": -4
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 142,
            "movement": -51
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
    "title": "Free Mind",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 65,
            "movement": 54
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 85,
            "movement": null,
            "status": "new"
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 122,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 141,
            "movement": null,
            "status": "new"
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 149,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 199,
            "movement": -3
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/53e9db9663c87b34723c17bcf9c2a8e8/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Me & U",
    "platforms": [
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 107,
            "movement": 0
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 109,
            "movement": 19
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
            "position": 148,
            "movement": -13
          }
        ]
      },
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 146,
            "movement": 0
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
            "position": 131,
            "movement": -34
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/21ffdcad2bde4b25ba9a5a3a53193b05/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Black Panther: Wakanda Forever - Music From and Inspired By",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 36,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 154,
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
            "country": "ID",
            "name": "Indonesia",
            "position": 37,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 53,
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
    "title": "African Love Story",
    "platforms": [
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 69,
            "movement": 50
          },
          {
            "country": "ZM",
            "name": "Zambia",
            "position": 170,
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
            "country": "SL",
            "name": "Sierra Leone",
            "position": 125,
            "movement": 50
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-10",
    "cover": "https://cdn-images.dzcdn.net/images/cover/ce05cbc4b96c6856fa0954980a9ea9e5/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Damages",
    "platforms": [
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 81,
            "movement": -1
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 135,
            "movement": 41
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
            "position": 132,
            "movement": 4
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 164,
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
    "title": "Love Is A Kingdom",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 44,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 119,
            "movement": -72
          }
        ]
      }
    ],
    "kind": "album",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/584f40f4d2b62b611a7ab8561b656ff3/500x500-000000-80-0-0.jpg"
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
            "position": 133,
            "movement": -4
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-04",
    "cover": "https://cdn-images.dzcdn.net/images/cover/d015c74bed325b8928343913858fb3c2/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Found",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 188,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-12",
    "cover": "https://cdn-images.dzcdn.net/images/cover/b3aea8ba7c55e2eafd6672ff29668bdb/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "If Orange Was A Place",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "DM",
            "name": "Dominica",
            "position": 192,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "album",
    "firstSeen": "2026-12-12",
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
            "position": 85,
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
  