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
  export const liveChartsUpdated = "2026-12-21";
  /** The minute the snapshot was taken, so a reader can tell a 17:20 board
   *  from a fresh one — the job fires a few times a day, not on the hour. */
  export const liveChartsBuiltAt = "2026-12-21T05:46Z";
  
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
            "country": "QA",
            "name": "Qatar",
            "position": 2,
            "movement": 3
          },
          {
            "country": "MV",
            "name": "Maldives",
            "position": 3,
            "movement": 49
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 9,
            "movement": -1
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 11,
            "movement": 1
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 17,
            "movement": -4
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 22,
            "movement": 12
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 23,
            "movement": -3
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 23,
            "movement": -1
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 27,
            "movement": 1
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 27,
            "movement": 0
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 27,
            "movement": 1
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 29,
            "movement": -3
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 31,
            "movement": -20
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 31,
            "movement": -8
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 31,
            "movement": 8
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 39,
            "movement": -2
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 40,
            "movement": 3
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 41,
            "movement": 8
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 44,
            "movement": -12
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 46,
            "movement": 13
          },
          {
            "country": "AZ",
            "name": "Azerbaijan",
            "position": 48,
            "movement": 22
          },
          {
            "country": "JO",
            "name": "Jordan",
            "position": 48,
            "movement": -2
          },
          {
            "country": "MN",
            "name": "Mongolia",
            "position": 50,
            "movement": -5
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 60,
            "movement": 5
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 61,
            "movement": 99
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 63,
            "movement": -7
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 65,
            "movement": -13
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 67,
            "movement": -24
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 67,
            "movement": -3
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 70,
            "movement": -2
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 73,
            "movement": 27
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 74,
            "movement": 39
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 78,
            "movement": -15
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 82,
            "movement": 48
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 83,
            "movement": 0
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 84,
            "movement": 14
          },
          {
            "country": "SR",
            "name": "Suriname",
            "position": 85,
            "movement": 86
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 88,
            "movement": -2
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 89,
            "movement": -14
          },
          {
            "country": "LB",
            "name": "Lebanon",
            "position": 92,
            "movement": -28
          },
          {
            "country": "DZ",
            "name": "Algeria",
            "position": 93,
            "movement": 33
          },
          {
            "country": "BN",
            "name": "Brunei Darussalam",
            "position": 93,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 93,
            "movement": -20
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 95,
            "movement": -29
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 97,
            "movement": 0
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 99,
            "movement": -17
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 101,
            "movement": -2
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 101,
            "movement": 24
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 106,
            "movement": -26
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 109,
            "movement": -8
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 116,
            "movement": -17
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 119,
            "movement": -28
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 121,
            "movement": 11
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 123,
            "movement": -93
          },
          {
            "country": "TM",
            "name": "Turkmenistan",
            "position": 123,
            "movement": -43
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 126,
            "movement": -46
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 127,
            "movement": 6
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 129,
            "movement": 56
          },
          {
            "country": "LA",
            "name": "Laos",
            "position": 129,
            "movement": 17
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 130,
            "movement": -10
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 132,
            "movement": 10
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 133,
            "movement": -52
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 134,
            "movement": -13
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 138,
            "movement": -9
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 147,
            "movement": -19
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 154,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 159,
            "movement": 6
          },
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 165,
            "movement": -30
          },
          {
            "country": "NP",
            "name": "Nepal",
            "position": 166,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 170,
            "movement": -2
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 170,
            "movement": 25
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 172,
            "movement": 2
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 182,
            "movement": 3
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 182,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 190,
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
            "position": 32,
            "movement": -5
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 58,
            "movement": -9
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 79,
            "movement": -21
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 81,
            "movement": -15
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 82,
            "movement": -18
          },
          {
            "country": "GB",
            "name": "United Kingdom",
            "position": 85,
            "movement": -16
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 88,
            "movement": -5
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 93,
            "movement": -4
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 95,
            "movement": -21
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 100,
            "movement": 5
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 105,
            "movement": -20
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 105,
            "movement": -20
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 108,
            "movement": -15
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 109,
            "movement": -14
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 137,
            "movement": 1
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 137,
            "movement": -20
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 139,
            "movement": 7
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 152,
            "movement": 9
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 159,
            "movement": -22
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 172,
            "movement": -38
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 181,
            "movement": -28
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 182,
            "movement": -28
          },
          {
            "country": "MA",
            "name": "Morocco",
            "position": 186,
            "movement": -1
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 191,
            "movement": -48
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 196,
            "movement": -54
          },
          {
            "country": "IL",
            "name": "Israel",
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
            "country": "ID",
            "name": "Indonesia",
            "position": 56,
            "movement": 0
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 61,
            "movement": -1
          },
          {
            "country": "US",
            "name": "United States",
            "position": 65,
            "movement": 1
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 77,
            "movement": -14
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 77,
            "movement": -1
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 93,
            "movement": 2
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 93,
            "movement": -2
          },
          {
            "country": "CN",
            "name": "China",
            "position": 104,
            "movement": 5
          },
          {
            "country": "TH",
            "name": "Thailand",
            "position": 107,
            "movement": 9
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 116,
            "movement": -3
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 124,
            "movement": 4
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 129,
            "movement": -15
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 135,
            "movement": -5
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 169,
            "movement": -18
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 175,
            "movement": 4
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 186,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 187,
            "movement": 2
          },
          {
            "country": "MY",
            "name": "Malaysia",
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
            "country": "SZ",
            "name": "Eswatini",
            "position": 1,
            "movement": 2
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 4,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 4,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 31,
            "movement": null,
            "status": "new"
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 38,
            "movement": null,
            "status": "new"
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 45,
            "movement": null,
            "status": "new"
          },
          {
            "country": "IN",
            "name": "India",
            "position": 48,
            "movement": -8
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 53,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 79,
            "movement": -14
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 123,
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
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 70,
            "movement": 7
          },
          {
            "country": "PT",
            "name": "Portugal",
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
            "country": "BM",
            "name": "Bermuda",
            "position": 25,
            "movement": -8
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 45,
            "movement": 14
          },
          {
            "country": "US",
            "name": "United States",
            "position": 47,
            "movement": -5
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 55,
            "movement": 44
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 61,
            "movement": 29
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 61,
            "movement": 8
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 65,
            "movement": -3
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 75,
            "movement": 8
          },
          {
            "country": "BT",
            "name": "Bhutan",
            "position": 98,
            "movement": null,
            "status": "new"
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 108,
            "movement": -35
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 109,
            "movement": 4
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 116,
            "movement": 25
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 119,
            "movement": 10
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 123,
            "movement": -19
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 136,
            "movement": -53
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 143,
            "movement": 1
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 157,
            "movement": -101
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 161,
            "movement": 21
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 165,
            "movement": -22
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 166,
            "movement": 17
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 169,
            "movement": null,
            "status": "new"
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 169,
            "movement": -1
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 182,
            "movement": -16
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 186,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 193,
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
            "country": "CV",
            "name": "Cape Verde",
            "position": 74,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 113,
            "movement": 7
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 157,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 191,
            "movement": null,
            "status": "new"
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 199,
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
            "position": 3,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 62,
            "movement": -7
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 118,
            "movement": -13
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 156,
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
            "position": 68,
            "movement": 3
          },
          {
            "country": "PH",
            "name": "Philippines",
            "position": 131,
            "movement": -23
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
            "position": 8,
            "movement": 2
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 18,
            "movement": 79
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 106,
            "movement": -22
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 171,
            "movement": null,
            "status": "new"
          },
          {
            "country": "US",
            "name": "United States",
            "position": 181,
            "movement": 7
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 196,
            "movement": -121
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
            "position": 47,
            "movement": -3
          }
        ]
      },
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 55,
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
            "position": 8,
            "movement": null,
            "status": "new"
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 34,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 78,
            "movement": -4
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 107,
            "movement": 36
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 120,
            "movement": 52
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 175,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 199,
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
    "title": "For Broken Ears",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "KE",
            "name": "Kenya",
            "position": 37,
            "movement": 65
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 51,
            "movement": 101
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 81,
            "movement": -39
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 127,
            "movement": 14
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 143,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 149,
            "movement": -3
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 161,
            "movement": 6
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 195,
            "movement": -13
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
            "movement": 1
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 16,
            "movement": -1
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 29,
            "movement": 0
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 198,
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
            "position": 147,
            "movement": -13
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
            "position": 143,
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
            "position": 20,
            "movement": 0
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 193,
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
            "country": "LR",
            "name": "Liberia",
            "position": 132,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 179,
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
    "title": "Free Mind",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 131,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GW",
            "name": "Guinea-Bissau",
            "position": 157,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 163,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 183,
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
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 95,
            "movement": null,
            "status": "new"
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 143,
            "movement": -95
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 198,
            "movement": -114
          }
        ]
      }
    ],
    "kind": "album",
    "firstSeen": "2026-12-19",
    "cover": "https://cdn-images.dzcdn.net/images/cover/584f40f4d2b62b611a7ab8561b656ff3/500x500-000000-80-0-0.jpg"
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
            "position": 159,
            "movement": 11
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
            "position": 59,
            "movement": -23
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-09",
    "cover": "https://cdn-images.dzcdn.net/images/cover/3d1528266cd1263f06d630c1c73376d5/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Black Panther: Wakanda Forever - Music From and Inspired By",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 176,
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
    "title": "Love Me JeJe",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 31,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-20",
    "cover": "https://cdn-images.dzcdn.net/images/cover/4bfd7acfa6aaa14c1497f19aeb5a0536/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "What You Need - A COLORS SHOW",
    "platforms": [
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 56,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-20",
    "cover": "https://cdn-images.dzcdn.net/images/cover/8e6a8bc36abf9401abf57794db386b13/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "The Key",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 197,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-20",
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
            "position": 191,
            "movement": -10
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
            "position": 157,
            "movement": 4
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/ea8f80f2edb20885ac8aed8751716794/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Tales by Moonlight",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BW",
            "name": "Botswana",
            "position": 90,
            "movement": -10
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-20",
    "cover": "https://cdn-images.dzcdn.net/images/cover/6932619172a718164479a76bbba92ff2/500x500-000000-80-0-0.jpg"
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
  