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
  export const liveChartsUpdated = "2026-12-17";
  /** The minute the snapshot was taken, so a reader can tell a 17:20 board
   *  from a fresh one — the job fires a few times a day, not on the hour. */
  export const liveChartsBuiltAt = "2026-12-17T05:58Z";
  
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
            "country": "MV",
            "name": "Maldives",
            "position": 7,
            "movement": 59
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 10,
            "movement": -6
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 12,
            "movement": -1
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 13,
            "movement": -1
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 14,
            "movement": 0
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 15,
            "movement": 7
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 15,
            "movement": -6
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 15,
            "movement": -4
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 15,
            "movement": 14
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 19,
            "movement": 4
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 20,
            "movement": 20
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 24,
            "movement": 0
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 24,
            "movement": -2
          },
          {
            "country": "BT",
            "name": "Bhutan",
            "position": 31,
            "movement": -19
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 31,
            "movement": 1
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 33,
            "movement": 6
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 36,
            "movement": 3
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 36,
            "movement": 2
          },
          {
            "country": "TM",
            "name": "Turkmenistan",
            "position": 36,
            "movement": -16
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 37,
            "movement": 1
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 38,
            "movement": 1
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 38,
            "movement": 32
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 39,
            "movement": 8
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 39,
            "movement": -14
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 39,
            "movement": 7
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 41,
            "movement": 5
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 42,
            "movement": 33
          },
          {
            "country": "DZ",
            "name": "Algeria",
            "position": 43,
            "movement": 14
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 43,
            "movement": 2
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 43,
            "movement": -9
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 43,
            "movement": 10
          },
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 43,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AZ",
            "name": "Azerbaijan",
            "position": 44,
            "movement": -4
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 44,
            "movement": -13
          },
          {
            "country": "JO",
            "name": "Jordan",
            "position": 45,
            "movement": -12
          },
          {
            "country": "MN",
            "name": "Mongolia",
            "position": 45,
            "movement": -9
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 48,
            "movement": 12
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 50,
            "movement": -1
          },
          {
            "country": "NP",
            "name": "Nepal",
            "position": 51,
            "movement": 49
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 52,
            "movement": -9
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 53,
            "movement": -11
          },
          {
            "country": "LB",
            "name": "Lebanon",
            "position": 55,
            "movement": 77
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 56,
            "movement": -38
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 58,
            "movement": -1
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 61,
            "movement": -19
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 61,
            "movement": 1
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 63,
            "movement": -5
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 63,
            "movement": 1
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 67,
            "movement": 0
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 71,
            "movement": -15
          },
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 72,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 73,
            "movement": -23
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 74,
            "movement": -13
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 84,
            "movement": 8
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 84,
            "movement": -8
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 85,
            "movement": -3
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 86,
            "movement": -42
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 87,
            "movement": -1
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 89,
            "movement": 2
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 90,
            "movement": -14
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 90,
            "movement": -10
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 90,
            "movement": -2
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 97,
            "movement": 17
          },
          {
            "country": "FI",
            "name": "Finland",
            "position": 108,
            "movement": 6
          },
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 109,
            "movement": -29
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 110,
            "movement": 7
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 113,
            "movement": -54
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 120,
            "movement": 4
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 122,
            "movement": -5
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 124,
            "movement": 33
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 133,
            "movement": -4
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 134,
            "movement": -101
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 135,
            "movement": 8
          },
          {
            "country": "LK",
            "name": "Sri Lanka",
            "position": 135,
            "movement": 62
          },
          {
            "country": "MK",
            "name": "North Macedonia",
            "position": 140,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 145,
            "movement": 44
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 150,
            "movement": -20
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 153,
            "movement": -39
          },
          {
            "country": "LA",
            "name": "Laos",
            "position": 156,
            "movement": -32
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 168,
            "movement": 7
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 168,
            "movement": 8
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 171,
            "movement": -44
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 177,
            "movement": -76
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 185,
            "movement": -6
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 189,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 191,
            "movement": -11
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 191,
            "movement": 9
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 198,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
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
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 35,
            "movement": 1
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 44,
            "movement": -1
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 54,
            "movement": -14
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 58,
            "movement": 4
          },
          {
            "country": "GB",
            "name": "United Kingdom",
            "position": 59,
            "movement": -2
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 73,
            "movement": 0
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 74,
            "movement": 6
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 80,
            "movement": -8
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 83,
            "movement": 6
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 92,
            "movement": -7
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 96,
            "movement": -8
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 107,
            "movement": -1
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 108,
            "movement": -2
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 109,
            "movement": 0
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 116,
            "movement": 21
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 121,
            "movement": -11
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 130,
            "movement": -5
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 135,
            "movement": -3
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 135,
            "movement": 2
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 142,
            "movement": -9
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 148,
            "movement": -11
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 151,
            "movement": -30
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 155,
            "movement": -5
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 172,
            "movement": -6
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
            "position": 51,
            "movement": -1
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 57,
            "movement": 1
          },
          {
            "country": "US",
            "name": "United States",
            "position": 58,
            "movement": -1
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 65,
            "movement": -3
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 69,
            "movement": -1
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 86,
            "movement": -6
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 92,
            "movement": 9
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 94,
            "movement": 1
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 101,
            "movement": -5
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 110,
            "movement": -2
          },
          {
            "country": "TH",
            "name": "Thailand",
            "position": 118,
            "movement": 11
          },
          {
            "country": "CN",
            "name": "China",
            "position": 136,
            "movement": -7
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 137,
            "movement": -11
          },
          {
            "country": "PH",
            "name": "Philippines",
            "position": 173,
            "movement": 18
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 184,
            "movement": 10
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 191,
            "movement": 0
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 1,
        "entries": [
          {
            "country": "AM",
            "name": "Armenia",
            "position": 1,
            "movement": 68
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 9,
            "movement": 108
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 10,
            "movement": 149
          },
          {
            "country": "IN",
            "name": "India",
            "position": 11,
            "movement": 1
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 17,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 23,
            "movement": -18
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 34,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 37,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 42,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AZ",
            "name": "Azerbaijan",
            "position": 53,
            "movement": -25
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 58,
            "movement": -23
          },
          {
            "country": "TR",
            "name": "Turkey",
            "position": 159,
            "movement": null,
            "status": "new"
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 200,
            "movement": -187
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
            "position": 41,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TN",
            "name": "Tunisia",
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
            "country": "BM",
            "name": "Bermuda",
            "position": 27,
            "movement": 40
          },
          {
            "country": "US",
            "name": "United States",
            "position": 30,
            "movement": 0
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 32,
            "movement": 7
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 35,
            "movement": 11
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 39,
            "movement": 13
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 41,
            "movement": 11
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 52,
            "movement": -1
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 64,
            "movement": 1
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 75,
            "movement": -17
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 82,
            "movement": -28
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 102,
            "movement": 43
          },
          {
            "country": "MK",
            "name": "North Macedonia",
            "position": 107,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 121,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 121,
            "movement": -11
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 122,
            "movement": null,
            "status": "new"
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 127,
            "movement": 23
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 129,
            "movement": -54
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 134,
            "movement": 8
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 145,
            "movement": 4
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 145,
            "movement": -83
          },
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 149,
            "movement": 29
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 149,
            "movement": 24
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 152,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 157,
            "movement": 13
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 161,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 179,
            "movement": -18
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 190,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AG",
            "name": "Antigua and Barbuda",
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
            "country": "NG",
            "name": "Nigeria",
            "position": 55,
            "movement": null,
            "status": "new"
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
            "country": "SL",
            "name": "Sierra Leone",
            "position": 81,
            "movement": 83
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 85,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 85,
            "movement": 15
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 116,
            "movement": 25
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 134,
            "movement": 38
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 147,
            "movement": -7
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 151,
            "movement": 12
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 152,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 158,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 173,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 196,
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
    "title": "Born in the Wild",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 91,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 93,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 123,
            "movement": 53
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 127,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 176,
            "movement": -80
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 182,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 184,
            "movement": -61
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 188,
            "movement": 5
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 197,
            "movement": -48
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
    "title": "Me & U",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 89,
            "movement": 31
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 148,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 180,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 182,
            "movement": 6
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
            "position": 73,
            "movement": 22
          },
          {
            "country": "PH",
            "name": "Philippines",
            "position": 131,
            "movement": 23
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 172,
            "movement": -20
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 26,
            "movement": -5
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 71,
            "movement": -44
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
            "position": 179,
            "movement": -37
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
            "position": 6,
            "movement": 11
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 59,
            "movement": 27
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 87,
            "movement": 7
          },
          {
            "country": "US",
            "name": "United States",
            "position": 195,
            "movement": -7
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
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
            "country": "ZA",
            "name": "South Africa",
            "position": 77,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 154,
            "movement": -43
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
            "movement": -3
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
    "title": "Love Is A Kingdom",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 76,
            "movement": -66
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 162,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 169,
            "movement": 11
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 185,
            "movement": null,
            "status": "new"
          },
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 186,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 191,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 199,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TZ",
            "name": "Tanzania",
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
            "country": "IN",
            "name": "India",
            "position": 200,
            "movement": -98
          }
        ]
      }
    ],
    "kind": "album",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/584f40f4d2b62b611a7ab8561b656ff3/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "African Love Story",
    "platforms": [
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 15,
            "movement": 7
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 46,
            "movement": 11
          },
          {
            "country": "ZM",
            "name": "Zambia",
            "position": 54,
            "movement": 55
          }
        ]
      },
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 112,
            "movement": 87
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 158,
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
            "position": 97,
            "movement": 4
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-10",
    "cover": "https://cdn-images.dzcdn.net/images/cover/ce05cbc4b96c6856fa0954980a9ea9e5/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Essence",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "KE",
            "name": "Kenya",
            "position": 133,
            "movement": -21
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 188,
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
            "position": 7,
            "movement": 5
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 20,
            "movement": 8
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
    "title": "Free Mind",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 64,
            "movement": 76
          },
          {
            "country": "SR",
            "name": "Suriname",
            "position": 104,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 193,
            "movement": -33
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
            "position": 113,
            "movement": -13
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 129,
            "movement": -16
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 163,
            "movement": 21
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-09",
    "cover": "https://cdn-images.dzcdn.net/images/cover/3d1528266cd1263f06d630c1c73376d5/500x500-000000-80-0-0.jpg"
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
            "position": 61,
            "movement": -45
          },
          {
            "country": "LY",
            "name": "Libya",
            "position": 77,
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
    "title": "Gangsta",
    "platforms": [
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 5,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-17",
    "cover": "https://cdn-images.dzcdn.net/images/cover/aeeee8ad4c59f8b6440d19006f0f06e7/500x500-000000-80-0-0.jpg"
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
            "position": 137,
            "movement": 3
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
            "position": 113,
            "movement": 15
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/ea8f80f2edb20885ac8aed8751716794/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Found",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 197,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-17",
    "cover": "https://cdn-images.dzcdn.net/images/cover/b3aea8ba7c55e2eafd6672ff29668bdb/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Burning",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 187,
            "movement": -163
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-15",
    "cover": "https://cdn-images.dzcdn.net/images/cover/aeeee8ad4c59f8b6440d19006f0f06e7/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "If Orange Was A Place",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "GM",
            "name": "Gambia",
            "position": 108,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "album",
    "firstSeen": "2026-12-17",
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
            "position": 82,
            "movement": 2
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
  