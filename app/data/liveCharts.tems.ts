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
  export const liveChartsUpdated = "2027-01-02";
  /** The minute the snapshot was taken, so a reader can tell a 17:20 board
   *  from a fresh one — the job fires a few times a day, not on the hour. */
  export const liveChartsBuiltAt = "2027-01-02T06:28Z";
  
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
            "position": 6,
            "movement": 2
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 8,
            "movement": 4
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 11,
            "movement": 2
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 11,
            "movement": -5
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 13,
            "movement": -1
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 21,
            "movement": 13
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 23,
            "movement": 6
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 24,
            "movement": 1
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 26,
            "movement": -1
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 27,
            "movement": -4
          },
          {
            "country": "TM",
            "name": "Turkmenistan",
            "position": 28,
            "movement": -13
          },
          {
            "country": "BT",
            "name": "Bhutan",
            "position": 29,
            "movement": 121
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 31,
            "movement": 0
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 31,
            "movement": 8
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 33,
            "movement": 10
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 34,
            "movement": -12
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 34,
            "movement": -19
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 37,
            "movement": -3
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 38,
            "movement": -7
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 39,
            "movement": -22
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 43,
            "movement": -4
          },
          {
            "country": "MN",
            "name": "Mongolia",
            "position": 44,
            "movement": -5
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 46,
            "movement": -19
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 47,
            "movement": -17
          },
          {
            "country": "LY",
            "name": "Libya",
            "position": 51,
            "movement": -18
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 51,
            "movement": 7
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 54,
            "movement": -11
          },
          {
            "country": "JO",
            "name": "Jordan",
            "position": 56,
            "movement": -6
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 57,
            "movement": 4
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 57,
            "movement": -11
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 59,
            "movement": 0
          },
          {
            "country": "MV",
            "name": "Maldives",
            "position": 61,
            "movement": -14
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 63,
            "movement": -35
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 63,
            "movement": -8
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 64,
            "movement": -16
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 65,
            "movement": -22
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 66,
            "movement": 2
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 67,
            "movement": -13
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 69,
            "movement": -9
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 69,
            "movement": 7
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 74,
            "movement": -7
          },
          {
            "country": "LB",
            "name": "Lebanon",
            "position": 75,
            "movement": 21
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 76,
            "movement": 7
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 76,
            "movement": -28
          },
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 77,
            "movement": -30
          },
          {
            "country": "AZ",
            "name": "Azerbaijan",
            "position": 78,
            "movement": -17
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 79,
            "movement": 3
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 85,
            "movement": -52
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 88,
            "movement": -17
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 92,
            "movement": 62
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 94,
            "movement": 6
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 101,
            "movement": -5
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 102,
            "movement": -8
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 105,
            "movement": -1
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 108,
            "movement": -44
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 109,
            "movement": 1
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 114,
            "movement": -2
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 116,
            "movement": -5
          },
          {
            "country": "DZ",
            "name": "Algeria",
            "position": 117,
            "movement": 26
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 124,
            "movement": -35
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 124,
            "movement": 20
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 125,
            "movement": -8
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 137,
            "movement": -18
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 141,
            "movement": -14
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 142,
            "movement": -20
          },
          {
            "country": "TN",
            "name": "Tunisia",
            "position": 149,
            "movement": -61
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 151,
            "movement": 29
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 152,
            "movement": -8
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 152,
            "movement": -74
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 158,
            "movement": -48
          },
          {
            "country": "LA",
            "name": "Laos",
            "position": 158,
            "movement": -61
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 160,
            "movement": -41
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 164,
            "movement": -63
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 166,
            "movement": -14
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 170,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 179,
            "movement": -53
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 182,
            "movement": -22
          },
          {
            "country": "LK",
            "name": "Sri Lanka",
            "position": 183,
            "movement": -50
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 194,
            "movement": null,
            "status": "new"
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 195,
            "movement": -58
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 195,
            "movement": -11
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
            "position": 25,
            "movement": -3
          },
          {
            "country": "GB",
            "name": "United Kingdom",
            "position": 35,
            "movement": -14
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 42,
            "movement": -18
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 81,
            "movement": 0
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 91,
            "movement": -58
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 92,
            "movement": -22
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 98,
            "movement": -49
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 112,
            "movement": -44
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 115,
            "movement": -15
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 116,
            "movement": -2
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 122,
            "movement": -36
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 129,
            "movement": -62
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 130,
            "movement": -69
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 139,
            "movement": -25
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 143,
            "movement": -87
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 148,
            "movement": -91
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 148,
            "movement": -14
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 170,
            "movement": -122
          },
          {
            "country": "MA",
            "name": "Morocco",
            "position": 175,
            "movement": -21
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 176,
            "movement": -109
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 186,
            "movement": -26
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 193,
            "movement": -74
          }
        ]
      },
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 33,
            "movement": 114
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 50,
            "movement": 6
          },
          {
            "country": "US",
            "name": "United States",
            "position": 61,
            "movement": 8
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 72,
            "movement": 14
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 76,
            "movement": 0
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 77,
            "movement": -5
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 83,
            "movement": -20
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 91,
            "movement": 7
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 92,
            "movement": -3
          },
          {
            "country": "TH",
            "name": "Thailand",
            "position": 99,
            "movement": -8
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 117,
            "movement": 0
          },
          {
            "country": "PH",
            "name": "Philippines",
            "position": 121,
            "movement": 6
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 123,
            "movement": 2
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 139,
            "movement": 14
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 143,
            "movement": -1
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 166,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 172,
            "movement": -50
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 175,
            "movement": null,
            "status": "new"
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 183,
            "movement": 5
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 1,
        "entries": [
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 1,
            "movement": 45
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 7,
            "movement": null,
            "status": "new"
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 8,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 18,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 30,
            "movement": -11
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 32,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 39,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 60,
            "movement": -39
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 68,
            "movement": -16
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 80,
            "movement": -74
          },
          {
            "country": "PA",
            "name": "Panama",
            "position": 90,
            "movement": -38
          }
        ]
      },
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 45,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 81,
            "movement": -70
          },
          {
            "country": "MA",
            "name": "Morocco",
            "position": 88,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 89,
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
            "position": 11,
            "movement": 1
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 32,
            "movement": -13
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 49,
            "movement": -19
          },
          {
            "country": "LY",
            "name": "Libya",
            "position": 56,
            "movement": 44
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 72,
            "movement": -22
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 88,
            "movement": -74
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 92,
            "movement": 37
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 101,
            "movement": -41
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 107,
            "movement": -6
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 111,
            "movement": 14
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 116,
            "movement": -38
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 145,
            "movement": -43
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 145,
            "movement": 14
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 150,
            "movement": 0
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 153,
            "movement": -39
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 165,
            "movement": -33
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 172,
            "movement": -126
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 183,
            "movement": -54
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 192,
            "movement": -16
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
            "position": 101,
            "movement": -14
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
            "movement": -2
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 73,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 76,
            "movement": 6
          },
          {
            "country": "US",
            "name": "United States",
            "position": 116,
            "movement": 7
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 158,
            "movement": -23
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 181,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 190,
            "movement": -42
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
            "position": 49,
            "movement": -13
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 86,
            "movement": -29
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
            "movement": 8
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
            "position": 67,
            "movement": 46
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 94,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 111,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 133,
            "movement": 31
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 154,
            "movement": -62
          },
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 159,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 168,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 170,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 188,
            "movement": -129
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
            "position": 85,
            "movement": -8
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
            "country": "AO",
            "name": "Angola",
            "position": 109,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 143,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 155,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 181,
            "movement": 16
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 189,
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
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 1,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 5,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 37,
            "movement": -26
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 154,
            "movement": -127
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
            "position": 114,
            "movement": -9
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
            "country": "BW",
            "name": "Botswana",
            "position": 80,
            "movement": 2
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 86,
            "movement": 1
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 194,
            "movement": -3
          }
        ]
      },
      {
        "platform": "Apple Music",
        "numberOnes": 1,
        "entries": [
          {
            "country": "SR",
            "name": "Suriname",
            "position": 1,
            "movement": 168
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 166,
            "movement": 25
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 199,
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
    "title": "For Broken Ears",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "UG",
            "name": "Uganda",
            "position": 99,
            "movement": 40
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 121,
            "movement": 31
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 125,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 159,
            "movement": -7
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 163,
            "movement": 18
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 185,
            "movement": -6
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
            "position": 92,
            "movement": -8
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
            "position": 24,
            "movement": -1
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 49,
            "movement": -4
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 93,
            "movement": -7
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
            "position": 88,
            "movement": -4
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
    "title": "Free Mind",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 66,
            "movement": -16
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 102,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 161,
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
            "country": "AI",
            "name": "Anguilla",
            "position": 6,
            "movement": 0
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
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 128,
            "movement": -12
          },
          {
            "country": "GM",
            "name": "Gambia",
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
            "country": "NG",
            "name": "Nigeria",
            "position": 120,
            "movement": 23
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
            "country": "BF",
            "name": "Burkina Faso",
            "position": 47,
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
            "position": 79,
            "movement": -1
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
        "numberOnes": 0,
        "entries": [
          {
            "country": "BZ",
            "name": "Belize",
            "position": 3,
            "movement": -1
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-31",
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
            "position": 129,
            "movement": 5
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
            "country": "UG",
            "name": "Uganda",
            "position": 164,
            "movement": 20
          }
        ]
      }
    ],
    "kind": "album",
    "firstSeen": "2026-12-19",
    "cover": "https://cdn-images.dzcdn.net/images/cover/584f40f4d2b62b611a7ab8561b656ff3/500x500-000000-80-0-0.jpg"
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
  