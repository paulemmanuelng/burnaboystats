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
  export const liveChartsUpdated = "2026-12-10";
  /** The minute the snapshot was taken, so a reader can tell a 17:20 board
   *  from a fresh one — the job fires a few times a day, not on the hour. */
  export const liveChartsBuiltAt = "2026-12-10T03:10Z";
  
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
            "country": "BN",
            "name": "Brunei Darussalam",
            "position": 2,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MV",
            "name": "Maldives",
            "position": 2,
            "movement": 0
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 9,
            "movement": -5
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 11,
            "movement": -1
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 14,
            "movement": 4
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 14,
            "movement": 1
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 15,
            "movement": -1
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 15,
            "movement": -1
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 15,
            "movement": 10
          },
          {
            "country": "DZ",
            "name": "Algeria",
            "position": 16,
            "movement": -7
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 17,
            "movement": 12
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 19,
            "movement": 1
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 24,
            "movement": 34
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 24,
            "movement": 8
          },
          {
            "country": "BT",
            "name": "Bhutan",
            "position": 25,
            "movement": 33
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 25,
            "movement": -1
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 25,
            "movement": 9
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 26,
            "movement": 12
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 27,
            "movement": 0
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 27,
            "movement": 4
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 29,
            "movement": 13
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 30,
            "movement": -12
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 33,
            "movement": 29
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 33,
            "movement": 19
          },
          {
            "country": "AZ",
            "name": "Azerbaijan",
            "position": 34,
            "movement": 3
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 35,
            "movement": 8
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 35,
            "movement": 3
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 38,
            "movement": -6
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 40,
            "movement": 0
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 42,
            "movement": 34
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 43,
            "movement": 24
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 43,
            "movement": 0
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 44,
            "movement": 6
          },
          {
            "country": "MN",
            "name": "Mongolia",
            "position": 44,
            "movement": 7
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 44,
            "movement": 3
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 44,
            "movement": 5
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 44,
            "movement": 7
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 47,
            "movement": 15
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 49,
            "movement": -4
          },
          {
            "country": "LY",
            "name": "Libya",
            "position": 50,
            "movement": 98
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 50,
            "movement": 10
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 50,
            "movement": -1
          },
          {
            "country": "JO",
            "name": "Jordan",
            "position": 53,
            "movement": -5
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 55,
            "movement": -2
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 56,
            "movement": 2
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 57,
            "movement": -6
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 59,
            "movement": 1
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 63,
            "movement": -8
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 64,
            "movement": 4
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 64,
            "movement": 6
          },
          {
            "country": "LB",
            "name": "Lebanon",
            "position": 66,
            "movement": 3
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 68,
            "movement": -6
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 69,
            "movement": 2
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 73,
            "movement": 5
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 74,
            "movement": -17
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 74,
            "movement": -5
          },
          {
            "country": "TM",
            "name": "Turkmenistan",
            "position": 74,
            "movement": -24
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 77,
            "movement": -5
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 79,
            "movement": -52
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 79,
            "movement": 49
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 80,
            "movement": -28
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 92,
            "movement": 97
          },
          {
            "country": "NP",
            "name": "Nepal",
            "position": 92,
            "movement": -13
          },
          {
            "country": "LK",
            "name": "Sri Lanka",
            "position": 93,
            "movement": 13
          },
          {
            "country": "FI",
            "name": "Finland",
            "position": 94,
            "movement": -8
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 94,
            "movement": 20
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 94,
            "movement": 36
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 95,
            "movement": -11
          },
          {
            "country": "LA",
            "name": "Laos",
            "position": 96,
            "movement": -26
          },
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 101,
            "movement": 2
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 111,
            "movement": -2
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 115,
            "movement": 7
          },
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 119,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 119,
            "movement": 81
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 120,
            "movement": 54
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 125,
            "movement": -6
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 129,
            "movement": 6
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 129,
            "movement": 4
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 129,
            "movement": -12
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 130,
            "movement": -3
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 134,
            "movement": 13
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 139,
            "movement": 7
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 143,
            "movement": 29
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 148,
            "movement": -65
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 152,
            "movement": 29
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 154,
            "movement": -22
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 155,
            "movement": 13
          },
          {
            "country": "KH",
            "name": "Cambodia",
            "position": 160,
            "movement": -1
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 162,
            "movement": 23
          },
          {
            "country": "IT",
            "name": "Italy",
            "position": 163,
            "movement": 18
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 163,
            "movement": -47
          },
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 165,
            "movement": 2
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 170,
            "movement": 2
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 173,
            "movement": 1
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 179,
            "movement": -35
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 180,
            "movement": null,
            "status": "new"
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 182,
            "movement": -13
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 186,
            "movement": 5
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 188,
            "movement": -26
          },
          {
            "country": "MM",
            "name": "Myanmar",
            "position": 192,
            "movement": -114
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
            "position": 21,
            "movement": 3
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 29,
            "movement": 9
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 33,
            "movement": 3
          },
          {
            "country": "GB",
            "name": "United Kingdom",
            "position": 41,
            "movement": 5
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 46,
            "movement": 17
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 47,
            "movement": 3
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 55,
            "movement": 8
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 57,
            "movement": 2
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 57,
            "movement": 5
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 69,
            "movement": 21
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 72,
            "movement": 5
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 74,
            "movement": 13
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 80,
            "movement": 0
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 80,
            "movement": 8
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 82,
            "movement": 5
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 82,
            "movement": -2
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 83,
            "movement": 23
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 86,
            "movement": 22
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 96,
            "movement": 20
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 99,
            "movement": 28
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 99,
            "movement": 1
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 105,
            "movement": 13
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 114,
            "movement": 11
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 139,
            "movement": 17
          },
          {
            "country": "MA",
            "name": "Morocco",
            "position": 141,
            "movement": 6
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 156,
            "movement": -15
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 162,
            "movement": 24
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 172,
            "movement": 28
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 180,
            "movement": null,
            "status": "new"
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 195,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GR",
            "name": "Greece",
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
            "country": "ID",
            "name": "Indonesia",
            "position": 39,
            "movement": 1
          },
          {
            "country": "US",
            "name": "United States",
            "position": 44,
            "movement": -2
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 52,
            "movement": -2
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 54,
            "movement": -1
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 64,
            "movement": 3
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 72,
            "movement": -5
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 74,
            "movement": -2
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 91,
            "movement": 0
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 96,
            "movement": -13
          },
          {
            "country": "TH",
            "name": "Thailand",
            "position": 103,
            "movement": -8
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 115,
            "movement": -11
          },
          {
            "country": "CN",
            "name": "China",
            "position": 130,
            "movement": 1
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 133,
            "movement": -26
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 135,
            "movement": -18
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 153,
            "movement": -5
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 153,
            "movement": -24
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 163,
            "movement": -1
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 169,
            "movement": 15
          },
          {
            "country": "PH",
            "name": "Philippines",
            "position": 174,
            "movement": -26
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 198,
            "movement": null,
            "status": "new"
          },
          {
            "country": "EG",
            "name": "Egypt",
            "position": 200,
            "movement": -27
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
            "movement": 5
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 3,
            "movement": -1
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 15,
            "movement": 4
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 20,
            "movement": -9
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 21,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NI",
            "name": "Nicaragua",
            "position": 23,
            "movement": -12
          },
          {
            "country": "IN",
            "name": "India",
            "position": 26,
            "movement": -14
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 26,
            "movement": -23
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 50,
            "movement": -16
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 52,
            "movement": -31
          },
          {
            "country": "TR",
            "name": "Turkey",
            "position": 56,
            "movement": -36
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 81,
            "movement": -18
          },
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 91,
            "movement": -51
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 111,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 171,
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
            "position": 36,
            "movement": 44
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
            "position": 16,
            "movement": 22
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 40,
            "movement": 6
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 41,
            "movement": 6
          },
          {
            "country": "US",
            "name": "United States",
            "position": 41,
            "movement": -2
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 44,
            "movement": 0
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 45,
            "movement": 31
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 46,
            "movement": 9
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 53,
            "movement": -32
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 55,
            "movement": 3
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 68,
            "movement": -22
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 74,
            "movement": 20
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 74,
            "movement": -11
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 84,
            "movement": 44
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 90,
            "movement": -11
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 100,
            "movement": 76
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 107,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 108,
            "movement": -7
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 112,
            "movement": 4
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 119,
            "movement": 20
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 121,
            "movement": 29
          },
          {
            "country": "MK",
            "name": "North Macedonia",
            "position": 139,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 157,
            "movement": 4
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 160,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 165,
            "movement": 24
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 183,
            "movement": -15
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 184,
            "movement": 12
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 187,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 188,
            "movement": -39
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 189,
            "movement": -57
          },
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 190,
            "movement": -7
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 194,
            "movement": 6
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
            "position": 183,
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
            "position": 28,
            "movement": -24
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
            "country": "UG",
            "name": "Uganda",
            "position": 119,
            "movement": 23
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 124,
            "movement": 28
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 134,
            "movement": 9
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 134,
            "movement": -6
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 139,
            "movement": -57
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 145,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 151,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 164,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 191,
            "movement": -36
          },
          {
            "country": "AG",
            "name": "Antigua and Barbuda",
            "position": 196,
            "movement": -85
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 196,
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
            "position": 4,
            "movement": 2
          },
          {
            "country": "SR",
            "name": "Suriname",
            "position": 30,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 55,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 63,
            "movement": 44
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 106,
            "movement": null,
            "status": "new"
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 158,
            "movement": null,
            "status": "new"
          },
          {
            "country": "US",
            "name": "United States",
            "position": 168,
            "movement": 22
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 178,
            "movement": -49
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 191,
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
            "position": 31,
            "movement": 2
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
            "position": 49,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 128,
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
            "country": "UG",
            "name": "Uganda",
            "position": 136,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 145,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 166,
            "movement": -32
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 173,
            "movement": 24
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
    "title": "Me & U",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SR",
            "name": "Suriname",
            "position": 93,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 182,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MZ",
            "name": "Mozambique",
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
            "country": "NG",
            "name": "Nigeria",
            "position": 7,
            "movement": -4
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 82,
            "movement": -15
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
            "position": 110,
            "movement": 4
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 133,
            "movement": -14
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
            "position": 140,
            "movement": 21
          }
        ]
      },
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 100,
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
            "country": "BS",
            "name": "The Bahamas",
            "position": 40,
            "movement": -23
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
            "position": 80,
            "movement": -1
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 149,
            "movement": 20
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
            "position": 84,
            "movement": 78
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 106,
            "movement": 64
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 177,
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
    "title": "Love Is A Kingdom",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 19,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 82,
            "movement": -66
          },
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 105,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 115,
            "movement": -84
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 121,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 164,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SR",
            "name": "Suriname",
            "position": 197,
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
    "title": "Love Me JeJe",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 84,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MV",
            "name": "Maldives",
            "position": 180,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 184,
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
            "position": 64,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-09",
    "cover": "https://cdn-images.dzcdn.net/images/cover/4bfd7acfa6aaa14c1497f19aeb5a0536/500x500-000000-80-0-0.jpg"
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
            "position": 94,
            "movement": -44
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 158,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 162,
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
    "title": "Black Panther: Wakanda Forever - Music From and Inspired By",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 83,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 189,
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
    "title": "Damages",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "MV",
            "name": "Maldives",
            "position": 179,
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
            "country": "NG",
            "name": "Nigeria",
            "position": 146,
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
            "position": 127,
            "movement": 42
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
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 194,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-06",
    "cover": "https://cdn-images.dzcdn.net/images/cover/b3aea8ba7c55e2eafd6672ff29668bdb/500x500-000000-80-0-0.jpg"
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
            "movement": 19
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
            "country": "NG",
            "name": "Nigeria",
            "position": 14,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "firstSeen": "2026-12-09",
    "cover": "https://cdn-images.dzcdn.net/images/cover/ce05cbc4b96c6856fa0954980a9ea9e5/500x500-000000-80-0-0.jpg"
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
  