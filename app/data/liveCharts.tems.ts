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
  export const liveChartsUpdated = "2026-12-15";
  /** The minute the snapshot was taken, so a reader can tell a 17:20 board
   *  from a fresh one — the job fires a few times a day, not on the hour. */
  export const liveChartsBuiltAt = "2026-12-15T14:01Z";
  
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
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 12,
            "movement": 1
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 16,
            "movement": -1
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 17,
            "movement": -1
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 18,
            "movement": 31
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 21,
            "movement": -2
          },
          {
            "country": "MV",
            "name": "Maldives",
            "position": 22,
            "movement": 3
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 24,
            "movement": -2
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 25,
            "movement": 3
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 25,
            "movement": -6
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 28,
            "movement": -15
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 30,
            "movement": 0
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 31,
            "movement": 8
          },
          {
            "country": "BT",
            "name": "Bhutan",
            "position": 32,
            "movement": -4
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 32,
            "movement": 4
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 35,
            "movement": 4
          },
          {
            "country": "DZ",
            "name": "Algeria",
            "position": 36,
            "movement": 145
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 36,
            "movement": 44
          },
          {
            "country": "MN",
            "name": "Mongolia",
            "position": 37,
            "movement": 16
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 38,
            "movement": -2
          },
          {
            "country": "AZ",
            "name": "Azerbaijan",
            "position": 39,
            "movement": 14
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 42,
            "movement": 11
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 42,
            "movement": 23
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 42,
            "movement": 7
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 43,
            "movement": -2
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 44,
            "movement": 5
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 45,
            "movement": 3
          },
          {
            "country": "JO",
            "name": "Jordan",
            "position": 46,
            "movement": -3
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 47,
            "movement": 1
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 48,
            "movement": 66
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 49,
            "movement": 116
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 50,
            "movement": 6
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 51,
            "movement": -32
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 51,
            "movement": 50
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 53,
            "movement": 1
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 55,
            "movement": -2
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 55,
            "movement": 8
          },
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 57,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 58,
            "movement": -1
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 58,
            "movement": 35
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 59,
            "movement": 19
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 60,
            "movement": 26
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 62,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 63,
            "movement": 25
          },
          {
            "country": "TM",
            "name": "Turkmenistan",
            "position": 63,
            "movement": -9
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 65,
            "movement": -24
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 66,
            "movement": -7
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 66,
            "movement": 41
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 66,
            "movement": 4
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 67,
            "movement": 25
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 69,
            "movement": -9
          },
          {
            "country": "LA",
            "name": "Laos",
            "position": 71,
            "movement": 36
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 71,
            "movement": 14
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 73,
            "movement": -21
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 73,
            "movement": 61
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 75,
            "movement": 36
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 80,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 80,
            "movement": 13
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 81,
            "movement": 9
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 82,
            "movement": 8
          },
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 82,
            "movement": -20
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 92,
            "movement": 40
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 94,
            "movement": -78
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 96,
            "movement": 87
          },
          {
            "country": "AG",
            "name": "Antigua and Barbuda",
            "position": 100,
            "movement": 54
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 100,
            "movement": 11
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 100,
            "movement": 16
          },
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 100,
            "movement": 75
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 102,
            "movement": 68
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 108,
            "movement": 69
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 116,
            "movement": 8
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 120,
            "movement": 26
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 128,
            "movement": 35
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 128,
            "movement": 33
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 130,
            "movement": -9
          },
          {
            "country": "TN",
            "name": "Tunisia",
            "position": 130,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 132,
            "movement": 6
          },
          {
            "country": "FI",
            "name": "Finland",
            "position": 144,
            "movement": 44
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 153,
            "movement": -140
          },
          {
            "country": "LB",
            "name": "Lebanon",
            "position": 160,
            "movement": -47
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 165,
            "movement": null,
            "status": "new"
          },
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 166,
            "movement": 30
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 178,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 180,
            "movement": 8
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 183,
            "movement": -10
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 187,
            "movement": -53
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 191,
            "movement": null,
            "status": "new"
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 192,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 197,
            "movement": -48
          },
          {
            "country": "SK",
            "name": "Slovakia",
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
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 40,
            "movement": -3
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 62,
            "movement": 12
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 74,
            "movement": 6
          },
          {
            "country": "GB",
            "name": "United Kingdom",
            "position": 81,
            "movement": -1
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 84,
            "movement": 3
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 93,
            "movement": 17
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 96,
            "movement": -6
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 98,
            "movement": 10
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 108,
            "movement": 18
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 108,
            "movement": 6
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 118,
            "movement": -11
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 131,
            "movement": 3
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 134,
            "movement": 6
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 137,
            "movement": 10
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 139,
            "movement": 0
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 141,
            "movement": 13
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 163,
            "movement": -6
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 176,
            "movement": null,
            "status": "new"
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 189,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MA",
            "name": "Morocco",
            "position": 197,
            "movement": 2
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
            "position": 50,
            "movement": -2
          },
          {
            "country": "US",
            "name": "United States",
            "position": 57,
            "movement": -1
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 58,
            "movement": 0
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
            "movement": 0
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 80,
            "movement": -8
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 95,
            "movement": 4
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 96,
            "movement": -1
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 101,
            "movement": -4
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 108,
            "movement": 17
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 126,
            "movement": 13
          },
          {
            "country": "CN",
            "name": "China",
            "position": 129,
            "movement": -13
          },
          {
            "country": "TH",
            "name": "Thailand",
            "position": 129,
            "movement": -6
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 191,
            "movement": 0
          },
          {
            "country": "PH",
            "name": "Philippines",
            "position": 191,
            "movement": -22
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 194,
            "movement": -7
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 200,
            "movement": -5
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
            "country": "IN",
            "name": "India",
            "position": 8,
            "movement": 13
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 10,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AZ",
            "name": "Azerbaijan",
            "position": 17,
            "movement": -7
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 23,
            "movement": -18
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 59,
            "movement": -56
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 60,
            "movement": -21
          },
          {
            "country": "NI",
            "name": "Nicaragua",
            "position": 74,
            "movement": -2
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 77,
            "movement": 6
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 79,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 90,
            "movement": -15
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 95,
            "movement": -7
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
            "country": "US",
            "name": "United States",
            "position": 29,
            "movement": 7
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 33,
            "movement": 10
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 40,
            "movement": 77
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 41,
            "movement": 58
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 48,
            "movement": 10
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 55,
            "movement": 8
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 59,
            "movement": 30
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 68,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 76,
            "movement": 36
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 78,
            "movement": 14
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 83,
            "movement": -13
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 94,
            "movement": -35
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 107,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 120,
            "movement": 35
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 125,
            "movement": 26
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 126,
            "movement": -43
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 133,
            "movement": 26
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 143,
            "movement": -41
          },
          {
            "country": "YE",
            "name": "Yemen",
            "position": 161,
            "movement": null,
            "status": "new"
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 166,
            "movement": 25
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 170,
            "movement": -1
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 171,
            "movement": 0
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 172,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 182,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 193,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 195,
            "movement": null,
            "status": "new"
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 199,
            "movement": -80
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 200,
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
            "country": "TN",
            "name": "Tunisia",
            "position": 52,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 133,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 141,
            "movement": null,
            "status": "new"
          },
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 173,
            "movement": null,
            "status": "new"
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 180,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 197,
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
            "country": "MU",
            "name": "Mauritius",
            "position": 13,
            "movement": -7
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 19,
            "movement": 170
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 178,
            "movement": -134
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
            "position": 95,
            "movement": 7
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 152,
            "movement": -26
          },
          {
            "country": "PH",
            "name": "Philippines",
            "position": 154,
            "movement": 42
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
            "position": 33,
            "movement": -17
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 59,
            "movement": 20
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 129,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 161,
            "movement": -44
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 178,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 183,
            "movement": null,
            "status": "new"
          },
          {
            "country": "US",
            "name": "United States",
            "position": 184,
            "movement": -14
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 192,
            "movement": -41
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
            "position": 103,
            "movement": -30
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
            "position": 31,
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
            "country": "BB",
            "name": "Barbados",
            "position": 58,
            "movement": -2
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 92,
            "movement": 60
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 94,
            "movement": 36
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 108,
            "movement": -6
          },
          {
            "country": "LY",
            "name": "Libya",
            "position": 122,
            "movement": -83
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 143,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 170,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 173,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 183,
            "movement": 3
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
            "country": "UG",
            "name": "Uganda",
            "position": 63,
            "movement": 77
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 107,
            "movement": -59
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 122,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 123,
            "movement": 14
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 137,
            "movement": 2
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 150,
            "movement": 1
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 155,
            "movement": 8
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 195,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SR",
            "name": "Suriname",
            "position": 198,
            "movement": -34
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
            "position": 28,
            "movement": 20
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 122,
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
            "country": "KE",
            "name": "Kenya",
            "position": 71,
            "movement": -17
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 184,
            "movement": 5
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
            "position": 22,
            "movement": 5
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 57,
            "movement": 34
          },
          {
            "country": "ZM",
            "name": "Zambia",
            "position": 109,
            "movement": 35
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
            "position": 130,
            "movement": -3
          }
        ]
      },
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 48,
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
    "title": "Free Mind",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SR",
            "name": "Suriname",
            "position": 26,
            "movement": -11
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 165,
            "movement": 26
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 174,
            "movement": -35
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 181,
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
            "country": "TN",
            "name": "Tunisia",
            "position": 100,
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
    "title": "Love Is A Kingdom",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 101,
            "movement": null,
            "status": "new"
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 161,
            "movement": null,
            "status": "new"
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 180,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 192,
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
    "title": "Damages",
    "platforms": [
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 100,
            "movement": -8
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 113,
            "movement": -1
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
            "position": 161,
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
            "position": 195,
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
    "title": "Black Panther: Wakanda Forever - Music From and Inspired By",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 92,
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
            "movement": 1
          }
        ]
      }
    ],
    "kind": "album",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/6d416dc66a55cc8914425c365c1e7b74/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Replay",
    "platforms": [
      {
        "platform": "Deezer",
        "numberOnes": 1,
        "entries": [
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 1,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-15",
    "cover": "https://cdn-images.dzcdn.net/images/cover/b3aea8ba7c55e2eafd6672ff29668bdb/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "The Key",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 142,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-15",
    "cover": "https://cdn-images.dzcdn.net/images/cover/53e9db9663c87b34723c17bcf9c2a8e8/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Love Me JeJe",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 167,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-15",
    "cover": "https://cdn-images.dzcdn.net/images/cover/4bfd7acfa6aaa14c1497f19aeb5a0536/500x500-000000-80-0-0.jpg"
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
            "position": 113,
            "movement": 22
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/ea8f80f2edb20885ac8aed8751716794/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "No Woman No Cry",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "GW",
            "name": "Guinea-Bissau",
            "position": 187,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-15",
    "cover": "https://cdn-images.dzcdn.net/images/cover/6d416dc66a55cc8914425c365c1e7b74/500x500-000000-80-0-0.jpg"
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
            "position": 130,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-15",
    "cover": "https://cdn-images.dzcdn.net/images/cover/aeeee8ad4c59f8b6440d19006f0f06e7/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "If Orange Was A Place",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "LR",
            "name": "Liberia",
            "position": 110,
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
    "title": "Black Panther: Wakanda Forever Prologue - EP",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "GW",
            "name": "Guinea-Bissau",
            "position": 144,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "album",
    "firstSeen": "2026-12-15",
    "cover": "https://cdn-images.dzcdn.net/images/cover/ac5e51ab9f518d5e6e4073b93ddfcb49/500x500-000000-80-0-0.jpg"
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
            "movement": 2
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
  