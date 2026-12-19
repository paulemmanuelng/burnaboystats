// GENERATED FILE — do not edit by hand.
  // Rebuilt several times a day by scripts/build-live-charts.mjs from kworb's artist page.
  //
  // PLATFORM chart data for Burna Boy: where each release is sitting RIGHT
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
  export const liveChartsUpdated = "2026-12-19";
  /** The minute the snapshot was taken, so a reader can tell a 17:20 board
   *  from a fresh one — the job fires a few times a day, not on the hour. */
  export const liveChartsBuiltAt = "2026-12-19T17:12Z";
  
  /** Every platform represented in the current snapshot. */
  export const livePlatforms: string[] = ["Apple Music","Deezer","Shazam","Spotify","Spotify Albums","YouTube","iTunes"];
  
  export const liveCharts: LiveRelease[] = [
  {
    "title": "Dai Dai",
    "platforms": [
      {
        "platform": "YouTube",
        "numberOnes": 11,
        "entries": [
          {
            "country": "AT",
            "name": "Austria",
            "position": 1,
            "movement": 0
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 1,
            "movement": 0
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 1,
            "movement": 0
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 1,
            "movement": 0
          },
          {
            "country": "IS",
            "name": "Iceland",
            "position": 1,
            "movement": 0
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 1,
            "movement": 0
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 1,
            "movement": 0
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 1,
            "movement": 1
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 1,
            "movement": 0
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 1,
            "movement": 0
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 1,
            "movement": 0
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 2,
            "movement": 2
          },
          {
            "country": "FR",
            "name": "France",
            "position": 2,
            "movement": 0
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 2,
            "movement": 0
          },
          {
            "country": "MV",
            "name": "Maldives",
            "position": 2,
            "movement": 0
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 2,
            "movement": 2
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 2,
            "movement": 1
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 2,
            "movement": 1
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 3,
            "movement": 0
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 3,
            "movement": 2
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 3,
            "movement": -2
          },
          {
            "country": "IT",
            "name": "Italy",
            "position": 3,
            "movement": 1
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 3,
            "movement": -1
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 3,
            "movement": 0
          },
          {
            "country": "US",
            "name": "United States",
            "position": 3,
            "movement": 1
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 4,
            "movement": -1
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 4,
            "movement": 4
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 4,
            "movement": 0
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 4,
            "movement": -1
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 4,
            "movement": -1
          },
          {
            "country": "ES",
            "name": "Spain",
            "position": 4,
            "movement": 0
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 5,
            "movement": 0
          },
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 5,
            "movement": -3
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 6,
            "movement": -1
          },
          {
            "country": "FI",
            "name": "Finland",
            "position": 6,
            "movement": -1
          },
          {
            "country": "MA",
            "name": "Morocco",
            "position": 6,
            "movement": 0
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 6,
            "movement": -1
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 6,
            "movement": -1
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 7,
            "movement": -1
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 7,
            "movement": 0
          },
          {
            "country": "SR",
            "name": "Suriname",
            "position": 7,
            "movement": -1
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 8,
            "movement": -1
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 8,
            "movement": -1
          },
          {
            "country": "VE",
            "name": "Venezuela",
            "position": 8,
            "movement": 0
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 9,
            "movement": -4
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 9,
            "movement": -2
          },
          {
            "country": "DZ",
            "name": "Algeria",
            "position": 10,
            "movement": -2
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 10,
            "movement": 0
          },
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 11,
            "movement": -3
          },
          {
            "country": "GE",
            "name": "Georgia",
            "position": 11,
            "movement": -4
          },
          {
            "country": "HR",
            "name": "Croatia",
            "position": 12,
            "movement": -9
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 12,
            "movement": -2
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 12,
            "movement": -8
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 12,
            "movement": -1
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 12,
            "movement": 1
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 12,
            "movement": -2
          },
          {
            "country": "CD",
            "name": "Dem. Rep. of the Congo",
            "position": 14,
            "movement": -1
          },
          {
            "country": "PA",
            "name": "Panama",
            "position": 14,
            "movement": -5
          },
          {
            "country": "TN",
            "name": "Tunisia",
            "position": 15,
            "movement": -1
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 16,
            "movement": -4
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 16,
            "movement": -3
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 17,
            "movement": 3
          },
          {
            "country": "AL",
            "name": "Albania",
            "position": 18,
            "movement": 1
          },
          {
            "country": "MK",
            "name": "North Macedonia",
            "position": 18,
            "movement": -6
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 18,
            "movement": null,
            "status": "re"
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 18,
            "movement": 3
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 19,
            "movement": -3
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 20,
            "movement": -5
          },
          {
            "country": "YE",
            "name": "Yemen",
            "position": 20,
            "movement": -4
          },
          {
            "country": "PY",
            "name": "Paraguay",
            "position": 22,
            "movement": -6
          },
          {
            "country": "RS",
            "name": "Serbia",
            "position": 24,
            "movement": 1
          },
          {
            "country": "CL",
            "name": "Chile",
            "position": 25,
            "movement": -5
          },
          {
            "country": "EC",
            "name": "Ecuador",
            "position": 25,
            "movement": -5
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 27,
            "movement": -2
          },
          {
            "country": "CR",
            "name": "Costa Rica",
            "position": 28,
            "movement": -5
          },
          {
            "country": "CO",
            "name": "Colombia",
            "position": 30,
            "movement": -8
          },
          {
            "country": "NI",
            "name": "Nicaragua",
            "position": 31,
            "movement": -2
          },
          {
            "country": "UY",
            "name": "Uruguay",
            "position": 31,
            "movement": -4
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 32,
            "movement": -6
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 34,
            "movement": -7
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 35,
            "movement": -5
          },
          {
            "country": "PE",
            "name": "Peru",
            "position": 36,
            "movement": -6
          },
          {
            "country": "AR",
            "name": "Argentina",
            "position": 41,
            "movement": -4
          },
          {
            "country": "SV",
            "name": "El Salvador",
            "position": 45,
            "movement": -11
          },
          {
            "country": "MX",
            "name": "Mexico",
            "position": 48,
            "movement": -9
          },
          {
            "country": "DO",
            "name": "Dominican Republic",
            "position": 49,
            "movement": 1
          }
        ]
      },
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 26,
            "movement": -9
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 40,
            "movement": -3
          },
          {
            "country": "BY",
            "name": "Belarus",
            "position": 43,
            "movement": 25
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 43,
            "movement": -3
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 45,
            "movement": 13
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 45,
            "movement": 0
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 66,
            "movement": -11
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 69,
            "movement": -4
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 78,
            "movement": 35
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 82,
            "movement": -4
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 87,
            "movement": 3
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 87,
            "movement": -3
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 92,
            "movement": 2
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 92,
            "movement": -33
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 100,
            "movement": -14
          },
          {
            "country": "MV",
            "name": "Maldives",
            "position": 102,
            "movement": -10
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 104,
            "movement": -16
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 114,
            "movement": -1
          },
          {
            "country": "TM",
            "name": "Turkmenistan",
            "position": 124,
            "movement": -75
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 126,
            "movement": -15
          },
          {
            "country": "DZ",
            "name": "Algeria",
            "position": 129,
            "movement": 35
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 130,
            "movement": 4
          },
          {
            "country": "ES",
            "name": "Spain",
            "position": 137,
            "movement": 0
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 144,
            "movement": -1
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 148,
            "movement": -39
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 153,
            "movement": -21
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 154,
            "movement": 14
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 155,
            "movement": -23
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 155,
            "movement": -3
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 158,
            "movement": -17
          },
          {
            "country": "SR",
            "name": "Suriname",
            "position": 162,
            "movement": null,
            "status": "new"
          },
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 170,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 171,
            "movement": 6
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 171,
            "movement": -22
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 182,
            "movement": -48
          },
          {
            "country": "FI",
            "name": "Finland",
            "position": 183,
            "movement": -33
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 190,
            "movement": 2
          },
          {
            "country": "FR",
            "name": "France",
            "position": 195,
            "movement": -6
          }
        ]
      },
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SV",
            "name": "El Salvador",
            "position": 17,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ES",
            "name": "Spain",
            "position": 18,
            "movement": -7
          },
          {
            "country": "TR",
            "name": "Turkey",
            "position": 18,
            "movement": -4
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 22,
            "movement": 2
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 32,
            "movement": 9
          },
          {
            "country": "FR",
            "name": "France",
            "position": 33,
            "movement": -4
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 35,
            "movement": 10
          },
          {
            "country": "MA",
            "name": "Morocco",
            "position": 36,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 40,
            "movement": -16
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 44,
            "movement": -16
          },
          {
            "country": "PY",
            "name": "Paraguay",
            "position": 45,
            "movement": 12
          },
          {
            "country": "HR",
            "name": "Croatia",
            "position": 49,
            "movement": null,
            "status": "new"
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 57,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 71,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GT",
            "name": "Guatemala",
            "position": 77,
            "movement": -2
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 77,
            "movement": 18
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 77,
            "movement": -12
          },
          {
            "country": "CO",
            "name": "Colombia",
            "position": 78,
            "movement": -28
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 78,
            "movement": 8
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 86,
            "movement": -29
          }
        ]
      },
      {
        "platform": "Spotify",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BE",
            "name": "Belgium",
            "position": 31,
            "movement": -8
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 32,
            "movement": 0
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 32,
            "movement": -4
          },
          {
            "country": "FR",
            "name": "France",
            "position": 72,
            "movement": -6
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 77,
            "movement": -3
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 83,
            "movement": 1
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 90,
            "movement": -16
          },
          {
            "country": "ES",
            "name": "Spain",
            "position": 92,
            "movement": 1
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 96,
            "movement": -7
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 110,
            "movement": -9
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 114,
            "movement": -7
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 131,
            "movement": -1
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 151,
            "movement": -9
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 187,
            "movement": 7
          },
          {
            "country": "UY",
            "name": "Uruguay",
            "position": 192,
            "movement": -17
          },
          {
            "country": "PA",
            "name": "Panama",
            "position": 195,
            "movement": -11
          }
        ]
      },
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "DK",
            "name": "Denmark",
            "position": 85,
            "movement": -2
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 95,
            "movement": 7
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 96,
            "movement": 13
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 113,
            "movement": 7
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 113,
            "movement": -11
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 121,
            "movement": 37
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 130,
            "movement": -12
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 139,
            "movement": 14
          },
          {
            "country": "HR",
            "name": "Croatia",
            "position": 140,
            "movement": -20
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 155,
            "movement": -76
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 170,
            "movement": -15
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 171,
            "movement": -25
          },
          {
            "country": "RU",
            "name": "Russia",
            "position": 179,
            "movement": -32
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 200,
            "movement": null,
            "status": "new"
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 200,
            "movement": -4
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 12,
            "movement": 16
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 37,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 50,
            "movement": -11
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 58,
            "movement": -28
          },
          {
            "country": "IT",
            "name": "Italy",
            "position": 66,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 66,
            "movement": 27
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 78,
            "movement": 10
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 87,
            "movement": 72
          },
          {
            "country": "FR",
            "name": "France",
            "position": 106,
            "movement": -70
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 114,
            "movement": -85
          },
          {
            "country": "ES",
            "name": "Spain",
            "position": 145,
            "movement": null,
            "status": "new"
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 191,
            "movement": -187
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Apple Music Live",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "YE",
            "name": "Yemen",
            "position": 5,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 6,
            "movement": 24
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 11,
            "movement": 3
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 13,
            "movement": 81
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 14,
            "movement": 78
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 16,
            "movement": 55
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 23,
            "movement": 5
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 24,
            "movement": 138
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 24,
            "movement": -2
          },
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 30,
            "movement": -20
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 31,
            "movement": 22
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 34,
            "movement": 40
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 36,
            "movement": 160
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 37,
            "movement": -12
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 42,
            "movement": 19
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 64,
            "movement": 79
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 64,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 67,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 68,
            "movement": 15
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 72,
            "movement": null,
            "status": "new"
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 81,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 82,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 86,
            "movement": 1
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 87,
            "movement": 54
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 102,
            "movement": 15
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 119,
            "movement": -31
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 133,
            "movement": 29
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 134,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 138,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 165,
            "movement": null,
            "status": "new"
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 167,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 179,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 184,
            "movement": null,
            "status": "new"
          },
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 184,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KH",
            "name": "Cambodia",
            "position": 189,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "album"
  },
  {
    "title": "Hello",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 1,
        "entries": [
          {
            "country": "BJ",
            "name": "Benin",
            "position": 1,
            "movement": 0
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 3,
            "movement": 1
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 3,
            "movement": 8
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 5,
            "movement": -1
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 6,
            "movement": -1
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 6,
            "movement": -2
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 14,
            "movement": -7
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 17,
            "movement": -3
          },
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 30,
            "movement": -4
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 50,
            "movement": -3
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 66,
            "movement": -39
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 101,
            "movement": -46
          },
          {
            "country": "FR",
            "name": "France",
            "position": 122,
            "movement": -13
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 123,
            "movement": 47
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
            "position": 2,
            "movement": 0
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 20,
            "movement": -12
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 20,
            "movement": -14
          },
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 27,
            "movement": -16
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 27,
            "movement": -11
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 45,
            "movement": -17
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 166,
            "movement": -100
          },
          {
            "country": "FR",
            "name": "France",
            "position": 167,
            "movement": -77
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
            "position": 14,
            "movement": -3
          },
          {
            "country": "FR",
            "name": "France",
            "position": 175,
            "movement": -37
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
            "position": 121,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "African Giant",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 51,
            "movement": -3
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 55,
            "movement": 17
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 70,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 89,
            "movement": -12
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 89,
            "movement": -23
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 93,
            "movement": 104
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 93,
            "movement": -8
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 94,
            "movement": 31
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 110,
            "movement": -25
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 120,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 141,
            "movement": -10
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 153,
            "movement": 1
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 161,
            "movement": 34
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 167,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 187,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 192,
            "movement": -22
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NA",
            "name": "Namibia",
            "position": 51,
            "movement": -1
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 58,
            "movement": 0
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 63,
            "movement": 0
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 68,
            "movement": 1
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 148,
            "movement": -7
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
            "position": 28,
            "movement": 8
          }
        ]
      }
    ],
    "kind": "album"
  },
  {
    "title": "Ye",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "LR",
            "name": "Liberia",
            "position": 72,
            "movement": 24
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 77,
            "movement": -17
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 107,
            "movement": -19
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 112,
            "movement": -9
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 129,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 130,
            "movement": 13
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 133,
            "movement": 12
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 133,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 140,
            "movement": -5
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 149,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 181,
            "movement": 2
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 181,
            "movement": -32
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 182,
            "movement": -48
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 184,
            "movement": -9
          },
          {
            "country": "MW",
            "name": "Malawi",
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
            "country": "DM",
            "name": "Dominica",
            "position": 8,
            "movement": 0
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 53,
            "movement": 1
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
            "position": 124,
            "movement": 9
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
            "position": 143,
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
            "position": 80,
            "movement": null,
            "status": "re"
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Love, Damini",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TD",
            "name": "Chad",
            "position": 16,
            "movement": -4
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 25,
            "movement": 7
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 60,
            "movement": -7
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 61,
            "movement": -12
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 70,
            "movement": 127
          },
          {
            "country": "SR",
            "name": "Suriname",
            "position": 70,
            "movement": 57
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 77,
            "movement": 9
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 85,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 100,
            "movement": 16
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 101,
            "movement": -4
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 102,
            "movement": 64
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 121,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 121,
            "movement": -37
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 127,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 136,
            "movement": 15
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 137,
            "movement": -69
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 172,
            "movement": -5
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 181,
            "movement": -3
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
            "position": 23,
            "movement": 3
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
            "position": 54,
            "movement": 0
          }
        ]
      }
    ],
    "kind": "album"
  },
  {
    "title": "Twice As Tall",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 21,
            "movement": -2
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 43,
            "movement": 0
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 53,
            "movement": -24
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 73,
            "movement": 1
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 82,
            "movement": -21
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 97,
            "movement": -51
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 100,
            "movement": -5
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 112,
            "movement": 52
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 123,
            "movement": -47
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 128,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 131,
            "movement": -50
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 158,
            "movement": 29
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
            "position": 19,
            "movement": 0
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 26,
            "movement": 0
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 155,
            "movement": 1
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 194,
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
            "position": 18,
            "movement": 1
          }
        ]
      }
    ],
    "kind": "album"
  },
  {
    "title": "23",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 31,
            "movement": -9
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 72,
            "movement": -25
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 73,
            "movement": -3
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 79,
            "movement": -4
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 89,
            "movement": -8
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 91,
            "movement": 33
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 98,
            "movement": -5
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 102,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 130,
            "movement": -6
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 193,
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
            "position": 35,
            "movement": 0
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
            "position": 74,
            "movement": -5
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Last Last",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "GM",
            "name": "Gambia",
            "position": 16,
            "movement": 0
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 21,
            "movement": 1
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 30,
            "movement": 1
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 31,
            "movement": -4
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 33,
            "movement": 0
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 52,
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
            "country": "TD",
            "name": "Chad",
            "position": 19,
            "movement": 19
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 35,
            "movement": -17
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 194,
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
            "country": "NG",
            "name": "Nigeria",
            "position": 120,
            "movement": 9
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
            "position": 62,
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
            "position": 96,
            "movement": null,
            "status": "re"
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "On the Low",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "KE",
            "name": "Kenya",
            "position": 54,
            "movement": -10
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 83,
            "movement": -25
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 126,
            "movement": -22
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 138,
            "movement": 49
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 158,
            "movement": -10
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 183,
            "movement": 13
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 186,
            "movement": -34
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 197,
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
            "position": 69,
            "movement": null,
            "status": "re"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 74,
            "movement": 9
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
            "position": 177,
            "movement": -6
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "DM",
            "name": "Dominica",
            "position": 9,
            "movement": 0
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "I Told Them...",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 31,
            "movement": -4
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 32,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 51,
            "movement": -2
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 73,
            "movement": -48
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 99,
            "movement": 9
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 108,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 136,
            "movement": -53
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 157,
            "movement": -18
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 180,
            "movement": 15
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 181,
            "movement": -21
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 198,
            "movement": -84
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
            "position": 29,
            "movement": 0
          }
        ]
      }
    ],
    "kind": "album"
  },
  {
    "title": "Ginger",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "KE",
            "name": "Kenya",
            "position": 16,
            "movement": 0
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 20,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 38,
            "movement": -3
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 41,
            "movement": -14
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 46,
            "movement": 52
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 53,
            "movement": -11
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 59,
            "movement": 75
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 116,
            "movement": -50
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 118,
            "movement": -4
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 168,
            "movement": -1
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 170,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "20 10 20",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "KE",
            "name": "Kenya",
            "position": 30,
            "movement": 0
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 33,
            "movement": -10
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 49,
            "movement": -5
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 49,
            "movement": -11
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 51,
            "movement": -9
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 60,
            "movement": 11
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 78,
            "movement": 0
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 99,
            "movement": 1
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 115,
            "movement": 27
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 140,
            "movement": 54
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "wgft",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "LR",
            "name": "Liberia",
            "position": 50,
            "movement": 26
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 58,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 60,
            "movement": 1
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 104,
            "movement": -10
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 109,
            "movement": 38
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 184,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 189,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 199,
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
            "position": 184,
            "movement": 6
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Way Too Big",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 47,
            "movement": -11
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 61,
            "movement": -33
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 83,
            "movement": 16
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 98,
            "movement": 17
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 117,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 136,
            "movement": -33
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 142,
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
            "position": 135,
            "movement": 3
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Bigger",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 48,
            "movement": -10
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 67,
            "movement": -6
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 82,
            "movement": 3
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 124,
            "movement": 18
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 127,
            "movement": -14
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 151,
            "movement": -29
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 168,
            "movement": -19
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
            "position": 181,
            "movement": -29
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "No Sign Of Weakness",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 36,
            "movement": -1
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 79,
            "movement": 2
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 101,
            "movement": 6
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 115,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 115,
            "movement": -17
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 126,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 185,
            "movement": -46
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
            "position": 36,
            "movement": 1
          }
        ]
      }
    ],
    "kind": "album"
  },
  {
    "title": "Sponono",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 47,
            "movement": -1
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 82,
            "movement": -7
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 110,
            "movement": -9
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 147,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 158,
            "movement": 23
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 190,
            "movement": -5
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Korin",
    "platforms": [
      {
        "platform": "Apple Music",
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
            "country": "BJ",
            "name": "Benin",
            "position": 3,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 42,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 58,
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
            "position": 8,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Aza mi",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BJ",
            "name": "Benin",
            "position": 5,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 6,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 96,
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
            "position": 76,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Real Life",
    "platforms": [
      {
        "platform": "Spotify",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 186,
            "movement": 7
          }
        ]
      },
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 188,
            "movement": -14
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
            "position": 111,
            "movement": 17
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
            "position": 56,
            "movement": null,
            "status": "re"
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Outside",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 82,
            "movement": -1
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 126,
            "movement": -92
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 199,
            "movement": -93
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
            "position": 105,
            "movement": -3
          }
        ]
      }
    ],
    "kind": "album"
  },
  {
    "title": "For My Hand",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 44,
            "movement": -3
          },
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 47,
            "movement": 3
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 69,
            "movement": 2
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Gbona",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "KE",
            "name": "Kenya",
            "position": 99,
            "movement": -10
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 148,
            "movement": -21
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 188,
            "movement": -36
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Don't Let Me Drown",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 132,
            "movement": -11
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 144,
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
            "position": 60,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Akpan Akpari",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 7,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 15,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Tested, Approved & Trusted",
    "platforms": [
      {
        "platform": "YouTube",
        "numberOnes": 0,
        "entries": [
          {
            "country": "KE",
            "name": "Kenya",
            "position": 77,
            "movement": -2
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 91,
            "movement": 9
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "It's Plenty",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 28,
            "movement": -3
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 32,
            "movement": 0
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Location",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 137,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 153,
            "movement": 6
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "4 Kampé II",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 167,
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
            "country": "GW",
            "name": "Guinea-Bissau",
            "position": 72,
            "movement": 0
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Common Person",
    "platforms": [
      {
        "platform": "YouTube",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 54,
            "movement": null,
            "status": "re"
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Bank On It",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 42,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Born Winner",
    "platforms": [
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 19,
            "movement": 6
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "TaTaTa",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 9,
            "movement": 6
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Love",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 13,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Toni-Ann Singh",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 21,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Alone",
    "platforms": [
      {
        "platform": "Spotify",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 138,
            "movement": -1
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Kilometre",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 67,
            "movement": 0
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "WE PRAY",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 83,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Dem Dey",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 191,
            "movement": 3
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Baddest",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 58,
            "movement": 1
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Talibans II",
    "platforms": [
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 197,
            "movement": -41
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "My Oasis",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "FM",
            "name": "Micronesia",
            "position": 177,
            "movement": -72
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "L.I.F.E - Leaving an Impact for Eternity",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 149,
            "movement": -7
          }
        ]
      }
    ],
    "kind": "album"
  },
  {
    "title": "On a Spaceship",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 174,
            "movement": -2
          }
        ]
      }
    ],
    "kind": "album"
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
  