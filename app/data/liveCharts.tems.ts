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
  export const liveChartsUpdated = "2026-12-09";
  /** The minute the snapshot was taken, so a reader can tell a 17:20 board
   *  from a fresh one — the job fires a few times a day, not on the hour. */
  export const liveChartsBuiltAt = "2026-12-09T11:31Z";
  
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
            "country": "MV",
            "name": "Maldives",
            "position": 2,
            "movement": 4
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 4,
            "movement": 1
          },
          {
            "country": "DZ",
            "name": "Algeria",
            "position": 9,
            "movement": 63
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 10,
            "movement": 1
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 14,
            "movement": 1
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 14,
            "movement": 55
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 15,
            "movement": 2
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 18,
            "movement": -1
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 20,
            "movement": 1
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 24,
            "movement": 1
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 25,
            "movement": -7
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 27,
            "movement": 63
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 27,
            "movement": 0
          },
          {
            "country": "BN",
            "name": "Brunei Darussalam",
            "position": 29,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 29,
            "movement": -14
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 31,
            "movement": 2
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 32,
            "movement": 8
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 32,
            "movement": -2
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 34,
            "movement": 5
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 35,
            "movement": -25
          },
          {
            "country": "AZ",
            "name": "Azerbaijan",
            "position": 37,
            "movement": 15
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 38,
            "movement": -4
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 38,
            "movement": -12
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 40,
            "movement": 1
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 42,
            "movement": 27
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 43,
            "movement": 12
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 43,
            "movement": 23
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 43,
            "movement": -3
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 45,
            "movement": 8
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 47,
            "movement": 5
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 47,
            "movement": 1
          },
          {
            "country": "JO",
            "name": "Jordan",
            "position": 48,
            "movement": -5
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 49,
            "movement": 14
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 50,
            "movement": -4
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 50,
            "movement": 6
          },
          {
            "country": "TM",
            "name": "Turkmenistan",
            "position": 50,
            "movement": -17
          },
          {
            "country": "MN",
            "name": "Mongolia",
            "position": 51,
            "movement": -9
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 51,
            "movement": -5
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 51,
            "movement": 75
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 52,
            "movement": -3
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 52,
            "movement": 17
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 53,
            "movement": 26
          },
          {
            "country": "SR",
            "name": "Suriname",
            "position": 55,
            "movement": -15
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 57,
            "movement": 47
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 58,
            "movement": -32
          },
          {
            "country": "BT",
            "name": "Bhutan",
            "position": 58,
            "movement": -9
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 58,
            "movement": 25
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 60,
            "movement": -7
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 60,
            "movement": 2
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 62,
            "movement": -24
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 62,
            "movement": 21
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 67,
            "movement": -30
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 68,
            "movement": 1
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 69,
            "movement": 23
          },
          {
            "country": "LB",
            "name": "Lebanon",
            "position": 69,
            "movement": 18
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 70,
            "movement": 8
          },
          {
            "country": "LA",
            "name": "Laos",
            "position": 70,
            "movement": 124
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 71,
            "movement": 5
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 72,
            "movement": 14
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 76,
            "movement": -20
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 78,
            "movement": 2
          },
          {
            "country": "MM",
            "name": "Myanmar",
            "position": 78,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NP",
            "name": "Nepal",
            "position": 79,
            "movement": 2
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 83,
            "movement": -26
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 84,
            "movement": -7
          },
          {
            "country": "FI",
            "name": "Finland",
            "position": 86,
            "movement": -6
          },
          {
            "country": "TN",
            "name": "Tunisia",
            "position": 99,
            "movement": -3
          },
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 103,
            "movement": 7
          },
          {
            "country": "LK",
            "name": "Sri Lanka",
            "position": 106,
            "movement": -7
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 109,
            "movement": 2
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 112,
            "movement": -5
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 114,
            "movement": 10
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 116,
            "movement": 58
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 117,
            "movement": 19
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 119,
            "movement": 30
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 122,
            "movement": 12
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 127,
            "movement": 17
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 128,
            "movement": -33
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 129,
            "movement": 7
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 130,
            "movement": -37
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 132,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 133,
            "movement": 8
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 143,
            "movement": -70
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 144,
            "movement": -45
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 146,
            "movement": -3
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 147,
            "movement": 33
          },
          {
            "country": "LY",
            "name": "Libya",
            "position": 148,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KH",
            "name": "Cambodia",
            "position": 159,
            "movement": 23
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 162,
            "movement": 19
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 164,
            "movement": 0
          },
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 167,
            "movement": -24
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 168,
            "movement": 16
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 169,
            "movement": null,
            "status": "new"
          },
          {
            "country": "IT",
            "name": "Italy",
            "position": 170,
            "movement": 10
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 172,
            "movement": -2
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 174,
            "movement": 9
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 174,
            "movement": -52
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 181,
            "movement": -16
          },
          {
            "country": "AG",
            "name": "Antigua and Barbuda",
            "position": 185,
            "movement": null,
            "status": "new"
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 185,
            "movement": 6
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 186,
            "movement": 12
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 189,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 191,
            "movement": -33
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 200,
            "movement": -81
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
            "position": 24,
            "movement": 3
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 36,
            "movement": 41
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 38,
            "movement": 26
          },
          {
            "country": "GB",
            "name": "United Kingdom",
            "position": 46,
            "movement": 31
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 50,
            "movement": 37
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 59,
            "movement": 24
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 62,
            "movement": 23
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 63,
            "movement": 5
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 63,
            "movement": 23
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 77,
            "movement": 11
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 80,
            "movement": 0
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 80,
            "movement": 42
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 87,
            "movement": 45
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 87,
            "movement": 38
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 88,
            "movement": -2
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 90,
            "movement": 22
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 100,
            "movement": 4
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 106,
            "movement": 76
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 108,
            "movement": 3
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 116,
            "movement": 31
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 118,
            "movement": 21
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 125,
            "movement": null,
            "status": "new"
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 127,
            "movement": 55
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 141,
            "movement": 54
          },
          {
            "country": "MA",
            "name": "Morocco",
            "position": 147,
            "movement": 16
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 156,
            "movement": 24
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 186,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NO",
            "name": "Norway",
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
        "numberOnes": 2,
        "entries": [
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 1,
            "movement": 33
          },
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
            "position": 8,
            "movement": -6
          },
          {
            "country": "IN",
            "name": "India",
            "position": 11,
            "movement": 22
          },
          {
            "country": "NI",
            "name": "Nicaragua",
            "position": 17,
            "movement": -7
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 18,
            "movement": -12
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 22,
            "movement": -20
          },
          {
            "country": "TR",
            "name": "Turkey",
            "position": 31,
            "movement": -3
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 37,
            "movement": -8
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 53,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 53,
            "movement": -46
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 59,
            "movement": -50
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 70,
            "movement": -15
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 86,
            "movement": null,
            "status": "new"
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 90,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AZ",
            "name": "Azerbaijan",
            "position": 97,
            "movement": -16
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
            "position": 38,
            "movement": 26
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 38,
            "movement": -17
          },
          {
            "country": "US",
            "name": "United States",
            "position": 41,
            "movement": -4
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 44,
            "movement": 5
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 46,
            "movement": 33
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 46,
            "movement": -3
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 47,
            "movement": 20
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 55,
            "movement": -4
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 58,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 63,
            "movement": 31
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 76,
            "movement": 32
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 79,
            "movement": 50
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 94,
            "movement": 12
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 101,
            "movement": -9
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 116,
            "movement": 14
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 128,
            "movement": 46
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 132,
            "movement": 7
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 139,
            "movement": 3
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 149,
            "movement": -25
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 150,
            "movement": -7
          },
          {
            "country": "MN",
            "name": "Mongolia",
            "position": 152,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 161,
            "movement": 6
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 168,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 168,
            "movement": 3
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 176,
            "movement": -53
          },
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 183,
            "movement": -2
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 189,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 194,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 196,
            "movement": -96
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 198,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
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
            "country": "BS",
            "name": "The Bahamas",
            "position": 13,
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
            "country": "MR",
            "name": "Mauritania",
            "position": 57,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 176,
            "movement": null,
            "status": "new"
          },
          {
            "country": "DZ",
            "name": "Algeria",
            "position": 183,
            "movement": -19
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
            "movement": 49
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 73,
            "movement": -18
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
            "position": 161,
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
            "position": 25,
            "movement": null,
            "status": "new"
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
            "position": 81,
            "movement": -4
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 164,
            "movement": -7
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
            "position": 162,
            "movement": 34
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 170,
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
            "country": "LR",
            "name": "Liberia",
            "position": 82,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AG",
            "name": "Antigua and Barbuda",
            "position": 111,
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
            "country": "UG",
            "name": "Uganda",
            "position": 142,
            "movement": 3
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 143,
            "movement": -1
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 152,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 155,
            "movement": 18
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
            "position": 6,
            "movement": 0
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 107,
            "movement": 11
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 129,
            "movement": -12
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 155,
            "movement": null,
            "status": "new"
          },
          {
            "country": "US",
            "name": "United States",
            "position": 174,
            "movement": 13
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
            "country": "FJ",
            "name": "Fiji",
            "position": 96,
            "movement": -5
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 100,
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
            "country": "AO",
            "name": "Angola",
            "position": 135,
            "movement": -48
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
    "title": "Love Is A Kingdom",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 16,
            "movement": 121
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 31,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 90,
            "movement": 38
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 137,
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
            "position": 50,
            "movement": 38
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 83,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 195,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 200,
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
    "title": "Fountains",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "KE",
            "name": "Kenya",
            "position": 154,
            "movement": -25
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BE",
            "name": "Belgium",
            "position": 115,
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
    "title": "Black Panther: Wakanda Forever - Music From and Inspired By",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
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
    "title": "African Love Story",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 163,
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
    "title": "Love Me JeJe",
    "platforms": [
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
    "title": "Found",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 174,
            "movement": -9
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-06",
    "cover": "https://cdn-images.dzcdn.net/images/cover/b3aea8ba7c55e2eafd6672ff29668bdb/500x500-000000-80-0-0.jpg"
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
            "position": 169,
            "movement": 28
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-04",
    "cover": "https://cdn-images.dzcdn.net/images/cover/d015c74bed325b8928343913858fb3c2/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "What You Need - A COLORS SHOW",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TN",
            "name": "Tunisia",
            "position": 195,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-09",
    "cover": "https://cdn-images.dzcdn.net/images/cover/8e6a8bc36abf9401abf57794db386b13/500x500-000000-80-0-0.jpg"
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
  