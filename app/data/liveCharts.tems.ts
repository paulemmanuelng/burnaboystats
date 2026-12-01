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
  export const liveChartsUpdated = "2026-12-01";
  /** The minute the snapshot was taken, so a reader can tell a 17:20 board
   *  from a fresh one — the job fires a few times a day, not on the hour. */
  export const liveChartsBuiltAt = "2026-12-01T02:14Z";
  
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
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 12,
            "movement": 2
          },
          {
            "country": "TM",
            "name": "Turkmenistan",
            "position": 14,
            "movement": -8
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 15,
            "movement": -4
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 15,
            "movement": -3
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 18,
            "movement": 6
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 18,
            "movement": -9
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 18,
            "movement": 32
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 22,
            "movement": 1
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 24,
            "movement": -5
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 26,
            "movement": 0
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 26,
            "movement": 15
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 28,
            "movement": 0
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 30,
            "movement": -4
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 32,
            "movement": 7
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 32,
            "movement": 38
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 36,
            "movement": 30
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 38,
            "movement": 2
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 42,
            "movement": 21
          },
          {
            "country": "MV",
            "name": "Maldives",
            "position": 42,
            "movement": 69
          },
          {
            "country": "JO",
            "name": "Jordan",
            "position": 43,
            "movement": 11
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 43,
            "movement": -1
          },
          {
            "country": "MN",
            "name": "Mongolia",
            "position": 45,
            "movement": 7
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 45,
            "movement": 12
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 48,
            "movement": 1
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 49,
            "movement": 39
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 52,
            "movement": 10
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 54,
            "movement": 51
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 57,
            "movement": 4
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 59,
            "movement": 13
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 61,
            "movement": -44
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 61,
            "movement": 31
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 62,
            "movement": 21
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 66,
            "movement": 46
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 69,
            "movement": 19
          },
          {
            "country": "TN",
            "name": "Tunisia",
            "position": 72,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 74,
            "movement": 1
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 76,
            "movement": -33
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 77,
            "movement": 34
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 81,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 81,
            "movement": 7
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 84,
            "movement": -31
          },
          {
            "country": "BT",
            "name": "Bhutan",
            "position": 85,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 85,
            "movement": -22
          },
          {
            "country": "LB",
            "name": "Lebanon",
            "position": 87,
            "movement": -25
          },
          {
            "country": "AZ",
            "name": "Azerbaijan",
            "position": 90,
            "movement": -18
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 91,
            "movement": 44
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 98,
            "movement": 1
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 99,
            "movement": 8
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 102,
            "movement": 20
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 106,
            "movement": -31
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 108,
            "movement": -37
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 108,
            "movement": 8
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 109,
            "movement": 33
          },
          {
            "country": "AG",
            "name": "Antigua and Barbuda",
            "position": 111,
            "movement": 67
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 120,
            "movement": -18
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 124,
            "movement": -10
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 129,
            "movement": 56
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 134,
            "movement": 14
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 139,
            "movement": -6
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 144,
            "movement": 14
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 150,
            "movement": -24
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 151,
            "movement": 31
          },
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 154,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 156,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 158,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NP",
            "name": "Nepal",
            "position": 161,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 164,
            "movement": 7
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 165,
            "movement": -34
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 182,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 184,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 185,
            "movement": null,
            "status": "new"
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 189,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 191,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 195,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 197,
            "movement": -59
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
            "movement": -1
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 72,
            "movement": 12
          },
          {
            "country": "GB",
            "name": "United Kingdom",
            "position": 78,
            "movement": -12
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 80,
            "movement": 0
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 91,
            "movement": 12
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 98,
            "movement": 19
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 98,
            "movement": 25
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 101,
            "movement": 2
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 108,
            "movement": -16
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 111,
            "movement": 4
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 117,
            "movement": -4
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 122,
            "movement": -4
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 133,
            "movement": 0
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 135,
            "movement": -20
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 147,
            "movement": 2
          },
          {
            "country": "MA",
            "name": "Morocco",
            "position": 168,
            "movement": 11
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 174,
            "movement": -1
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 195,
            "movement": -14
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 196,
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
            "position": 38,
            "movement": 1
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 41,
            "movement": -6
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 44,
            "movement": 0
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 50,
            "movement": -2
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 57,
            "movement": -7
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 72,
            "movement": -4
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 77,
            "movement": -12
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 91,
            "movement": -10
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 98,
            "movement": 0
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 98,
            "movement": -31
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 99,
            "movement": 3
          },
          {
            "country": "TH",
            "name": "Thailand",
            "position": 112,
            "movement": -13
          },
          {
            "country": "EG",
            "name": "Egypt",
            "position": 113,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 114,
            "movement": -4
          },
          {
            "country": "CN",
            "name": "China",
            "position": 147,
            "movement": 11
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 151,
            "movement": -13
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 175,
            "movement": -3
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 184,
            "movement": -19
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 188,
            "movement": 0
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 1,
        "entries": [
          {
            "country": "MD",
            "name": "Moldova",
            "position": 1,
            "movement": 23
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 2,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 4,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 6,
            "movement": 0
          },
          {
            "country": "TR",
            "name": "Turkey",
            "position": 23,
            "movement": -9
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 32,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 36,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 36,
            "movement": -22
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 37,
            "movement": -33
          },
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 45,
            "movement": null,
            "status": "new"
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 50,
            "movement": -48
          },
          {
            "country": "IN",
            "name": "India",
            "position": 52,
            "movement": 57
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 84,
            "movement": -26
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 97,
            "movement": -14
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 120,
            "movement": -108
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
            "position": 82,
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
            "position": 21,
            "movement": 7
          },
          {
            "country": "US",
            "name": "United States",
            "position": 25,
            "movement": -1
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 30,
            "movement": 18
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 48,
            "movement": 13
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 52,
            "movement": 24
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 54,
            "movement": -3
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 68,
            "movement": -22
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 75,
            "movement": 28
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 88,
            "movement": 12
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 95,
            "movement": 52
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 96,
            "movement": -54
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 102,
            "movement": 17
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 104,
            "movement": 8
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 105,
            "movement": -44
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 109,
            "movement": 47
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 125,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 138,
            "movement": -64
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 152,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 155,
            "movement": 15
          },
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 159,
            "movement": 35
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 162,
            "movement": -89
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 174,
            "movement": 22
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 181,
            "movement": 12
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 182,
            "movement": -9
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 192,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 198,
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
            "position": 7,
            "movement": 1
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 33,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 93,
            "movement": -22
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 131,
            "movement": null,
            "status": "new"
          },
          {
            "country": "US",
            "name": "United States",
            "position": 149,
            "movement": -11
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 152,
            "movement": -90
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 160,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 194,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 200,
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
            "position": 22,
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
            "country": "SB",
            "name": "Solomon Islands",
            "position": 28,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 91,
            "movement": -57
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 98,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 155,
            "movement": 5
          },
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 167,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 177,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 188,
            "movement": 12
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
            "country": "BB",
            "name": "Barbados",
            "position": 10,
            "movement": null,
            "status": "new"
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 15,
            "movement": 1
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 79,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 82,
            "movement": -1
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 174,
            "movement": -15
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
            "movement": 0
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
            "position": 93,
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
    "title": "For Broken Ears",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 121,
            "movement": 34
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 127,
            "movement": 4
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 144,
            "movement": 22
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 146,
            "movement": 28
          },
          {
            "country": "SR",
            "name": "Suriname",
            "position": 180,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 196,
            "movement": -116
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
    "title": "Free Mind",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 48,
            "movement": 148
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 96,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 100,
            "movement": null,
            "status": "new"
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 184,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 191,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 197,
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
    "title": "Me & U",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 150,
            "movement": 1
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 176,
            "movement": -70
          },
          {
            "country": "BM",
            "name": "Bermuda",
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
            "country": "ID",
            "name": "Indonesia",
            "position": 86,
            "movement": 4
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 158,
            "movement": 9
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
            "position": 55,
            "movement": -24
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
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 51,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 84,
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
    "title": "Love Is A Kingdom",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "UG",
            "name": "Uganda",
            "position": 102,
            "movement": 84
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 114,
            "movement": 23
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 166,
            "movement": 33
          }
        ]
      }
    ],
    "kind": "album",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/584f40f4d2b62b611a7ab8561b656ff3/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Higher",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "AO",
            "name": "Angola",
            "position": 172,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 180,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-01",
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
            "position": 96,
            "movement": -7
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
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 158,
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
    "title": "Fountains",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "KE",
            "name": "Kenya",
            "position": 99,
            "movement": 27
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/ea8f80f2edb20885ac8aed8751716794/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Love Me JeJe",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 164,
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
  