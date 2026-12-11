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
  export const liveChartsUpdated = "2026-12-11";
  /** The minute the snapshot was taken, so a reader can tell a 17:20 board
   *  from a fresh one — the job fires a few times a day, not on the hour. */
  export const liveChartsBuiltAt = "2026-12-11T15:13Z";
  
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
            "movement": 4
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 6,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 7,
            "movement": 17
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 11,
            "movement": 3
          },
          {
            "country": "TM",
            "name": "Turkmenistan",
            "position": 12,
            "movement": 62
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 13,
            "movement": 1
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 13,
            "movement": 2
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 14,
            "movement": -3
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 15,
            "movement": 10
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 16,
            "movement": 28
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 17,
            "movement": 2
          },
          {
            "country": "DZ",
            "name": "Algeria",
            "position": 18,
            "movement": -2
          },
          {
            "country": "LY",
            "name": "Libya",
            "position": 20,
            "movement": 30
          },
          {
            "country": "NP",
            "name": "Nepal",
            "position": 20,
            "movement": 72
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 21,
            "movement": 5
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 21,
            "movement": -4
          },
          {
            "country": "MV",
            "name": "Maldives",
            "position": 24,
            "movement": -22
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 26,
            "movement": -11
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 27,
            "movement": 6
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 27,
            "movement": -2
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 28,
            "movement": -13
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 28,
            "movement": 10
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 29,
            "movement": -2
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 31,
            "movement": -4
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 31,
            "movement": 4
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 32,
            "movement": -3
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 35,
            "movement": 0
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 36,
            "movement": 23
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 39,
            "movement": 10
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 40,
            "movement": -16
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 40,
            "movement": 2
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 40,
            "movement": 4
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 41,
            "movement": 3
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 41,
            "movement": 2
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 42,
            "movement": -2
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 45,
            "movement": 35
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 45,
            "movement": -1
          },
          {
            "country": "MN",
            "name": "Mongolia",
            "position": 46,
            "movement": -2
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 48,
            "movement": 2
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 49,
            "movement": -4
          },
          {
            "country": "JO",
            "name": "Jordan",
            "position": 50,
            "movement": 3
          },
          {
            "country": "AZ",
            "name": "Azerbaijan",
            "position": 51,
            "movement": -17
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 53,
            "movement": 7
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 55,
            "movement": -22
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 55,
            "movement": 2
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 58,
            "movement": 16
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 61,
            "movement": 3
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 62,
            "movement": 2
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 62,
            "movement": -19
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 64,
            "movement": 13
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 66,
            "movement": -11
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 70,
            "movement": 4
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 71,
            "movement": -2
          },
          {
            "country": "BT",
            "name": "Bhutan",
            "position": 74,
            "movement": -49
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 76,
            "movement": -17
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 81,
            "movement": -5
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 82,
            "movement": -3
          },
          {
            "country": "FI",
            "name": "Finland",
            "position": 84,
            "movement": 10
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 88,
            "movement": -20
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 89,
            "movement": 26
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 92,
            "movement": 56
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 95,
            "movement": 91
          },
          {
            "country": "LB",
            "name": "Lebanon",
            "position": 96,
            "movement": -30
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 97,
            "movement": 32
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 98,
            "movement": 32
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 99,
            "movement": -4
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 100,
            "movement": -6
          },
          {
            "country": "TN",
            "name": "Tunisia",
            "position": 106,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LK",
            "name": "Sri Lanka",
            "position": 109,
            "movement": -16
          },
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 113,
            "movement": -12
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 116,
            "movement": -5
          },
          {
            "country": "MM",
            "name": "Myanmar",
            "position": 117,
            "movement": 75
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 119,
            "movement": -2
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 120,
            "movement": -26
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 127,
            "movement": 2
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 135,
            "movement": 17
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 137,
            "movement": -3
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 137,
            "movement": -45
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 140,
            "movement": -1
          },
          {
            "country": "LA",
            "name": "Laos",
            "position": 143,
            "movement": -47
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 146,
            "movement": -26
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 148,
            "movement": -69
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 152,
            "movement": -27
          },
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 155,
            "movement": 10
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 163,
            "movement": -8
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 164,
            "movement": null,
            "status": "new"
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 167,
            "movement": 15
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 174,
            "movement": null,
            "status": "new"
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 174,
            "movement": -1
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 175,
            "movement": 13
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 177,
            "movement": 2
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 181,
            "movement": -11
          },
          {
            "country": "IT",
            "name": "Italy",
            "position": 184,
            "movement": -24
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 185,
            "movement": -23
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 190,
            "movement": -10
          },
          {
            "country": "KH",
            "name": "Cambodia",
            "position": 193,
            "movement": -33
          },
          {
            "country": "PG",
            "name": "Papua New Guinea",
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
            "position": 25,
            "movement": -4
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 36,
            "movement": -3
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 36,
            "movement": -7
          },
          {
            "country": "GB",
            "name": "United Kingdom",
            "position": 43,
            "movement": -2
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 51,
            "movement": -4
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 52,
            "movement": -6
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 60,
            "movement": -3
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 61,
            "movement": -4
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 61,
            "movement": 11
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 64,
            "movement": -9
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 71,
            "movement": -2
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 78,
            "movement": -4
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
            "position": 83,
            "movement": -3
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 92,
            "movement": -10
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 95,
            "movement": -12
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 99,
            "movement": -17
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 99,
            "movement": -13
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 105,
            "movement": 0
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 105,
            "movement": -6
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 109,
            "movement": -13
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 111,
            "movement": -12
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 114,
            "movement": 42
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 122,
            "movement": -8
          },
          {
            "country": "MA",
            "name": "Morocco",
            "position": 143,
            "movement": -2
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 149,
            "movement": -10
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 178,
            "movement": -16
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 188,
            "movement": -16
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 194,
            "movement": -14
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
            "movement": -4
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 49,
            "movement": -7
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 52,
            "movement": -4
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 58,
            "movement": 5
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 60,
            "movement": -2
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 68,
            "movement": 1
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 81,
            "movement": -2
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
            "movement": -2
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 98,
            "movement": -4
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 115,
            "movement": 4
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
            "position": 136,
            "movement": 6
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 147,
            "movement": -3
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
            "position": 164,
            "movement": -1
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 167,
            "movement": -11
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 170,
            "movement": 3
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 171,
            "movement": -6
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 180,
            "movement": -1
          },
          {
            "country": "EG",
            "name": "Egypt",
            "position": 192,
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
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 7,
            "movement": 52
          },
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 13,
            "movement": null,
            "status": "new"
          },
          {
            "country": "IN",
            "name": "India",
            "position": 31,
            "movement": 6
          },
          {
            "country": "NI",
            "name": "Nicaragua",
            "position": 50,
            "movement": -18
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 52,
            "movement": -25
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 67,
            "movement": -16
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 86,
            "movement": -11
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 87,
            "movement": -41
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 89,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 93,
            "movement": -11
          },
          {
            "country": "TR",
            "name": "Turkey",
            "position": 195,
            "movement": -145
          }
        ]
      },
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 51,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 64,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 83,
            "movement": -19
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
            "position": 20,
            "movement": -4
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 30,
            "movement": 25
          },
          {
            "country": "US",
            "name": "United States",
            "position": 32,
            "movement": 6
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 47,
            "movement": -6
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 49,
            "movement": -9
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 52,
            "movement": -8
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 61,
            "movement": 23
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 61,
            "movement": 13
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 79,
            "movement": -34
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 81,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 84,
            "movement": -16
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 91,
            "movement": -1
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 101,
            "movement": 20
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 103,
            "movement": 9
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 115,
            "movement": -41
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 116,
            "movement": 44
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 123,
            "movement": -15
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 125,
            "movement": 63
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 126,
            "movement": 63
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 143,
            "movement": -36
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 147,
            "movement": 10
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 150,
            "movement": -31
          },
          {
            "country": "MK",
            "name": "North Macedonia",
            "position": 160,
            "movement": -21
          },
          {
            "country": "MV",
            "name": "Maldives",
            "position": 167,
            "movement": null,
            "status": "new"
          },
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 168,
            "movement": 22
          },
          {
            "country": "NP",
            "name": "Nepal",
            "position": 168,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 181,
            "movement": 2
          },
          {
            "country": "MN",
            "name": "Mongolia",
            "position": 187,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 190,
            "movement": 4
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 191,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 192,
            "movement": -27
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 193,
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
            "position": 189,
            "movement": -6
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
            "position": 79,
            "movement": -36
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
            "country": "BF",
            "name": "Burkina Faso",
            "position": 36,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 87,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 121,
            "movement": 13
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 123,
            "movement": -4
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 140,
            "movement": -6
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 148,
            "movement": 43
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 160,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 196,
            "movement": -45
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 198,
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
            "country": "QA",
            "name": "Qatar",
            "position": 38,
            "movement": -25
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
            "position": 84,
            "movement": -2
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 92,
            "movement": -36
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 101,
            "movement": -90
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 167,
            "movement": -17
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
            "position": 82,
            "movement": 2
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 91,
            "movement": 86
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
            "country": "MZ",
            "name": "Mozambique",
            "position": 146,
            "movement": 40
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 158,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 169,
            "movement": 13
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 177,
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
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 41,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 104,
            "movement": -20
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
            "position": 107,
            "movement": 0
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 128,
            "movement": 9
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
            "position": 135,
            "movement": 5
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
            "country": "BM",
            "name": "Bermuda",
            "position": 98,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 98,
            "movement": 68
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 149,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 167,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 180,
            "movement": -7
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 194,
            "movement": -61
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
    "title": "What You Need",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 5,
            "movement": -1
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 90,
            "movement": -27
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 100,
            "movement": 78
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 171,
            "movement": null,
            "status": "new"
          },
          {
            "country": "US",
            "name": "United States",
            "position": 178,
            "movement": -1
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
            "position": 29,
            "movement": 1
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
    "title": "Love Is A Kingdom",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 47,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 47,
            "movement": -28
          },
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 139,
            "movement": -34
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 148,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 199,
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
    "title": "African Love Story",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TD",
            "name": "Chad",
            "position": 96,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 175,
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
            "position": 119,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ZM",
            "name": "Zambia",
            "position": 191,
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
            "country": "BM",
            "name": "Bermuda",
            "position": 119,
            "movement": -25
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 178,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 196,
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
    "title": "Damages",
    "platforms": [
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 80,
            "movement": 25
          },
          {
            "country": "GH",
            "name": "Ghana",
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
            "country": "NG",
            "name": "Nigeria",
            "position": 114,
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
    "title": "Black Panther: Wakanda Forever - Music From and Inspired By",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 12,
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
      },
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 9,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "album",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/6d416dc66a55cc8914425c365c1e7b74/500x500-000000-80-0-0.jpg"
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
            "position": 129,
            "movement": -2
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-04",
    "cover": "https://cdn-images.dzcdn.net/images/cover/d015c74bed325b8928343913858fb3c2/500x500-000000-80-0-0.jpg"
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
            "position": 195,
            "movement": -111
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-09",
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
            "position": 136,
            "movement": -1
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
            "position": 85,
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
  