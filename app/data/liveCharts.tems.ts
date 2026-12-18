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
  export const liveChartsUpdated = "2026-12-18";
  /** The minute the snapshot was taken, so a reader can tell a 17:20 board
   *  from a fresh one — the job fires a few times a day, not on the hour. */
  export const liveChartsBuiltAt = "2026-12-18T22:04Z";
  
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
            "country": "SR",
            "name": "Suriname",
            "position": 11,
            "movement": -2
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 12,
            "movement": 5
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 14,
            "movement": -3
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 15,
            "movement": 2
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 16,
            "movement": -2
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 16,
            "movement": -8
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 20,
            "movement": -7
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 22,
            "movement": -7
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 22,
            "movement": -10
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 24,
            "movement": 4
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 24,
            "movement": -3
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 25,
            "movement": 0
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 27,
            "movement": -5
          },
          {
            "country": "DZ",
            "name": "Algeria",
            "position": 31,
            "movement": -16
          },
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 31,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 33,
            "movement": -5
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 33,
            "movement": -7
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 34,
            "movement": 11
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 34,
            "movement": -2
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 36,
            "movement": -3
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 39,
            "movement": 7
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 39,
            "movement": 9
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 41,
            "movement": -21
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 41,
            "movement": 53
          },
          {
            "country": "JO",
            "name": "Jordan",
            "position": 47,
            "movement": -17
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 47,
            "movement": 6
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 49,
            "movement": -10
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 49,
            "movement": 11
          },
          {
            "country": "MN",
            "name": "Mongolia",
            "position": 51,
            "movement": -4
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 53,
            "movement": 23
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 53,
            "movement": -7
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 53,
            "movement": -6
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 54,
            "movement": -7
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 55,
            "movement": -28
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 56,
            "movement": -3
          },
          {
            "country": "BT",
            "name": "Bhutan",
            "position": 61,
            "movement": -34
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 62,
            "movement": 2
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 63,
            "movement": -3
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 65,
            "movement": -3
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 70,
            "movement": -28
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 70,
            "movement": -10
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 71,
            "movement": 5
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 73,
            "movement": 3
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 74,
            "movement": -23
          },
          {
            "country": "AZ",
            "name": "Azerbaijan",
            "position": 78,
            "movement": -33
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 78,
            "movement": -14
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 80,
            "movement": -32
          },
          {
            "country": "LB",
            "name": "Lebanon",
            "position": 80,
            "movement": 18
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 81,
            "movement": 48
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 84,
            "movement": 9
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 84,
            "movement": 23
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 86,
            "movement": -22
          },
          {
            "country": "TM",
            "name": "Turkmenistan",
            "position": 88,
            "movement": 60
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 89,
            "movement": -42
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 91,
            "movement": -9
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 91,
            "movement": -6
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 91,
            "movement": -12
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 95,
            "movement": -31
          },
          {
            "country": "MV",
            "name": "Maldives",
            "position": 98,
            "movement": -32
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 99,
            "movement": -11
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 103,
            "movement": -14
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 107,
            "movement": 28
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 109,
            "movement": -63
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 109,
            "movement": -30
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 109,
            "movement": -10
          },
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 118,
            "movement": 27
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 119,
            "movement": -28
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 119,
            "movement": -15
          },
          {
            "country": "LA",
            "name": "Laos",
            "position": 121,
            "movement": -31
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 126,
            "movement": -21
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 129,
            "movement": -10
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 138,
            "movement": 5
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 146,
            "movement": -24
          },
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 150,
            "movement": -21
          },
          {
            "country": "LK",
            "name": "Sri Lanka",
            "position": 153,
            "movement": 16
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 154,
            "movement": 22
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 156,
            "movement": 44
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 157,
            "movement": -13
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 162,
            "movement": -17
          },
          {
            "country": "LY",
            "name": "Libya",
            "position": 169,
            "movement": null,
            "status": "new"
          },
          {
            "country": "FI",
            "name": "Finland",
            "position": 170,
            "movement": -53
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 181,
            "movement": 4
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 183,
            "movement": -17
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 185,
            "movement": -31
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 189,
            "movement": -33
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 190,
            "movement": -1
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 194,
            "movement": 6
          },
          {
            "country": "TD",
            "name": "Chad",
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
            "position": 28,
            "movement": -1
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 44,
            "movement": -7
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 54,
            "movement": -5
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 56,
            "movement": 39
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 58,
            "movement": -4
          },
          {
            "country": "GB",
            "name": "United Kingdom",
            "position": 64,
            "movement": -8
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 75,
            "movement": -4
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 75,
            "movement": -11
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 77,
            "movement": -9
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 78,
            "movement": -2
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 92,
            "movement": -6
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 95,
            "movement": -21
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 99,
            "movement": -5
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 100,
            "movement": 1
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 102,
            "movement": -11
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 110,
            "movement": -8
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 121,
            "movement": -22
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 121,
            "movement": 4
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 126,
            "movement": -18
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 129,
            "movement": -31
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 131,
            "movement": -11
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 131,
            "movement": -12
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 140,
            "movement": -25
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 154,
            "movement": -10
          },
          {
            "country": "MA",
            "name": "Morocco",
            "position": 171,
            "movement": 12
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 192,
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
            "country": "GR",
            "name": "Greece",
            "position": 56,
            "movement": 1
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 61,
            "movement": 2
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 62,
            "movement": -5
          },
          {
            "country": "US",
            "name": "United States",
            "position": 63,
            "movement": -5
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 76,
            "movement": -5
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 87,
            "movement": 5
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 88,
            "movement": 4
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 108,
            "movement": -8
          },
          {
            "country": "TH",
            "name": "Thailand",
            "position": 110,
            "movement": 4
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 117,
            "movement": -6
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 127,
            "movement": -18
          },
          {
            "country": "CN",
            "name": "China",
            "position": 132,
            "movement": 19
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 136,
            "movement": 9
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 151,
            "movement": -1
          },
          {
            "country": "PH",
            "name": "Philippines",
            "position": 181,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 183,
            "movement": -7
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 199,
            "movement": -4
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 200,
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
            "country": "GR",
            "name": "Greece",
            "position": 15,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 19,
            "movement": 55
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 29,
            "movement": -22
          },
          {
            "country": "IN",
            "name": "India",
            "position": 37,
            "movement": -26
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 45,
            "movement": -24
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 45,
            "movement": -17
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 50,
            "movement": 4
          },
          {
            "country": "AZ",
            "name": "Azerbaijan",
            "position": 78,
            "movement": -18
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 85,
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
            "position": 32,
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
            "position": 28,
            "movement": -1
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 29,
            "movement": 9
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 36,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 45,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 46,
            "movement": 6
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
            "position": 60,
            "movement": 15
          },
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 62,
            "movement": -1
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 70,
            "movement": -7
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 71,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 78,
            "movement": 9
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 78,
            "movement": -3
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 80,
            "movement": 47
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 85,
            "movement": -26
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 95,
            "movement": -9
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 118,
            "movement": 14
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 125,
            "movement": -72
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 128,
            "movement": -42
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 137,
            "movement": 1
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 141,
            "movement": null,
            "status": "new"
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 145,
            "movement": -9
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 152,
            "movement": 6
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 157,
            "movement": -32
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 158,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 162,
            "movement": 3
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 165,
            "movement": -5
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 174,
            "movement": -23
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 178,
            "movement": -99
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 179,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MN",
            "name": "Mongolia",
            "position": 179,
            "movement": 10
          },
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 196,
            "movement": -14
          },
          {
            "country": "BH",
            "name": "Bahrain",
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
            "country": "NG",
            "name": "Nigeria",
            "position": 132,
            "movement": 22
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
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 26,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 31,
            "movement": -3
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 41,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 92,
            "movement": -17
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 148,
            "movement": -129
          }
        ]
      },
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "LY",
            "name": "Libya",
            "position": 89,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 117,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 165,
            "movement": 13
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 177,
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
            "position": 65,
            "movement": 5
          },
          {
            "country": "PH",
            "name": "Philippines",
            "position": 107,
            "movement": 8
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 187,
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
    "title": "For Broken Ears",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "LR",
            "name": "Liberia",
            "position": 5,
            "movement": 192
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 107,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 121,
            "movement": -42
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 139,
            "movement": -3
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 148,
            "movement": -55
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 154,
            "movement": -4
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 166,
            "movement": 5
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 166,
            "movement": -10
          },
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 172,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 192,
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
            "movement": 2
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 84,
            "movement": -7
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 157,
            "movement": null,
            "status": "new"
          },
          {
            "country": "US",
            "name": "United States",
            "position": 184,
            "movement": 5
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 200,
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
            "country": "GH",
            "name": "Ghana",
            "position": 176,
            "movement": -16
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
            "position": 44,
            "movement": -10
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
            "country": "TD",
            "name": "Chad",
            "position": 112,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 144,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 150,
            "movement": 13
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 150,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 161,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 165,
            "movement": 23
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
    "title": "Essence",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TD",
            "name": "Chad",
            "position": 33,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 145,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 177,
            "movement": 11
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
            "position": 21,
            "movement": -1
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
            "position": 13,
            "movement": 1
          },
          {
            "country": "ZM",
            "name": "Zambia",
            "position": 13,
            "movement": 15
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 31,
            "movement": 5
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
            "position": 108,
            "movement": -1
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
            "position": 104,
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
    "title": "Damages",
    "platforms": [
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "GH",
            "name": "Ghana",
            "position": 167,
            "movement": -29
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 168,
            "movement": -31
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 183,
            "movement": -15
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
            "movement": -13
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
            "position": 13,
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
    "title": "Free Mind",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "DM",
            "name": "Dominica",
            "position": 38,
            "movement": 131
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 147,
            "movement": 20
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
    "title": "Burning",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 100,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-18",
    "cover": "https://cdn-images.dzcdn.net/images/cover/aeeee8ad4c59f8b6440d19006f0f06e7/500x500-000000-80-0-0.jpg"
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
            "position": 176,
            "movement": -4
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-04",
    "cover": "https://cdn-images.dzcdn.net/images/cover/d015c74bed325b8928343913858fb3c2/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Know Your Worth",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 165,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-18",
    "cover": "https://cdn-images.dzcdn.net/images/cover/6233b002023b8914609a3d879b7817a4/500x500-000000-80-0-0.jpg"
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
            "position": 175,
            "movement": -27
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
            "position": 83,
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
  