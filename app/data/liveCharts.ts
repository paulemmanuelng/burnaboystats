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
  export const liveChartsUpdated = "2026-12-05";
  /** The minute the snapshot was taken, so a reader can tell a 17:20 board
   *  from a fresh one — the job fires a few times a day, not on the hour. */
  export const liveChartsBuiltAt = "2026-12-05T07:53Z";
  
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
            "country": "OM",
            "name": "Oman",
            "position": 12,
            "movement": 1
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 29,
            "movement": -3
          },
          {
            "country": "BY",
            "name": "Belarus",
            "position": 30,
            "movement": 36
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 33,
            "movement": -5
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 39,
            "movement": -10
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 41,
            "movement": 24
          },
          {
            "country": "TM",
            "name": "Turkmenistan",
            "position": 45,
            "movement": 3
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 47,
            "movement": -3
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 55,
            "movement": -3
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 57,
            "movement": 1
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 67,
            "movement": 4
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 71,
            "movement": 99
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 72,
            "movement": -10
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 76,
            "movement": -21
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 77,
            "movement": -17
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 78,
            "movement": -29
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 78,
            "movement": 8
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 82,
            "movement": 19
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 83,
            "movement": 7
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 91,
            "movement": -3
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 92,
            "movement": -28
          },
          {
            "country": "ES",
            "name": "Spain",
            "position": 100,
            "movement": 10
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 101,
            "movement": -31
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 103,
            "movement": -31
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 112,
            "movement": -9
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 116,
            "movement": -1
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 122,
            "movement": -8
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 130,
            "movement": -5
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 132,
            "movement": -6
          },
          {
            "country": "DZ",
            "name": "Algeria",
            "position": 134,
            "movement": -93
          },
          {
            "country": "FI",
            "name": "Finland",
            "position": 134,
            "movement": -10
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 139,
            "movement": 12
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 140,
            "movement": -22
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 141,
            "movement": 15
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 149,
            "movement": -43
          },
          {
            "country": "IS",
            "name": "Iceland",
            "position": 150,
            "movement": 24
          },
          {
            "country": "LK",
            "name": "Sri Lanka",
            "position": 158,
            "movement": -8
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 169,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 185,
            "movement": 12
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 194,
            "movement": 0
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
            "position": 10,
            "movement": -1
          },
          {
            "country": "TR",
            "name": "Turkey",
            "position": 10,
            "movement": 6
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 13,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 17,
            "movement": -4
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 22,
            "movement": -6
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 23,
            "movement": -7
          },
          {
            "country": "PY",
            "name": "Paraguay",
            "position": 26,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CO",
            "name": "Colombia",
            "position": 27,
            "movement": -2
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 27,
            "movement": -7
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 28,
            "movement": 1
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 33,
            "movement": 14
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 36,
            "movement": -3
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 38,
            "movement": -11
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 46,
            "movement": null,
            "status": "new"
          },
          {
            "country": "FR",
            "name": "France",
            "position": 47,
            "movement": -24
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 50,
            "movement": -10
          },
          {
            "country": "GT",
            "name": "Guatemala",
            "position": 55,
            "movement": -7
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 58,
            "movement": -19
          },
          {
            "country": "HR",
            "name": "Croatia",
            "position": 59,
            "movement": 1
          },
          {
            "country": "SV",
            "name": "El Salvador",
            "position": 60,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 71,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 75,
            "movement": -7
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 81,
            "movement": -54
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 92,
            "movement": null,
            "status": "new"
          },
          {
            "country": "IT",
            "name": "Italy",
            "position": 96,
            "movement": -37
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
            "position": 20,
            "movement": -1
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 54,
            "movement": -2
          },
          {
            "country": "RU",
            "name": "Russia",
            "position": 65,
            "movement": 5
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 75,
            "movement": 8
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 91,
            "movement": -7
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 93,
            "movement": -19
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 104,
            "movement": 1
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 113,
            "movement": -2
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 113,
            "movement": -4
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 116,
            "movement": -6
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 116,
            "movement": -15
          },
          {
            "country": "HR",
            "name": "Croatia",
            "position": 119,
            "movement": 0
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 123,
            "movement": -4
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 133,
            "movement": -5
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 136,
            "movement": 0
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 136,
            "movement": -1
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 142,
            "movement": 0
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 150,
            "movement": -8
          },
          {
            "country": "IT",
            "name": "Italy",
            "position": 158,
            "movement": 1
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 162,
            "movement": -9
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 173,
            "movement": -13
          },
          {
            "country": "BY",
            "name": "Belarus",
            "position": 174,
            "movement": 0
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
            "position": 19,
            "movement": -4
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 21,
            "movement": 8
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 21,
            "movement": 0
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 45,
            "movement": 4
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 57,
            "movement": 8
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 59,
            "movement": 5
          },
          {
            "country": "FR",
            "name": "France",
            "position": 65,
            "movement": -12
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 66,
            "movement": 0
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 72,
            "movement": 7
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 74,
            "movement": 11
          },
          {
            "country": "ES",
            "name": "Spain",
            "position": 88,
            "movement": 5
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 103,
            "movement": 1
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 106,
            "movement": 13
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 128,
            "movement": -1
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 140,
            "movement": 37
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 146,
            "movement": -37
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 163,
            "movement": 2
          },
          {
            "country": "IT",
            "name": "Italy",
            "position": 172,
            "movement": 4
          },
          {
            "country": "UY",
            "name": "Uruguay",
            "position": 189,
            "movement": -18
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "PA",
            "name": "Panama",
            "position": 13,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 15,
            "movement": 3
          },
          {
            "country": "ES",
            "name": "Spain",
            "position": 20,
            "movement": 162
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 23,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 27,
            "movement": -15
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 48,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 68,
            "movement": 9
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 70,
            "movement": 29
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 70,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 79,
            "movement": -7
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 82,
            "movement": null,
            "status": "new"
          },
          {
            "country": "FR",
            "name": "France",
            "position": 117,
            "movement": null,
            "status": "new"
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 120,
            "movement": null,
            "status": "new"
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 122,
            "movement": -5
          },
          {
            "country": "IT",
            "name": "Italy",
            "position": 142,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CL",
            "name": "Chile",
            "position": 147,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 188,
            "movement": 1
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
            "country": "SL",
            "name": "Sierra Leone",
            "position": 27,
            "movement": -12
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 44,
            "movement": -5
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 52,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 68,
            "movement": -18
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 84,
            "movement": 0
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 92,
            "movement": 4
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 111,
            "movement": -25
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 112,
            "movement": 13
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 117,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 119,
            "movement": -12
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 135,
            "movement": -29
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 136,
            "movement": -2
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 186,
            "movement": 13
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 192,
            "movement": -88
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
            "position": 48,
            "movement": -3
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
            "position": 59,
            "movement": 0
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 63,
            "movement": 0
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 166,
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
            "position": 30,
            "movement": -1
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
            "country": "SB",
            "name": "Solomon Islands",
            "position": 18,
            "movement": 70
          },
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 40,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 68,
            "movement": 26
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 74,
            "movement": -15
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 84,
            "movement": 95
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 84,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 134,
            "movement": -9
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 137,
            "movement": -33
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 154,
            "movement": 25
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 160,
            "movement": -4
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 181,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 187,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 195,
            "movement": -3
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 196,
            "movement": -53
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
            "position": 7,
            "movement": -4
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
            "position": 57,
            "movement": -1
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
            "position": 127,
            "movement": 3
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
    "title": "Twice As Tall",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 17,
            "movement": -2
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 42,
            "movement": -22
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 47,
            "movement": -8
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 49,
            "movement": -11
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 51,
            "movement": 6
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 85,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 88,
            "movement": -7
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 98,
            "movement": 18
          },
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 106,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 138,
            "movement": -51
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 150,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 163,
            "movement": -50
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 163,
            "movement": -55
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
            "position": 28,
            "movement": 0
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 154,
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
            "position": 16,
            "movement": -2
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
            "country": "NG",
            "name": "Nigeria",
            "position": 48,
            "movement": -5
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 64,
            "movement": 9
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 87,
            "movement": -37
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 88,
            "movement": -22
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 102,
            "movement": -15
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 110,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 115,
            "movement": -45
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 136,
            "movement": -35
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 137,
            "movement": -28
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 139,
            "movement": -14
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 162,
            "movement": -39
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 167,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 178,
            "movement": -12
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
            "country": "SL",
            "name": "Sierra Leone",
            "position": 47,
            "movement": 32
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 58,
            "movement": -4
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 111,
            "movement": -1
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 115,
            "movement": 11
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 125,
            "movement": -18
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 156,
            "movement": 18
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 160,
            "movement": -16
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 165,
            "movement": 20
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 172,
            "movement": -15
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 172,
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
            "position": 31,
            "movement": 0
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 78,
            "movement": -6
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
    "title": "23",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 13,
            "movement": 2
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 43,
            "movement": 4
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 50,
            "movement": 4
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 73,
            "movement": -5
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 76,
            "movement": 15
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 94,
            "movement": 3
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 97,
            "movement": 12
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 134,
            "movement": -24
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 160,
            "movement": -54
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 198,
            "movement": -34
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
            "movement": -1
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
            "position": 21,
            "movement": 29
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
            "position": 27,
            "movement": -2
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
            "position": 22,
            "movement": -1
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 24,
            "movement": -1
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 35,
            "movement": 0
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 37,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 39,
            "movement": -2
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 75,
            "movement": -1
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 77,
            "movement": -6
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 193,
            "movement": 7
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
            "position": 43,
            "movement": 56
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 135,
            "movement": -131
          },
          {
            "country": "NE",
            "name": "Niger",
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
            "position": 142,
            "movement": -7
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
            "movement": -3
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 38,
            "movement": 15
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 43,
            "movement": -11
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 46,
            "movement": -3
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 57,
            "movement": -21
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 62,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 69,
            "movement": 5
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 95,
            "movement": 1
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 106,
            "movement": 33
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 118,
            "movement": 14
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 179,
            "movement": 7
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
            "country": "SL",
            "name": "Sierra Leone",
            "position": 26,
            "movement": 20
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 27,
            "movement": 0
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 30,
            "movement": -6
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 34,
            "movement": -18
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 64,
            "movement": -3
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 88,
            "movement": -28
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 92,
            "movement": -3
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 128,
            "movement": 0
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 135,
            "movement": -46
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 147,
            "movement": -7
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 161,
            "movement": -20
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
            "country": "SL",
            "name": "Sierra Leone",
            "position": 24,
            "movement": -2
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 30,
            "movement": -3
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 43,
            "movement": 0
          },
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 53,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 67,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 113,
            "movement": -21
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 121,
            "movement": -9
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 137,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 155,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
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
            "position": 22,
            "movement": 6
          }
        ]
      }
    ],
    "kind": "album"
  },
  {
    "title": "wgft",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 97,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 99,
            "movement": 1
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 100,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 120,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 151,
            "movement": -57
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 156,
            "movement": -36
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 167,
            "movement": -24
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 167,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 183,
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
            "position": 168,
            "movement": 13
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
            "country": "SL",
            "name": "Sierra Leone",
            "position": 27,
            "movement": 21
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 39,
            "movement": -11
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 40,
            "movement": -9
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 107,
            "movement": 24
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 108,
            "movement": 3
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 109,
            "movement": 7
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 140,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 167,
            "movement": -98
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
            "position": 175,
            "movement": -21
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
            "position": 64,
            "movement": -18
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 79,
            "movement": -21
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 79,
            "movement": -7
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 119,
            "movement": -21
          },
          {
            "country": "DZ",
            "name": "Algeria",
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
            "country": "NG",
            "name": "Nigeria",
            "position": 66,
            "movement": -12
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
            "position": 173,
            "movement": -9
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
            "position": 18,
            "movement": 57
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 34,
            "movement": -5
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 90,
            "movement": -11
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 128,
            "movement": 2
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 133,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 169,
            "movement": -1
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
    "title": "Sponono",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 91,
            "movement": -6
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 98,
            "movement": 28
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 112,
            "movement": -11
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 126,
            "movement": -32
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 163,
            "movement": 32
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
            "country": "NE",
            "name": "Niger",
            "position": 34,
            "movement": 0
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 37,
            "movement": -2
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 68,
            "movement": -5
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 71,
            "movement": -6
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 200,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song"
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
            "position": 45,
            "movement": -10
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 53,
            "movement": -2
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 73,
            "movement": -1
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 89,
            "movement": -5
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
            "position": 174,
            "movement": -22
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
            "position": 166,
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
            "position": 39,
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
            "position": 140,
            "movement": 4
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
            "country": "SB",
            "name": "Solomon Islands",
            "position": 47,
            "movement": 45
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 63,
            "movement": 131
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 72,
            "movement": -5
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
    "title": "Gbona",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 152,
            "movement": -10
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 163,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 168,
            "movement": -38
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
    "title": "Real Life",
    "platforms": [
      {
        "platform": "Spotify",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 191,
            "movement": -2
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
    "title": "Don't Let Me Drown",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 125,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 131,
            "movement": -15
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
            "country": "ES",
            "name": "Spain",
            "position": 195,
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
            "country": "HR",
            "name": "Croatia",
            "position": 198,
            "movement": 0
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
            "position": 130,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 173,
            "movement": -15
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
            "position": 76,
            "movement": null,
            "status": "new"
          },
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 130,
            "movement": -102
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
            "position": 167,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ZM",
            "name": "Zambia",
            "position": 184,
            "movement": 14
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
    "title": "Location",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 102,
            "movement": 33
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
            "country": "SB",
            "name": "Solomon Islands",
            "position": 123,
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
            "position": 69,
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
        "platform": "Spotify",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 198,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Big 7",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "DM",
            "name": "Dominica",
            "position": 175,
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
            "country": "LR",
            "name": "Liberia",
            "position": 177,
            "movement": null,
            "status": "new"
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
            "position": 135,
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
            "position": 62,
            "movement": -1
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
            "position": 173,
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
            "position": 167,
            "movement": 1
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
            "position": 196,
            "movement": null,
            "status": "new"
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
  