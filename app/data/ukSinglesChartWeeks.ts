/**
 * The weeks African artists have spent on the UK's Official Singles Chart, for
 * Africa's Biggest's leaderboard of them (added 30 Dec 2026). Each artist's
 * entries are read off their page at the Official Charts Company: every entry
 * that carries their credit, lead or featured, with the weeks OCC gives it. A
 * song credited to two African artists counts for each. Read on 30 Dec 2026,
 * against the chart dated 25–31 Dec 2026, which has none of these songs on it.
 *
 * About 240 African artists were looked up, from every region of Africa, from
 * the 1960s on; the 1950s acts found since (Elias and His Zigzag Jive Flutes,
 * 14 weeks; Eve Boswell, 13) are far below the cut. These are the top five.
 * The next counted artist is Mr Eazi, with 52 weeks. Danny Williams (74) and
 * Rozalla (55) wait on rulings on their nationality, and neither can reach
 * fifth place (80). The site's rulings keep French Montana (American) and
 * Tinchy Stryder and Fuse ODG (British) out.
 */

export const UK_CHART_SOURCE = "Official Charts Company";
export const UK_CHART_READ_ON = "2026-12-30";

/** One chart entry: its title, its weeks on the chart, and, where OCC lists
 *  it only on a joint page, that page. */
export type UkChartEntry = readonly [title: string, weeks: number, page?: string];

export interface UkChartArtist {
  name: string;
  flag: string;
  /** The artist's own page at the Official Charts Company. */
  page: string;
  entries: readonly UkChartEntry[];
}

export const UK_SINGLES_CHART_WEEKS: readonly UkChartArtist[] = [
  {
    name: "Burna Boy",
    flag: "🇳🇬",
    page: "https://www.officialcharts.com/artist/29059/burna-boy/",
    // Coldplay's "We Pray" isn't here: OCC credits it to Coldplay alone.
    entries: [
      ["Location", 66],
      ["Own It", 43],
      ["Last Last", 37],
      ["Dai Dai", 26],
      ["WGFT", 24],
      ["For My Hand", 20],
      ["Be Honest", 16],
      ["City Boys", 12],
      ["Real Life", 11],
      ["Rollin'", 11],
      ["Simmer", 10],
      ["She's Not Anyone", 10],
      ["Play Play", 9],
      ["Alone", 9],
      ["Sittin' on Top of the World", 9],
      ["Cheat on Me", 9],
      ["My Oasis", 7],
      ["Siberia", 4],
      ["Cloak & Dagger", 3],
      ["Big 7", 3],
      ["Good Time", 1],
      ["Ginger", 1],
      ["Mera Na", 1],
      ["Masculine", 1],
      ["Higher", 1],
      ["Tatata", 1],
    ],
  },
  {
    name: "Wizkid",
    flag: "🇳🇬",
    page: "https://www.officialcharts.com/artist/45316/wizkid/",
    entries: [
      ["One Dance", 65],
      ["Essence", 21],
      ["Energy (Stay Far Away)", 15],
      ["Come Closer", 10],
      ["Mamacita", 9],
      ["G Love", 7],
      ["Brown Skin Girl", 6],
      ["I Like", 6],
      ["Call Me Every Day", 6],
      ["Forever Be Mine", 2],
      ["Jogodo", 2],
      ["Checklist", 1],
      ["Ginger", 1],
      ["Bad to Me", 1],
      ["2 Sugar", 1],
      ["Piece of My Heart", 1],
      ["Kese (Dance)", 1],
      ["Turbulence", 1],
    ],
  },
  {
    name: "Tems",
    flag: "🇳🇬",
    page: "https://www.officialcharts.com/artist/58660/tems/",
    entries: [
      ["Raindance", 59],
      ["Wait For U", 27],
      ["Essence", 21],
      ["Me & U", 15],
      ["Love Me JeJe", 11],
      ["Bunce Road Blues", 1],
    ],
  },
  {
    name: "Rema",
    flag: "🇳🇬",
    page: "https://www.officialcharts.com/artist/58181/rema/",
    entries: [
      ["Calm Down", 71],
      ["Soweto", 9],
      ["Baby (Is It a Crime)", 4],
      ["Secondhand", 4],
      ["Dimension", 3],
    ],
  },
  {
    name: "Tyla",
    flag: "🇿🇦",
    page: "https://www.officialcharts.com/artist/tyla/",
    entries: [
      ["Water", 39],
      ["Chanel", 14],
      ["Push 2 Start", 10],
      ["Jump", 9],
      ["Art", 1],
      ["Is It", 1],
      ["She Did It Again", 6, "https://www.officialcharts.com/artist/tylazara-larsson/"],
    ],
  },
];
