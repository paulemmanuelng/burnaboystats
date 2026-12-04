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
  export const liveChartsUpdated = "2026-12-04";
  /** The minute the snapshot was taken, so a reader can tell a 17:20 board
   *  from a fresh one — the job fires a few times a day, not on the hour. */
  export const liveChartsBuiltAt = "2026-12-04T08:00Z";
  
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
            "position": 3,
            "movement": 0
          },
          {
            "country": "TM",
            "name": "Turkmenistan",
            "position": 7,
            "movement": 15
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 9,
            "movement": 2
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 13,
            "movement": -3
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 17,
            "movement": 0
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 19,
            "movement": 10
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 19,
            "movement": 3
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 20,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 21,
            "movement": 7
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 21,
            "movement": 17
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 21,
            "movement": 6
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 21,
            "movement": 7
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 23,
            "movement": 4
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 24,
            "movement": -5
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 25,
            "movement": 13
          },
          {
            "country": "JO",
            "name": "Jordan",
            "position": 25,
            "movement": 3
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 25,
            "movement": -8
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 25,
            "movement": 0
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 25,
            "movement": 5
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 25,
            "movement": 5
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 26,
            "movement": 30
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 26,
            "movement": 172
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 26,
            "movement": 1
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 27,
            "movement": 10
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 28,
            "movement": 33
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 31,
            "movement": 14
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 32,
            "movement": 11
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 32,
            "movement": 10
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 33,
            "movement": 12
          },
          {
            "country": "MV",
            "name": "Maldives",
            "position": 33,
            "movement": -1
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 35,
            "movement": 2
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 36,
            "movement": -13
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 36,
            "movement": -2
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 36,
            "movement": -3
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 37,
            "movement": 10
          },
          {
            "country": "MN",
            "name": "Mongolia",
            "position": 37,
            "movement": 4
          },
          {
            "country": "NP",
            "name": "Nepal",
            "position": 37,
            "movement": 4
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 37,
            "movement": -4
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 38,
            "movement": 1
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 39,
            "movement": 0
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 40,
            "movement": 20
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 43,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 43,
            "movement": 15
          },
          {
            "country": "AZ",
            "name": "Azerbaijan",
            "position": 45,
            "movement": 3
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 45,
            "movement": 7
          },
          {
            "country": "BT",
            "name": "Bhutan",
            "position": 47,
            "movement": 145
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 50,
            "movement": 0
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 54,
            "movement": 1
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 54,
            "movement": 3
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 56,
            "movement": 0
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 58,
            "movement": 67
          },
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 63,
            "movement": 63
          },
          {
            "country": "LB",
            "name": "Lebanon",
            "position": 64,
            "movement": -9
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 66,
            "movement": -10
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 67,
            "movement": 83
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 72,
            "movement": 17
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 75,
            "movement": -15
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 75,
            "movement": -15
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 76,
            "movement": 4
          },
          {
            "country": "FI",
            "name": "Finland",
            "position": 78,
            "movement": 27
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 79,
            "movement": 8
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 81,
            "movement": 7
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 81,
            "movement": 4
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 83,
            "movement": 7
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 84,
            "movement": 4
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 89,
            "movement": 11
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 90,
            "movement": 22
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 98,
            "movement": -13
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 98,
            "movement": -27
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 100,
            "movement": 53
          },
          {
            "country": "IS",
            "name": "Iceland",
            "position": 103,
            "movement": 97
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 104,
            "movement": 8
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 108,
            "movement": -3
          },
          {
            "country": "LK",
            "name": "Sri Lanka",
            "position": 110,
            "movement": 7
          },
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 111,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 112,
            "movement": 17
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 114,
            "movement": 14
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 124,
            "movement": 11
          },
          {
            "country": "IT",
            "name": "Italy",
            "position": 133,
            "movement": 0
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 135,
            "movement": 9
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 138,
            "movement": 9
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 139,
            "movement": -81
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 141,
            "movement": 22
          },
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 142,
            "movement": -5
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 144,
            "movement": 45
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 155,
            "movement": 13
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 156,
            "movement": 11
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 157,
            "movement": 43
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 159,
            "movement": -6
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 160,
            "movement": 37
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 163,
            "movement": 25
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 165,
            "movement": 14
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 171,
            "movement": 24
          },
          {
            "country": "FR",
            "name": "France",
            "position": 175,
            "movement": 8
          },
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 177,
            "movement": -127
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
            "position": 31,
            "movement": 0
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 33,
            "movement": 14
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 38,
            "movement": 19
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 39,
            "movement": 8
          },
          {
            "country": "GB",
            "name": "United Kingdom",
            "position": 43,
            "movement": 21
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 49,
            "movement": 23
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 52,
            "movement": 24
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 52,
            "movement": 44
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 53,
            "movement": 39
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 66,
            "movement": 34
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 71,
            "movement": 27
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 75,
            "movement": 91
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 77,
            "movement": 50
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 80,
            "movement": 0
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 80,
            "movement": 77
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 88,
            "movement": 68
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 96,
            "movement": 40
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 100,
            "movement": 72
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 100,
            "movement": 81
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 107,
            "movement": 66
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 111,
            "movement": 31
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 117,
            "movement": 14
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 122,
            "movement": 8
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 142,
            "movement": 47
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 147,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 156,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MA",
            "name": "Morocco",
            "position": 158,
            "movement": 21
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 180,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 181,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 199,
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
            "position": 29,
            "movement": 11
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 36,
            "movement": 21
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 37,
            "movement": 17
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 45,
            "movement": 37
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 49,
            "movement": 0
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 55,
            "movement": 7
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 56,
            "movement": 28
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 64,
            "movement": 0
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 78,
            "movement": 25
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 85,
            "movement": 14
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 90,
            "movement": 19
          },
          {
            "country": "EG",
            "name": "Egypt",
            "position": 96,
            "movement": 0
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 98,
            "movement": 11
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 104,
            "movement": 59
          },
          {
            "country": "TH",
            "name": "Thailand",
            "position": 105,
            "movement": 39
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 134,
            "movement": 40
          },
          {
            "country": "CN",
            "name": "China",
            "position": 144,
            "movement": 4
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 147,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 151,
            "movement": 33
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 162,
            "movement": 33
          },
          {
            "country": "PH",
            "name": "Philippines",
            "position": 166,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 182,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 187,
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
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 1,
            "movement": 0
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 4,
            "movement": -2
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 4,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TR",
            "name": "Turkey",
            "position": 20,
            "movement": 3
          },
          {
            "country": "AZ",
            "name": "Azerbaijan",
            "position": 25,
            "movement": -20
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 26,
            "movement": null,
            "status": "new"
          },
          {
            "country": "IN",
            "name": "India",
            "position": 31,
            "movement": -13
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 32,
            "movement": 13
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 65,
            "movement": null,
            "status": "new"
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 110,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 172,
            "movement": 4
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
            "position": 73,
            "movement": -21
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
            "position": 23,
            "movement": 0
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 35,
            "movement": 14
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 37,
            "movement": -15
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 49,
            "movement": -17
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 52,
            "movement": 9
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 54,
            "movement": -19
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 59,
            "movement": -1
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 60,
            "movement": 10
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 60,
            "movement": 25
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 65,
            "movement": -13
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 68,
            "movement": 10
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 71,
            "movement": 10
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 74,
            "movement": 34
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 82,
            "movement": 57
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 100,
            "movement": 9
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 111,
            "movement": -32
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 112,
            "movement": -49
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 116,
            "movement": 22
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 117,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 123,
            "movement": null,
            "status": "new"
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 123,
            "movement": 51
          },
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 132,
            "movement": -10
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 138,
            "movement": 38
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 146,
            "movement": -46
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 159,
            "movement": -9
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 165,
            "movement": 29
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 174,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 178,
            "movement": -40
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 181,
            "movement": -19
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 186,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MN",
            "name": "Mongolia",
            "position": 188,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 197,
            "movement": 2
          }
        ]
      },
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TN",
            "name": "Tunisia",
            "position": 63,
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
            "country": "SL",
            "name": "Sierra Leone",
            "position": 42,
            "movement": -8
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 101,
            "movement": null,
            "status": "new"
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 118,
            "movement": -82
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 171,
            "movement": -58
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 173,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 190,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 190,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 195,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 198,
            "movement": -60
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
            "position": 83,
            "movement": -5
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 172,
            "movement": -4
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
            "country": "LR",
            "name": "Liberia",
            "position": 67,
            "movement": 101
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 76,
            "movement": -18
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 110,
            "movement": -45
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 122,
            "movement": 21
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 130,
            "movement": -72
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 160,
            "movement": 7
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 164,
            "movement": -70
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 165,
            "movement": 9
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 176,
            "movement": -61
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 200,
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
            "position": 136,
            "movement": -14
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
            "movement": 0
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 47,
            "movement": 13
          },
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 113,
            "movement": null,
            "status": "new"
          },
          {
            "country": "US",
            "name": "United States",
            "position": 146,
            "movement": -6
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 175,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 198,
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
            "position": 22,
            "movement": -1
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
            "country": "MZ",
            "name": "Mozambique",
            "position": 176,
            "movement": -31
          },
          {
            "country": "AO",
            "name": "Angola",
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
            "country": "NG",
            "name": "Nigeria",
            "position": 1,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 104,
            "movement": -15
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
            "position": 97,
            "movement": -10
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 141,
            "movement": 1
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
            "position": 169,
            "movement": 21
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
            "movement": -4
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 42,
            "movement": 0
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 67,
            "movement": 6
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 85,
            "movement": -46
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 172,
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
    "title": "Free Mind",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 85,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 115,
            "movement": -47
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 153,
            "movement": 42
          }
        ]
      },
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TN",
            "name": "Tunisia",
            "position": 54,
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
            "country": "AG",
            "name": "Antigua and Barbuda",
            "position": 88,
            "movement": -67
          },
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 118,
            "movement": null,
            "status": "new"
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 139,
            "movement": -25
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 181,
            "movement": -77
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
            "country": "BF",
            "name": "Burkina Faso",
            "position": 96,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 154,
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
            "country": "ZM",
            "name": "Zambia",
            "position": 121,
            "movement": -14
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-11-20",
    "cover": "https://cdn-images.dzcdn.net/images/cover/ce05cbc4b96c6856fa0954980a9ea9e5/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "First",
    "platforms": [
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TN",
            "name": "Tunisia",
            "position": 83,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-04",
    "cover": "https://cdn-images.dzcdn.net/images/cover/584f40f4d2b62b611a7ab8561b656ff3/500x500-000000-80-0-0.jpg"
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
            "position": 149,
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
    "title": "Fountains",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "KE",
            "name": "Kenya",
            "position": 115,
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
    "title": "If Orange Was A Place",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 174,
            "movement": -127
          }
        ]
      }
    ],
    "kind": "album",
    "firstSeen": "2026-12-03",
    "cover": "https://cdn-images.dzcdn.net/images/cover/b3aea8ba7c55e2eafd6672ff29668bdb/500x500-000000-80-0-0.jpg"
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
            "position": 54,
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
            "position": 85,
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
  