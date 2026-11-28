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
  export const liveChartsUpdated = "2026-11-28";
  /** The minute the snapshot was taken, so a reader can tell a 17:20 board
   *  from a fresh one — the job fires a few times a day, not on the hour. */
  export const liveChartsBuiltAt = "2026-11-28T20:10Z";
  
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
            "movement": -1
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 12,
            "movement": 7
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 12,
            "movement": -2
          },
          {
            "country": "TM",
            "name": "Turkmenistan",
            "position": 14,
            "movement": 15
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 15,
            "movement": 0
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 21,
            "movement": 4
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 22,
            "movement": 6
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 26,
            "movement": 4
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 27,
            "movement": -2
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 29,
            "movement": -2
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 29,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 29,
            "movement": 9
          },
          {
            "country": "MV",
            "name": "Maldives",
            "position": 35,
            "movement": -13
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 36,
            "movement": 15
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 43,
            "movement": 27
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 43,
            "movement": -2
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 45,
            "movement": 21
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 47,
            "movement": 2
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 49,
            "movement": 55
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 49,
            "movement": -9
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 50,
            "movement": 41
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 52,
            "movement": -11
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 57,
            "movement": -29
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 57,
            "movement": -2
          },
          {
            "country": "JO",
            "name": "Jordan",
            "position": 60,
            "movement": -8
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 60,
            "movement": -15
          },
          {
            "country": "MN",
            "name": "Mongolia",
            "position": 62,
            "movement": 8
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 63,
            "movement": 2
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 64,
            "movement": 9
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 66,
            "movement": 34
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 67,
            "movement": -19
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 67,
            "movement": -9
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 68,
            "movement": 12
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 68,
            "movement": -30
          },
          {
            "country": "AZ",
            "name": "Azerbaijan",
            "position": 69,
            "movement": -2
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 72,
            "movement": 5
          },
          {
            "country": "BN",
            "name": "Brunei Darussalam",
            "position": 76,
            "movement": -59
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 77,
            "movement": -51
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 78,
            "movement": -24
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 80,
            "movement": 16
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 82,
            "movement": -29
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 88,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 94,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 96,
            "movement": -26
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 99,
            "movement": -12
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 100,
            "movement": -30
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 100,
            "movement": 5
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 105,
            "movement": 26
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 117,
            "movement": -40
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 118,
            "movement": -31
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 119,
            "movement": -15
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 121,
            "movement": -26
          },
          {
            "country": "LB",
            "name": "Lebanon",
            "position": 124,
            "movement": -66
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 128,
            "movement": -19
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 130,
            "movement": -19
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 132,
            "movement": -40
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 134,
            "movement": -5
          },
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 134,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 140,
            "movement": -67
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 142,
            "movement": 26
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 149,
            "movement": 7
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 150,
            "movement": -40
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 153,
            "movement": -56
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 158,
            "movement": 10
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 161,
            "movement": 14
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 168,
            "movement": -38
          },
          {
            "country": "AG",
            "name": "Antigua and Barbuda",
            "position": 170,
            "movement": -2
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 173,
            "movement": -36
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 182,
            "movement": -90
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 186,
            "movement": -61
          },
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 187,
            "movement": -74
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 191,
            "movement": -25
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 192,
            "movement": -10
          },
          {
            "country": "DZ",
            "name": "Algeria",
            "position": 194,
            "movement": null,
            "status": "new"
          },
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 194,
            "movement": -16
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
            "movement": 4
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 42,
            "movement": 0
          },
          {
            "country": "GB",
            "name": "United Kingdom",
            "position": 47,
            "movement": 2
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 73,
            "movement": 12
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 75,
            "movement": -4
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 76,
            "movement": -17
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 80,
            "movement": 0
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 85,
            "movement": 5
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 88,
            "movement": 3
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 91,
            "movement": -3
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 104,
            "movement": -9
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 106,
            "movement": -26
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 108,
            "movement": 27
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 119,
            "movement": 19
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 136,
            "movement": 8
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 141,
            "movement": -11
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 143,
            "movement": 17
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 145,
            "movement": 4
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 153,
            "movement": -10
          },
          {
            "country": "MA",
            "name": "Morocco",
            "position": 175,
            "movement": 17
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 183,
            "movement": -41
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 187,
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
            "position": 32,
            "movement": -1
          },
          {
            "country": "US",
            "name": "United States",
            "position": 39,
            "movement": 1
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 40,
            "movement": 1
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 44,
            "movement": 3
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 49,
            "movement": 1
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 58,
            "movement": 1
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 70,
            "movement": 7
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 87,
            "movement": -10
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 88,
            "movement": -3
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 94,
            "movement": -3
          },
          {
            "country": "TH",
            "name": "Thailand",
            "position": 95,
            "movement": -8
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 108,
            "movement": 10
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 109,
            "movement": -9
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 137,
            "movement": -18
          },
          {
            "country": "PH",
            "name": "Philippines",
            "position": 154,
            "movement": 0
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 160,
            "movement": -3
          },
          {
            "country": "CN",
            "name": "China",
            "position": 162,
            "movement": -4
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 172,
            "movement": -1
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 182,
            "movement": -13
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
            "movement": null,
            "status": "new"
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 9,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 12,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 12,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TR",
            "name": "Turkey",
            "position": 16,
            "movement": -11
          },
          {
            "country": "IN",
            "name": "India",
            "position": 27,
            "movement": 3
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 40,
            "movement": -30
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 51,
            "movement": -25
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 62,
            "movement": -25
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 73,
            "movement": -64
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 149,
            "movement": null,
            "status": "new"
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 155,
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
            "country": "LB",
            "name": "Lebanon",
            "position": 53,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 97,
            "movement": -70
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
            "position": 16,
            "movement": -2
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 27,
            "movement": 58
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 33,
            "movement": 43
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 52,
            "movement": -30
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 55,
            "movement": 105
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 65,
            "movement": -9
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 73,
            "movement": -21
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 75,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 85,
            "movement": -32
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 86,
            "movement": 4
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 86,
            "movement": -18
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 86,
            "movement": 5
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 107,
            "movement": -53
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 121,
            "movement": 1
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 123,
            "movement": 0
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 126,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 133,
            "movement": -32
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 143,
            "movement": -21
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 151,
            "movement": -1
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 152,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 157,
            "movement": null,
            "status": "new"
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 158,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 159,
            "movement": -7
          },
          {
            "country": "SR",
            "name": "Suriname",
            "position": 159,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 176,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 177,
            "movement": -11
          },
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 182,
            "movement": -25
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 189,
            "movement": -31
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 192,
            "movement": -44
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
            "position": 6,
            "movement": 0
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 68,
            "movement": 53
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 78,
            "movement": -7
          },
          {
            "country": "US",
            "name": "United States",
            "position": 124,
            "movement": -30
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 134,
            "movement": 21
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 172,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 193,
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
            "country": "BS",
            "name": "The Bahamas",
            "position": 47,
            "movement": -22
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 92,
            "movement": -15
          },
          {
            "country": "US",
            "name": "United States",
            "position": 170,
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
            "movement": 3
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
            "country": "ML",
            "name": "Mali",
            "position": 71,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 98,
            "movement": -43
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 102,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 115,
            "movement": 5
          },
          {
            "country": "AG",
            "name": "Antigua and Barbuda",
            "position": 128,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 141,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 181,
            "movement": 18
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 197,
            "movement": -46
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 198,
            "movement": -54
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
            "country": "AI",
            "name": "Anguilla",
            "position": 58,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 80,
            "movement": 33
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 116,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 133,
            "movement": 28
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 196,
            "movement": -53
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
            "position": 7,
            "movement": 9
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 20,
            "movement": 125
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 40,
            "movement": -23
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
            "position": 87,
            "movement": -7
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 184,
            "movement": 1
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
            "position": 16,
            "movement": 0
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 92,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 181,
            "movement": -4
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
            "position": 169,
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
            "country": "UG",
            "name": "Uganda",
            "position": 122,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 124,
            "movement": 8
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 152,
            "movement": 15
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 164,
            "movement": -5
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 189,
            "movement": 10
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
            "country": "AG",
            "name": "Antigua and Barbuda",
            "position": 135,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 188,
            "movement": -32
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
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 70,
            "movement": -13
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
            "country": "UG",
            "name": "Uganda",
            "position": 148,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 160,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 180,
            "movement": -34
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
            "position": 184,
            "movement": -77
          }
        ]
      }
    ],
    "kind": "album",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/584f40f4d2b62b611a7ab8561b656ff3/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "African Love Story",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 83,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 150,
            "movement": -47
          }
        ]
      },
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "ZM",
            "name": "Zambia",
            "position": 107,
            "movement": 62
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-11-20",
    "cover": "https://cdn-images.dzcdn.net/images/cover/ce05cbc4b96c6856fa0954980a9ea9e5/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "African Love Story (From Children of Blood and Bone)",
    "kind": "song",
    "platforms": [
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 10,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 27,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 84,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "firstSeen": "2026-11-28",
    "cover": "https://cdn-images.dzcdn.net/images/cover/ce05cbc4b96c6856fa0954980a9ea9e5/500x500-000000-80-0-0.jpg"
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
            "position": 43,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-11-28",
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
            "position": 113,
            "movement": 50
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
            "position": 197,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-11-27",
    "cover": "https://cdn-images.dzcdn.net/images/cover/d015c74bed325b8928343913858fb3c2/500x500-000000-80-0-0.jpg"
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
            "movement": 4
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
            "position": 83,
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
  