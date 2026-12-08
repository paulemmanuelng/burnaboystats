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
  export const liveChartsUpdated = "2026-12-08";
  /** The minute the snapshot was taken, so a reader can tell a 17:20 board
   *  from a fresh one — the job fires a few times a day, not on the hour. */
  export const liveChartsBuiltAt = "2026-12-08T02:05Z";
  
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
            "position": 35,
            "movement": 7
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 40,
            "movement": -2
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 42,
            "movement": 26
          },
          {
            "country": "TM",
            "name": "Turkmenistan",
            "position": 43,
            "movement": -5
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 46,
            "movement": 0
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 49,
            "movement": 11
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 62,
            "movement": -13
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 64,
            "movement": 8
          },
          {
            "country": "ES",
            "name": "Spain",
            "position": 64,
            "movement": 3
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 70,
            "movement": 15
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 73,
            "movement": -25
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 75,
            "movement": -4
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 82,
            "movement": -22
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 83,
            "movement": -5
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 85,
            "movement": -10
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 88,
            "movement": 19
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 95,
            "movement": -27
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 97,
            "movement": 10
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 109,
            "movement": -16
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 110,
            "movement": -19
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 112,
            "movement": 0
          },
          {
            "country": "LK",
            "name": "Sri Lanka",
            "position": 115,
            "movement": 13
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 124,
            "movement": -2
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 133,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 134,
            "movement": -18
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 138,
            "movement": -5
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 142,
            "movement": -18
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 146,
            "movement": 26
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 146,
            "movement": -60
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 157,
            "movement": -10
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 160,
            "movement": 7
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 161,
            "movement": -19
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 166,
            "movement": -52
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 183,
            "movement": -26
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
            "position": 22,
            "movement": -8
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 36,
            "movement": -7
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 41,
            "movement": -11
          },
          {
            "country": "FR",
            "name": "France",
            "position": 56,
            "movement": -15
          },
          {
            "country": "ES",
            "name": "Spain",
            "position": 60,
            "movement": -3
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 61,
            "movement": -22
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 83,
            "movement": -9
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 85,
            "movement": -13
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 86,
            "movement": -19
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 91,
            "movement": -7
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 105,
            "movement": -26
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 116,
            "movement": -47
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 122,
            "movement": -35
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 135,
            "movement": -28
          },
          {
            "country": "UY",
            "name": "Uruguay",
            "position": 140,
            "movement": 4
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
            "position": 155,
            "movement": -18
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 156,
            "movement": -22
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 157,
            "movement": -15
          },
          {
            "country": "GB",
            "name": "United Kingdom",
            "position": 190,
            "movement": -48
          },
          {
            "country": "IT",
            "name": "Italy",
            "position": 194,
            "movement": -19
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
            "position": 10,
            "movement": -3
          },
          {
            "country": "ES",
            "name": "Spain",
            "position": 11,
            "movement": -7
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 11,
            "movement": 8
          },
          {
            "country": "TN",
            "name": "Tunisia",
            "position": 17,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 22,
            "movement": -5
          },
          {
            "country": "PH",
            "name": "Philippines",
            "position": 22,
            "movement": 13
          },
          {
            "country": "FR",
            "name": "France",
            "position": 27,
            "movement": -4
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 31,
            "movement": 17
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 34,
            "movement": 7
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 39,
            "movement": -16
          },
          {
            "country": "CO",
            "name": "Colombia",
            "position": 40,
            "movement": -6
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 43,
            "movement": -27
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 45,
            "movement": -17
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 54,
            "movement": -18
          },
          {
            "country": "GT",
            "name": "Guatemala",
            "position": 59,
            "movement": 1
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 71,
            "movement": 25
          },
          {
            "country": "PY",
            "name": "Paraguay",
            "position": 76,
            "movement": 8
          },
          {
            "country": "HR",
            "name": "Croatia",
            "position": 83,
            "movement": null,
            "status": "new"
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 97,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 98,
            "movement": -1
          },
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 99,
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
            "country": "CZ",
            "name": "Czech Republic",
            "position": 19,
            "movement": 0
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 65,
            "movement": -10
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 79,
            "movement": -3
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 82,
            "movement": 1
          },
          {
            "country": "RU",
            "name": "Russia",
            "position": 82,
            "movement": -12
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 90,
            "movement": 13
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 96,
            "movement": 2
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 104,
            "movement": -5
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 105,
            "movement": -6
          },
          {
            "country": "HR",
            "name": "Croatia",
            "position": 115,
            "movement": 2
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 123,
            "movement": 4
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 125,
            "movement": 3
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 134,
            "movement": -3
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 137,
            "movement": -22
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 155,
            "movement": 5
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 161,
            "movement": -26
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 165,
            "movement": -18
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 188,
            "movement": -16
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 189,
            "movement": -19
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 198,
            "movement": -9
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 16,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 23,
            "movement": -5
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 23,
            "movement": 5
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 28,
            "movement": 138
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 28,
            "movement": 20
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 50,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 50,
            "movement": -6
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 53,
            "movement": 2
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 55,
            "movement": -3
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 57,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BY",
            "name": "Belarus",
            "position": 64,
            "movement": -28
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 64,
            "movement": 119
          },
          {
            "country": "FR",
            "name": "France",
            "position": 69,
            "movement": -19
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 79,
            "movement": -1
          },
          {
            "country": "IN",
            "name": "India",
            "position": 93,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 107,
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
            "country": "NG",
            "name": "Nigeria",
            "position": 54,
            "movement": 1
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 85,
            "movement": 48
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 86,
            "movement": -13
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 93,
            "movement": 0
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 95,
            "movement": 37
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 105,
            "movement": 41
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 117,
            "movement": 39
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 129,
            "movement": -72
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 133,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 133,
            "movement": -37
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 153,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 154,
            "movement": -54
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 168,
            "movement": -5
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 169,
            "movement": -31
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 173,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 180,
            "movement": null,
            "status": "new"
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 183,
            "movement": -109
          },
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 186,
            "movement": -11
          },
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 186,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AG",
            "name": "Antigua and Barbuda",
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
    "title": "Ye",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 55,
            "movement": -4
          },
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 64,
            "movement": -42
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 67,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 71,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 74,
            "movement": -1
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 100,
            "movement": -42
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 101,
            "movement": -20
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 113,
            "movement": 35
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 147,
            "movement": 0
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 150,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 163,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 167,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 172,
            "movement": 7
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 190,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GD",
            "name": "Grenada",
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
            "country": "MZ",
            "name": "Mozambique",
            "position": 20,
            "movement": -3
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 31,
            "movement": 0
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 56,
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
            "position": 126,
            "movement": 11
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
    "title": "African Giant",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "GM",
            "name": "Gambia",
            "position": 23,
            "movement": 124
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 45,
            "movement": 1
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 51,
            "movement": 110
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 56,
            "movement": 21
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 63,
            "movement": 7
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 76,
            "movement": 13
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 94,
            "movement": 1
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 103,
            "movement": -7
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 103,
            "movement": 33
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 110,
            "movement": -15
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 110,
            "movement": 25
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 156,
            "movement": -54
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 158,
            "movement": -15
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 182,
            "movement": -43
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
            "position": 46,
            "movement": 4
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 57,
            "movement": -2
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 61,
            "movement": -1
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 66,
            "movement": -4
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 171,
            "movement": -8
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
    "title": "Twice As Tall",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "DM",
            "name": "Dominica",
            "position": 16,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 21,
            "movement": -1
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
            "position": 64,
            "movement": -29
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 86,
            "movement": -29
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 112,
            "movement": 19
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 114,
            "movement": 7
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 114,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 142,
            "movement": -27
          },
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 158,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 162,
            "movement": -59
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 172,
            "movement": -22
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
            "movement": 0
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 155,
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
            "position": 16,
            "movement": -2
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
            "country": "GM",
            "name": "Gambia",
            "position": 37,
            "movement": 98
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 53,
            "movement": -5
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 77,
            "movement": 22
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 78,
            "movement": 37
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 111,
            "movement": 5
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 151,
            "movement": -18
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 153,
            "movement": 4
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 168,
            "movement": -55
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 183,
            "movement": -66
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 192,
            "movement": 5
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
            "position": 32,
            "movement": 0
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 82,
            "movement": -3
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
    "title": "Last Last",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "GM",
            "name": "Gambia",
            "position": 21,
            "movement": 1
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 23,
            "movement": 0
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 32,
            "movement": 1
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 34,
            "movement": 0
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 74,
            "movement": -2
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 81,
            "movement": -3
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 196,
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
            "position": 61,
            "movement": 80
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 62,
            "movement": -34
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 116,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 184,
            "movement": 3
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
            "position": 151,
            "movement": -5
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
    "title": "23",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 16,
            "movement": 1
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 49,
            "movement": 3
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 51,
            "movement": -9
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 73,
            "movement": -2
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 77,
            "movement": 11
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 91,
            "movement": 15
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 92,
            "movement": -1
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 104,
            "movement": 4
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 119,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 185,
            "movement": -16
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
            "movement": 5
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
            "position": 37,
            "movement": -3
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
            "country": "DM",
            "name": "Dominica",
            "position": 22,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 30,
            "movement": 1
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 30,
            "movement": 29
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 54,
            "movement": 3
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 76,
            "movement": -12
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 120,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 121,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 158,
            "movement": -11
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 162,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 162,
            "movement": -16
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 171,
            "movement": -69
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
            "movement": 0
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 35,
            "movement": -3
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 45,
            "movement": -9
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 48,
            "movement": -23
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 52,
            "movement": 7
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 56,
            "movement": -10
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 74,
            "movement": -23
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 83,
            "movement": 4
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 85,
            "movement": 1
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 128,
            "movement": 1
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 152,
            "movement": -17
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
            "position": 19,
            "movement": 2
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 28,
            "movement": 7
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 28,
            "movement": 1
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 37,
            "movement": 9
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 47,
            "movement": -9
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 62,
            "movement": 9
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 82,
            "movement": -40
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 107,
            "movement": -5
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 122,
            "movement": 3
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 150,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 199,
            "movement": -57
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
            "position": 41,
            "movement": -1
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 66,
            "movement": -7
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 70,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 75,
            "movement": 38
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 96,
            "movement": 3
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 117,
            "movement": 11
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 120,
            "movement": 75
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 121,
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
            "position": 193,
            "movement": 1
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
            "movement": 1
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 54,
            "movement": null,
            "status": "new"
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
            "position": 93,
            "movement": 7
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 114,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 187,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 191,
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
            "position": 32,
            "movement": 1
          }
        ]
      }
    ],
    "kind": "album"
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
            "position": 71,
            "movement": 1
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 76,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 84,
            "movement": 6
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 95,
            "movement": 3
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
            "position": 75,
            "movement": 6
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
            "position": 175,
            "movement": -137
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
            "movement": 12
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
            "position": 106,
            "movement": -37
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 131,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 146,
            "movement": -64
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 148,
            "movement": 10
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 150,
            "movement": -30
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
            "position": 191,
            "movement": -7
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
            "position": 84,
            "movement": -13
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 86,
            "movement": 12
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 116,
            "movement": -18
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 131,
            "movement": -38
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 179,
            "movement": -38
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 186,
            "movement": -34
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
            "position": 31,
            "movement": 0
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 31,
            "movement": 1
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 68,
            "movement": -1
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 75,
            "movement": -3
          }
        ]
      },
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SR",
            "name": "Suriname",
            "position": 29,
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
            "country": "LR",
            "name": "Liberia",
            "position": 71,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 114,
            "movement": -5
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 141,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 145,
            "movement": -2
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 176,
            "movement": null,
            "status": "new"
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
            "position": 74,
            "movement": 4
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 99,
            "movement": 24
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 170,
            "movement": -58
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
    "title": "Dem Dey",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "LR",
            "name": "Liberia",
            "position": 114,
            "movement": 66
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 123,
            "movement": 1
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 184,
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
            "position": 78,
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
            "position": 47,
            "movement": 0
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 47,
            "movement": 3
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 72,
            "movement": 0
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 138,
            "movement": -21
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
            "position": 88,
            "movement": 12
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
    "title": "Real Life",
    "platforms": [
      {
        "platform": "Spotify",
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
    "title": "Alone",
    "platforms": [
      {
        "platform": "Spotify",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 198,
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
            "position": 150,
            "movement": -3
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
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 2,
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
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "GM",
            "name": "Gambia",
            "position": 72,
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
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 44,
            "movement": -15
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
            "position": 107,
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
            "position": 130,
            "movement": 3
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
    "title": "Higher",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 70,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "On Form",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 80,
            "movement": null,
            "status": "new"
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
            "country": "HR",
            "name": "Croatia",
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
    "title": "Be Honest",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 133,
            "movement": 8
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
            "position": 61,
            "movement": 0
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
            "position": 185,
            "movement": -5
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
            "position": 198,
            "movement": -12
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
            "position": 198,
            "movement": -137
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Loved By You",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 159,
            "movement": -138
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
            "position": 172,
            "movement": -8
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
            "position": 199,
            "movement": -8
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
  