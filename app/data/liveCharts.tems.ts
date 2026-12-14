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
  export const liveChartsUpdated = "2026-12-14";
  /** The minute the snapshot was taken, so a reader can tell a 17:20 board
   *  from a fresh one — the job fires a few times a day, not on the hour. */
  export const liveChartsBuiltAt = "2026-12-14T14:14Z";
  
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
            "movement": 0
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 12,
            "movement": 0
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 13,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 13,
            "movement": 3
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 13,
            "movement": 32
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 15,
            "movement": 2
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 16,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 16,
            "movement": -2
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 19,
            "movement": 6
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 19,
            "movement": -1
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 19,
            "movement": 1
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 22,
            "movement": -1
          },
          {
            "country": "MV",
            "name": "Maldives",
            "position": 25,
            "movement": 4
          },
          {
            "country": "BT",
            "name": "Bhutan",
            "position": 28,
            "movement": 105
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 28,
            "movement": -6
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 30,
            "movement": 0
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 36,
            "movement": 5
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 36,
            "movement": 9
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 39,
            "movement": 3
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 39,
            "movement": -1
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 41,
            "movement": 1
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 41,
            "movement": -2
          },
          {
            "country": "JO",
            "name": "Jordan",
            "position": 43,
            "movement": -11
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 48,
            "movement": -28
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 48,
            "movement": -16
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 49,
            "movement": -6
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 49,
            "movement": -10
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 49,
            "movement": -5
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 52,
            "movement": -9
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 53,
            "movement": 6
          },
          {
            "country": "AZ",
            "name": "Azerbaijan",
            "position": 53,
            "movement": -5
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 53,
            "movement": -28
          },
          {
            "country": "MN",
            "name": "Mongolia",
            "position": 53,
            "movement": -17
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 54,
            "movement": 3
          },
          {
            "country": "TM",
            "name": "Turkmenistan",
            "position": 54,
            "movement": -30
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 56,
            "movement": 7
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 57,
            "movement": -2
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 59,
            "movement": 48
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 60,
            "movement": -12
          },
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 62,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 63,
            "movement": -8
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 65,
            "movement": -9
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 70,
            "movement": 39
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 78,
            "movement": -21
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 80,
            "movement": -11
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 85,
            "movement": -2
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 86,
            "movement": -33
          },
          {
            "country": "LY",
            "name": "Libya",
            "position": 86,
            "movement": -24
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 88,
            "movement": 5
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 90,
            "movement": -2
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 90,
            "movement": -13
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 92,
            "movement": -23
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 93,
            "movement": -1
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 93,
            "movement": -32
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 101,
            "movement": -51
          },
          {
            "country": "LA",
            "name": "Laos",
            "position": 107,
            "movement": -62
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 107,
            "movement": -4
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 111,
            "movement": 13
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 111,
            "movement": -9
          },
          {
            "country": "LB",
            "name": "Lebanon",
            "position": 113,
            "movement": -16
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 114,
            "movement": -32
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 116,
            "movement": 8
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 121,
            "movement": 5
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 124,
            "movement": -2
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 132,
            "movement": -66
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 134,
            "movement": -4
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 134,
            "movement": 9
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 138,
            "movement": -3
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 146,
            "movement": -31
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 149,
            "movement": -20
          },
          {
            "country": "AG",
            "name": "Antigua and Barbuda",
            "position": 154,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MM",
            "name": "Myanmar",
            "position": 154,
            "movement": null,
            "status": "new"
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 161,
            "movement": -29
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 163,
            "movement": -9
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 165,
            "movement": -46
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 170,
            "movement": -54
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 173,
            "movement": -16
          },
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 175,
            "movement": -23
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 177,
            "movement": null,
            "status": "new"
          },
          {
            "country": "IT",
            "name": "Italy",
            "position": 178,
            "movement": 15
          },
          {
            "country": "DZ",
            "name": "Algeria",
            "position": 181,
            "movement": -157
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 183,
            "movement": null,
            "status": "new"
          },
          {
            "country": "FI",
            "name": "Finland",
            "position": 188,
            "movement": -68
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 188,
            "movement": null,
            "status": "new"
          },
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 196,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 200,
            "movement": -8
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
            "position": 37,
            "movement": 4
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 67,
            "movement": -21
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 74,
            "movement": 6
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 74,
            "movement": -19
          },
          {
            "country": "GB",
            "name": "United Kingdom",
            "position": 80,
            "movement": -17
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 87,
            "movement": -10
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 90,
            "movement": -19
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 107,
            "movement": 7
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 108,
            "movement": -9
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 110,
            "movement": -22
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 114,
            "movement": -2
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 126,
            "movement": -19
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 134,
            "movement": -17
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 139,
            "movement": -8
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 140,
            "movement": -24
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 147,
            "movement": -19
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 154,
            "movement": 2
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 157,
            "movement": -11
          },
          {
            "country": "MA",
            "name": "Morocco",
            "position": 199,
            "movement": -21
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 200,
            "movement": -22
          }
        ]
      },
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "GR",
            "name": "Greece",
            "position": 48,
            "movement": -2
          },
          {
            "country": "US",
            "name": "United States",
            "position": 56,
            "movement": -7
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 58,
            "movement": -3
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 62,
            "movement": 0
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 68,
            "movement": -7
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 72,
            "movement": -3
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 95,
            "movement": 2
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 97,
            "movement": -9
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 99,
            "movement": -5
          },
          {
            "country": "CN",
            "name": "China",
            "position": 116,
            "movement": 24
          },
          {
            "country": "TH",
            "name": "Thailand",
            "position": 123,
            "movement": -9
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 125,
            "movement": -2
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 139,
            "movement": -3
          },
          {
            "country": "PH",
            "name": "Philippines",
            "position": 169,
            "movement": -6
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 187,
            "movement": -6
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 191,
            "movement": 2
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 195,
            "movement": -12
          },
          {
            "country": "EG",
            "name": "Egypt",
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
            "country": "SK",
            "name": "Slovakia",
            "position": 3,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 5,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AZ",
            "name": "Azerbaijan",
            "position": 10,
            "movement": -7
          },
          {
            "country": "IN",
            "name": "India",
            "position": 21,
            "movement": 2
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 37,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 39,
            "movement": -11
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 70,
            "movement": -47
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 72,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NI",
            "name": "Nicaragua",
            "position": 72,
            "movement": -7
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 75,
            "movement": -48
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 83,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 87,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 88,
            "movement": -9
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 94,
            "movement": -14
          },
          {
            "country": "EG",
            "name": "Egypt",
            "position": 194,
            "movement": -110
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
            "position": 34,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 58,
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
            "position": 36,
            "movement": 2
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 43,
            "movement": 11
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 58,
            "movement": 0
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 59,
            "movement": -5
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 63,
            "movement": 5
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 70,
            "movement": 108
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 83,
            "movement": -28
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 89,
            "movement": -5
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 92,
            "movement": -26
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 99,
            "movement": -15
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 102,
            "movement": 63
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 112,
            "movement": -74
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 117,
            "movement": -44
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 119,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 151,
            "movement": -91
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 155,
            "movement": -16
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 159,
            "movement": 19
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 169,
            "movement": -24
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 170,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 171,
            "movement": null,
            "status": "new"
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 191,
            "movement": -13
          },
          {
            "country": "MN",
            "name": "Mongolia",
            "position": 194,
            "movement": -32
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
            "country": "LY",
            "name": "Libya",
            "position": 39,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 56,
            "movement": 93
          },
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 102,
            "movement": -8
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 102,
            "movement": 22
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 130,
            "movement": -89
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 139,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 152,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 168,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 186,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 187,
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
    "title": "For Broken Ears",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 48,
            "movement": -20
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 99,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 137,
            "movement": 18
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 139,
            "movement": -3
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 140,
            "movement": 33
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 151,
            "movement": -38
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 153,
            "movement": -64
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 163,
            "movement": 1
          },
          {
            "country": "SR",
            "name": "Suriname",
            "position": 164,
            "movement": -43
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 172,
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
            "position": 16,
            "movement": -6
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 79,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 117,
            "movement": 6
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 151,
            "movement": null,
            "status": "new"
          },
          {
            "country": "US",
            "name": "United States",
            "position": 170,
            "movement": -1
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
            "position": 73,
            "movement": -28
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
            "movement": -3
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
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 6,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 44,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 189,
            "movement": -36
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
            "position": 102,
            "movement": -1
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 126,
            "movement": -15
          },
          {
            "country": "PH",
            "name": "Philippines",
            "position": 196,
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
            "country": "SB",
            "name": "Solomon Islands",
            "position": 42,
            "movement": 112
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 133,
            "movement": null,
            "status": "new"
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
            "position": 12,
            "movement": 0
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 48,
            "movement": 0
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 191,
            "movement": -19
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
            "position": 54,
            "movement": -6
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 189,
            "movement": -2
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
            "country": "NG",
            "name": "Nigeria",
            "position": 27,
            "movement": 16
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 91,
            "movement": 66
          },
          {
            "country": "ZM",
            "name": "Zambia",
            "position": 144,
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
            "position": 127,
            "movement": 12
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
            "position": 184,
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
    "title": "Black Panther: Wakanda Forever - Music From and Inspired By",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "AO",
            "name": "Angola",
            "position": 156,
            "movement": null,
            "status": "new"
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 165,
            "movement": -133
          },
          {
            "country": "LA",
            "name": "Laos",
            "position": 195,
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
            "position": 53,
            "movement": 0
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 151,
            "movement": -45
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
            "country": "SR",
            "name": "Suriname",
            "position": 15,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 139,
            "movement": 41
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 191,
            "movement": -22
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
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 92,
            "movement": -2
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 112,
            "movement": 13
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
            "position": 198,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-09",
    "cover": "https://cdn-images.dzcdn.net/images/cover/3d1528266cd1263f06d630c1c73376d5/500x500-000000-80-0-0.jpg"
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
            "position": 125,
            "movement": -13
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 200,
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
    "title": "Isaka II",
    "platforms": [
      {
        "platform": "Spotify",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 143,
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
    "title": "Fountains",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "KE",
            "name": "Kenya",
            "position": 135,
            "movement": -3
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/ea8f80f2edb20885ac8aed8751716794/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "If Orange Was A Place",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "KE",
            "name": "Kenya",
            "position": 194,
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
            "position": 86,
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
  