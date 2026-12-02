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
  export const liveChartsUpdated = "2026-12-02";
  /** The minute the snapshot was taken, so a reader can tell a 17:20 board
   *  from a fresh one — the job fires a few times a day, not on the hour. */
  export const liveChartsBuiltAt = "2026-12-02T02:41Z";
  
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
            "position": 6,
            "movement": 9
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 9,
            "movement": 3
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 18,
            "movement": 8
          },
          {
            "country": "TM",
            "name": "Turkmenistan",
            "position": 18,
            "movement": -4
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 20,
            "movement": 2
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 23,
            "movement": 58
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 24,
            "movement": -6
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 24,
            "movement": 2
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 25,
            "movement": 3
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 28,
            "movement": -4
          },
          {
            "country": "JO",
            "name": "Jordan",
            "position": 29,
            "movement": 14
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 30,
            "movement": 0
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 31,
            "movement": 45
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 31,
            "movement": 12
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 32,
            "movement": 52
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 33,
            "movement": -1
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 33,
            "movement": 164
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 33,
            "movement": 5
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 36,
            "movement": 18
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 37,
            "movement": -22
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 37,
            "movement": 29
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 38,
            "movement": -2
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 38,
            "movement": 31
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 38,
            "movement": 19
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 38,
            "movement": 39
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 42,
            "movement": 10
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 44,
            "movement": 47
          },
          {
            "country": "MN",
            "name": "Mongolia",
            "position": 46,
            "movement": -1
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 47,
            "movement": -2
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 49,
            "movement": -31
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 50,
            "movement": 12
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 51,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 51,
            "movement": 30
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 53,
            "movement": -11
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 53,
            "movement": 53
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 54,
            "movement": -22
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 55,
            "movement": -37
          },
          {
            "country": "LB",
            "name": "Lebanon",
            "position": 56,
            "movement": 31
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 58,
            "movement": 51
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 58,
            "movement": 62
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 58,
            "movement": 27
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 61,
            "movement": 0
          },
          {
            "country": "DZ",
            "name": "Algeria",
            "position": 64,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 64,
            "movement": 10
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 65,
            "movement": -6
          },
          {
            "country": "LY",
            "name": "Libya",
            "position": 67,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AZ",
            "name": "Azerbaijan",
            "position": 68,
            "movement": 22
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 68,
            "movement": 61
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 69,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 70,
            "movement": 95
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 70,
            "movement": 112
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 73,
            "movement": 35
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 73,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 74,
            "movement": 82
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 74,
            "movement": 111
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 80,
            "movement": 70
          },
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 81,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 81,
            "movement": 21
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 87,
            "movement": 11
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 88,
            "movement": -40
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 99,
            "movement": 92
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 104,
            "movement": 4
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 108,
            "movement": 87
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 109,
            "movement": 15
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 110,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 112,
            "movement": 22
          },
          {
            "country": "AG",
            "name": "Antigua and Barbuda",
            "position": 113,
            "movement": -2
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 113,
            "movement": -64
          },
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 120,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 121,
            "movement": 23
          },
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 130,
            "movement": 24
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 132,
            "movement": 7
          },
          {
            "country": "MV",
            "name": "Maldives",
            "position": 132,
            "movement": -90
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 133,
            "movement": null,
            "status": "new"
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 140,
            "movement": 49
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 149,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 152,
            "movement": 12
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 156,
            "movement": -5
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 160,
            "movement": null,
            "status": "new"
          },
          {
            "country": "IT",
            "name": "Italy",
            "position": 161,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 167,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 169,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 170,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 177,
            "movement": 7
          },
          {
            "country": "KH",
            "name": "Cambodia",
            "position": 180,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LK",
            "name": "Sri Lanka",
            "position": 180,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 187,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 187,
            "movement": null,
            "status": "new"
          },
          {
            "country": "FI",
            "name": "Finland",
            "position": 189,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NE",
            "name": "Niger",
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
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 27,
            "movement": -1
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 72,
            "movement": 12
          },
          {
            "country": "GB",
            "name": "United Kingdom",
            "position": 78,
            "movement": -12
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 80,
            "movement": 0
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 91,
            "movement": 12
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 98,
            "movement": 19
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 98,
            "movement": 25
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 101,
            "movement": 2
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 108,
            "movement": -16
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 111,
            "movement": 4
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 117,
            "movement": -4
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 122,
            "movement": -4
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 133,
            "movement": 0
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 135,
            "movement": -20
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 147,
            "movement": 2
          },
          {
            "country": "MA",
            "name": "Morocco",
            "position": 168,
            "movement": 11
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 174,
            "movement": -1
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 195,
            "movement": -14
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 196,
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
            "country": "US",
            "name": "United States",
            "position": 38,
            "movement": 0
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 44,
            "movement": -3
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 44,
            "movement": 0
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 46,
            "movement": 4
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 62,
            "movement": -5
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 79,
            "movement": -7
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 80,
            "movement": -3
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 91,
            "movement": 0
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 95,
            "movement": 3
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 102,
            "movement": -4
          },
          {
            "country": "EG",
            "name": "Egypt",
            "position": 103,
            "movement": 10
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 105,
            "movement": -6
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 127,
            "movement": -13
          },
          {
            "country": "TH",
            "name": "Thailand",
            "position": 132,
            "movement": -20
          },
          {
            "country": "CN",
            "name": "China",
            "position": 158,
            "movement": -11
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 171,
            "movement": -20
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 174,
            "movement": 1
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 177,
            "movement": 7
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 190,
            "movement": -2
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 1,
        "entries": [
          {
            "country": "MD",
            "name": "Moldova",
            "position": 1,
            "movement": 0
          },
          {
            "country": "PA",
            "name": "Panama",
            "position": 10,
            "movement": null,
            "status": "new"
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 13,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 19,
            "movement": -17
          },
          {
            "country": "TR",
            "name": "Turkey",
            "position": 21,
            "movement": 2
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 47,
            "movement": -43
          },
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 74,
            "movement": -29
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 91,
            "movement": -54
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 93,
            "movement": -57
          },
          {
            "country": "IN",
            "name": "India",
            "position": 95,
            "movement": -43
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 200,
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
            "country": "NG",
            "name": "Nigeria",
            "position": 32,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TN",
            "name": "Tunisia",
            "position": 53,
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
            "country": "US",
            "name": "United States",
            "position": 22,
            "movement": 3
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 36,
            "movement": 12
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 45,
            "movement": -24
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 54,
            "movement": 0
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 63,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 66,
            "movement": 22
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 76,
            "movement": -46
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 76,
            "movement": -24
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 79,
            "movement": 30
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 84,
            "movement": -9
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 89,
            "movement": 15
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 92,
            "movement": 4
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 99,
            "movement": -31
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 113,
            "movement": -8
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 118,
            "movement": 7
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 120,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 123,
            "movement": -21
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 127,
            "movement": 25
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 129,
            "movement": 26
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 136,
            "movement": -41
          },
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 147,
            "movement": 12
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 167,
            "movement": 14
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 177,
            "movement": 21
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 184,
            "movement": -2
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/d1bd3da6698dd5eafc5b4514317039c4/500x500-000000-80-0-0.jpg"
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
            "position": 5,
            "movement": 2
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 54,
            "movement": -21
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 56,
            "movement": 37
          },
          {
            "country": "BN",
            "name": "Brunei Darussalam",
            "position": 65,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 72,
            "movement": 80
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 74,
            "movement": 120
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 124,
            "movement": 7
          },
          {
            "country": "US",
            "name": "United States",
            "position": 136,
            "movement": 13
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 165,
            "movement": -5
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 178,
            "movement": null,
            "status": "new"
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 183,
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
            "country": "US",
            "name": "United States",
            "position": 20,
            "movement": 2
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
            "country": "SL",
            "name": "Sierra Leone",
            "position": 29,
            "movement": 62
          },
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 54,
            "movement": -26
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 89,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 93,
            "movement": 5
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 107,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 136,
            "movement": 19
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 170,
            "movement": 18
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 172,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 173,
            "movement": 4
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
            "position": 83,
            "movement": -5
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 172,
            "movement": -4
          }
        ]
      }
    ],
    "kind": "album",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/66c0e3ff739ce671cee90fea6eb1047c/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "For Broken Ears",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "LR",
            "name": "Liberia",
            "position": 43,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 84,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 85,
            "movement": 59
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 97,
            "movement": 30
          },
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 105,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 115,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 133,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 144,
            "movement": -23
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 160,
            "movement": -14
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 195,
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
            "position": 136,
            "movement": -14
          }
        ]
      }
    ],
    "kind": "album",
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
            "movement": 0
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 16,
            "movement": -1
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 28,
            "movement": -18
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 76,
            "movement": 6
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 79,
            "movement": 0
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 157,
            "movement": 17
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
            "position": 193,
            "movement": 5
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
    "title": "Me & U",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 119,
            "movement": 31
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 186,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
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
            "country": "GH",
            "name": "Ghana",
            "position": 59,
            "movement": -4
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 97,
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
            "position": 89,
            "movement": -3
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 149,
            "movement": 9
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/21ffdcad2bde4b25ba9a5a3a53193b05/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Love Is A Kingdom",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "UG",
            "name": "Uganda",
            "position": 75,
            "movement": 27
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 103,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 111,
            "movement": 3
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 118,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 194,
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
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 124,
            "movement": null,
            "status": "new"
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 160,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 181,
            "movement": -130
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
            "position": 54,
            "movement": 1
          }
        ]
      }
    ],
    "kind": "album",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/6d416dc66a55cc8914425c365c1e7b74/500x500-000000-80-0-0.jpg"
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
            "position": 72,
            "movement": -24
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 130,
            "movement": -30
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 182,
            "movement": -86
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/53e9db9663c87b34723c17bcf9c2a8e8/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Burning",
    "platforms": [
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 81,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-11-29",
    "cover": "https://cdn-images.dzcdn.net/images/cover/aeeee8ad4c59f8b6440d19006f0f06e7/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "African Love Story",
    "platforms": [
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "ZM",
            "name": "Zambia",
            "position": 99,
            "movement": -3
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-11-20",
    "cover": "https://cdn-images.dzcdn.net/images/cover/ce05cbc4b96c6856fa0954980a9ea9e5/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Free Fall",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 101,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-02",
    "cover": "https://cdn-images.dzcdn.net/images/cover/aeeee8ad4c59f8b6440d19006f0f06e7/500x500-000000-80-0-0.jpg"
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
            "position": 120,
            "movement": -21
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/ea8f80f2edb20885ac8aed8751716794/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Isaka II",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "LR",
            "name": "Liberia",
            "position": 193,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-02",
    "cover": "https://cdn-images.dzcdn.net/images/cover/d015c74bed325b8928343913858fb3c2/500x500-000000-80-0-0.jpg"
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
  