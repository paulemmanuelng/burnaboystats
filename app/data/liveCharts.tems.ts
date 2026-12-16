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
  export const liveChartsUpdated = "2026-12-16";
  /** The minute the snapshot was taken, so a reader can tell a 17:20 board
   *  from a fresh one — the job fires a few times a day, not on the hour. */
  export const liveChartsBuiltAt = "2026-12-16T08:39Z";
  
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
            "country": "OM",
            "name": "Oman",
            "position": 4,
            "movement": 0
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 11,
            "movement": 1
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 11,
            "movement": 1
          },
          {
            "country": "BT",
            "name": "Bhutan",
            "position": 12,
            "movement": 20
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 12,
            "movement": 4
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 14,
            "movement": 57
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 14,
            "movement": 3
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 18,
            "movement": 0
          },
          {
            "country": "TM",
            "name": "Turkmenistan",
            "position": 20,
            "movement": 43
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 22,
            "movement": 29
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
            "position": 23,
            "movement": 2
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 24,
            "movement": 1
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 25,
            "movement": 41
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 29,
            "movement": -8
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 31,
            "movement": 7
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 32,
            "movement": -1
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 33,
            "movement": 15
          },
          {
            "country": "JO",
            "name": "Jordan",
            "position": 33,
            "movement": 13
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 34,
            "movement": -2
          },
          {
            "country": "MN",
            "name": "Mongolia",
            "position": 36,
            "movement": 1
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 38,
            "movement": 13
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 38,
            "movement": -8
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 39,
            "movement": 16
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 39,
            "movement": 21
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 39,
            "movement": 34
          },
          {
            "country": "AZ",
            "name": "Azerbaijan",
            "position": 40,
            "movement": -1
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 40,
            "movement": 10
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 42,
            "movement": 0
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 42,
            "movement": 0
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 43,
            "movement": -8
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 44,
            "movement": 25
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 45,
            "movement": 20
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 46,
            "movement": 13
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 46,
            "movement": -3
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 47,
            "movement": -11
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 49,
            "movement": -7
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 50,
            "movement": 8
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 53,
            "movement": -9
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 55,
            "movement": 1
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 56,
            "movement": 7
          },
          {
            "country": "DZ",
            "name": "Algeria",
            "position": 57,
            "movement": -21
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 58,
            "movement": 9
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 59,
            "movement": -1
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 60,
            "movement": -15
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 60,
            "movement": 11
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 61,
            "movement": 19
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 62,
            "movement": -9
          },
          {
            "country": "MV",
            "name": "Maldives",
            "position": 66,
            "movement": -44
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 70,
            "movement": 22
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 72,
            "movement": 1
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 74,
            "movement": 1
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 75,
            "movement": -28
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 76,
            "movement": -14
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 76,
            "movement": 5
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 80,
            "movement": 0
          },
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 80,
            "movement": 20
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 82,
            "movement": 0
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 86,
            "movement": -15
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 88,
            "movement": 14
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 92,
            "movement": 8
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 97,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BN",
            "name": "Brunei Darussalam",
            "position": 98,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NP",
            "name": "Nepal",
            "position": 100,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 101,
            "movement": 86
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 102,
            "movement": 0
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 114,
            "movement": 16
          },
          {
            "country": "FI",
            "name": "Finland",
            "position": 114,
            "movement": 30
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 114,
            "movement": 14
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 117,
            "movement": 17
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 117,
            "movement": 3
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 117,
            "movement": -1
          },
          {
            "country": "LA",
            "name": "Laos",
            "position": 124,
            "movement": -53
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 127,
            "movement": -31
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 129,
            "movement": 3
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 130,
            "movement": 67
          },
          {
            "country": "LB",
            "name": "Lebanon",
            "position": 132,
            "movement": 28
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 143,
            "movement": 22
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 149,
            "movement": -100
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 157,
            "movement": -82
          },
          {
            "country": "SR",
            "name": "Suriname",
            "position": 158,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KH",
            "name": "Cambodia",
            "position": 175,
            "movement": null,
            "status": "new"
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 175,
            "movement": null,
            "status": "new"
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 176,
            "movement": 2
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 179,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 180,
            "movement": 3
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 181,
            "movement": 10
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 182,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AG",
            "name": "Antigua and Barbuda",
            "position": 188,
            "movement": -88
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 189,
            "movement": -81
          },
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 195,
            "movement": -29
          },
          {
            "country": "LK",
            "name": "Sri Lanka",
            "position": 197,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 198,
            "movement": 1
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 200,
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
            "position": 36,
            "movement": 4
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 40,
            "movement": 22
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 43,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GB",
            "name": "United Kingdom",
            "position": 57,
            "movement": 24
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 62,
            "movement": 34
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 72,
            "movement": 21
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 73,
            "movement": 11
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 74,
            "movement": 6
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 85,
            "movement": 13
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 88,
            "movement": 43
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 89,
            "movement": 19
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 106,
            "movement": 12
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 106,
            "movement": 28
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 109,
            "movement": 28
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 110,
            "movement": null,
            "status": "new"
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 121,
            "movement": 68
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 125,
            "movement": -17
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 132,
            "movement": 31
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 133,
            "movement": null,
            "status": "new"
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 137,
            "movement": 39
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 137,
            "movement": 2
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 137,
            "movement": 4
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 150,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 166,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MA",
            "name": "Morocco",
            "position": 185,
            "movement": 12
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
            "movement": 5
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
            "movement": -6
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
            "movement": 5
          },
          {
            "country": "CN",
            "name": "China",
            "position": 129,
            "movement": -13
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
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 3,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 10,
            "movement": null,
            "status": "new"
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 10,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 10,
            "movement": -9
          },
          {
            "country": "IN",
            "name": "India",
            "position": 15,
            "movement": -5
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 21,
            "movement": 13
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 31,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AZ",
            "name": "Azerbaijan",
            "position": 35,
            "movement": -19
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 36,
            "movement": -31
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 37,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 40,
            "movement": -25
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 65,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 75,
            "movement": -16
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 79,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NI",
            "name": "Nicaragua",
            "position": 93,
            "movement": -19
          }
        ]
      },
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 92,
            "movement": 0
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
            "movement": 6
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 39,
            "movement": -6
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 46,
            "movement": 48
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 51,
            "movement": -3
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 52,
            "movement": -11
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 52,
            "movement": 31
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 54,
            "movement": 5
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 58,
            "movement": 20
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 62,
            "movement": 14
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 65,
            "movement": -10
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 67,
            "movement": 59
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 75,
            "movement": 96
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 99,
            "movement": -6
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 109,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 110,
            "movement": 23
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 121,
            "movement": 51
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 133,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 139,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 142,
            "movement": -22
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 145,
            "movement": -2
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 149,
            "movement": 21
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 150,
            "movement": 16
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 161,
            "movement": 34
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 169,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 170,
            "movement": -130
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 173,
            "movement": 9
          },
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 178,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 178,
            "movement": 15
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
            "country": "UG",
            "name": "Uganda",
            "position": 100,
            "movement": -37
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 130,
            "movement": -7
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 140,
            "movement": -3
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 141,
            "movement": 14
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 150,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 157,
            "movement": null,
            "status": "new"
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 163,
            "movement": -41
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 164,
            "movement": -57
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 166,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 172,
            "movement": -22
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 194,
            "movement": 1
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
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
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 120,
            "movement": 53
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 158,
            "movement": null,
            "status": "new"
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 162,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 188,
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
            "movement": -46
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
            "position": 21,
            "movement": -9
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 39,
            "movement": -21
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
            "position": 142,
            "movement": null,
            "status": "new"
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
            "position": 17,
            "movement": 16
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 67,
            "movement": 10
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 94,
            "movement": 67
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 152,
            "movement": 40
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 153,
            "movement": -24
          },
          {
            "country": "US",
            "name": "United States",
            "position": 190,
            "movement": -8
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
            "position": 122,
            "movement": -20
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
    "title": "Born in the Wild",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BJ",
            "name": "Benin",
            "position": 96,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 123,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 136,
            "movement": -44
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 149,
            "movement": -55
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 176,
            "movement": -68
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 193,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 198,
            "movement": -28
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
            "country": "ZM",
            "name": "Zambia",
            "position": 54,
            "movement": 55
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 57,
            "movement": 0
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
            "position": 161,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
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
            "position": 101,
            "movement": 29
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-10",
    "cover": "https://cdn-images.dzcdn.net/images/cover/ce05cbc4b96c6856fa0954980a9ea9e5/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Free Mind",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 128,
            "movement": 37
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 140,
            "movement": 34
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 160,
            "movement": 21
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "PT",
            "name": "Portugal",
            "position": 22,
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
            "position": 100,
            "movement": 0
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/53e9db9663c87b34723c17bcf9c2a8e8/500x500-000000-80-0-0.jpg"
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
            "position": 8,
            "movement": 4
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 21,
            "movement": 7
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
            "position": 112,
            "movement": -41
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
    "title": "Love Is A Kingdom",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 10,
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
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "IN",
            "name": "India",
            "position": 109,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "album",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/584f40f4d2b62b611a7ab8561b656ff3/500x500-000000-80-0-0.jpg"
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
            "position": 16,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 171,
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
    "title": "Isaka II",
    "platforms": [
      {
        "platform": "Spotify",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 140,
            "movement": 21
          }
        ]
      },
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "LR",
            "name": "Liberia",
            "position": 180,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-04",
    "cover": "https://cdn-images.dzcdn.net/images/cover/d015c74bed325b8928343913858fb3c2/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Replay",
    "platforms": [
      {
        "platform": "Deezer",
        "numberOnes": 1,
        "entries": [
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 1,
            "movement": 0
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-15",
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
            "position": 39,
            "movement": 62
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-15",
    "cover": "https://cdn-images.dzcdn.net/images/cover/aeeee8ad4c59f8b6440d19006f0f06e7/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Know Your Worth",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 82,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-16",
    "cover": "https://cdn-images.dzcdn.net/images/cover/6233b002023b8914609a3d879b7817a4/500x500-000000-80-0-0.jpg"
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
            "position": 128,
            "movement": -15
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/ea8f80f2edb20885ac8aed8751716794/500x500-000000-80-0-0.jpg"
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
            "position": 84,
            "movement": 0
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
  