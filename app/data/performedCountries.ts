// Countries where Burna Boy has performed live — compiled from his personal
// tours, festivals and one-off shows (see data/tours.ts) and cross-checked
// against press/setlist records, as of 27 June 2026. `code` is the numeric
// ISO 3166-1 id used by the generated map shapes (data/worldShapes.ts), so the
// map can match a country to its events. Only verified shows are listed.
//
// `events` are the notable appearances the map's card shows, hand-written, one
// or two per country. They are not a count: the card's documented line
// (lib/tourMapData.ts) counts the itineraries, festivals and one-offs. The
// hand-set `more` flag and its "…and more" went on 30 Sep 2026 (design
// response, item 3): a flag cannot say how many more, and the documented
// line does.

export type Region =
  | "Africa"
  | "Europe"
  | "Asia"
  | "North America"
  | "South America"
  | "Caribbean"
  | "Oceania";

export interface PerformedCountry {
  name: string;
  code: number; // numeric ISO 3166-1 (matches worldShapes feature id)
  region: Region;
  flag: string;
  events: string[]; // notable shows/venues there, as the map's card prints them
  // For tiny island nations too small to have a shape in the 110m base map, a
  // pre-projected dot position (same projection as worldShapes) so they still
  // appear and are hoverable. St Kitts & Nevis and Antigua & Barbuda sit 2.4
  // units apart at true position, inside one r=3.2 dot, so St Kitts was all but
  // hidden and could not be hovered. Both are nudged apart along the line
  // between them — same direction, 7.4 units apart, so the two dots (stroke
  // included) no longer overlap (24 Sep 2026). Nothing else moved.
  marker?: { x: number; y: number };
}

