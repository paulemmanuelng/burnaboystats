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
  export const liveChartsUpdated = "2026-12-22";
  /** The minute the snapshot was taken, so a reader can tell a 17:20 board
   *  from a fresh one — the job fires a few times a day, not on the hour. */
  export const liveChartsBuiltAt = "2026-12-22T00:55Z";
  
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
            "movement": 5
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 9,
            "movement": -7
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 11,
            "movement": 0
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 14,
            "movement": 17
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 14,
            "movement": 9
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 15,
            "movement": 8
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 16,
            "movement": 1
          },
          {
            "country": "MV",
            "name": "Maldives",
            "position": 17,
            "movement": -14
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 23,
            "movement": -1
          },
          {
            "country": "BN",
            "name": "Brunei Darussalam",
            "position": 24,
            "movement": 69
          },
          {
            "country": "JO",
            "name": "Jordan",
            "position": 24,
            "movement": 24
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 24,
            "movement": 3
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 25,
            "movement": 6
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 28,
            "movement": 1
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 29,
            "movement": -2
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 30,
            "movement": 1
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 32,
            "movement": -5
          },
          {
            "country": "TM",
            "name": "Turkmenistan",
            "position": 33,
            "movement": 90
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 38,
            "movement": 3
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 41,
            "movement": 19
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 43,
            "movement": -3
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 44,
            "movement": 0
          },
          {
            "country": "AZ",
            "name": "Azerbaijan",
            "position": 51,
            "movement": -3
          },
          {
            "country": "MN",
            "name": "Mongolia",
            "position": 60,
            "movement": -10
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 61,
            "movement": 9
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 63,
            "movement": 60
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 63,
            "movement": 2
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 63,
            "movement": 4
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 66,
            "movement": -20
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 67,
            "movement": 11
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 71,
            "movement": -8
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 71,
            "movement": 12
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 80,
            "movement": -6
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 84,
            "movement": 32
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 85,
            "movement": -18
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 85,
            "movement": 8
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 86,
            "movement": 13
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 89,
            "movement": 44
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 89,
            "movement": 3
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 93,
            "movement": -11
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 97,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 97,
            "movement": -8
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 98,
            "movement": -14
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 99,
            "movement": 20
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 99,
            "movement": -2
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 102,
            "movement": 24
          },
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 103,
            "movement": 62
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 109,
            "movement": -8
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 110,
            "movement": -1
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 110,
            "movement": 80
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 111,
            "movement": -5
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 111,
            "movement": -38
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 111,
            "movement": 16
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 113,
            "movement": -18
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 117,
            "movement": 15
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 117,
            "movement": -16
          },
          {
            "country": "TN",
            "name": "Tunisia",
            "position": 117,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 118,
            "movement": 3
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 121,
            "movement": 9
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 122,
            "movement": 16
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 127,
            "movement": 7
          },
          {
            "country": "NP",
            "name": "Nepal",
            "position": 127,
            "movement": 39
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 128,
            "movement": 26
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 135,
            "movement": -74
          },
          {
            "country": "LB",
            "name": "Lebanon",
            "position": 142,
            "movement": -50
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 142,
            "movement": -103
          },
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 145,
            "movement": null,
            "status": "new"
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 157,
            "movement": null,
            "status": "new"
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 158,
            "movement": 12
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 162,
            "movement": -15
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 169,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 169,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 170,
            "movement": 0
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 175,
            "movement": -16
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 177,
            "movement": -5
          },
          {
            "country": "KH",
            "name": "Cambodia",
            "position": 182,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 182,
            "movement": -53
          },
          {
            "country": "LK",
            "name": "Sri Lanka",
            "position": 183,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 188,
            "movement": -6
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 196,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GR",
            "name": "Greece",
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
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 32,
            "movement": 0
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 59,
            "movement": -1
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 70,
            "movement": 11
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 80,
            "movement": 25
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 82,
            "movement": 0
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 83,
            "movement": 5
          },
          {
            "country": "GB",
            "name": "United Kingdom",
            "position": 87,
            "movement": -2
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 90,
            "movement": 3
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 95,
            "movement": -21
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 95,
            "movement": -16
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 101,
            "movement": 8
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 104,
            "movement": 1
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 111,
            "movement": -11
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 112,
            "movement": -4
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 131,
            "movement": 6
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 141,
            "movement": 11
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 144,
            "movement": -5
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 152,
            "movement": -15
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 156,
            "movement": 3
          },
          {
            "country": "MA",
            "name": "Morocco",
            "position": 158,
            "movement": 28
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 160,
            "movement": 12
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 164,
            "movement": 27
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 181,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 189,
            "movement": -8
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 191,
            "movement": 9
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 193,
            "movement": 3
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
            "position": 52,
            "movement": 4
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 61,
            "movement": 0
          },
          {
            "country": "US",
            "name": "United States",
            "position": 65,
            "movement": 0
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 80,
            "movement": -3
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 81,
            "movement": -4
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 87,
            "movement": 29
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 95,
            "movement": -2
          },
          {
            "country": "TH",
            "name": "Thailand",
            "position": 98,
            "movement": 9
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 99,
            "movement": -6
          },
          {
            "country": "CN",
            "name": "China",
            "position": 107,
            "movement": -3
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 113,
            "movement": 22
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 134,
            "movement": -10
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 134,
            "movement": -5
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 169,
            "movement": 17
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 171,
            "movement": 4
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 179,
            "movement": -10
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 187,
            "movement": 0
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 191,
            "movement": 2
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
            "movement": 0
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 4,
            "movement": 8
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 16,
            "movement": -12
          },
          {
            "country": "IN",
            "name": "India",
            "position": 19,
            "movement": 26
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 47,
            "movement": 65
          },
          {
            "country": "TR",
            "name": "Turkey",
            "position": 79,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 86,
            "movement": -10
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 141,
            "movement": null,
            "status": "new"
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 160,
            "movement": -129
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 168,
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
            "country": "SN",
            "name": "Senegal",
            "position": 45,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 98,
            "movement": -28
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
            "position": 18,
            "movement": 7
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 32,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 42,
            "movement": 3
          },
          {
            "country": "US",
            "name": "United States",
            "position": 43,
            "movement": 1
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 55,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 62,
            "movement": -1
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 62,
            "movement": 13
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 69,
            "movement": 50
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 78,
            "movement": -17
          },
          {
            "country": "LY",
            "name": "Libya",
            "position": 103,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 107,
            "movement": 29
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 111,
            "movement": 5
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 114,
            "movement": -49
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 117,
            "movement": -8
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 117,
            "movement": 6
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 124,
            "movement": 19
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 142,
            "movement": 15
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 144,
            "movement": -89
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 151,
            "movement": 18
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 166,
            "movement": -1
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 172,
            "movement": -6
          },
          {
            "country": "GW",
            "name": "Guinea-Bissau",
            "position": 175,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 186,
            "movement": -25
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 191,
            "movement": -9
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 198,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 200,
            "movement": -31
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
            "position": 30,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 83,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 84,
            "movement": -47
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 95,
            "movement": -44
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 107,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 114,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 118,
            "movement": -37
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 145,
            "movement": -18
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 156,
            "movement": 5
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 158,
            "movement": 37
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 178,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 195,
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
            "country": "CV",
            "name": "Cape Verde",
            "position": 64,
            "movement": 10
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 132,
            "movement": 67
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 137,
            "movement": null,
            "status": "new"
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 183,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 190,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 196,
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
            "position": 9,
            "movement": -3
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 64,
            "movement": -2
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 138,
            "movement": -21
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
            "position": 66,
            "movement": 2
          },
          {
            "country": "PH",
            "name": "Philippines",
            "position": 132,
            "movement": -1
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
            "country": "SB",
            "name": "Solomon Islands",
            "position": 15,
            "movement": -7
          },
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 49,
            "movement": null,
            "status": "new"
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 61,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 63,
            "movement": 44
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 82,
            "movement": -4
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 183,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 186,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 196,
            "movement": -76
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
            "movement": -2
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 13,
            "movement": 33
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 99,
            "movement": 7
          },
          {
            "country": "AG",
            "name": "Antigua and Barbuda",
            "position": 171,
            "movement": null,
            "status": "new"
          },
          {
            "country": "US",
            "name": "United States",
            "position": 194,
            "movement": -11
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
            "position": 22,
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
            "position": 50,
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
            "movement": 0
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 15,
            "movement": 1
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 28,
            "movement": 1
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
            "position": 118,
            "movement": 25
          },
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 167,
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
            "position": 159,
            "movement": -12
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
            "country": "SL",
            "name": "Sierra Leone",
            "position": 134,
            "movement": 45
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 168,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 169,
            "movement": -37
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
            "position": 7,
            "movement": 0
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 20,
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
    "title": "Damages",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 45,
            "movement": null,
            "status": "new"
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 70,
            "movement": -12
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
            "position": 169,
            "movement": -10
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
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "LR",
            "name": "Liberia",
            "position": 162,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 192,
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
            "position": 194,
            "movement": -3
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
            "country": "AG",
            "name": "Antigua and Barbuda",
            "position": 135,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 179,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 188,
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
    "title": "Free Mind",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 109,
            "movement": 22
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 138,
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
    "title": "Burning",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 145,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-22",
    "cover": "https://cdn-images.dzcdn.net/images/cover/aeeee8ad4c59f8b6440d19006f0f06e7/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "The Key",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SR",
            "name": "Suriname",
            "position": 183,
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
    "title": "Fountains",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "KE",
            "name": "Kenya",
            "position": 117,
            "movement": 40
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
  