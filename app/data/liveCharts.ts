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
  export const liveChartsUpdated = "2026-12-01";
  /** The minute the snapshot was taken, so a reader can tell a 17:20 board
   *  from a fresh one — the job fires a few times a day, not on the hour. */
  export const liveChartsBuiltAt = "2026-12-01T02:14Z";
  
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
            "position": 25,
            "movement": -4
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 29,
            "movement": 3
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 31,
            "movement": 6
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 35,
            "movement": -9
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 39,
            "movement": 21
          },
          {
            "country": "TM",
            "name": "Turkmenistan",
            "position": 39,
            "movement": 4
          },
          {
            "country": "MV",
            "name": "Maldives",
            "position": 52,
            "movement": 12
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 60,
            "movement": -18
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 63,
            "movement": -12
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 63,
            "movement": -6
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 71,
            "movement": 10
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 73,
            "movement": -30
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 81,
            "movement": 17
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 81,
            "movement": -6
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 85,
            "movement": -26
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 89,
            "movement": -8
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 90,
            "movement": 3
          },
          {
            "country": "ES",
            "name": "Spain",
            "position": 93,
            "movement": -17
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 98,
            "movement": 8
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 104,
            "movement": -15
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 107,
            "movement": -48
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 113,
            "movement": -50
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 118,
            "movement": -48
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 123,
            "movement": -46
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 131,
            "movement": -24
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 135,
            "movement": -37
          },
          {
            "country": "FM",
            "name": "Micronesia",
            "position": 141,
            "movement": -79
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 142,
            "movement": -28
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 149,
            "movement": 2
          },
          {
            "country": "LK",
            "name": "Sri Lanka",
            "position": 154,
            "movement": 31
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 156,
            "movement": -111
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 157,
            "movement": -14
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 158,
            "movement": null,
            "status": "new"
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 158,
            "movement": 17
          },
          {
            "country": "FR",
            "name": "France",
            "position": 161,
            "movement": -41
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 166,
            "movement": -1
          },
          {
            "country": "FI",
            "name": "Finland",
            "position": 176,
            "movement": -44
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 190,
            "movement": -30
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
            "position": 14,
            "movement": -7
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 29,
            "movement": -9
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 32,
            "movement": -13
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 39,
            "movement": -1
          },
          {
            "country": "FR",
            "name": "France",
            "position": 47,
            "movement": -11
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 58,
            "movement": -13
          },
          {
            "country": "ES",
            "name": "Spain",
            "position": 64,
            "movement": -4
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 74,
            "movement": -10
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 85,
            "movement": -20
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 89,
            "movement": -30
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 92,
            "movement": -22
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 98,
            "movement": -31
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 107,
            "movement": -15
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 108,
            "movement": -53
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 109,
            "movement": -14
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 126,
            "movement": -45
          },
          {
            "country": "IT",
            "name": "Italy",
            "position": 129,
            "movement": -15
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 138,
            "movement": -24
          },
          {
            "country": "GB",
            "name": "United Kingdom",
            "position": 148,
            "movement": -28
          },
          {
            "country": "UY",
            "name": "Uruguay",
            "position": 154,
            "movement": -20
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 164,
            "movement": -40
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 172,
            "movement": -20
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 177,
            "movement": -24
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 191,
            "movement": -36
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
            "position": 53,
            "movement": 1
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 55,
            "movement": -3
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 73,
            "movement": 2
          },
          {
            "country": "RU",
            "name": "Russia",
            "position": 78,
            "movement": -1
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 85,
            "movement": -3
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 86,
            "movement": 0
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 93,
            "movement": -5
          },
          {
            "country": "HR",
            "name": "Croatia",
            "position": 104,
            "movement": 10
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 109,
            "movement": -8
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 124,
            "movement": 8
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 124,
            "movement": 18
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 125,
            "movement": -1
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 127,
            "movement": 1
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 128,
            "movement": 12
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 139,
            "movement": 0
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 140,
            "movement": 10
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 140,
            "movement": 7
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 151,
            "movement": 17
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 159,
            "movement": -11
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 162,
            "movement": 9
          },
          {
            "country": "BY",
            "name": "Belarus",
            "position": 163,
            "movement": 4
          },
          {
            "country": "IT",
            "name": "Italy",
            "position": 165,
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
            "position": 6,
            "movement": 7
          },
          {
            "country": "TR",
            "name": "Turkey",
            "position": 10,
            "movement": -5
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 16,
            "movement": -2
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 16,
            "movement": -3
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 18,
            "movement": -5
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 18,
            "movement": -2
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 21,
            "movement": 40
          },
          {
            "country": "CO",
            "name": "Colombia",
            "position": 22,
            "movement": -4
          },
          {
            "country": "FR",
            "name": "France",
            "position": 22,
            "movement": -1
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 27,
            "movement": null,
            "status": "new"
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 40,
            "movement": -18
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 46,
            "movement": null,
            "status": "new"
          },
          {
            "country": "IT",
            "name": "Italy",
            "position": 49,
            "movement": -16
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 53,
            "movement": -32
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 55,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GT",
            "name": "Guatemala",
            "position": 60,
            "movement": -8
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 65,
            "movement": -44
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 66,
            "movement": 0
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 68,
            "movement": -17
          },
          {
            "country": "HR",
            "name": "Croatia",
            "position": 74,
            "movement": -8
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 76,
            "movement": -51
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 80,
            "movement": -29
          },
          {
            "country": "PY",
            "name": "Paraguay",
            "position": 98,
            "movement": -57
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NO",
            "name": "Norway",
            "position": 5,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 5,
            "movement": 7
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 21,
            "movement": 9
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 32,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 47,
            "movement": 0
          },
          {
            "country": "BN",
            "name": "Brunei Darussalam",
            "position": 54,
            "movement": -22
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 56,
            "movement": -16
          },
          {
            "country": "FR",
            "name": "France",
            "position": 69,
            "movement": 80
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 71,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 90,
            "movement": -37
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 100,
            "movement": -31
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 109,
            "movement": -50
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 114,
            "movement": -63
          },
          {
            "country": "IT",
            "name": "Italy",
            "position": 119,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 129,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MX",
            "name": "Mexico",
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
    "title": "Love, Damini",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "ML",
            "name": "Mali",
            "position": 17,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 34,
            "movement": 50
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 36,
            "movement": 7
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 43,
            "movement": 1
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 49,
            "movement": 30
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 59,
            "movement": 138
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 64,
            "movement": 0
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 80,
            "movement": -16
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 82,
            "movement": 62
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 100,
            "movement": -1
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 105,
            "movement": 33
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 110,
            "movement": -36
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 114,
            "movement": -40
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 122,
            "movement": 15
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 123,
            "movement": -21
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 134,
            "movement": -7
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 137,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SR",
            "name": "Suriname",
            "position": 137,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 137,
            "movement": null,
            "status": "new"
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 166,
            "movement": -24
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 183,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 183,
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
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 56,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 64,
            "movement": 3
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 67,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 86,
            "movement": -5
          },
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 90,
            "movement": 83
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 109,
            "movement": 43
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 112,
            "movement": 58
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 123,
            "movement": 72
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 158,
            "movement": 26
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 159,
            "movement": -45
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 173,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 174,
            "movement": 1
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 188,
            "movement": -10
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 197,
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
            "position": 3,
            "movement": 0
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 57,
            "movement": 0
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 61,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 140,
            "movement": -105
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
            "position": 118,
            "movement": 6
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
            "country": "NG",
            "name": "Nigeria",
            "position": 39,
            "movement": 2
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 59,
            "movement": 7
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 62,
            "movement": -6
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 69,
            "movement": 25
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 70,
            "movement": 8
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 90,
            "movement": -14
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 95,
            "movement": 52
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 103,
            "movement": 3
          },
          {
            "country": "MV",
            "name": "Maldives",
            "position": 107,
            "movement": -32
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 112,
            "movement": -28
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 143,
            "movement": 26
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 156,
            "movement": -67
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 175,
            "movement": -99
          },
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 193,
            "movement": 2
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
            "movement": -2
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
            "position": 60,
            "movement": 1
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 63,
            "movement": 2
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 150,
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
            "position": 29,
            "movement": -1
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
            "position": 55,
            "movement": 6
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 71,
            "movement": -15
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 84,
            "movement": 3
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 113,
            "movement": 5
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 140,
            "movement": 17
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 143,
            "movement": -129
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 162,
            "movement": -12
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 181,
            "movement": -35
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 187,
            "movement": -12
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 191,
            "movement": 0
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
            "country": "UG",
            "name": "Uganda",
            "position": 87,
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
            "movement": 0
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
            "movement": -1
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 42,
            "movement": -9
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 44,
            "movement": 0
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 48,
            "movement": 20
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 69,
            "movement": 22
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 96,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 101,
            "movement": 10
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 119,
            "movement": -20
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 127,
            "movement": -20
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 128,
            "movement": -18
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 175,
            "movement": -26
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
            "position": 29,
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
            "country": "DM",
            "name": "Dominica",
            "position": 25,
            "movement": 1
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 25,
            "movement": 0
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 27,
            "movement": -8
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
            "position": 64,
            "movement": 17
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 86,
            "movement": -1
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 199,
            "movement": -10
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
            "position": 40,
            "movement": -15
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 125,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 145,
            "movement": -51
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 192,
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
            "position": 139,
            "movement": 5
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
            "position": 13,
            "movement": 0
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 50,
            "movement": 23
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 50,
            "movement": 8
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 53,
            "movement": 10
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 65,
            "movement": 2
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 86,
            "movement": 34
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 117,
            "movement": -34
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 131,
            "movement": 5
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 161,
            "movement": 33
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 190,
            "movement": -101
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
            "movement": -2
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
            "position": 11,
            "movement": -2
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
            "position": 32,
            "movement": 1
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 40,
            "movement": -1
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 54,
            "movement": 20
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 59,
            "movement": 0
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 138,
            "movement": 20
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 141,
            "movement": 20
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 148,
            "movement": 8
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 159,
            "movement": -107
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 176,
            "movement": 14
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 181,
            "movement": 3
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
            "movement": 0
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 53,
            "movement": 8
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 103,
            "movement": 29
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 106,
            "movement": 8
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 110,
            "movement": -78
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 137,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 157,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 163,
            "movement": -36
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 170,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 181,
            "movement": -49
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
            "position": 20,
            "movement": 1
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 36,
            "movement": 3
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 41,
            "movement": 16
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 43,
            "movement": 0
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 48,
            "movement": -6
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 88,
            "movement": -27
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 111,
            "movement": -4
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 113,
            "movement": 44
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 133,
            "movement": 46
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 179,
            "movement": 15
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
            "position": 31,
            "movement": 0
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 73,
            "movement": -1
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 76,
            "movement": -8
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 83,
            "movement": -18
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 113,
            "movement": 0
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 134,
            "movement": -9
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 184,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 191,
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
            "position": 161,
            "movement": 4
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
            "position": 57,
            "movement": 27
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 98,
            "movement": 30
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 127,
            "movement": 26
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 131,
            "movement": 38
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 151,
            "movement": 10
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 155,
            "movement": -52
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 162,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 184,
            "movement": -22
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
            "position": 179,
            "movement": 6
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
            "position": 60,
            "movement": -1
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 67,
            "movement": -17
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 69,
            "movement": 53
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 72,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BN",
            "name": "Brunei Darussalam",
            "position": 85,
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
            "position": 42,
            "movement": 1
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
            "position": 137,
            "movement": -111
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
            "position": 105,
            "movement": -15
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
            "country": "SZ",
            "name": "Eswatini",
            "position": 94,
            "movement": 5
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 97,
            "movement": -23
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 105,
            "movement": 11
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 110,
            "movement": -19
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 154,
            "movement": 34
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 157,
            "movement": 3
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
            "position": 79,
            "movement": -27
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
            "position": 32,
            "movement": -2
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 84,
            "movement": 7
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 127,
            "movement": 11
          },
          {
            "country": "SR",
            "name": "Suriname",
            "position": 168,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 170,
            "movement": -87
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
    "title": "It's Plenty",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 25,
            "movement": -8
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
            "position": 56,
            "movement": 9
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 80,
            "movement": -1
          }
        ]
      },
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 77,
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
            "position": 193,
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
            "country": "NG",
            "name": "Nigeria",
            "position": 180,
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
            "position": 93,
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
    "title": "For My Hand",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "GH",
            "name": "Ghana",
            "position": 34,
            "movement": -23
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 41,
            "movement": -8
          },
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 44,
            "movement": -11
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
            "position": 67,
            "movement": 4
          },
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 114,
            "movement": 25
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 169,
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
    "title": "Gbona",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 47,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 131,
            "movement": -21
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 136,
            "movement": 3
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
            "position": 165,
            "movement": -6
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "EE",
            "name": "Estonia",
            "position": 84,
            "movement": -44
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
            "position": 133,
            "movement": -1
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
    "title": "WE PRAY",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BN",
            "name": "Brunei Darussalam",
            "position": 62,
            "movement": -22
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
            "position": 130,
            "movement": 48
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
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 110,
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
            "position": 151,
            "movement": 20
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
    "title": "Dangote",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 7,
            "movement": 16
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
            "position": 117,
            "movement": 4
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
    "title": "Laho II",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 158,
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
            "country": "UG",
            "name": "Uganda",
            "position": 170,
            "movement": -29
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
            "position": 131,
            "movement": 43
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
    "title": "Anybody",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 139,
            "movement": -105
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Sungba",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SR",
            "name": "Suriname",
            "position": 168,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song"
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
            "position": 181,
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
  