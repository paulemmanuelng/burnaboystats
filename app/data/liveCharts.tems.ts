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
  export const liveChartsUpdated = "2026-12-05";
  /** The minute the snapshot was taken, so a reader can tell a 17:20 board
   *  from a fresh one — the job fires a few times a day, not on the hour. */
  export const liveChartsBuiltAt = "2026-12-05T20:34Z";
  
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
            "movement": 0
          },
          {
            "country": "BT",
            "name": "Bhutan",
            "position": 7,
            "movement": 15
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 9,
            "movement": 142
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 13,
            "movement": -3
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 16,
            "movement": -2
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 18,
            "movement": 1
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 18,
            "movement": 5
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 20,
            "movement": 34
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 20,
            "movement": -1
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 20,
            "movement": 1
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 21,
            "movement": 4
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 22,
            "movement": -10
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 24,
            "movement": 1
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 26,
            "movement": -3
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 30,
            "movement": 40
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 30,
            "movement": 37
          },
          {
            "country": "MV",
            "name": "Maldives",
            "position": 33,
            "movement": -7
          },
          {
            "country": "TM",
            "name": "Turkmenistan",
            "position": 35,
            "movement": -10
          },
          {
            "country": "AZ",
            "name": "Azerbaijan",
            "position": 36,
            "movement": 3
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 36,
            "movement": -6
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 39,
            "movement": -9
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 39,
            "movement": -1
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 43,
            "movement": -7
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 44,
            "movement": 26
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 44,
            "movement": -8
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 45,
            "movement": -17
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 46,
            "movement": 19
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 48,
            "movement": -5
          },
          {
            "country": "JO",
            "name": "Jordan",
            "position": 48,
            "movement": -25
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 49,
            "movement": -25
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 49,
            "movement": -7
          },
          {
            "country": "MN",
            "name": "Mongolia",
            "position": 49,
            "movement": -10
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 50,
            "movement": -15
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 51,
            "movement": 53
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 51,
            "movement": -9
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 51,
            "movement": -12
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 52,
            "movement": -14
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 52,
            "movement": -25
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 53,
            "movement": -11
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 55,
            "movement": -23
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 55,
            "movement": -28
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 57,
            "movement": -8
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 58,
            "movement": -23
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 62,
            "movement": -8
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 63,
            "movement": -21
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 64,
            "movement": -19
          },
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 68,
            "movement": -24
          },
          {
            "country": "LB",
            "name": "Lebanon",
            "position": 69,
            "movement": 43
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 69,
            "movement": -20
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 71,
            "movement": -38
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 71,
            "movement": 7
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 71,
            "movement": 3
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 72,
            "movement": -8
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 72,
            "movement": -47
          },
          {
            "country": "FI",
            "name": "Finland",
            "position": 76,
            "movement": -8
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 76,
            "movement": -10
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 82,
            "movement": 6
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 86,
            "movement": -7
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 90,
            "movement": -7
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 90,
            "movement": -5
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 90,
            "movement": -39
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 93,
            "movement": -11
          },
          {
            "country": "BN",
            "name": "Brunei Darussalam",
            "position": 96,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 98,
            "movement": -19
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 99,
            "movement": -4
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 102,
            "movement": -15
          },
          {
            "country": "LY",
            "name": "Libya",
            "position": 104,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 104,
            "movement": 0
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 116,
            "movement": 67
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 119,
            "movement": 39
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 120,
            "movement": 14
          },
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 124,
            "movement": -38
          },
          {
            "country": "IS",
            "name": "Iceland",
            "position": 126,
            "movement": -53
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 127,
            "movement": -14
          },
          {
            "country": "LK",
            "name": "Sri Lanka",
            "position": 129,
            "movement": -35
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 131,
            "movement": -84
          },
          {
            "country": "AG",
            "name": "Antigua and Barbuda",
            "position": 139,
            "movement": 23
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 141,
            "movement": 7
          },
          {
            "country": "NP",
            "name": "Nepal",
            "position": 145,
            "movement": -130
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 147,
            "movement": -1
          },
          {
            "country": "LA",
            "name": "Laos",
            "position": 148,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 154,
            "movement": 0
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 155,
            "movement": -54
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 157,
            "movement": 21
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 164,
            "movement": -29
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 167,
            "movement": null,
            "status": "new"
          },
          {
            "country": "IT",
            "name": "Italy",
            "position": 171,
            "movement": -25
          },
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 174,
            "movement": -17
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 178,
            "movement": -57
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 179,
            "movement": -47
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 183,
            "movement": 12
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 184,
            "movement": -19
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 186,
            "movement": 7
          },
          {
            "country": "KH",
            "name": "Cambodia",
            "position": 187,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 187,
            "movement": -25
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 191,
            "movement": -133
          },
          {
            "country": "MM",
            "name": "Myanmar",
            "position": 194,
            "movement": null,
            "status": "new"
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 194,
            "movement": -29
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 195,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 196,
            "movement": -56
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
            "movement": 8
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 27,
            "movement": 11
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 33,
            "movement": 0
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 34,
            "movement": 5
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 35,
            "movement": 14
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 36,
            "movement": 16
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 39,
            "movement": 14
          },
          {
            "country": "GB",
            "name": "United Kingdom",
            "position": 39,
            "movement": 4
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 44,
            "movement": 8
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 55,
            "movement": 25
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 55,
            "movement": 20
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 56,
            "movement": 21
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 64,
            "movement": 2
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 67,
            "movement": 29
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 68,
            "movement": 3
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 72,
            "movement": 28
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 76,
            "movement": 24
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 76,
            "movement": 12
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 80,
            "movement": 0
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 81,
            "movement": 26
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 96,
            "movement": 15
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 101,
            "movement": 21
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 103,
            "movement": 39
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 109,
            "movement": 8
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 136,
            "movement": 20
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 142,
            "movement": 5
          },
          {
            "country": "MA",
            "name": "Morocco",
            "position": 149,
            "movement": 9
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 151,
            "movement": 29
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 158,
            "movement": 23
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 188,
            "movement": 11
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 193,
            "movement": null,
            "status": "new"
          },
          {
            "country": "FI",
            "name": "Finland",
            "position": 193,
            "movement": null,
            "status": "new"
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 194,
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
            "position": 34,
            "movement": 3
          },
          {
            "country": "US",
            "name": "United States",
            "position": 34,
            "movement": -5
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 41,
            "movement": -5
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 47,
            "movement": -2
          },
          {
            "country": "EG",
            "name": "Egypt",
            "position": 52,
            "movement": 5
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 54,
            "movement": -5
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 57,
            "movement": -1
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 58,
            "movement": -14
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 58,
            "movement": -3
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 75,
            "movement": 3
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 93,
            "movement": -8
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 98,
            "movement": 0
          },
          {
            "country": "TH",
            "name": "Thailand",
            "position": 99,
            "movement": 6
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 101,
            "movement": -11
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 107,
            "movement": -3
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 128,
            "movement": 6
          },
          {
            "country": "CN",
            "name": "China",
            "position": 136,
            "movement": 8
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 143,
            "movement": 8
          },
          {
            "country": "PH",
            "name": "Philippines",
            "position": 151,
            "movement": 15
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 153,
            "movement": -6
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 170,
            "movement": 12
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 179,
            "movement": -17
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 198,
            "movement": -11
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 199,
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
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 4,
            "movement": 29
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 4,
            "movement": -2
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 6,
            "movement": null,
            "status": "new"
          },
          {
            "country": "IN",
            "name": "India",
            "position": 16,
            "movement": -2
          },
          {
            "country": "TR",
            "name": "Turkey",
            "position": 25,
            "movement": -8
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 31,
            "movement": -22
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 40,
            "movement": -25
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 41,
            "movement": -36
          },
          {
            "country": "AZ",
            "name": "Azerbaijan",
            "position": 45,
            "movement": -18
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 139,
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
            "position": 55,
            "movement": -8
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 63,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 75,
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
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 20,
            "movement": 4
          },
          {
            "country": "US",
            "name": "United States",
            "position": 29,
            "movement": -13
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 44,
            "movement": 10
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 60,
            "movement": -8
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 74,
            "movement": -17
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 75,
            "movement": 67
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 77,
            "movement": -4
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 78,
            "movement": 8
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 85,
            "movement": -35
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 88,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 92,
            "movement": 43
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 98,
            "movement": -27
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 102,
            "movement": -18
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 111,
            "movement": 3
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 119,
            "movement": 2
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 127,
            "movement": -76
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 127,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 127,
            "movement": -75
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 142,
            "movement": -22
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 143,
            "movement": 28
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 159,
            "movement": -12
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 164,
            "movement": 4
          },
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 177,
            "movement": -9
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 178,
            "movement": -101
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 188,
            "movement": -43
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
            "position": 30,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 95,
            "movement": -52
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 133,
            "movement": 53
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 133,
            "movement": 34
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 165,
            "movement": 16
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
            "position": 14,
            "movement": -10
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 130,
            "movement": -121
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
            "movement": -4
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 130,
            "movement": 11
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
            "position": 167,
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
    "title": "What You Need",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 9,
            "movement": -1
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 94,
            "movement": -36
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 105,
            "movement": 73
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 137,
            "movement": -49
          },
          {
            "country": "US",
            "name": "United States",
            "position": 159,
            "movement": -14
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 185,
            "movement": -90
          },
          {
            "country": "LC",
            "name": "St. Lucia",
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
            "country": "US",
            "name": "United States",
            "position": 27,
            "movement": -5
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
    "title": "For Broken Ears",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 109,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 129,
            "movement": -18
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 148,
            "movement": 3
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 161,
            "movement": -4
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 177,
            "movement": -33
          },
          {
            "country": "MZ",
            "name": "Mozambique",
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
    "title": "Born in the Wild",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 69,
            "movement": 34
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 81,
            "movement": -52
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 118,
            "movement": 48
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 169,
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
            "movement": -1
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
            "position": 79,
            "movement": -11
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 173,
            "movement": 1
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
            "position": 168,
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
    "title": "Black Panther: Wakanda Forever - Music From and Inspired By",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 64,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 103,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 185,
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
    "title": "Love Is A Kingdom",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 62,
            "movement": 53
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 157,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 169,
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
            "position": 67,
            "movement": -28
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 192,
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
            "position": 177,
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
            "country": "SL",
            "name": "Sierra Leone",
            "position": 191,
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
    "title": "First",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 114,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-05",
    "cover": "https://cdn-images.dzcdn.net/images/cover/584f40f4d2b62b611a7ab8561b656ff3/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Higher",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 182,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-05",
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
            "position": 159,
            "movement": -3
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
            "country": "LR",
            "name": "Liberia",
            "position": 199,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "album",
    "firstSeen": "2026-12-05",
    "cover": "https://cdn-images.dzcdn.net/images/cover/b3aea8ba7c55e2eafd6672ff29668bdb/500x500-000000-80-0-0.jpg"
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
  