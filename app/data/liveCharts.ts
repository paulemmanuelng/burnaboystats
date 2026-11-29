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
  export const liveChartsUpdated = "2026-11-29";
  /** The minute the snapshot was taken, so a reader can tell a 17:20 board
   *  from a fresh one — the job fires a few times a day, not on the hour. */
  export const liveChartsBuiltAt = "2026-11-29T20:36Z";
  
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
            "country": "BY",
            "name": "Belarus",
            "position": 21,
            "movement": 10
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 26,
            "movement": -2
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 32,
            "movement": -12
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 37,
            "movement": -19
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 42,
            "movement": -3
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 43,
            "movement": 3
          },
          {
            "country": "TM",
            "name": "Turkmenistan",
            "position": 43,
            "movement": 30
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 45,
            "movement": 41
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 51,
            "movement": -13
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 57,
            "movement": -1
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 59,
            "movement": -21
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 59,
            "movement": 6
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 60,
            "movement": 3
          },
          {
            "country": "FM",
            "name": "Micronesia",
            "position": 62,
            "movement": null,
            "status": "new"
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 63,
            "movement": 0
          },
          {
            "country": "MV",
            "name": "Maldives",
            "position": 64,
            "movement": -56
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 70,
            "movement": 27
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 72,
            "movement": -22
          },
          {
            "country": "ES",
            "name": "Spain",
            "position": 72,
            "movement": 7
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 75,
            "movement": -17
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 77,
            "movement": 4
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 77,
            "movement": -5
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 89,
            "movement": -7
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 93,
            "movement": -20
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 98,
            "movement": -18
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 104,
            "movement": 7
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 106,
            "movement": -23
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 107,
            "movement": 5
          },
          {
            "country": "FR",
            "name": "France",
            "position": 112,
            "movement": 15
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 114,
            "movement": -55
          },
          {
            "country": "FI",
            "name": "Finland",
            "position": 132,
            "movement": -26
          },
          {
            "country": "DZ",
            "name": "Algeria",
            "position": 134,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 140,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 141,
            "movement": -7
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 143,
            "movement": -30
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 151,
            "movement": 6
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 157,
            "movement": -27
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 160,
            "movement": 32
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 165,
            "movement": null,
            "status": "new"
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 175,
            "movement": -47
          },
          {
            "country": "LK",
            "name": "Sri Lanka",
            "position": 185,
            "movement": -72
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 189,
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
            "country": "BE",
            "name": "Belgium",
            "position": 7,
            "movement": 5
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 19,
            "movement": 2
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 20,
            "movement": 1
          },
          {
            "country": "FR",
            "name": "France",
            "position": 36,
            "movement": 13
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 38,
            "movement": 15
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 45,
            "movement": 7
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 55,
            "movement": 16
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 59,
            "movement": -3
          },
          {
            "country": "ES",
            "name": "Spain",
            "position": 60,
            "movement": 19
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 64,
            "movement": 16
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 65,
            "movement": 33
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 67,
            "movement": -17
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 70,
            "movement": 8
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 81,
            "movement": 3
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 92,
            "movement": 12
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 109,
            "movement": -14
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 114,
            "movement": 10
          },
          {
            "country": "IT",
            "name": "Italy",
            "position": 114,
            "movement": 41
          },
          {
            "country": "GB",
            "name": "United Kingdom",
            "position": 120,
            "movement": 25
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 124,
            "movement": 6
          },
          {
            "country": "UY",
            "name": "Uruguay",
            "position": 134,
            "movement": 22
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 136,
            "movement": 8
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 152,
            "movement": 32
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 153,
            "movement": 28
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 155,
            "movement": null,
            "status": "new"
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 158,
            "movement": 42
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 179,
            "movement": null,
            "status": "new"
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 182,
            "movement": -1
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 190,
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
            "country": "TR",
            "name": "Turkey",
            "position": 5,
            "movement": 1
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 13,
            "movement": 3
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 13,
            "movement": 6
          },
          {
            "country": "ES",
            "name": "Spain",
            "position": 13,
            "movement": 4
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 14,
            "movement": 4
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 16,
            "movement": -5
          },
          {
            "country": "CO",
            "name": "Colombia",
            "position": 18,
            "movement": 12
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 21,
            "movement": 21
          },
          {
            "country": "FR",
            "name": "France",
            "position": 21,
            "movement": 7
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 21,
            "movement": 14
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 22,
            "movement": 36
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 25,
            "movement": 3
          },
          {
            "country": "IT",
            "name": "Italy",
            "position": 33,
            "movement": 26
          },
          {
            "country": "PH",
            "name": "Philippines",
            "position": 38,
            "movement": -12
          },
          {
            "country": "PY",
            "name": "Paraguay",
            "position": 41,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 46,
            "movement": 39
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 51,
            "movement": 31
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 51,
            "movement": -1
          },
          {
            "country": "GT",
            "name": "Guatemala",
            "position": 52,
            "movement": 6
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 53,
            "movement": 2
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 55,
            "movement": -3
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 61,
            "movement": -14
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 66,
            "movement": -11
          },
          {
            "country": "HR",
            "name": "Croatia",
            "position": 66,
            "movement": -7
          },
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 67,
            "movement": null,
            "status": "new"
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 97,
            "movement": -44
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
            "movement": 0
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 52,
            "movement": -3
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 54,
            "movement": 0
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 75,
            "movement": 10
          },
          {
            "country": "RU",
            "name": "Russia",
            "position": 77,
            "movement": 3
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 82,
            "movement": 4
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 86,
            "movement": -5
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 88,
            "movement": -6
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 101,
            "movement": 2
          },
          {
            "country": "HR",
            "name": "Croatia",
            "position": 114,
            "movement": -3
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 124,
            "movement": -11
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 128,
            "movement": 8
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 132,
            "movement": -4
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 139,
            "movement": 1
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 140,
            "movement": -5
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 142,
            "movement": -4
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 147,
            "movement": -6
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 148,
            "movement": -9
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 150,
            "movement": 8
          },
          {
            "country": "BY",
            "name": "Belarus",
            "position": 167,
            "movement": 10
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 168,
            "movement": -25
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 171,
            "movement": 4
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 197,
            "movement": -20
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SE",
            "name": "Sweden",
            "position": 7,
            "movement": 6
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 19,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BN",
            "name": "Brunei Darussalam",
            "position": 27,
            "movement": -6
          },
          {
            "country": "ES",
            "name": "Spain",
            "position": 30,
            "movement": null,
            "status": "new"
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 39,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 40,
            "movement": -4
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 44,
            "movement": -38
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 46,
            "movement": -10
          },
          {
            "country": "CO",
            "name": "Colombia",
            "position": 53,
            "movement": null,
            "status": "new"
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 57,
            "movement": -3
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 57,
            "movement": -39
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 72,
            "movement": 39
          },
          {
            "country": "FR",
            "name": "France",
            "position": 77,
            "movement": -58
          },
          {
            "country": "BY",
            "name": "Belarus",
            "position": 81,
            "movement": -31
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 149,
            "movement": -67
          },
          {
            "country": "AU",
            "name": "Australia",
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
    "title": "Love, Damini",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 43,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 44,
            "movement": 2
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 45,
            "movement": 93
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 64,
            "movement": -29
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 64,
            "movement": -3
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 74,
            "movement": 3
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 74,
            "movement": -27
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 79,
            "movement": -7
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 84,
            "movement": -40
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 85,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 86,
            "movement": -53
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 97,
            "movement": -16
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 99,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 99,
            "movement": 35
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 102,
            "movement": -20
          },
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 112,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 127,
            "movement": 41
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 137,
            "movement": 30
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 138,
            "movement": -62
          },
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 142,
            "movement": null,
            "status": "new"
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 142,
            "movement": -92
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 144,
            "movement": 34
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 144,
            "movement": -26
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 159,
            "movement": null,
            "status": "new"
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 179,
            "movement": -93
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 197,
            "movement": -78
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
            "position": 24,
            "movement": -1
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
            "movement": -1
          }
        ]
      }
    ],
    "kind": "album"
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
            "position": 41,
            "movement": -3
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 56,
            "movement": -26
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 66,
            "movement": 5
          },
          {
            "country": "MV",
            "name": "Maldives",
            "position": 75,
            "movement": 8
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 76,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 76,
            "movement": 25
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 78,
            "movement": -6
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 83,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 84,
            "movement": -15
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 89,
            "movement": -56
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 94,
            "movement": 24
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 106,
            "movement": -16
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 132,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 147,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 169,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 182,
            "movement": -99
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 190,
            "movement": -21
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 193,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 195,
            "movement": -3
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
            "position": 41,
            "movement": 2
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
            "position": 62,
            "movement": 0
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 65,
            "movement": 7
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 167,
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
            "position": 29,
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
            "country": "SR",
            "name": "Suriname",
            "position": 31,
            "movement": 5
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 67,
            "movement": 0
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 81,
            "movement": 3
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 114,
            "movement": 77
          },
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 123,
            "movement": -81
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 150,
            "movement": -5
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 152,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 170,
            "movement": -36
          },
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 173,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 175,
            "movement": -1
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 178,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 184,
            "movement": -40
          },
          {
            "country": "QA",
            "name": "Qatar",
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
            "country": "DM",
            "name": "Dominica",
            "position": 4,
            "movement": 0
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 21,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 58,
            "movement": 0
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
    "title": "On the Low",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 14,
            "movement": 30
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 56,
            "movement": 8
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 61,
            "movement": -8
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 87,
            "movement": -19
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 118,
            "movement": 1
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 146,
            "movement": 34
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 150,
            "movement": 10
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 157,
            "movement": -3
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 175,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 191,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 192,
            "movement": -92
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 200,
            "movement": -53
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
            "position": 5,
            "movement": 0
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 90,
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
            "position": 194,
            "movement": null,
            "status": "new"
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
            "position": 13,
            "movement": 1
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 33,
            "movement": 12
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 44,
            "movement": -3
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 68,
            "movement": -44
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 91,
            "movement": -8
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 99,
            "movement": 6
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 107,
            "movement": -66
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 110,
            "movement": 7
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 111,
            "movement": 44
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 149,
            "movement": -20
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 181,
            "movement": -62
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
            "movement": -1
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 29,
            "movement": 0
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 153,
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
            "position": 14,
            "movement": 7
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
            "position": 13,
            "movement": 2
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 58,
            "movement": -11
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 63,
            "movement": -7
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 67,
            "movement": 0
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 73,
            "movement": 6
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 83,
            "movement": -1
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 89,
            "movement": 7
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 120,
            "movement": -11
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 136,
            "movement": 23
          },
          {
            "country": "BJ",
            "name": "Benin",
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
            "position": 32,
            "movement": -3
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
            "position": 100,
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
            "position": 9,
            "movement": 0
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
            "position": 17,
            "movement": 0
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 19,
            "movement": 0
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 25,
            "movement": -1
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 26,
            "movement": 0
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
            "position": 71,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 87,
            "movement": 1
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 89,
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
            "country": "BF",
            "name": "Burkina Faso",
            "position": 27,
            "movement": 4
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 94,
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
            "position": 144,
            "movement": 2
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
            "position": 42,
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
    "title": "Ginger",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 27,
            "movement": 0
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 33,
            "movement": 1
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 39,
            "movement": -1
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 52,
            "movement": -14
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 59,
            "movement": 13
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 74,
            "movement": 1
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 156,
            "movement": 4
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 158,
            "movement": 2
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 161,
            "movement": -13
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 171,
            "movement": -22
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 184,
            "movement": 13
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 190,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 191,
            "movement": -39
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
            "position": 84,
            "movement": 35
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 103,
            "movement": 63
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 128,
            "movement": null,
            "status": "new"
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 128,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 153,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 161,
            "movement": -59
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 162,
            "movement": 30
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 169,
            "movement": 23
          },
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 174,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 195,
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
            "position": 185,
            "movement": 5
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
            "position": 27,
            "movement": -1
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 32,
            "movement": -16
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 44,
            "movement": 18
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 61,
            "movement": -2
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 100,
            "movement": 21
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 114,
            "movement": 3
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 127,
            "movement": -7
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 132,
            "movement": -36
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 132,
            "movement": -48
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 164,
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
            "position": 28,
            "movement": 4
          }
        ]
      }
    ],
    "kind": "album"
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
            "position": 21,
            "movement": 1
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 39,
            "movement": -22
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 42,
            "movement": 1
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 43,
            "movement": -3
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 57,
            "movement": 3
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 61,
            "movement": -34
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 107,
            "movement": 5
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 157,
            "movement": -57
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 179,
            "movement": -22
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 194,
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
            "country": "NG",
            "name": "Nigeria",
            "position": 30,
            "movement": -1
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 73,
            "movement": 2
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 83,
            "movement": -1
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 91,
            "movement": 15
          },
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 92,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 106,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 138,
            "movement": -52
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 154,
            "movement": 31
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
            "position": 33,
            "movement": 0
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
            "position": 31,
            "movement": 0
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 65,
            "movement": -14
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 68,
            "movement": -15
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 72,
            "movement": 1
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 113,
            "movement": 5
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 125,
            "movement": 6
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 125,
            "movement": 26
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
            "position": 165,
            "movement": 0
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
            "country": "SL",
            "name": "Sierra Leone",
            "position": 50,
            "movement": 13
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 59,
            "movement": 3
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 81,
            "movement": -27
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 122,
            "movement": -30
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 165,
            "movement": 13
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
            "position": 43,
            "movement": -8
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
            "position": 90,
            "movement": -24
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
            "position": 74,
            "movement": -3
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 91,
            "movement": -6
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 99,
            "movement": -25
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 116,
            "movement": 19
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 160,
            "movement": -30
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 188,
            "movement": -17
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
            "position": 22,
            "movement": -16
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
            "position": 17,
            "movement": 0
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 34,
            "movement": 0
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 78,
            "movement": 2
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 83,
            "movement": 7
          }
        ]
      },
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "GM",
            "name": "Gambia",
            "position": 167,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 181,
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
            "country": "GH",
            "name": "Ghana",
            "position": 8,
            "movement": -4
          },
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 33,
            "movement": 11
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 34,
            "movement": -1
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 74,
            "movement": 0
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 85,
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
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "EE",
            "name": "Estonia",
            "position": 7,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 113,
            "movement": -87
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
            "position": 159,
            "movement": 11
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
            "position": 132,
            "movement": -2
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
            "position": 110,
            "movement": -7
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 139,
            "movement": 1
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 161,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 189,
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
            "position": 71,
            "movement": 0
          },
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 139,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 181,
            "movement": 12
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
            "position": 87,
            "movement": 14
          }
        ]
      }
    ],
    "kind": "album"
  },
  {
    "title": "Real Life",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 179,
            "movement": 4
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
            "position": 87,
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
    "title": "WE PRAY",
    "platforms": [
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "ES",
            "name": "Spain",
            "position": 178,
            "movement": 10
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 182,
            "movement": -20
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BN",
            "name": "Brunei Darussalam",
            "position": 35,
            "movement": -6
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
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 98,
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
    "title": "Location",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "UG",
            "name": "Uganda",
            "position": 141,
            "movement": 36
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "AE",
            "name": "United Arab Emirates",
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
    "title": "Don't Let Me Drown",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 121,
            "movement": 7
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "HU",
            "name": "Hungary",
            "position": 69,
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
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "GM",
            "name": "Gambia",
            "position": 152,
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
            "position": 67,
            "movement": 0
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Rollercoaster",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 47,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Dangote",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 12,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Anybody",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 20,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Heaven's Gate",
    "platforms": [
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 73,
            "movement": null,
            "status": "new"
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
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 86,
            "movement": null,
            "status": "new"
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
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SR",
            "name": "Suriname",
            "position": 120,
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
            "position": 131,
            "movement": 37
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
            "position": 63,
            "movement": 0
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
            "country": "MR",
            "name": "Mauritania",
            "position": 174,
            "movement": null,
            "status": "new"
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
            "position": 180,
            "movement": -38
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
            "position": 190,
            "movement": -2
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
            "position": 168,
            "movement": -1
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
            "position": 198,
            "movement": -5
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
  