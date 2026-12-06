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
  export const liveChartsUpdated = "2026-12-06";
  /** The minute the snapshot was taken, so a reader can tell a 17:20 board
   *  from a fresh one — the job fires a few times a day, not on the hour. */
  export const liveChartsBuiltAt = "2026-12-06T20:36Z";
  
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
            "country": "TM",
            "name": "Turkmenistan",
            "position": 38,
            "movement": -28
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 38,
            "movement": -6
          },
          {
            "country": "BY",
            "name": "Belarus",
            "position": 42,
            "movement": -4
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 46,
            "movement": -12
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 48,
            "movement": 23
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 49,
            "movement": -21
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 60,
            "movement": -24
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 60,
            "movement": -8
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 64,
            "movement": -21
          },
          {
            "country": "MV",
            "name": "Maldives",
            "position": 66,
            "movement": 26
          },
          {
            "country": "ES",
            "name": "Spain",
            "position": 66,
            "movement": 8
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 68,
            "movement": 10
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 68,
            "movement": -46
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 71,
            "movement": -7
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 75,
            "movement": -9
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 75,
            "movement": -7
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 78,
            "movement": -15
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 86,
            "movement": -8
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 91,
            "movement": -8
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 93,
            "movement": 0
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 105,
            "movement": -29
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 107,
            "movement": -18
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 111,
            "movement": -8
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 112,
            "movement": 20
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 114,
            "movement": -8
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 124,
            "movement": -9
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 125,
            "movement": 27
          },
          {
            "country": "LK",
            "name": "Sri Lanka",
            "position": 128,
            "movement": -13
          },
          {
            "country": "FI",
            "name": "Finland",
            "position": 131,
            "movement": -19
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 133,
            "movement": -10
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 142,
            "movement": -2
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 147,
            "movement": -15
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 157,
            "movement": -22
          },
          {
            "country": "FR",
            "name": "France",
            "position": 162,
            "movement": 28
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 167,
            "movement": 17
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 172,
            "movement": -30
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 188,
            "movement": 8
          }
        ]
      },
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "ES",
            "name": "Spain",
            "position": 4,
            "movement": 6
          },
          {
            "country": "TR",
            "name": "Turkey",
            "position": 7,
            "movement": 3
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 16,
            "movement": 65
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 17,
            "movement": 5
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 19,
            "movement": 8
          },
          {
            "country": "FR",
            "name": "France",
            "position": 23,
            "movement": 24
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 23,
            "movement": 0
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 28,
            "movement": -11
          },
          {
            "country": "CO",
            "name": "Colombia",
            "position": 34,
            "movement": -7
          },
          {
            "country": "PH",
            "name": "Philippines",
            "position": 35,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 36,
            "movement": 22
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 37,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 41,
            "movement": -8
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 48,
            "movement": -20
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 55,
            "movement": null,
            "status": "new"
          },
          {
            "country": "HN",
            "name": "Honduras",
            "position": 59,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GT",
            "name": "Guatemala",
            "position": 60,
            "movement": -5
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 68,
            "movement": -30
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 69,
            "movement": -23
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 84,
            "movement": -9
          },
          {
            "country": "PY",
            "name": "Paraguay",
            "position": 84,
            "movement": -58
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 96,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 97,
            "movement": -47
          }
        ]
      },
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 19,
            "movement": 1
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 55,
            "movement": -1
          },
          {
            "country": "RU",
            "name": "Russia",
            "position": 70,
            "movement": -2
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 76,
            "movement": -1
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 83,
            "movement": 8
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 98,
            "movement": 15
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 99,
            "movement": 5
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 99,
            "movement": -6
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 103,
            "movement": 10
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 115,
            "movement": 1
          },
          {
            "country": "HR",
            "name": "Croatia",
            "position": 117,
            "movement": 6
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 127,
            "movement": -4
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 128,
            "movement": -12
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 131,
            "movement": 2
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 135,
            "movement": 1
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 147,
            "movement": -11
          },
          {
            "country": "IT",
            "name": "Italy",
            "position": 160,
            "movement": -2
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 160,
            "movement": 2
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 170,
            "movement": -20
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 172,
            "movement": -10
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 189,
            "movement": -16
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
            "position": 20,
            "movement": -1
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 26,
            "movement": -5
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 31,
            "movement": -10
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 41,
            "movement": 4
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 57,
            "movement": 0
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 66,
            "movement": -7
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 72,
            "movement": 2
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 73,
            "movement": -1
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 74,
            "movement": -8
          },
          {
            "country": "FR",
            "name": "France",
            "position": 77,
            "movement": -12
          },
          {
            "country": "ES",
            "name": "Spain",
            "position": 80,
            "movement": 8
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 109,
            "movement": -6
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 112,
            "movement": -6
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 134,
            "movement": -6
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 146,
            "movement": -37
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 165,
            "movement": -25
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 167,
            "movement": -4
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 171,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UY",
            "name": "Uruguay",
            "position": 189,
            "movement": 0
          },
          {
            "country": "DK",
            "name": "Denmark",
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
            "country": "BE",
            "name": "Belgium",
            "position": 12,
            "movement": 21
          },
          {
            "country": "BY",
            "name": "Belarus",
            "position": 13,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 17,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 33,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 43,
            "movement": null,
            "status": "new"
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 44,
            "movement": 11
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 50,
            "movement": -11
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 50,
            "movement": 28
          },
          {
            "country": "ES",
            "name": "Spain",
            "position": 51,
            "movement": -31
          },
          {
            "country": "IT",
            "name": "Italy",
            "position": 54,
            "movement": 104
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 55,
            "movement": null,
            "status": "new"
          },
          {
            "country": "FR",
            "name": "France",
            "position": 78,
            "movement": 3
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 88,
            "movement": -9
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 89,
            "movement": -83
          },
          {
            "country": "PA",
            "name": "Panama",
            "position": 96,
            "movement": -62
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 99,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 159,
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
            "position": 46,
            "movement": -3
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 68,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 70,
            "movement": -17
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 77,
            "movement": -40
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 89,
            "movement": -3
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 95,
            "movement": 0
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 95,
            "movement": 27
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 96,
            "movement": 7
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 102,
            "movement": -67
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 135,
            "movement": 8
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 136,
            "movement": -33
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 139,
            "movement": 41
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 143,
            "movement": 47
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 147,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 161,
            "movement": -19
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 164,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 198,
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
            "country": "NA",
            "name": "Namibia",
            "position": 50,
            "movement": -1
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 56,
            "movement": 0
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 60,
            "movement": -1
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 63,
            "movement": 1
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 170,
            "movement": 6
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
            "position": 30,
            "movement": -1
          }
        ]
      }
    ],
    "kind": "album"
  },
  {
    "title": "Love, Damini",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "OM",
            "name": "Oman",
            "position": 24,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 55,
            "movement": -2
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 57,
            "movement": 5
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 73,
            "movement": 3
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 74,
            "movement": -53
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 93,
            "movement": -3
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 96,
            "movement": 31
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 100,
            "movement": -29
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 101,
            "movement": -41
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 132,
            "movement": -29
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 133,
            "movement": -33
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 138,
            "movement": -8
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 146,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 156,
            "movement": -44
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 156,
            "movement": -32
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 163,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 175,
            "movement": 11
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
            "movement": 1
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
            "position": 55,
            "movement": 0
          }
        ]
      }
    ],
    "kind": "album"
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
            "position": 48,
            "movement": 7
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 99,
            "movement": -26
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 113,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 115,
            "movement": -10
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 116,
            "movement": 5
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 117,
            "movement": -9
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 133,
            "movement": 29
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 135,
            "movement": 41
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 148,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 157,
            "movement": 10
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 193,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 197,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 199,
            "movement": -17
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
            "position": 31,
            "movement": 0
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 78,
            "movement": 6
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 114,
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
      }
    ],
    "kind": "song"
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
            "position": 20,
            "movement": -1
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 35,
            "movement": 20
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 43,
            "movement": 2
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 57,
            "movement": 2
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 103,
            "movement": 39
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 115,
            "movement": 33
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 121,
            "movement": 14
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 131,
            "movement": -58
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 150,
            "movement": -1
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 158,
            "movement": -5
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 184,
            "movement": 12
          },
          {
            "country": "NE",
            "name": "Niger",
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
            "country": "GM",
            "name": "Gambia",
            "position": 20,
            "movement": 0
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 27,
            "movement": 1
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 153,
            "movement": 1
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
            "position": 16,
            "movement": -2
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
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 22,
            "movement": 1
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 51,
            "movement": 26
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 58,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 73,
            "movement": 0
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 81,
            "movement": 16
          },
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 128,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 147,
            "movement": 15
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 148,
            "movement": -14
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 167,
            "movement": 14
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 179,
            "movement": 11
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 15,
            "movement": -5
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 30,
            "movement": 0
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 60,
            "movement": -2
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
            "position": 140,
            "movement": -13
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
    "title": "Last Last",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 21,
            "movement": 4
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 22,
            "movement": 0
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 37,
            "movement": -2
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 39,
            "movement": 0
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 77,
            "movement": 6
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 84,
            "movement": -6
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 195,
            "movement": 4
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
            "position": 31,
            "movement": -11
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 141,
            "movement": -38
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 141,
            "movement": 45
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 186,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 187,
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
            "position": 156,
            "movement": -14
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
    "title": "Ginger",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "KE",
            "name": "Kenya",
            "position": 21,
            "movement": 5
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 29,
            "movement": 1
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 35,
            "movement": -1
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 38,
            "movement": -7
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 42,
            "movement": -7
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 46,
            "movement": 4
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 71,
            "movement": 26
          },
          {
            "country": "SR",
            "name": "Suriname",
            "position": 93,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 102,
            "movement": -6
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 125,
            "movement": 0
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 142,
            "movement": 9
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 156,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 156,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 183,
            "movement": 10
          }
        ]
      }
    ],
    "kind": "song"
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
            "position": 17,
            "movement": 0
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 42,
            "movement": 10
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 52,
            "movement": 4
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 71,
            "movement": 4
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 88,
            "movement": -5
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 91,
            "movement": 0
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 100,
            "movement": 22
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 106,
            "movement": -20
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 108,
            "movement": 5
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 132,
            "movement": 58
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 169,
            "movement": 27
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
            "position": 50,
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
            "position": 34,
            "movement": -7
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
            "country": "NG",
            "name": "Nigeria",
            "position": 24,
            "movement": 4
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 32,
            "movement": 51
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 36,
            "movement": 14
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 37,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 46,
            "movement": 0
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 51,
            "movement": 35
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 59,
            "movement": 4
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 86,
            "movement": 4
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 87,
            "movement": 6
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 129,
            "movement": 14
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 135,
            "movement": 42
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
            "movement": 1
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 46,
            "movement": 40
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 57,
            "movement": -4
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 59,
            "movement": 1
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 64,
            "movement": 37
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 80,
            "movement": -61
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 102,
            "movement": -12
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 146,
            "movement": -15
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 147,
            "movement": 27
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 181,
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
            "position": 22,
            "movement": 6
          }
        ]
      }
    ],
    "kind": "album"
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
            "position": 40,
            "movement": 0
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 59,
            "movement": -12
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 78,
            "movement": 32
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 99,
            "movement": 4
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 113,
            "movement": -27
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 128,
            "movement": -18
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 131,
            "movement": 9
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 195,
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
            "position": 195,
            "movement": -20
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
            "country": "BS",
            "name": "The Bahamas",
            "position": 69,
            "movement": -24
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 82,
            "movement": -10
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 120,
            "movement": 2
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 139,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 144,
            "movement": -12
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 158,
            "movement": -34
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 197,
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
            "position": 190,
            "movement": -22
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
            "country": "BF",
            "name": "Burkina Faso",
            "position": 60,
            "movement": -4
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 72,
            "movement": 4
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 98,
            "movement": -9
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 164,
            "movement": -62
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
            "position": 82,
            "movement": -16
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
            "position": 22,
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
            "position": 152,
            "movement": 21
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Sponono",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 71,
            "movement": 3
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 93,
            "movement": -17
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 98,
            "movement": 1
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 98,
            "movement": 3
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 141,
            "movement": 47
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 152,
            "movement": null,
            "status": "new"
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
            "country": "BF",
            "name": "Burkina Faso",
            "position": 96,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 109,
            "movement": 9
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 143,
            "movement": 10
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 189,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 195,
            "movement": -8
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
            "position": 124,
            "movement": null,
            "status": "new"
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
            "country": "SL",
            "name": "Sierra Leone",
            "position": 27,
            "movement": -8
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 37,
            "movement": -1
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 100,
            "movement": -7
          },
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 136,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 154,
            "movement": -38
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
            "position": 32,
            "movement": 1
          }
        ]
      }
    ],
    "kind": "album"
  },
  {
    "title": "It's Plenty",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NE",
            "name": "Niger",
            "position": 36,
            "movement": -2
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 37,
            "movement": 0
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 65,
            "movement": 6
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 71,
            "movement": 6
          }
        ]
      },
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NE",
            "name": "Niger",
            "position": 145,
            "movement": -33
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
            "position": 78,
            "movement": -1
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 112,
            "movement": 38
          },
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 119,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 123,
            "movement": -44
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
            "position": 93,
            "movement": -6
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
            "country": "AI",
            "name": "Anguilla",
            "position": 47,
            "movement": -13
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 53,
            "movement": 0
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 76,
            "movement": -2
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 111,
            "movement": -14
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
            "country": "GM",
            "name": "Gambia",
            "position": 133,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 133,
            "movement": 1
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 154,
            "movement": 36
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
            "position": 124,
            "movement": -36
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 180,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 181,
            "movement": -5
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
    "title": "Common Person",
    "platforms": [
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SN",
            "name": "Senegal",
            "position": 100,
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
    "title": "My Oasis",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 29,
            "movement": 126
          },
          {
            "country": "FM",
            "name": "Micronesia",
            "position": 193,
            "movement": -74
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
            "position": 189,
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
            "position": 147,
            "movement": -7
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
    "title": "Gum Body",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 43,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Science",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 53,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Giza",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 59,
            "movement": null,
            "status": "new"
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
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "GW",
            "name": "Guinea-Bissau",
            "position": 70,
            "movement": 0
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
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 156,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Laho II",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 165,
            "movement": null,
            "status": "new"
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
            "position": 167,
            "movement": -67
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Own It",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TN",
            "name": "Tunisia",
            "position": 137,
            "movement": null,
            "status": "new"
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
            "position": 65,
            "movement": -2
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Be Honest",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 141,
            "movement": 3
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Pree Me",
    "platforms": [
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "KE",
            "name": "Kenya",
            "position": 180,
            "movement": -13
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
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 137,
            "movement": -107
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "All Eyes On Me",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BW",
            "name": "Botswana",
            "position": 186,
            "movement": -14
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
            "position": 171,
            "movement": 6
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
  