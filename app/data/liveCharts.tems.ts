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
  export const liveChartsUpdated = "2026-12-31";
  /** The minute the snapshot was taken, so a reader can tell a 17:20 board
   *  from a fresh one — the job fires a few times a day, not on the hour. */
  export const liveChartsBuiltAt = "2026-12-31T07:27Z";
  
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
            "country": "TM",
            "name": "Turkmenistan",
            "position": 7,
            "movement": 0
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 8,
            "movement": 0
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 10,
            "movement": 0
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 11,
            "movement": 0
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 16,
            "movement": 0
          },
          {
            "country": "BT",
            "name": "Bhutan",
            "position": 18,
            "movement": 0
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 20,
            "movement": 0
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 20,
            "movement": 0
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 20,
            "movement": 7
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 22,
            "movement": 0
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 23,
            "movement": 0
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 24,
            "movement": 0
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 24,
            "movement": 0
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 25,
            "movement": 0
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 28,
            "movement": 0
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 30,
            "movement": 0
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 31,
            "movement": 0
          },
          {
            "country": "LY",
            "name": "Libya",
            "position": 32,
            "movement": 0
          },
          {
            "country": "MN",
            "name": "Mongolia",
            "position": 33,
            "movement": 0
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 33,
            "movement": 0
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 34,
            "movement": 0
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 36,
            "movement": 0
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 36,
            "movement": 5
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 36,
            "movement": 0
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 37,
            "movement": 0
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 38,
            "movement": 0
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 39,
            "movement": 0
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 39,
            "movement": 0
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 40,
            "movement": 0
          },
          {
            "country": "JO",
            "name": "Jordan",
            "position": 41,
            "movement": 0
          },
          {
            "country": "AZ",
            "name": "Azerbaijan",
            "position": 42,
            "movement": 0
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 44,
            "movement": 0
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 45,
            "movement": 0
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 49,
            "movement": 0
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 50,
            "movement": 0
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 54,
            "movement": 0
          },
          {
            "country": "LB",
            "name": "Lebanon",
            "position": 59,
            "movement": 0
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 60,
            "movement": 0
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 64,
            "movement": 0
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 64,
            "movement": -8
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 72,
            "movement": 0
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 73,
            "movement": 0
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 74,
            "movement": 2
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 75,
            "movement": 0
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 80,
            "movement": 0
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 81,
            "movement": 0
          },
          {
            "country": "DZ",
            "name": "Algeria",
            "position": 82,
            "movement": 0
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 91,
            "movement": 0
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 92,
            "movement": 0
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 92,
            "movement": 0
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 93,
            "movement": 0
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 96,
            "movement": 0
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 104,
            "movement": 0
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 104,
            "movement": 0
          },
          {
            "country": "MV",
            "name": "Maldives",
            "position": 105,
            "movement": 0
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 108,
            "movement": 0
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 110,
            "movement": 0
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 111,
            "movement": 0
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 113,
            "movement": 0
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 115,
            "movement": 0
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 121,
            "movement": 0
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 124,
            "movement": 0
          },
          {
            "country": "LA",
            "name": "Laos",
            "position": 125,
            "movement": 0
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 126,
            "movement": 18
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 127,
            "movement": 0
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 130,
            "movement": 0
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 131,
            "movement": 0
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 132,
            "movement": 0
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 133,
            "movement": 0
          },
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 137,
            "movement": 0
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 140,
            "movement": 0
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 146,
            "movement": 0
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 146,
            "movement": 0
          },
          {
            "country": "LK",
            "name": "Sri Lanka",
            "position": 149,
            "movement": 0
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 154,
            "movement": 0
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 158,
            "movement": 0
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 158,
            "movement": 0
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 161,
            "movement": 0
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 165,
            "movement": 0
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 168,
            "movement": 0
          },
          {
            "country": "KH",
            "name": "Cambodia",
            "position": 169,
            "movement": 0
          },
          {
            "country": "NP",
            "name": "Nepal",
            "position": 172,
            "movement": 0
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 173,
            "movement": 0
          },
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 179,
            "movement": 0
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 180,
            "movement": 0
          },
          {
            "country": "FI",
            "name": "Finland",
            "position": 182,
            "movement": 0
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 183,
            "movement": 9
          },
          {
            "country": "FR",
            "name": "France",
            "position": 195,
            "movement": -3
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
            "position": 18,
            "movement": 3
          },
          {
            "country": "GB",
            "name": "United Kingdom",
            "position": 20,
            "movement": -1
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 21,
            "movement": 2
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 31,
            "movement": 0
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 47,
            "movement": -4
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 50,
            "movement": -1
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 53,
            "movement": -6
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 54,
            "movement": -5
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 60,
            "movement": -3
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 61,
            "movement": -3
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 64,
            "movement": 1
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 66,
            "movement": -1
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 68,
            "movement": -3
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 77,
            "movement": -11
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 79,
            "movement": -5
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 79,
            "movement": -7
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 87,
            "movement": -13
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 91,
            "movement": 3
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 93,
            "movement": -20
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 100,
            "movement": -5
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 102,
            "movement": -23
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 109,
            "movement": -5
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 118,
            "movement": -4
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 140,
            "movement": -11
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 145,
            "movement": -5
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 152,
            "movement": 1
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 159,
            "movement": -6
          },
          {
            "country": "MA",
            "name": "Morocco",
            "position": 167,
            "movement": 3
          }
        ]
      },
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "PT",
            "name": "Portugal",
            "position": 55,
            "movement": 3
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 66,
            "movement": 7
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 68,
            "movement": -2
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 81,
            "movement": 2
          },
          {
            "country": "US",
            "name": "United States",
            "position": 82,
            "movement": 8
          },
          {
            "country": "TH",
            "name": "Thailand",
            "position": 83,
            "movement": -2
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 90,
            "movement": 27
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 94,
            "movement": 9
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 108,
            "movement": 16
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 113,
            "movement": 7
          },
          {
            "country": "PH",
            "name": "Philippines",
            "position": 115,
            "movement": 4
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 122,
            "movement": -15
          },
          {
            "country": "PE",
            "name": "Peru",
            "position": 125,
            "movement": -2
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 139,
            "movement": 2
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 144,
            "movement": -18
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 160,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 168,
            "movement": 12
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 198,
            "movement": 1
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
            "country": "MD",
            "name": "Moldova",
            "position": 6,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 11,
            "movement": null,
            "status": "new"
          },
          {
            "country": "IN",
            "name": "India",
            "position": 15,
            "movement": 10
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 19,
            "movement": -16
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 24,
            "movement": -7
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 27,
            "movement": 5
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 32,
            "movement": -31
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 55,
            "movement": 63
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 69,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 78,
            "movement": -25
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
            "position": 2,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 48,
            "movement": 0
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 50,
            "movement": 11
          },
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 97,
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
            "position": 9,
            "movement": -1
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 14,
            "movement": 0
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 27,
            "movement": 0
          },
          {
            "country": "SR",
            "name": "Suriname",
            "position": 28,
            "movement": 0
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 37,
            "movement": 0
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 39,
            "movement": 0
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 63,
            "movement": 0
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 72,
            "movement": 0
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 82,
            "movement": 0
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 83,
            "movement": 0
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 92,
            "movement": 0
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 94,
            "movement": 0
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 96,
            "movement": 0
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 107,
            "movement": 0
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 111,
            "movement": 0
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 118,
            "movement": 0
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 122,
            "movement": 0
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 124,
            "movement": 0
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 170,
            "movement": 0
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 178,
            "movement": 0
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 180,
            "movement": 0
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 188,
            "movement": 0
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 191,
            "movement": 0
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 197,
            "movement": 0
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
            "position": 68,
            "movement": -22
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
            "country": "BJ",
            "name": "Benin",
            "position": 44,
            "movement": 0
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 85,
            "movement": 0
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 115,
            "movement": 0
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 120,
            "movement": 0
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 142,
            "movement": 0
          },
          {
            "country": "AG",
            "name": "Antigua and Barbuda",
            "position": 144,
            "movement": 0
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 147,
            "movement": 0
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 151,
            "movement": 0
          },
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 153,
            "movement": 0
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 164,
            "movement": 0
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 165,
            "movement": 0
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 175,
            "movement": 0
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 175,
            "movement": 0
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 181,
            "movement": 0
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 185,
            "movement": 0
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 191,
            "movement": 0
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
            "position": 84,
            "movement": 15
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
            "position": 11,
            "movement": 0
          },
          {
            "country": "BN",
            "name": "Brunei Darussalam",
            "position": 45,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 96,
            "movement": -1
          },
          {
            "country": "US",
            "name": "United States",
            "position": 130,
            "movement": -1
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 137,
            "movement": 0
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 173,
            "movement": 0
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 178,
            "movement": 0
          },
          {
            "country": "SR",
            "name": "Suriname",
            "position": 184,
            "movement": 0
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 185,
            "movement": 0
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
            "position": 32,
            "movement": -23
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 33,
            "movement": -4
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
            "position": 64,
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
    "title": "Me & U",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 113,
            "movement": 0
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 126,
            "movement": 0
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 145,
            "movement": 0
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 165,
            "movement": 0
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 168,
            "movement": 0
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 182,
            "movement": 0
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 199,
            "movement": 0
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "PT",
            "name": "Portugal",
            "position": 9,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 94,
            "movement": -7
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
            "position": 192,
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
            "position": 101,
            "movement": 2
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
            "country": "UG",
            "name": "Uganda",
            "position": 71,
            "movement": 19
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 78,
            "movement": 7
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 199,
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
            "country": "SR",
            "name": "Suriname",
            "position": 102,
            "movement": 0
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 175,
            "movement": 0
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
            "position": 44,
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
    "title": "African Love Story",
    "platforms": [
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "ZM",
            "name": "Zambia",
            "position": 15,
            "movement": -5
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 48,
            "movement": -3
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 81,
            "movement": -8
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 184,
            "movement": -21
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
            "position": 103,
            "movement": 16
          }
        ]
      },
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TD",
            "name": "Chad",
            "position": 8,
            "movement": 0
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
            "position": 24,
            "movement": 2
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-10",
    "cover": "https://cdn-images.dzcdn.net/images/cover/ce05cbc4b96c6856fa0954980a9ea9e5/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Love Is A Kingdom",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 21,
            "movement": 0
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 30,
            "movement": 0
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 92,
            "movement": -51
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 109,
            "movement": 0
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 121,
            "movement": 0
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 170,
            "movement": 0
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 194,
            "movement": 0
          }
        ]
      }
    ],
    "kind": "album",
    "firstSeen": "2026-12-19",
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
            "position": 36,
            "movement": 0
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 59,
            "movement": 0
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 145,
            "movement": 0
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 171,
            "movement": 0
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 176,
            "movement": 0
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
            "position": 77,
            "movement": -7
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 183,
            "movement": -12
          }
        ]
      }
    ],
    "kind": "album",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/66c0e3ff739ce671cee90fea6eb1047c/500x500-000000-80-0-0.jpg"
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
            "position": 111,
            "movement": 0
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 121,
            "movement": 0
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 176,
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
    "title": "Black Panther: Wakanda Forever - Music From and Inspired By",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 127,
            "movement": 0
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 179,
            "movement": 0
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
            "position": 78,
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
            "movement": 0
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
            "position": 31,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/ea8f80f2edb20885ac8aed8751716794/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Burning",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 10,
            "movement": 0
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-27",
    "cover": "https://cdn-images.dzcdn.net/images/cover/aeeee8ad4c59f8b6440d19006f0f06e7/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Try Me",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 56,
            "movement": 0
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-30",
    "cover": "https://cdn-images.dzcdn.net/images/cover/0989302f2acc1132d8922b3f292abe4b/500x500-000000-80-0-0.jpg"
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
            "position": 173,
            "movement": 18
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
            "position": 188,
            "movement": -18
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-04",
    "cover": "https://cdn-images.dzcdn.net/images/cover/d015c74bed325b8928343913858fb3c2/500x500-000000-80-0-0.jpg"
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
  