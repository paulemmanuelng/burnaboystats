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
  export const liveChartsUpdated = "2026-12-06";
  /** The minute the snapshot was taken, so a reader can tell a 17:20 board
   *  from a fresh one — the job fires a few times a day, not on the hour. */
  export const liveChartsBuiltAt = "2026-12-06T20:37Z";
  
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
            "country": "MR",
            "name": "Mauritania",
            "position": 5,
            "movement": 4
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 5,
            "movement": -1
          },
          {
            "country": "BT",
            "name": "Bhutan",
            "position": 10,
            "movement": -3
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 13,
            "movement": 0
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 13,
            "movement": 5
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 15,
            "movement": 3
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 15,
            "movement": 5
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 18,
            "movement": -2
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 20,
            "movement": 0
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 22,
            "movement": 29
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 23,
            "movement": -3
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 26,
            "movement": -4
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 26,
            "movement": -5
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 31,
            "movement": -5
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 32,
            "movement": 17
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 32,
            "movement": 13
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 33,
            "movement": 6
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 33,
            "movement": -9
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 34,
            "movement": 15
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 34,
            "movement": -4
          },
          {
            "country": "DZ",
            "name": "Algeria",
            "position": 36,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 36,
            "movement": 16
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 39,
            "movement": -9
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 40,
            "movement": -1
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 41,
            "movement": 30
          },
          {
            "country": "MN",
            "name": "Mongolia",
            "position": 41,
            "movement": 8
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 42,
            "movement": 2
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 44,
            "movement": 4
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 46,
            "movement": -2
          },
          {
            "country": "AZ",
            "name": "Azerbaijan",
            "position": 51,
            "movement": -15
          },
          {
            "country": "MV",
            "name": "Maldives",
            "position": 51,
            "movement": -18
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 52,
            "movement": -2
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 52,
            "movement": -16
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 54,
            "movement": -1
          },
          {
            "country": "JO",
            "name": "Jordan",
            "position": 55,
            "movement": -7
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 57,
            "movement": -6
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 58,
            "movement": 5
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 63,
            "movement": -20
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 64,
            "movement": 8
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 65,
            "movement": 11
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 68,
            "movement": -4
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 71,
            "movement": -14
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 72,
            "movement": -21
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 73,
            "movement": -27
          },
          {
            "country": "LB",
            "name": "Lebanon",
            "position": 73,
            "movement": -4
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 75,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 77,
            "movement": -9
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 77,
            "movement": -6
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 78,
            "movement": -7
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 79,
            "movement": -7
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 83,
            "movement": -28
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 90,
            "movement": -28
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 91,
            "movement": -36
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 95,
            "movement": -26
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 97,
            "movement": -11
          },
          {
            "country": "LK",
            "name": "Sri Lanka",
            "position": 100,
            "movement": 29
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 101,
            "movement": -2
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 102,
            "movement": -50
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 103,
            "movement": -45
          },
          {
            "country": "FI",
            "name": "Finland",
            "position": 104,
            "movement": -28
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 104,
            "movement": -14
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 104,
            "movement": 63
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 106,
            "movement": 25
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 106,
            "movement": 13
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 112,
            "movement": -22
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 113,
            "movement": -23
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 116,
            "movement": -23
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 119,
            "movement": -15
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 123,
            "movement": -41
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 132,
            "movement": -5
          },
          {
            "country": "TM",
            "name": "Turkmenistan",
            "position": 134,
            "movement": -99
          },
          {
            "country": "SR",
            "name": "Suriname",
            "position": 136,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 138,
            "movement": -40
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 144,
            "movement": -3
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 146,
            "movement": -26
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 146,
            "movement": 1
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 155,
            "movement": -1
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 166,
            "movement": -50
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 169,
            "movement": 9
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 169,
            "movement": 22
          },
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 170,
            "movement": -46
          },
          {
            "country": "IT",
            "name": "Italy",
            "position": 171,
            "movement": 0
          },
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 188,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 190,
            "movement": -26
          },
          {
            "country": "AG",
            "name": "Antigua and Barbuda",
            "position": 193,
            "movement": -54
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 194,
            "movement": -11
          },
          {
            "country": "LA",
            "name": "Laos",
            "position": 197,
            "movement": -49
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 198,
            "movement": -41
          },
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 199,
            "movement": -25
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
            "position": 23,
            "movement": 0
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 44,
            "movement": -11
          },
          {
            "country": "GB",
            "name": "United Kingdom",
            "position": 44,
            "movement": -5
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 46,
            "movement": -19
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 49,
            "movement": -13
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 51,
            "movement": -12
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 51,
            "movement": -17
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 54,
            "movement": -10
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 64,
            "movement": -29
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 70,
            "movement": -6
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 72,
            "movement": -17
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 72,
            "movement": -5
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 78,
            "movement": -22
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 80,
            "movement": 0
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 80,
            "movement": -12
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 84,
            "movement": -29
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 95,
            "movement": 6
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 97,
            "movement": -25
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 99,
            "movement": -23
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 110,
            "movement": -34
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 113,
            "movement": -4
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 123,
            "movement": -27
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 129,
            "movement": -48
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 134,
            "movement": -31
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 159,
            "movement": -1
          },
          {
            "country": "MA",
            "name": "Morocco",
            "position": 170,
            "movement": -21
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 185,
            "movement": -34
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 189,
            "movement": -47
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 194,
            "movement": -58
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
            "position": 36,
            "movement": -2
          },
          {
            "country": "US",
            "name": "United States",
            "position": 37,
            "movement": -3
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 50,
            "movement": -9
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 50,
            "movement": -3
          },
          {
            "country": "EG",
            "name": "Egypt",
            "position": 58,
            "movement": -6
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 59,
            "movement": -1
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 64,
            "movement": -7
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 68,
            "movement": -10
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 73,
            "movement": -19
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 84,
            "movement": -9
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 84,
            "movement": 17
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 93,
            "movement": 0
          },
          {
            "country": "TH",
            "name": "Thailand",
            "position": 94,
            "movement": 5
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 105,
            "movement": 2
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 131,
            "movement": 12
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 133,
            "movement": -5
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 140,
            "movement": -42
          },
          {
            "country": "CN",
            "name": "China",
            "position": 142,
            "movement": -6
          },
          {
            "country": "PH",
            "name": "Philippines",
            "position": 151,
            "movement": 0
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 171,
            "movement": -18
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 186,
            "movement": -16
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 195,
            "movement": -16
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 12,
            "movement": -8
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 13,
            "movement": -9
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 21,
            "movement": 118
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 21,
            "movement": -15
          },
          {
            "country": "TR",
            "name": "Turkey",
            "position": 27,
            "movement": -2
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 31,
            "movement": null,
            "status": "new"
          },
          {
            "country": "IN",
            "name": "India",
            "position": 49,
            "movement": -33
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 59,
            "movement": -28
          },
          {
            "country": "AZ",
            "name": "Azerbaijan",
            "position": 60,
            "movement": -15
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 61,
            "movement": -21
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
            "position": 80,
            "movement": -25
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 83,
            "movement": -20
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
            "position": 36,
            "movement": -7
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 49,
            "movement": -5
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 62,
            "movement": -2
          },
          {
            "country": "MK",
            "name": "North Macedonia",
            "position": 62,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 72,
            "movement": 2
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 86,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 90,
            "movement": -5
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 90,
            "movement": 12
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 97,
            "movement": 14
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 101,
            "movement": -9
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 102,
            "movement": -25
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 105,
            "movement": -85
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 108,
            "movement": -30
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 119,
            "movement": -21
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 123,
            "movement": 4
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 129,
            "movement": -10
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 129,
            "movement": -2
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 145,
            "movement": -3
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 167,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 171,
            "movement": -7
          },
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 177,
            "movement": 0
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 186,
            "movement": -27
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 196,
            "movement": null,
            "status": "new"
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 199,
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
    "title": "Born in the Wild",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "GY",
            "name": "Guyana",
            "position": 77,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 80,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 102,
            "movement": 16
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 115,
            "movement": -46
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 124,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 154,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 170,
            "movement": null,
            "status": "new"
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 187,
            "movement": -106
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 187,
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
            "country": "BS",
            "name": "The Bahamas",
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
            "country": "CV",
            "name": "Cape Verde",
            "position": 126,
            "movement": -31
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 126,
            "movement": -96
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 187,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 188,
            "movement": -55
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
            "position": 2,
            "movement": 128
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 27,
            "movement": -13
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
            "position": 108,
            "movement": -7
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 131,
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
    "title": "For Broken Ears",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 131,
            "movement": 17
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 138,
            "movement": -9
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 142,
            "movement": -33
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 143,
            "movement": 34
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 160,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 182,
            "movement": -21
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 189,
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
            "position": 10,
            "movement": -1
          },
          {
            "country": "SR",
            "name": "Suriname",
            "position": 25,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 93,
            "movement": 1
          },
          {
            "country": "US",
            "name": "United States",
            "position": 152,
            "movement": 7
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 194,
            "movement": -2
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
            "movement": -4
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
    "title": "Essence",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "GM",
            "name": "Gambia",
            "position": 13,
            "movement": 0
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 43,
            "movement": -1
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 73,
            "movement": 6
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 164,
            "movement": 9
          }
        ]
      },
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 195,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 197,
            "movement": -29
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
            "country": "CV",
            "name": "Cape Verde",
            "position": 164,
            "movement": -102
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 172,
            "movement": -15
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 181,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 186,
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
    "title": "Free Mind",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 84,
            "movement": -17
          },
          {
            "country": "SR",
            "name": "Suriname",
            "position": 96,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 154,
            "movement": 38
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
            "country": "SC",
            "name": "Seychelles",
            "position": 113,
            "movement": -49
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
            "movement": 1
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
            "position": 12,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-06",
    "cover": "https://cdn-images.dzcdn.net/images/cover/b773fa24fe4d718a994e041d098383a7/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "I THINK YOU'RE SPECIAL",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BT",
            "name": "Bhutan",
            "position": 108,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-06",
    "cover": "https://cdn-images.dzcdn.net/images/cover/67541e55a567744d91f140a7d5bc1727/500x500-000000-80-0-0.jpg"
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
            "position": 146,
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
    "title": "Isaka II",
    "platforms": [
      {
        "platform": "Spotify",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 173,
            "movement": 4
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
            "position": 168,
            "movement": -9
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
  