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
  export const liveChartsUpdated = "2026-12-03";
  /** The minute the snapshot was taken, so a reader can tell a 17:20 board
   *  from a fresh one — the job fires a few times a day, not on the hour. */
  export const liveChartsBuiltAt = "2026-12-03T07:31Z";
  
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
            "position": 3,
            "movement": 3
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 9,
            "movement": null,
            "status": "new"
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 10,
            "movement": 10
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 11,
            "movement": -2
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 17,
            "movement": 20
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 17,
            "movement": 7
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 19,
            "movement": 14
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 22,
            "movement": 2
          },
          {
            "country": "TM",
            "name": "Turkmenistan",
            "position": 22,
            "movement": -4
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 23,
            "movement": 5
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 25,
            "movement": -7
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 27,
            "movement": 4
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 27,
            "movement": 4
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 27,
            "movement": 6
          },
          {
            "country": "JO",
            "name": "Jordan",
            "position": 28,
            "movement": 1
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 28,
            "movement": 2
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 28,
            "movement": 22
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 29,
            "movement": 9
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 30,
            "movement": 8
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 30,
            "movement": 17
          },
          {
            "country": "MV",
            "name": "Maldives",
            "position": 32,
            "movement": 100
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 33,
            "movement": 25
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 33,
            "movement": -8
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 34,
            "movement": -1
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 37,
            "movement": 33
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 37,
            "movement": 1
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 38,
            "movement": -15
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 38,
            "movement": 50
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 39,
            "movement": 12
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 39,
            "movement": 1
          },
          {
            "country": "MN",
            "name": "Mongolia",
            "position": 41,
            "movement": 5
          },
          {
            "country": "NP",
            "name": "Nepal",
            "position": 41,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 42,
            "movement": 11
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 43,
            "movement": -5
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 45,
            "movement": -8
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 45,
            "movement": 0
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 47,
            "movement": 18
          },
          {
            "country": "AZ",
            "name": "Azerbaijan",
            "position": 48,
            "movement": 20
          },
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 50,
            "movement": 31
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 50,
            "movement": 14
          },
          {
            "country": "BN",
            "name": "Brunei Darussalam",
            "position": 51,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 52,
            "movement": 6
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 55,
            "movement": 15
          },
          {
            "country": "LB",
            "name": "Lebanon",
            "position": 55,
            "movement": 1
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 56,
            "movement": -20
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 56,
            "movement": 5
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 56,
            "movement": 12
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 57,
            "movement": 52
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 58,
            "movement": -26
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 58,
            "movement": 6
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 60,
            "movement": 39
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 60,
            "movement": 13
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 60,
            "movement": -5
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 61,
            "movement": -7
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 71,
            "movement": -13
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 80,
            "movement": 7
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 85,
            "movement": 25
          },
          {
            "country": "SZ",
            "name": "Eswatini",
            "position": 85,
            "movement": -5
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 87,
            "movement": 16
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 88,
            "movement": 16
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 88,
            "movement": -7
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 89,
            "movement": 32
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 90,
            "movement": 22
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 100,
            "movement": 33
          },
          {
            "country": "FI",
            "name": "Finland",
            "position": 105,
            "movement": 84
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 105,
            "movement": -52
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 112,
            "movement": 55
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 112,
            "movement": 22
          },
          {
            "country": "LK",
            "name": "Sri Lanka",
            "position": 117,
            "movement": 63
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 125,
            "movement": -56
          },
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 126,
            "movement": -6
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 128,
            "movement": 21
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 129,
            "movement": null,
            "status": "new"
          },
          {
            "country": "IT",
            "name": "Italy",
            "position": 133,
            "movement": 22
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 135,
            "movement": -3
          },
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 137,
            "movement": -7
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 144,
            "movement": 8
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 147,
            "movement": 13
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 150,
            "movement": -37
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 153,
            "movement": 16
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 153,
            "movement": -79
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 163,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 167,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 168,
            "movement": 19
          },
          {
            "country": "AG",
            "name": "Antigua and Barbuda",
            "position": 179,
            "movement": -66
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 179,
            "movement": 21
          },
          {
            "country": "FR",
            "name": "France",
            "position": 183,
            "movement": 16
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 188,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 189,
            "movement": -19
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 191,
            "movement": -14
          },
          {
            "country": "BT",
            "name": "Bhutan",
            "position": 192,
            "movement": null,
            "status": "new"
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 195,
            "movement": null,
            "status": "new"
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 197,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 198,
            "movement": -125
          },
          {
            "country": "IS",
            "name": "Iceland",
            "position": 200,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ML",
            "name": "Mali",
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
            "position": 31,
            "movement": -6
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 47,
            "movement": -10
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 47,
            "movement": 1
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 57,
            "movement": -11
          },
          {
            "country": "GB",
            "name": "United Kingdom",
            "position": 64,
            "movement": -13
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 72,
            "movement": -8
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 76,
            "movement": -13
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 80,
            "movement": 0
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 92,
            "movement": -17
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 96,
            "movement": -22
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 98,
            "movement": -16
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 100,
            "movement": -30
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 127,
            "movement": -7
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 130,
            "movement": -10
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 131,
            "movement": -7
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 136,
            "movement": -14
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 142,
            "movement": -12
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 156,
            "movement": -34
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 157,
            "movement": -37
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 166,
            "movement": -29
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 172,
            "movement": -11
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 173,
            "movement": -8
          },
          {
            "country": "MA",
            "name": "Morocco",
            "position": 179,
            "movement": -2
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 181,
            "movement": -24
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 189,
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
            "position": 38,
            "movement": 0
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 51,
            "movement": -7
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 52,
            "movement": -6
          },
          {
            "country": "ID",
            "name": "Indonesia",
            "position": 56,
            "movement": -12
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 59,
            "movement": 3
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 73,
            "movement": 7
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 80,
            "movement": -1
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 84,
            "movement": 7
          },
          {
            "country": "EG",
            "name": "Egypt",
            "position": 99,
            "movement": 4
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 103,
            "movement": -8
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 103,
            "movement": 2
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 104,
            "movement": -2
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 109,
            "movement": 18
          },
          {
            "country": "TH",
            "name": "Thailand",
            "position": 125,
            "movement": 7
          },
          {
            "country": "CN",
            "name": "China",
            "position": 148,
            "movement": 10
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 158,
            "movement": 13
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 161,
            "movement": 13
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 184,
            "movement": 6
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 194,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 196,
            "movement": -19
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 1,
        "entries": [
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 1,
            "movement": 19
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 2,
            "movement": 0
          },
          {
            "country": "AZ",
            "name": "Azerbaijan",
            "position": 5,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TR",
            "name": "Turkey",
            "position": 23,
            "movement": -5
          },
          {
            "country": "PA",
            "name": "Panama",
            "position": 34,
            "movement": -12
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 42,
            "movement": null,
            "status": "new"
          },
          {
            "country": "IN",
            "name": "India",
            "position": 42,
            "movement": 115
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 65,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 81,
            "movement": -79
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 100,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 176,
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
            "country": "SN",
            "name": "Senegal",
            "position": 27,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TH",
            "name": "Thailand",
            "position": 39,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 52,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TN",
            "name": "Tunisia",
            "position": 67,
            "movement": -14
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 88,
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
            "position": 22,
            "movement": 14
          },
          {
            "country": "US",
            "name": "United States",
            "position": 23,
            "movement": -1
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 32,
            "movement": 81
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 35,
            "movement": 57
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 49,
            "movement": -4
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 52,
            "movement": 24
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 58,
            "movement": -4
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 61,
            "movement": 15
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 63,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 70,
            "movement": 29
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 75,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 78,
            "movement": 6
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 79,
            "movement": 41
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 81,
            "movement": -15
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 85,
            "movement": 4
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 100,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 108,
            "movement": -29
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 109,
            "movement": 20
          },
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 122,
            "movement": 25
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 138,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 138,
            "movement": -15
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 139,
            "movement": -76
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 150,
            "movement": 27
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 157,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 162,
            "movement": null,
            "status": "new"
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 174,
            "movement": -7
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 176,
            "movement": 8
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 194,
            "movement": -58
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 199,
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
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 58,
            "movement": 137
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 58,
            "movement": 27
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 65,
            "movement": 32
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 94,
            "movement": 39
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 115,
            "movement": -31
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 118,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 143,
            "movement": -28
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 155,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 156,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 167,
            "movement": -23
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 168,
            "movement": -125
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 174,
            "movement": -14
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
    "title": "Born in the Wild",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 34,
            "movement": -5
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 36,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 104,
            "movement": -11
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 113,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 114,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TN",
            "name": "Tunisia",
            "position": 130,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 138,
            "movement": -2
          },
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 148,
            "movement": -94
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 185,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 193,
            "movement": -23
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
    "title": "What You Need",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 10,
            "movement": -5
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 60,
            "movement": -4
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 63,
            "movement": 11
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 86,
            "movement": -42
          },
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 140,
            "movement": null,
            "status": "new"
          },
          {
            "country": "US",
            "name": "United States",
            "position": 140,
            "movement": -2
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 157,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 172,
            "movement": -100
          },
          {
            "country": "AG",
            "name": "Antigua and Barbuda",
            "position": 187,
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
            "position": 21,
            "movement": -1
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
            "country": "BB",
            "name": "Barbados",
            "position": 37,
            "movement": -6
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 42,
            "movement": -26
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 72,
            "movement": 4
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 82,
            "movement": -2
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 171,
            "movement": -13
          }
        ]
      },
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "DM",
            "name": "Dominica",
            "position": 105,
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
            "position": 145,
            "movement": -26
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 160,
            "movement": 29
          },
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 170,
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
            "position": 86,
            "movement": 3
          },
          {
            "country": "KZ",
            "name": "Kazakhstan",
            "position": 144,
            "movement": 5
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
            "position": 190,
            "movement": -4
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
            "position": 89,
            "movement": -29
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
            "country": "AG",
            "name": "Antigua and Barbuda",
            "position": 21,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 104,
            "movement": -29
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 114,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 139,
            "movement": 55
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 151,
            "movement": -33
          },
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 161,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 196,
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
    "title": "Free Mind",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 68,
            "movement": 62
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 191,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 195,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/53e9db9663c87b34723c17bcf9c2a8e8/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Love Me JeJe",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TN",
            "name": "Tunisia",
            "position": 75,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 91,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-03",
    "cover": "https://cdn-images.dzcdn.net/images/cover/4bfd7acfa6aaa14c1497f19aeb5a0536/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Higher",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 142,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-12-03",
    "cover": "https://cdn-images.dzcdn.net/images/cover/53e9db9663c87b34723c17bcf9c2a8e8/500x500-000000-80-0-0.jpg"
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
            "position": 107,
            "movement": -8
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-11-20",
    "cover": "https://cdn-images.dzcdn.net/images/cover/ce05cbc4b96c6856fa0954980a9ea9e5/500x500-000000-80-0-0.jpg"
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
            "position": 106,
            "movement": 14
          }
        ]
      }
    ],
    "kind": "song",
    "firstSeen": "2026-01-01",
    "cover": "https://cdn-images.dzcdn.net/images/cover/ea8f80f2edb20885ac8aed8751716794/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "If Orange Was A Place",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 47,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "album",
    "firstSeen": "2026-12-03",
    "cover": "https://cdn-images.dzcdn.net/images/cover/b3aea8ba7c55e2eafd6672ff29668bdb/500x500-000000-80-0-0.jpg"
  },
  {
    "title": "Black Panther: Wakanda Forever - Music From and Inspired By",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 53,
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
    "title": "If Orange Was A Place - EP",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "GD",
            "name": "Grenada",
            "position": 85,
            "movement": -1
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
  