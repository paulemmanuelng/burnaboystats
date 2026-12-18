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
  export const liveChartsBuiltAt = "2026-12-18T05:30Z";
  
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
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 8,
            "movement": 5
          },
          {
            "country": "SR",
            "name": "Suriname",
            "position": 9,
            "movement": null,
            "status": "new"
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 11,
            "movement": 4
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 12,
            "movement": 186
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
            "movement": 0
          },
          {
            "country": "DZ",
            "name": "Algeria",
            "position": 15,
            "movement": 28
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 15,
            "movement": -3
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 16,
            "movement": -1
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 17,
            "movement": -7
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 20,
            "movement": 23
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 21,
            "movement": 3
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 22,
            "movement": 2
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 25,
            "movement": -6
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 26,
            "movement": 16
          },
          {
            "country": "BT",
            "name": "Bhutan",
            "position": 27,
            "movement": 4
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 27,
            "movement": -7
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 28,
            "movement": -13
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 28,
            "movement": 10
          },
          {
            "country": "JO",
            "name": "Jordan",
            "position": 30,
            "movement": 15
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 32,
            "movement": 4
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 33,
            "movement": -2
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 39,
            "movement": 13
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 42,
            "movement": -3
          },
          {
            "country": "AZ",
            "name": "Azerbaijan",
            "position": 45,
            "movement": -1
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 45,
            "movement": -8
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 46,
            "movement": 10
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 46,
            "movement": -3
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 46,
            "movement": -7
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 47,
            "movement": 39
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 47,
            "movement": -14
          },
          {
            "country": "MN",
            "name": "Mongolia",
            "position": 47,
            "movement": -2
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 47,
            "movement": 14
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 48,
            "movement": 13
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 48,
            "movement": -4
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 51,
            "movement": -13
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 53,
            "movement": -3
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 53,
            "movement": -12
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 60,
            "movement": -12
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 60,
            "movement": -7
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 62,
            "movement": 1
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 62,
            "movement": -4
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 64,
            "movement": -21
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 64,
            "movement": -28
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 65,
            "movement": 2
          },
          {
            "country": "MV",
            "name": "Maldives",
            "position": 66,
            "movement": -59
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 66,
            "movement": -3
          },
          {
            "country": "MM",
            "name": "Myanmar",
            "position": 73,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 76,
            "movement": -2
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 76,
            "movement": -5
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 76,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 79,
            "movement": 11
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 79,
            "movement": 5
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 82,
            "movement": -43
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 85,
            "movement": 0
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 89,
            "movement": 1
          },
          {
            "country": "LA",
            "name": "Laos",
            "position": 90,
            "movement": 66
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 91,
            "movement": -2
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 91,
            "movement": -7
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 93,
            "movement": -6
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 94,
            "movement": 51
          },
          {
            "country": "LB",
            "name": "Lebanon",
            "position": 98,
            "movement": -43
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 99,
            "movement": 23
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 104,
            "movement": 6
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 105,
            "movement": -32
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 107,
            "movement": 6
          },
          {
            "country": "FI",
            "name": "Finland",
            "position": 117,
            "movement": -9
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 119,
            "movement": -22
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 125,
            "movement": -5
          },
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 129,
            "movement": -57
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 129,
            "movement": -39
          },
          {
            "country": "NP",
            "name": "Nepal",
            "position": 134,
            "movement": -83
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 135,
            "movement": 15
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 143,
            "movement": 10
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 144,
            "movement": -9
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 145,
            "movement": -12
          },
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 145,
            "movement": -36
          },
          {
            "country": "TM",
            "name": "Turkmenistan",
            "position": 148,
            "movement": -112
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 150,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 151,
            "movement": null,
            "status": "new"
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 154,
            "movement": 14
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 156,
            "movement": 29
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 157,
            "movement": 11
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 166,
            "movement": 5
          },
          {
            "country": "LK",
            "name": "Sri Lanka",
            "position": 169,
            "movement": -34
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 170,
            "movement": 28
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 176,
            "movement": null,
            "status": "new"
          },
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 181,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 185,
            "movement": 6
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 189,
            "movement": 2
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 200,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 200,
            "movement": -76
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
            "movement": 8
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 37,
            "movement": 7
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 49,
            "movement": 9
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 54,
            "movement": 19
          },
          {
            "country": "GB",
            "name": "United Kingdom",
            "position": 56,
            "movement": 3
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 64,
            "movement": 19
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 68,
            "movement": 24
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 71,
            "movement": 9
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 74,
            "movement": 6
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 76,
            "movement": 20
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 86,
            "movement": 21
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 91,
            "movement": 18
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 94,
            "movement": 41
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 95,
            "movement": -41
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 98,
            "movement": 44
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 99,
            "movement": 52
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 101,
            "movement": 29
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 102,
            "movement": 19
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 108,
            "movement": 47
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 115,
            "movement": 1
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 119,
            "movement": 16
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 120,
            "movement": 52
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 125,
            "movement": -17
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 144,
            "movement": 4
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 170,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MA",
            "name": "Morocco",
            "position": 183,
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
            "position": 57,
            "movement": -6
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 57,
            "movement": 0
          },
          {
            "country": "US",
            "name": "United States",
            "position": 58,
            "movement": 0
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 63,
            "movement": 2
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 71,
            "movement": -2
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 92,
            "movement": -6
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 92,
            "movement": 0
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 100,
            "movement": -6
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 109,
            "movement": -8
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 111,
            "movement": -1
          },
          {
            "country": "TH",
            "name": "Thailand",
            "position": 114,
            "movement": 4
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 145,
            "movement": -8
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 150,
            "movement": 41
          },
          {
            "country": "CN",
            "name": "China",
            "position": 151,
            "movement": -15
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 176,
            "movement": 8
          },
          {
            "country": "CA",
            "name": "Canada",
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
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 4,
            "movement": 54
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 10,
            "movement": null,
            "status": "new"
          },
          {
            "country": "IN",
            "name": "India",
            "position": 13,
            "movement": -2
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 15,
            "movement": null,
            "status": "new"
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 22,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 23,
            "movement": -15
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 25,
            "movement": -24
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 33,
            "movement": -12
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 57,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AZ",
            "name": "Azerbaijan",
            "position": 64,
            "movement": -12
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 95,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 158,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 170,
            "movement": -133
          },
          {
            "country": "CL",
            "name": "Chile",
            "position": 191,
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
            "country": "KE",
            "name": "Kenya",
            "position": 65,
            "movement": -24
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
            "position": 31,
            "movement": -1
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 38,
            "movement": -11
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 44,
            "movement": -12
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 52,
            "movement": 0
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 53,
            "movement": -18
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 59,
            "movement": 16
          },
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 61,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 63,
            "movement": -22
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 75,
            "movement": 70
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 75,
            "movement": -11
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 79,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 86,
            "movement": 16
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 86,
            "movement": -4
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 87,
            "movement": 34
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 125,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 127,
            "movement": 30
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 132,
            "movement": -11
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 136,
            "movement": -9
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 138,
            "movement": -99
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 151,
            "movement": 28
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 157,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 158,
            "movement": -24
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 160,
            "movement": -11
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 165,
            "movement": -20
          },
          {
            "country": "AG",
            "name": "Antigua and Barbuda",
            "position": 180,
            "movement": 18
          },
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 182,
            "movement": -33
          },
          {
            "country": "MN",
            "name": "Mongolia",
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
            "country": "NG",
            "name": "Nigeria",
            "position": 14,
            "movement": 41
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
            "position": 79,
            "movement": 6
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 93,
            "movement": -12
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 136,
            "movement": -2
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 150,
            "movement": -34
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 156,
            "movement": -71
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 156,
            "movement": -9
          },
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 156,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 171,
            "movement": 25
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 172,
            "movement": -14
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 184,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 191,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 197,
            "movement": -45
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
            "position": 117,
            "movement": 22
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
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 17,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 29,
            "movement": -3
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 30,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 82,
            "movement": -12
          }
        ]
      },
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 120,
            "movement": -31
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 170,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 178,
            "movement": 2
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
            "position": 70,
            "movement": 3
          },
          {
            "country": "PH",
            "name": "Philippines",
            "position": 115,
            "movement": 16
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 183,
            "movement": -11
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
            "position": 8,
            "movement": -2
          },
          {
            "country": "SR",
            "name": "Suriname",
            "position": 46,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 77,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 77,
            "movement": 10
          },
          {
            "country": "US",
            "name": "United States",
            "position": 199,
            "movement": -4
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
            "position": 167,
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
            "position": 34,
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
    "title": "African Love Story",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 92,
            "movement": 20
          },
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 160,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 173,
            "movement": -15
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
            "position": 14,
            "movement": 1
          },
          {
            "country": "ZM",
            "name": "Zambia",
            "position": 28,
            "movement": 26
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 36,
            "movement": 10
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
            "position": 107,
            "movement": -10
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-10",
    "cover": "https://cdn-images.dzcdn.net/images/cover/ce05cbc4b96c6856fa0954980a9ea9e5/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Born in the Wild",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TM",
            "name": "Turkmenistan",
            "position": 99,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 163,
            "movement": -40
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 188,
            "movement": 0
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 198,
            "movement": -105
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 200,
            "movement": -109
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
            "position": 80,
            "movement": 8
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 175,
            "movement": 11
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
            "position": 84,
            "movement": -20
          },
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 146,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 167,
            "movement": null,
            "status": "new"
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 169,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 200,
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
            "country": "TN",
            "name": "Tunisia",
            "position": 69,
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
            "position": 137,
            "movement": -24
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 138,
            "movement": -9
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 168,
            "movement": -5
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
            "position": 117,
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
    "title": "Essence",
    "platforms": [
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
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "KE",
            "name": "Kenya",
            "position": 188,
            "movement": -55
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
            "country": "DM",
            "name": "Dominica",
            "position": 161,
            "movement": -100
          },
          {
            "country": "LY",
            "name": "Libya",
            "position": 192,
            "movement": -115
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
    "title": "African Love Story (From Children of Blood and Bone)",
    "kind": "song",
    "platforms": [
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 55,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 89,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "firstSeen": "2026-12-18",
    "cover": "https://cdn-images.dzcdn.net/images/cover/ce05cbc4b96c6856fa0954980a9ea9e5/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "The Key",
    "platforms": [
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TN",
            "name": "Tunisia",
            "position": 70,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-18",
    "cover": "https://cdn-images.dzcdn.net/images/cover/53e9db9663c87b34723c17bcf9c2a8e8/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Replay",
    "platforms": [
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TN",
            "name": "Tunisia",
            "position": 73,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-18",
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
            "position": 172,
            "movement": -35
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
            "position": 148,
            "movement": -35
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/ea8f80f2edb20885ac8aed8751716794/500x500-000000-80-0-0.jpg"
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
            "position": 147,
            "movement": -71
          }
        ]
      }
    ],
    "kind": "album",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/584f40f4d2b62b611a7ab8561b656ff3/500x500-000000-80-0-0.jpg"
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
  