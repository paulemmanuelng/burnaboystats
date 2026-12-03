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
  export const liveChartsUpdated = "2026-12-03";
  /** The minute the snapshot was taken, so a reader can tell a 17:20 board
   *  from a fresh one — the job fires a few times a day, not on the hour. */
  export const liveChartsBuiltAt = "2026-12-03T07:30Z";
  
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
            "country": "LU",
            "name": "Luxembourg",
            "position": 16,
            "movement": 9
          },
          {
            "country": "BY",
            "name": "Belarus",
            "position": 24,
            "movement": 4
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 25,
            "movement": 1
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 27,
            "movement": 13
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 32,
            "movement": 41
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 32,
            "movement": -2
          },
          {
            "country": "TM",
            "name": "Turkmenistan",
            "position": 37,
            "movement": -16
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 43,
            "movement": 16
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 51,
            "movement": 47
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 57,
            "movement": 12
          },
          {
            "country": "DZ",
            "name": "Algeria",
            "position": 60,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 62,
            "movement": 19
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 62,
            "movement": 9
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 62,
            "movement": -1
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 62,
            "movement": 8
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 63,
            "movement": 15
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 66,
            "movement": 41
          },
          {
            "country": "BT",
            "name": "Bhutan",
            "position": 72,
            "movement": null,
            "status": "new"
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 72,
            "movement": 0
          },
          {
            "country": "MV",
            "name": "Maldives",
            "position": 79,
            "movement": 18
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 97,
            "movement": 4
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 98,
            "movement": 10
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 100,
            "movement": -17
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 102,
            "movement": 13
          },
          {
            "country": "ES",
            "name": "Spain",
            "position": 103,
            "movement": 3
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 104,
            "movement": -4
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 110,
            "movement": 77
          },
          {
            "country": "LK",
            "name": "Sri Lanka",
            "position": 113,
            "movement": 49
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 117,
            "movement": -4
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 126,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 129,
            "movement": -82
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 131,
            "movement": 5
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 133,
            "movement": 22
          },
          {
            "country": "FI",
            "name": "Finland",
            "position": 137,
            "movement": 16
          },
          {
            "country": "YE",
            "name": "Yemen",
            "position": 139,
            "movement": null,
            "status": "new"
          },
          {
            "country": "FR",
            "name": "France",
            "position": 142,
            "movement": 42
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 148,
            "movement": 18
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 165,
            "movement": -28
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 175,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 180,
            "movement": null,
            "status": "new"
          },
          {
            "country": "IS",
            "name": "Iceland",
            "position": 183,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 184,
            "movement": null,
            "status": "new"
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 184,
            "movement": -56
          }
        ]
      },
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "PH",
            "name": "Philippines",
            "position": 12,
            "movement": 67
          },
          {
            "country": "TR",
            "name": "Turkey",
            "position": 13,
            "movement": -4
          },
          {
            "country": "ES",
            "name": "Spain",
            "position": 15,
            "movement": 0
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 20,
            "movement": 5
          },
          {
            "country": "FR",
            "name": "France",
            "position": 26,
            "movement": 5
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 27,
            "movement": -7
          },
          {
            "country": "VE",
            "name": "Venezuela",
            "position": 27,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 29,
            "movement": -16
          },
          {
            "country": "PY",
            "name": "Paraguay",
            "position": 29,
            "movement": 31
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 30,
            "movement": -10
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 31,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 31,
            "movement": 25
          },
          {
            "country": "CO",
            "name": "Colombia",
            "position": 31,
            "movement": -17
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 31,
            "movement": -9
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 33,
            "movement": 12
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 38,
            "movement": -13
          },
          {
            "country": "GT",
            "name": "Guatemala",
            "position": 39,
            "movement": 27
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 39,
            "movement": 32
          },
          {
            "country": "HR",
            "name": "Croatia",
            "position": 43,
            "movement": 16
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 43,
            "movement": -5
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 47,
            "movement": -27
          },
          {
            "country": "TH",
            "name": "Thailand",
            "position": 49,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 50,
            "movement": null,
            "status": "new"
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 54,
            "movement": -22
          },
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 75,
            "movement": 14
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 77,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AR",
            "name": "Argentina",
            "position": 80,
            "movement": null,
            "status": "new"
          },
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 80,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 80,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 88,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 99,
            "movement": -28
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 99,
            "movement": -63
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
            "country": "UK",
            "name": "United Kingdom",
            "position": 48,
            "movement": -1
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 66,
            "movement": -4
          },
          {
            "country": "RU",
            "name": "Russia",
            "position": 72,
            "movement": 6
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 81,
            "movement": -6
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 82,
            "movement": 0
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 95,
            "movement": 4
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 96,
            "movement": 9
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 96,
            "movement": 2
          },
          {
            "country": "HR",
            "name": "Croatia",
            "position": 107,
            "movement": 4
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 109,
            "movement": 16
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 114,
            "movement": -2
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 118,
            "movement": -2
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 123,
            "movement": 4
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 131,
            "movement": -10
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 134,
            "movement": -9
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 138,
            "movement": -6
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 144,
            "movement": 5
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 146,
            "movement": -17
          },
          {
            "country": "IT",
            "name": "Italy",
            "position": 155,
            "movement": 13
          },
          {
            "country": "BY",
            "name": "Belarus",
            "position": 159,
            "movement": -8
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 162,
            "movement": 3
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 168,
            "movement": -9
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 190,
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
            "position": 18,
            "movement": 0
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 28,
            "movement": -7
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 31,
            "movement": -3
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 58,
            "movement": -5
          },
          {
            "country": "FR",
            "name": "France",
            "position": 62,
            "movement": -4
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 72,
            "movement": 1
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 72,
            "movement": -3
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 89,
            "movement": 3
          },
          {
            "country": "ES",
            "name": "Spain",
            "position": 92,
            "movement": -7
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 97,
            "movement": -16
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 97,
            "movement": -10
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 97,
            "movement": -17
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 109,
            "movement": -14
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 114,
            "movement": -8
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 115,
            "movement": -2
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 179,
            "movement": -13
          },
          {
            "country": "UY",
            "name": "Uruguay",
            "position": 179,
            "movement": -12
          },
          {
            "country": "IT",
            "name": "Italy",
            "position": 182,
            "movement": -11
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
            "position": 13,
            "movement": 14
          },
          {
            "country": "ES",
            "name": "Spain",
            "position": 22,
            "movement": 118
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 31,
            "movement": null,
            "status": "new"
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 47,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 62,
            "movement": -6
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 76,
            "movement": 14
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 79,
            "movement": -37
          },
          {
            "country": "BN",
            "name": "Brunei Darussalam",
            "position": 83,
            "movement": -13
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 87,
            "movement": 1
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 91,
            "movement": -56
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 98,
            "movement": -86
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 102,
            "movement": -69
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 111,
            "movement": -49
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 118,
            "movement": -52
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 120,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 123,
            "movement": -62
          },
          {
            "country": "AR",
            "name": "Argentina",
            "position": 160,
            "movement": -100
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
            "position": 37,
            "movement": -1
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 68,
            "movement": -23
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 76,
            "movement": 72
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 76,
            "movement": 30
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 77,
            "movement": 8
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 78,
            "movement": 92
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 84,
            "movement": -9
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 96,
            "movement": 39
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 104,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 108,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 120,
            "movement": 2
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 161,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 162,
            "movement": -12
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 172,
            "movement": 14
          },
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 196,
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
            "position": 47,
            "movement": 0
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 57,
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
            "movement": -1
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 163,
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
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 59,
            "movement": -22
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 61,
            "movement": 2
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 83,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 109,
            "movement": 17
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 112,
            "movement": 21
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 126,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 148,
            "movement": -7
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 153,
            "movement": -58
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 158,
            "movement": -5
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 160,
            "movement": 17
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 165,
            "movement": -16
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 166,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 177,
            "movement": -49
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 180,
            "movement": -54
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 186,
            "movement": -90
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 194,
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
            "position": 30,
            "movement": -26
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 57,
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
            "position": 132,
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
            "country": "NG",
            "name": "Nigeria",
            "position": 44,
            "movement": -2
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 62,
            "movement": 1
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 84,
            "movement": 9
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 107,
            "movement": -34
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 118,
            "movement": 80
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 120,
            "movement": -12
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 129,
            "movement": -43
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 130,
            "movement": -24
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 131,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 140,
            "movement": 54
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 154,
            "movement": -69
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 157,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 164,
            "movement": 15
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 165,
            "movement": 0
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 179,
            "movement": -74
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 180,
            "movement": -59
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 191,
            "movement": -79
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
    "title": "On the Low",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 33,
            "movement": 18
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 47,
            "movement": 8
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 93,
            "movement": 5
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 104,
            "movement": 8
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 124,
            "movement": 48
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 131,
            "movement": 13
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 131,
            "movement": 54
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 144,
            "movement": -5
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 149,
            "movement": -69
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 169,
            "movement": 24
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 171,
            "movement": -10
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
            "movement": -26
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 45,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 77,
            "movement": 4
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
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 52,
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
            "position": 14,
            "movement": 0
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 27,
            "movement": -6
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 27,
            "movement": -4
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 42,
            "movement": -2
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 82,
            "movement": -2
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 92,
            "movement": -26
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 127,
            "movement": 43
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 133,
            "movement": -7
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 137,
            "movement": -22
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 173,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 193,
            "movement": 5
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 196,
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
            "movement": 0
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 49,
            "movement": 1
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 66,
            "movement": 10
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 67,
            "movement": -2
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 82,
            "movement": 3
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 82,
            "movement": -18
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 91,
            "movement": 6
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 95,
            "movement": 83
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 99,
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
            "position": 33,
            "movement": -1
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
            "position": 17,
            "movement": -4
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
            "position": 87,
            "movement": null,
            "status": "new"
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
            "position": 25,
            "movement": 2
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 26,
            "movement": 1
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 51,
            "movement": 14
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 52,
            "movement": -18
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 62,
            "movement": -5
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 112,
            "movement": -5
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 123,
            "movement": -19
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 132,
            "movement": 49
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 142,
            "movement": 9
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 148,
            "movement": 9
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 172,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 184,
            "movement": null,
            "status": "new"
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
            "country": "SZ",
            "name": "Eswatini",
            "position": 21,
            "movement": 3
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 32,
            "movement": -4
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 35,
            "movement": 0
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 67,
            "movement": -3
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 76,
            "movement": 4
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 195,
            "movement": -9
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
            "position": 64,
            "movement": -22
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 173,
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
            "position": 146,
            "movement": -8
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
            "movement": 2
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 79,
            "movement": 20
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 82,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 114,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 118,
            "movement": -84
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 131,
            "movement": 6
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 156,
            "movement": -23
          },
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 169,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 177,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 179,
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
    "title": "20 10 20",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 20,
            "movement": 0
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 24,
            "movement": 22
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 51,
            "movement": 0
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 58,
            "movement": -22
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 65,
            "movement": -28
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 69,
            "movement": -18
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 88,
            "movement": 14
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 106,
            "movement": 6
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 136,
            "movement": -10
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 163,
            "movement": 31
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
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 83,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 85,
            "movement": 6
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 103,
            "movement": 1
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 130,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 140,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 180,
            "movement": 11
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 186,
            "movement": -6
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 190,
            "movement": null,
            "status": "new"
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 198,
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
            "position": 176,
            "movement": 13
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
            "position": 39,
            "movement": 148
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 43,
            "movement": 0
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 44,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 86,
            "movement": 113
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 124,
            "movement": -26
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 142,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 146,
            "movement": 1
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 183,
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
    "title": "Way Too Big",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 30,
            "movement": 1
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 34,
            "movement": 34
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 53,
            "movement": 10
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 112,
            "movement": 13
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 129,
            "movement": 27
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 134,
            "movement": -50
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 179,
            "movement": -41
          },
          {
            "country": "CM",
            "name": "Cameroon",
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
            "position": 154,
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
            "position": 59,
            "movement": 1
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 62,
            "movement": -5
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 74,
            "movement": -28
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 84,
            "movement": 8
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 174,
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
            "position": 40,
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
            "position": 150,
            "movement": -25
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
            "position": 89,
            "movement": 10
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 117,
            "movement": 2
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 118,
            "movement": -10
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 126,
            "movement": -33
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 136,
            "movement": -3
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
            "position": 180,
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
            "position": 197,
            "movement": -11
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
            "position": 169,
            "movement": -43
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
    "title": "It's Plenty",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 30,
            "movement": -4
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
            "position": 62,
            "movement": -8
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 70,
            "movement": 4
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
            "position": 38,
            "movement": -1
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 46,
            "movement": -4
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 70,
            "movement": -30
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 73,
            "movement": 0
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
            "position": 72,
            "movement": -6
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 128,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 166,
            "movement": 20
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
            "position": 18,
            "movement": null,
            "status": "new"
          },
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 119,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GM",
            "name": "Gambia",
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
    "title": "WE PRAY",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BN",
            "name": "Brunei Darussalam",
            "position": 91,
            "movement": -13
          },
          {
            "country": "AR",
            "name": "Argentina",
            "position": 180,
            "movement": -91
          }
        ]
      },
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "ES",
            "name": "Spain",
            "position": 144,
            "movement": -36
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
    "title": "My Oasis",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 16,
            "movement": null,
            "status": "new"
          },
          {
            "country": "FM",
            "name": "Micronesia",
            "position": 114,
            "movement": -73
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
            "position": 119,
            "movement": -3
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 132,
            "movement": 4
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
            "country": "NE",
            "name": "Niger",
            "position": 105,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 172,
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
            "position": 159,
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
            "position": 136,
            "movement": -5
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Apple Music Live: Burna Boy",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "AG",
            "name": "Antigua and Barbuda",
            "position": 73,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 188,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "album"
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
    "title": "Don't Let Me Drown",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 115,
            "movement": -1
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
            "position": 67,
            "movement": 0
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
            "movement": 0
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Donne-moi l'accord",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "GW",
            "name": "Guinea-Bissau",
            "position": 164,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Best of Burn Series, Vol. 1",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 169,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "album"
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
            "position": 164,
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
            "position": 189,
            "movement": -3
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
  