export const performedCountries: PerformedCountry[] = [
  // ── Africa ──
  { name: "Nigeria", code: 566, region: "Africa", flag: "🇳🇬", events: ["The Live Experience, Lagos (2021)", "NATIVELAND Festival, Lagos (2016)"] },
  { name: "South Africa", code: 710, region: "Africa", flag: "🇿🇦", events: ["DStv Delicious Festival, Johannesburg (2022)"] },
  { name: "Ghana", code: 288, region: "Africa", flag: "🇬🇭", events: ["GTCO Music Concert, Accra (2025)"] },
  { name: "Kenya", code: 404, region: "Africa", flag: "🇰🇪", events: ["MadfunXperience, Nairobi (2025)"] },
  { name: "Uganda", code: 800, region: "Africa", flag: "🇺🇬", events: ["Burna Boy Xperience, Kampala (2019)", "Club MegaFest, Namboole Stadium (2014)"] },
  { name: "Zimbabwe", code: 716, region: "Africa", flag: "🇿🇼", events: ["Belgravia Sports Club, Harare (2022)"] },
  { name: "Morocco", code: 504, region: "Africa", flag: "🇲🇦", events: ["Mawazine Festival, Rabat (2024)", "AFCON 2025 Fan Zone finale, Rabat (2026)"] },
  { name: "Egypt", code: 818, region: "Africa", flag: "🇪🇬", events: ["El Gouna Conference & Cultural Center (2026)"] },
  { name: "Rwanda", code: 646, region: "Africa", flag: "🇷🇼", events: ["Burna Boy Experience, Kigali (2019)"] },
  { name: "Senegal", code: 686, region: "Africa", flag: "🇸🇳", events: ["Festi Dakar, Grand Théâtre, Dakar (2022)"] },
  { name: "Côte d'Ivoire", code: 384, region: "Africa", flag: "🇨🇮", events: ["Stell'Air Festival, Abidjan (2024)"] },
  { name: "Benin", code: 204, region: "Africa", flag: "🇧🇯", events: ["WeLoveYa Festival, Cotonou (2025)"] },
  { name: "Cameroon", code: 120, region: "Africa", flag: "🇨🇲", events: ["SBO Show, Douala (2019)"] },
  { name: "Tanzania", code: 834, region: "Africa", flag: "🇹🇿", events: ["Next Door, Dar es Salaam (2019)"] },
  { name: "Zambia", code: 894, region: "Africa", flag: "🇿🇲", events: ["Lusaka Showgrounds (2019)"] },
  { name: "Botswana", code: 72, region: "Africa", flag: "🇧🇼", events: ["National Stadium, Gaborone (2017)"] },
  { name: "Namibia", code: 516, region: "Africa", flag: "🇳🇦", events: ["Independence Stadium, Windhoek (2022)"] },
  { name: "Ethiopia", code: 231, region: "Africa", flag: "🇪🇹", events: ["New Year's Eve concert, Addis Ababa (2017)"] },
  { name: "Mauritius", code: 480, region: "Africa", flag: "🇲🇺", events: ["Tribeca Mall, Coca-Cola Food Fest (2025)"], marker: { x: 589.6, y: 302.6 } },

  // ── Europe ──
  { name: "United Kingdom", code: 826, region: "Europe", flag: "🇬🇧", events: ["London Stadium (2023 & 2024)", "The O2 Arena, London (2021)"] },
  { name: "France", code: 250, region: "Europe", flag: "🇫🇷", events: ["Stade de France, Paris (2025)", "Accor Arena, Paris (2021)"] },
  { name: "Netherlands", code: 528, region: "Europe", flag: "🇳🇱", events: ["Ziggo Dome, Amsterdam (2022)", "Rotterdam Ahoy (2022 & 2026)"] },
  { name: "Belgium", code: 56, region: "Europe", flag: "🇧🇪", events: ["ING Arena, Brussels (2026)", "Palais 12, Brussels (2019)"] },
  // "(Mar & Dec 2022)" until 5 Oct 2026, beside a documented count of one tour
  // date: only the March night is a listed date (tours.ts, Space Drift). A line
  // names no more nights than the card counts (C-07; tests/debug1004Data.test.tsx).
  { name: "Ireland", code: 372, region: "Europe", flag: "🇮🇪", events: ["3Arena, Dublin (2022)"] },
  { name: "Spain", code: 724, region: "Europe", flag: "🇪🇸", events: ["O Beach, Ibiza (2026)", "FITZ, Madrid (2025)"] },
  { name: "Italy", code: 380, region: "Europe", flag: "🇮🇹", events: ["Atlantico, Rome (2020)"] },
  { name: "Germany", code: 276, region: "Europe", flag: "🇩🇪", events: ["Waldbühne, Berlin (2025)", "Superbloom Festival, Munich (2024)"] },
  { name: "Switzerland", code: 756, region: "Europe", flag: "🇨🇭", events: ["Paléo Festival, Nyon (2024)", "Hallenstadion, Zurich (2022 & 2026)"] },
  { name: "Sweden", code: 752, region: "Europe", flag: "🇸🇪", events: ["Avicii Arena, Stockholm (2026)"] },
  { name: "Norway", code: 578, region: "Europe", flag: "🇳🇴", events: ["Stavern Festival (2024)"] },
  { name: "Denmark", code: 208, region: "Europe", flag: "🇩🇰", events: ["Royal Arena, Copenhagen (2026)", "Roskilde Festival (2023)"] },
  { name: "Finland", code: 246, region: "Europe", flag: "🇫🇮", events: ["Flow Festival, Helsinki (2025)"] },
  { name: "Portugal", code: 620, region: "Europe", flag: "🇵🇹", events: ["Afro Nation, Portimão (2025 & 2026)", "MEO Kalorama, Lisbon (2024)"] },
  { name: "Romania", code: 642, region: "Europe", flag: "🇷🇴", events: ["Untold Festival, Cluj-Napoca (2024)"] },
  { name: "Turkey", code: 792, region: "Europe", flag: "🇹🇷", events: ["UEFA Champions League final, Istanbul (2023)"] },
  { name: "Greece", code: 300, region: "Europe", flag: "🇬🇷", events: ["SNF Nostos Festival, Athens (2021)"] },
  { name: "Austria", code: 40, region: "Europe", flag: "🇦🇹", events: ["Gasometer, Vienna (2020)"] },
  // Kosovo's XK is a user-assigned ISO code with no emoji flag on Apple or
  // Google keyboards — 🇽🇰 renders as boxed "XK" letters, so no flag here.
  { name: "Kosovo", code: 383, region: "Europe", flag: "", events: ["Sunny Hill Festival, Pristina (2024)"], marker: { x: 495.5, y: 98.7 } },

  // ── Asia / Middle East ──
  { name: "United Arab Emirates", code: 784, region: "Asia", flag: "🇦🇪", events: ["One Africa Music Fest, Dubai (2019)"] },
  // His first show in India: Rolling Loud India at Loud Park, Kharghar, Navi
  // Mumbai, Saturday 12 Dec 2026 (data/tours.ts `festivals`), added 13 Dec 2026.
  { name: "India", code: 356, region: "Asia", flag: "🇮🇳", events: ["Rolling Loud India, Navi Mumbai (2026)"] },

  // ── North America ──
  { name: "United States", code: 840, region: "North America", flag: "🇺🇸", events: ["Madison Square Garden, New York (2022)", "Citi Field, New York (2023)"] },
  { name: "Canada", code: 124, region: "North America", flag: "🇨🇦", events: ["Scotiabank Arena, Toronto (2024 & 2025)", "Bell Centre, Montreal (2024 & 2025)"] },
  { name: "Mexico", code: 484, region: "North America", flag: "🇲🇽", events: ["FIFA World Cup Opening Ceremony, Mexico City (2026)"] },

  // ── South America ──
  { name: "Brazil", code: 76, region: "South America", flag: "🇧🇷", events: ["The Town festival, São Paulo (2025)"] },
  { name: "Guyana", code: 328, region: "South America", flag: "🇬🇾", events: ["Unforgettable Concert, National Stadium (2024)"] },
  { name: "Suriname", code: 740, region: "South America", flag: "🇸🇷", events: ["Live in Paramaribo (2022)"] },

  // ── Caribbean ──
  { name: "Jamaica", code: 388, region: "Caribbean", flag: "🇯🇲", events: ["National Stadium, Kingston (2022)"] },
  { name: "Curaçao", code: 531, region: "Caribbean", flag: "🇨🇼", events: ["Festival Center Brievengat, Willemstad (2022)"], marker: { x: 273.5, y: 194 } },
  { name: "Barbados", code: 52, region: "Caribbean", flag: "🇧🇧", events: ["Tipsy All White Beach Party, Bridgetown (2022)"], marker: { x: 303, y: 190.8 } },
  { name: "Bahamas", code: 44, region: "Caribbean", flag: "🇧🇸", events: ["Spilligate Festival, Nassau (2024)"] },
  { name: "St Kitts & Nevis", code: 659, region: "Caribbean", flag: "🇰🇳", events: ["St Kitts Music Festival (2023)"], marker: { x: 294.1, y: 176.4 } },
  { name: "Dominica", code: 212, region: "Caribbean", flag: "🇩🇲", events: ["World Creole Music Festival, Roseau (2022)"], marker: { x: 299.2, y: 183.4 } },
  { name: "Trinidad & Tobago", code: 780, region: "Caribbean", flag: "🇹🇹", events: ["O2 Park, Trinidad (2022)", "TOMAC Festival, Tobago (2022)"] },
  { name: "Haiti", code: 332, region: "Caribbean", flag: "🇭🇹", events: ["Live in Haiti (2020)"] },
  { name: "Saint Lucia", code: 662, region: "Caribbean", flag: "🇱🇨", events: ["Taste the Rhythms with Burna Boy, Castries (2024)"], marker: { x: 299.7, y: 188.4 } },
  { name: "Antigua & Barbuda", code: 28, region: "Caribbean", flag: "🇦🇬", events: ["Sir Vivian Richards Stadium (2022)"], marker: { x: 301.2, y: 178.5 } },

  // ── Oceania ──
  { name: "Australia", code: 36, region: "Oceania", flag: "🇦🇺", events: ["Qudos Bank Arena, Sydney (2025)", "Sidney Myer Music Bowl, Melbourne (2025)"] },
  { name: "New Zealand", code: 554, region: "Oceania", flag: "🇳🇿", events: ["Afrosoul Festival, Auckland (2025)"] },
];

export const performedCodes = new Set(performedCountries.map((c) => c.code));
export const countryByCode = new Map(performedCountries.map((c) => [c.code, c]));

export const REGION_ORDER: Region[] = ["Africa", "Europe", "Asia", "North America", "South America", "Caribbean", "Oceania"];

export const countryCount = performedCountries.length;
export const regionCount = new Set(performedCountries.map((c) => c.region)).size;

/** The six inhabited continents, in the order the site lists them. */
export type Continent = "Africa" | "Europe" | "Asia" | "North America" | "South America" | "Oceania";

/** The seven regions sit on six continents once the Caribbean folds into
 *  North America: every continent except Antarctica. One home — the tour map's
 *  headline count and the box-office-by-country board both read it. */
export const CONTINENT_OF: Record<Region, Continent> = {
  Africa: "Africa",
  Europe: "Europe",
  Asia: "Asia",
  "North America": "North America",
  "South America": "South America",
  Caribbean: "North America",
  Oceania: "Oceania",
};
