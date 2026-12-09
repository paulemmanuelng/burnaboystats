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
  export const liveChartsUpdated = "2026-12-08";
  /** The minute the snapshot was taken, so a reader can tell a 17:20 board
   *  from a fresh one — the job fires a few times a day, not on the hour. */
  export const liveChartsBuiltAt = "2026-12-08T18:35Z";
  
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
            "position": 5,
            "movement": 0
          },
          {
            "country": "MV",
            "name": "Maldives",
            "position": 6,
            "movement": 45
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 11,
            "movement": 2
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 15,
            "movement": 17
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 15,
            "movement": 3
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 17,
            "movement": -2
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 17,
            "movement": -4
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 18,
            "movement": -3
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 21,
            "movement": -1
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 25,
            "movement": 9
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 26,
            "movement": -3
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 26,
            "movement": 7
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 27,
            "movement": 6
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 29,
            "movement": 34
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 30,
            "movement": -4
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 33,
            "movement": -2
          },
          {
            "country": "TM",
            "name": "Turkmenistan",
            "position": 33,
            "movement": 101
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 34,
            "movement": -2
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 37,
            "movement": -15
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 38,
            "movement": 33
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 39,
            "movement": 1
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 40,
            "movement": 1
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 40,
            "movement": 2
          },
          {
            "country": "SR",
            "name": "Suriname",
            "position": 40,
            "movement": 96
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 41,
            "movement": 3
          },
          {
            "country": "MN",
            "name": "Mongolia",
            "position": 42,
            "movement": -1
          },
          {
            "country": "JO",
            "name": "Jordan",
            "position": 43,
            "movement": 12
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 46,
            "movement": 26
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 46,
            "movement": 8
          },
          {
            "country": "BT",
            "name": "Bhutan",
            "position": 49,
            "movement": -39
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 49,
            "movement": 0
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 51,
            "movement": 5
          },
          {
            "country": "AZ",
            "name": "Azerbaijan",
            "position": 52,
            "movement": -1
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 52,
            "movement": 16
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 53,
            "movement": -1
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 53,
            "movement": 5
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 55,
            "movement": -3
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 56,
            "movement": -22
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 57,
            "movement": 49
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 58,
            "movement": 10
          },
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 59,
            "movement": 18
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 60,
            "movement": 9
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 62,
            "movement": 3
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 63,
            "movement": 0
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 69,
            "movement": 0
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 69,
            "movement": -33
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 69,
            "movement": 33
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 69,
            "movement": -23
          },
          {
            "country": "DZ",
            "name": "Algeria",
            "position": 72,
            "movement": -36
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 73,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 76,
            "movement": 2
          },
          {
            "country": "BN",
            "name": "Brunei Darussalam",
            "position": 77,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 77,
            "movement": 24
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 78,
            "movement": -1
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 79,
            "movement": 0
          },
          {
            "country": "FI",
            "name": "Finland",
            "position": 80,
            "movement": 0
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 81,
            "movement": 4
          },
          {
            "country": "NP",
            "name": "Nepal",
            "position": 81,
            "movement": null,
            "status": "new"
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 83,
            "movement": -44
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 83,
            "movement": 8
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 86,
            "movement": 18
          },
          {
            "country": "LB",
            "name": "Lebanon",
            "position": 87,
            "movement": -14
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 90,
            "movement": -27
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 92,
            "movement": 21
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 93,
            "movement": 45
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 95,
            "movement": 24
          },
          {
            "country": "TN",
            "name": "Tunisia",
            "position": 96,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 99,
            "movement": 95
          },
          {
            "country": "LK",
            "name": "Sri Lanka",
            "position": 99,
            "movement": 1
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 104,
            "movement": -31
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 107,
            "movement": -102
          },
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 110,
            "movement": 60
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 111,
            "movement": 21
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 119,
            "movement": -13
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 122,
            "movement": -32
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 124,
            "movement": 0
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 126,
            "movement": 40
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 134,
            "movement": -11
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 136,
            "movement": 33
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 139,
            "movement": 19
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 141,
            "movement": 5
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 143,
            "movement": 1
          },
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 143,
            "movement": 56
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 144,
            "movement": 2
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 149,
            "movement": 20
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 158,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 160,
            "movement": null,
            "status": "new"
          },
          {
            "country": "IS",
            "name": "Iceland",
            "position": 161,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 165,
            "movement": 0
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 170,
            "movement": -15
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 174,
            "movement": null,
            "status": "new"
          },
          {
            "country": "IT",
            "name": "Italy",
            "position": 178,
            "movement": -5
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 180,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 181,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KH",
            "name": "Cambodia",
            "position": 182,
            "movement": null,
            "status": "new"
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 183,
            "movement": null,
            "status": "new"
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 184,
            "movement": null,
            "status": "new"
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 191,
            "movement": 7
          },
          {
            "country": "LA",
            "name": "Laos",
            "position": 194,
            "movement": 3
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 197,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 200,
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
            "position": 27,
            "movement": -1
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 64,
            "movement": 6
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 68,
            "movement": -7
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 77,
            "movement": -23
          },
          {
            "country": "GB",
            "name": "United Kingdom",
            "position": 77,
            "movement": -12
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 80,
            "movement": 0
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 83,
            "movement": -6
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 85,
            "movement": 6
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 86,
            "movement": -9
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 86,
            "movement": -7
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 87,
            "movement": -14
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 88,
            "movement": 6
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 104,
            "movement": -2
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 111,
            "movement": -10
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 112,
            "movement": -9
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 122,
            "movement": -9
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 125,
            "movement": 29
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 132,
            "movement": -9
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 139,
            "movement": -14
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 147,
            "movement": -18
          },
          {
            "country": "MA",
            "name": "Morocco",
            "position": 163,
            "movement": 3
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 180,
            "movement": -8
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 182,
            "movement": 2
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 182,
            "movement": -20
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 195,
            "movement": -30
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
            "position": 40,
            "movement": 1
          },
          {
            "country": "US",
            "name": "United States",
            "position": 42,
            "movement": -2
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 50,
            "movement": -2
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 53,
            "movement": -4
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 67,
            "movement": -7
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 67,
            "movement": -6
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 72,
            "movement": 9
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 83,
            "movement": -12
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 91,
            "movement": 1
          },
          {
            "country": "TH",
            "name": "Thailand",
            "position": 95,
            "movement": 7
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 104,
            "movement": 0
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 107,
            "movement": -13
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 117,
            "movement": -5
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 129,
            "movement": -2
          },
          {
            "country": "CN",
            "name": "China",
            "position": 131,
            "movement": 26
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 148,
            "movement": -11
          },
          {
            "country": "PH",
            "name": "Philippines",
            "position": 148,
            "movement": 4
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 162,
            "movement": -8
          },
          {
            "country": "EG",
            "name": "Egypt",
            "position": 173,
            "movement": -49
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 181,
            "movement": -3
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 184,
            "movement": -7
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 1,
        "entries": [
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 1,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 2,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 3,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 7,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NI",
            "name": "Nicaragua",
            "position": 10,
            "movement": -6
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 13,
            "movement": -12
          },
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 17,
            "movement": null,
            "status": "new"
          },
          {
            "country": "IN",
            "name": "India",
            "position": 21,
            "movement": -14
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 21,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TR",
            "name": "Turkey",
            "position": 25,
            "movement": 0
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 30,
            "movement": -9
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 39,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 60,
            "movement": -19
          },
          {
            "country": "AZ",
            "name": "Azerbaijan",
            "position": 87,
            "movement": -17
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 95,
            "movement": -16
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 142,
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
            "country": "TH",
            "name": "Thailand",
            "position": 39,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 80,
            "movement": -17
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
            "country": "BF",
            "name": "Burkina Faso",
            "position": 15,
            "movement": 58
          },
          {
            "country": "US",
            "name": "United States",
            "position": 35,
            "movement": 3
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 43,
            "movement": 19
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 49,
            "movement": 0
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 51,
            "movement": 54
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 64,
            "movement": 26
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 67,
            "movement": 5
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 79,
            "movement": 29
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 92,
            "movement": 5
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 94,
            "movement": 8
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 100,
            "movement": 67
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 106,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 108,
            "movement": -18
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 123,
            "movement": 0
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 124,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 129,
            "movement": -10
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 130,
            "movement": 15
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 139,
            "movement": -10
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 142,
            "movement": 44
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 143,
            "movement": 28
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 166,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MK",
            "name": "North Macedonia",
            "position": 167,
            "movement": -105
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 167,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 171,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 174,
            "movement": -73
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 176,
            "movement": -47
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 180,
            "movement": null,
            "status": "new"
          },
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 181,
            "movement": -4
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
            "position": 5,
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
            "position": 6,
            "movement": 4
          },
          {
            "country": "SR",
            "name": "Suriname",
            "position": 84,
            "movement": -59
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 95,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 117,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 118,
            "movement": -25
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 175,
            "movement": 19
          },
          {
            "country": "US",
            "name": "United States",
            "position": 181,
            "movement": -21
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
            "position": 33,
            "movement": 0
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
            "country": "AO",
            "name": "Angola",
            "position": 87,
            "movement": 67
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 91,
            "movement": 96
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 106,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 134,
            "movement": -21
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 185,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 197,
            "movement": -2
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
            "country": "BS",
            "name": "The Bahamas",
            "position": 10,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 12,
            "movement": 1
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 43,
            "movement": 0
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 77,
            "movement": 0
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 158,
            "movement": -2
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
            "position": 192,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 196,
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
    "title": "Me & U",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 94,
            "movement": 32
          },
          {
            "country": "DZ",
            "name": "Algeria",
            "position": 164,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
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
            "country": "NG",
            "name": "Nigeria",
            "position": 3,
            "movement": -1
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 56,
            "movement": -17
          }
        ]
      },
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 114,
            "movement": 17
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 119,
            "movement": -4
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/21ffdcad2bde4b25ba9a5a3a53193b05/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Love Is A Kingdom",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 31,
            "movement": null,
            "status": "new"
          },
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 125,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 128,
            "movement": 36
          },
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 137,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 146,
            "movement": null,
            "status": "new"
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 151,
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
    "title": "For Broken Ears",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "GD",
            "name": "Grenada",
            "position": 89,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 128,
            "movement": 5
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 142,
            "movement": 40
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 145,
            "movement": -2
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 173,
            "movement": -35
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
    "title": "Free Mind",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 88,
            "movement": -4
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 101,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 144,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 188,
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
            "movement": -27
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
            "position": 189,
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
            "country": "DM",
            "name": "Dominica",
            "position": 77,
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
          }
        ]
      }
    ],
    "kind": "album",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/6d416dc66a55cc8914425c365c1e7b74/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Rain Dance",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 74,
            "movement": -38
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-06",
    "cover": "https://cdn-images.dzcdn.net/images/cover/b773fa24fe4d718a994e041d098383a7/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "African Love Story",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 80,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-08",
    "cover": "https://cdn-images.dzcdn.net/images/cover/ce05cbc4b96c6856fa0954980a9ea9e5/500x500-000000-80-0-0.jpg"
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
            "position": 165,
            "movement": -19
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-06",
    "cover": "https://cdn-images.dzcdn.net/images/cover/b3aea8ba7c55e2eafd6672ff29668bdb/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Higher",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 167,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-08",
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
            "position": 129,
            "movement": 39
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
  