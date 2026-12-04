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
  export const liveChartsUpdated = "2026-12-04";
  /** The minute the snapshot was taken, so a reader can tell a 17:20 board
   *  from a fresh one — the job fires a few times a day, not on the hour. */
  export const liveChartsBuiltAt = "2026-12-04T07:59Z";
  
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
            "position": 13,
            "movement": 19
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 26,
            "movement": -1
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 28,
            "movement": -1
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 29,
            "movement": -13
          },
          {
            "country": "MV",
            "name": "Maldives",
            "position": 34,
            "movement": 45
          },
          {
            "country": "DZ",
            "name": "Algeria",
            "position": 41,
            "movement": 19
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 44,
            "movement": -1
          },
          {
            "country": "TM",
            "name": "Turkmenistan",
            "position": 48,
            "movement": -11
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 49,
            "movement": -17
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 52,
            "movement": 10
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 55,
            "movement": 129
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 58,
            "movement": 4
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 60,
            "movement": 2
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 62,
            "movement": 0
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 64,
            "movement": -7
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 65,
            "movement": -14
          },
          {
            "country": "BY",
            "name": "Belarus",
            "position": 66,
            "movement": -42
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 70,
            "movement": 105
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 71,
            "movement": 1
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 72,
            "movement": -9
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 86,
            "movement": -20
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 88,
            "movement": 38
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 90,
            "movement": 10
          },
          {
            "country": "YE",
            "name": "Yemen",
            "position": 92,
            "movement": 47
          },
          {
            "country": "BT",
            "name": "Bhutan",
            "position": 101,
            "movement": -29
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 101,
            "movement": 9
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 103,
            "movement": -5
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 106,
            "movement": -2
          },
          {
            "country": "ES",
            "name": "Spain",
            "position": 110,
            "movement": -7
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 114,
            "movement": 3
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 115,
            "movement": -18
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 118,
            "movement": -16
          },
          {
            "country": "FI",
            "name": "Finland",
            "position": 124,
            "movement": 13
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 125,
            "movement": 8
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 126,
            "movement": 5
          },
          {
            "country": "LK",
            "name": "Sri Lanka",
            "position": 150,
            "movement": -37
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 151,
            "movement": -3
          },
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 155,
            "movement": null,
            "status": "new"
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 156,
            "movement": 9
          },
          {
            "country": "FR",
            "name": "France",
            "position": 164,
            "movement": -22
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 170,
            "movement": -41
          },
          {
            "country": "IS",
            "name": "Iceland",
            "position": 174,
            "movement": 9
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 194,
            "movement": -14
          },
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 197,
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
            "country": "ES",
            "name": "Spain",
            "position": 9,
            "movement": 6
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 13,
            "movement": 16
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 16,
            "movement": 11
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 16,
            "movement": 4
          },
          {
            "country": "TR",
            "name": "Turkey",
            "position": 16,
            "movement": -3
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 20,
            "movement": 10
          },
          {
            "country": "FR",
            "name": "France",
            "position": 23,
            "movement": 3
          },
          {
            "country": "CO",
            "name": "Colombia",
            "position": 25,
            "movement": 6
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 27,
            "movement": 11
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 27,
            "movement": 27
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 29,
            "movement": 2
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 33,
            "movement": 17
          },
          {
            "country": "TN",
            "name": "Tunisia",
            "position": 35,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 39,
            "movement": 0
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 40,
            "movement": 59
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 47,
            "movement": -16
          },
          {
            "country": "GT",
            "name": "Guatemala",
            "position": 48,
            "movement": -9
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 50,
            "movement": null,
            "status": "new"
          },
          {
            "country": "IT",
            "name": "Italy",
            "position": 59,
            "movement": null,
            "status": "new"
          },
          {
            "country": "HR",
            "name": "Croatia",
            "position": 60,
            "movement": -17
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 64,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 68,
            "movement": 31
          },
          {
            "country": "PH",
            "name": "Philippines",
            "position": 70,
            "movement": -58
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 82,
            "movement": -39
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 95,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TH",
            "name": "Thailand",
            "position": 95,
            "movement": -46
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
            "position": 52,
            "movement": -2
          },
          {
            "country": "RU",
            "name": "Russia",
            "position": 70,
            "movement": 2
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 74,
            "movement": 6
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 83,
            "movement": -3
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 84,
            "movement": -12
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 101,
            "movement": -6
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 105,
            "movement": -9
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 109,
            "movement": -16
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 110,
            "movement": 4
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 111,
            "movement": 4
          },
          {
            "country": "HR",
            "name": "Croatia",
            "position": 119,
            "movement": -12
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 119,
            "movement": -7
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 128,
            "movement": 0
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 135,
            "movement": -3
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 136,
            "movement": 3
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 142,
            "movement": -5
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 142,
            "movement": 1
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 153,
            "movement": -12
          },
          {
            "country": "IT",
            "name": "Italy",
            "position": 159,
            "movement": -4
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 160,
            "movement": 12
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 166,
            "movement": -20
          },
          {
            "country": "BY",
            "name": "Belarus",
            "position": 174,
            "movement": -15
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
            "position": 15,
            "movement": 3
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 21,
            "movement": 7
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 29,
            "movement": 2
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 49,
            "movement": 9
          },
          {
            "country": "FR",
            "name": "France",
            "position": 53,
            "movement": 9
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 64,
            "movement": 8
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 65,
            "movement": 7
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 66,
            "movement": 31
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 79,
            "movement": 10
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 85,
            "movement": 12
          },
          {
            "country": "ES",
            "name": "Spain",
            "position": 93,
            "movement": -1
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 104,
            "movement": 10
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 109,
            "movement": -14
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 119,
            "movement": -22
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 127,
            "movement": -12
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 165,
            "movement": 14
          },
          {
            "country": "UY",
            "name": "Uruguay",
            "position": 171,
            "movement": 8
          },
          {
            "country": "IT",
            "name": "Italy",
            "position": 176,
            "movement": 6
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 177,
            "movement": null,
            "status": "new"
          },
          {
            "country": "IE",
            "name": "Ireland",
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
            "country": "NL",
            "name": "Netherlands",
            "position": 12,
            "movement": 1
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 18,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 62,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 72,
            "movement": -10
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 77,
            "movement": 10
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 93,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BN",
            "name": "Brunei Darussalam",
            "position": 97,
            "movement": -12
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 99,
            "movement": -23
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 117,
            "movement": 28
          },
          {
            "country": "IN",
            "name": "India",
            "position": 153,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 157,
            "movement": -39
          },
          {
            "country": "VN",
            "name": "Vietnam",
            "position": 168,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ES",
            "name": "Spain",
            "position": 182,
            "movement": -160
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 189,
            "movement": -47
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 197,
            "movement": -74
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
            "position": 15,
            "movement": 63
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 39,
            "movement": -2
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 50,
            "movement": 18
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 70,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 84,
            "movement": 0
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 86,
            "movement": 18
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 96,
            "movement": -20
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 104,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 106,
            "movement": -30
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 107,
            "movement": -30
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 125,
            "movement": -29
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 134,
            "movement": 38
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 142,
            "movement": -34
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 163,
            "movement": -1
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 199,
            "movement": -79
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
            "position": 45,
            "movement": 2
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 56,
            "movement": 1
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
            "position": 167,
            "movement": -4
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
    "title": "Love, Damini",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 43,
            "movement": 1
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 50,
            "movement": 81
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 66,
            "movement": 18
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 70,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 73,
            "movement": -11
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 87,
            "movement": 104
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 98,
            "movement": 66
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 101,
            "movement": 53
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 109,
            "movement": 56
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 123,
            "movement": -3
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 125,
            "movement": 32
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 138,
            "movement": 42
          },
          {
            "country": "AG",
            "name": "Antigua and Barbuda",
            "position": 152,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 166,
            "movement": -37
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 178,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 181,
            "movement": -74
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 195,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 200,
            "movement": -70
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
            "country": "NG",
            "name": "Nigeria",
            "position": 59,
            "movement": 2
          },
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 88,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 94,
            "movement": 83
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 104,
            "movement": 5
          },
          {
            "country": "SR",
            "name": "Suriname",
            "position": 120,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 125,
            "movement": 33
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 141,
            "movement": 7
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 143,
            "movement": 37
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 156,
            "movement": 4
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 179,
            "movement": -67
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 179,
            "movement": -14
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 192,
            "movement": null,
            "status": "new"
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
            "country": "MZ",
            "name": "Mozambique",
            "position": 3,
            "movement": null,
            "status": "new"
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
            "position": 56,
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
            "position": 130,
            "movement": 2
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
            "country": "KE",
            "name": "Kenya",
            "position": 54,
            "movement": -7
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 79,
            "movement": 45
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 107,
            "movement": -3
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 110,
            "movement": -17
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 126,
            "movement": 5
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 144,
            "movement": 0
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 148,
            "movement": -115
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 157,
            "movement": 14
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 174,
            "movement": null,
            "status": "new"
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 182,
            "movement": -51
          },
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 182,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 185,
            "movement": -16
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 193,
            "movement": -44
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
            "position": 72,
            "movement": 6
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 196,
            "movement": -147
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
            "position": 15,
            "movement": -1
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 20,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 38,
            "movement": -11
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 39,
            "movement": 3
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 57,
            "movement": -30
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 81,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 87,
            "movement": -5
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 108,
            "movement": 25
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 113,
            "movement": 14
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 116,
            "movement": -24
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 174,
            "movement": -37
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
            "position": 14,
            "movement": 7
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
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 62,
            "movement": 21
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 94,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 100,
            "movement": -15
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 120,
            "movement": -17
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 139,
            "movement": -9
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 143,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 152,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 164,
            "movement": null,
            "status": "new"
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 172,
            "movement": 26
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 180,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 185,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 198,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 199,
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
            "position": 181,
            "movement": -5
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
            "position": 15,
            "movement": -2
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 47,
            "movement": 20
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 54,
            "movement": -5
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 68,
            "movement": -2
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 91,
            "movement": 4
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 97,
            "movement": -15
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 106,
            "movement": -24
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 109,
            "movement": -10
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 110,
            "movement": -19
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 164,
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
            "position": 34,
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
            "position": 50,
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
            "position": 25,
            "movement": -8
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
            "movement": -4
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 23,
            "movement": -1
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 35,
            "movement": 0
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 37,
            "movement": -4
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 71,
            "movement": 6
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 74,
            "movement": -7
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 200,
            "movement": -5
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
            "position": 4,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 99,
            "movement": -35
          },
          {
            "country": "MV",
            "name": "Maldives",
            "position": 163,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CV",
            "name": "Cape Verde",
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
            "position": 135,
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
            "country": "LR",
            "name": "Liberia",
            "position": 16,
            "movement": 35
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 24,
            "movement": 1
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 27,
            "movement": -1
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 46,
            "movement": 16
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 60,
            "movement": 124
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 61,
            "movement": -9
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 89,
            "movement": 23
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 89,
            "movement": 34
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 128,
            "movement": 14
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 140,
            "movement": 8
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 141,
            "movement": -9
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 199,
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
            "country": "NG",
            "name": "Nigeria",
            "position": 21,
            "movement": -1
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 32,
            "movement": -8
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 36,
            "movement": 29
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 43,
            "movement": 8
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 53,
            "movement": 5
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 74,
            "movement": -5
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 96,
            "movement": 10
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 132,
            "movement": 4
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 139,
            "movement": -51
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 186,
            "movement": -23
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 187,
            "movement": null,
            "status": "new"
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
            "country": "LR",
            "name": "Liberia",
            "position": 28,
            "movement": 6
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 31,
            "movement": -1
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 48,
            "movement": 5
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 69,
            "movement": 110
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 111,
            "movement": 1
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 112,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 116,
            "movement": 13
          },
          {
            "country": "SR",
            "name": "Suriname",
            "position": 127,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 131,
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
            "position": 154,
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
    "title": "No Sign Of Weakness",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 29,
            "movement": 1
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 48,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 75,
            "movement": 43
          },
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 76,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 79,
            "movement": 0
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 116,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 130,
            "movement": 1
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 148,
            "movement": 31
          },
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 168,
            "movement": 1
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 199,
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
            "position": 33,
            "movement": 0
          }
        ]
      }
    ],
    "kind": "album"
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
            "position": 22,
            "movement": 17
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 27,
            "movement": 0
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 43,
            "movement": 0
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 87,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 92,
            "movement": 32
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 112,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 161,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 180,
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
            "position": 28,
            "movement": 4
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
            "country": "BF",
            "name": "Burkina Faso",
            "position": 46,
            "movement": 28
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 58,
            "movement": 1
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 66,
            "movement": 24
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 98,
            "movement": -36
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
            "position": 54,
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
            "position": 164,
            "movement": -14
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
            "position": 85,
            "movement": 4
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 94,
            "movement": 24
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 101,
            "movement": 35
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 126,
            "movement": -9
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 187,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 195,
            "movement": -69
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
            "position": 35,
            "movement": 3
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 51,
            "movement": -4
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 72,
            "movement": 1
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 84,
            "movement": -14
          }
        ]
      },
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 92,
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
            "position": 67,
            "movement": 5
          },
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 92,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 191,
            "movement": -25
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 194,
            "movement": -66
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
    "title": "Location",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 36,
            "movement": -18
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 105,
            "movement": 18
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 135,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CV",
            "name": "Cape Verde",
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
            "position": 35,
            "movement": -4
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 63,
            "movement": -1
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 65,
            "movement": 6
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
            "position": 189,
            "movement": -9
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
            "position": 197,
            "movement": 0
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
    "title": "Gbona",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "KE",
            "name": "Kenya",
            "position": 130,
            "movement": -11
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 142,
            "movement": -10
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
            "position": 152,
            "movement": 7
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
            "position": 144,
            "movement": -8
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
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 149,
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
            "position": 69,
            "movement": -2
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
            "position": 198,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ES",
            "name": "Spain",
            "position": 199,
            "movement": -30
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
    "title": "Love",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 61,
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
            "position": 28,
            "movement": -12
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
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 115,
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
            "position": 116,
            "movement": -1
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "City Boys",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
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
    "title": "Loved By You",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 27,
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
            "country": "NG",
            "name": "Nigeria",
            "position": 158,
            "movement": 14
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
            "movement": 1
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
    "title": "Pree Me",
    "platforms": [
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "ZM",
            "name": "Zambia",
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
            "movement": -4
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
  