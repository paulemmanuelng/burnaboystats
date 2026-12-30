/**
 * The weeks African artists have spent on the Billboard Global 200, for
 * Africa's Biggest's leaderboard of them (added 30 Dec 2026). Each artist's
 * songs are read off their chart history at Billboard
 * (billboard.com/artist/<slug>/chart-history/, with Billboard Global 200
 * picked in the page's chart menu): every song that carries their credit,
 * lead or featured, with the weeks on chart Billboard gives it, in the page's
 * own order. A song credited to two African artists counts for each:
 * "Essence" for Wizkid and for Tems. Read on 30 Dec 2026 off the owner's
 * screenshots of the five pages (a hand read: billboard.com answers this
 * site's tools with a 402, the way the Hot 100 counts in
 * app/data/hot100Weeks.ts are read), against the latest chart then posted.
 * "Raindance" (Tems) and "Dai Dai" (Burna Boy) were still on that chart, so
 * those two totals grow each week the songs stay on it.
 *
 * The chart began in September 2020. These are the top five as a count of
 * African artists' Global 200 weeks posted on X has them; its totals for all
 * five match these pages exactly. It puts CKay sixth, with 61 weeks, a figure
 * not read here: his page wouldn't open for the owner.
 */

export const GLOBAL_200_SOURCE = "Billboard";
export const GLOBAL_200_READ_ON = "2026-12-30";

/** One song: its title as Billboard lists it, and its weeks on the chart. */
export type Global200Song = readonly [title: string, weeks: number];

export interface Global200Artist {
  name: string;
  flag: string;
  /** The artist's name in Billboard's addresses (billboard.com/artist/<slug>/). */
  slug: string;
  songs: readonly Global200Song[];
}

export const GLOBAL_200_WEEKS: readonly Global200Artist[] = [
  {
    name: "Tems",
    flag: "🇳🇬",
    slug: "tems",
    songs: [
      ["Wait For U", 59],
      ["Raindance", 55],
      ["Fountains", 3],
      ["Essence", 29],
      ["Move", 1],
      ["Bunce Road Blues", 1],
    ],
  },
  {
    name: "Wizkid",
    flag: "🇳🇬",
    slug: "wizkid",
    songs: [
      ["Essence", 29],
      ["One Dance", 101],
      ["Call Me Everyday", 2],
      ["Forever Be Mine", 1],
      ["Jogodo", 2],
      ["Link Up", 1],
      ["Turbulence", 1],
    ],
  },
  {
    name: "Burna Boy",
    flag: "🇳🇬",
    slug: "burna-boy",
    songs: [
      ["Dai Dai (FIFA World Cup Official Song 2026)", 31],
      ["Jerusalema", 31],
      ["Last Last", 25],
      ["We Pray", 7],
      ["Loved By You", 2],
      ["For My Hand", 13],
      ["wgft", 16],
      ["Just Like Me", 1],
      ["City Boys", 4],
      ["Alone", 3],
      ["Cheat On Me", 1],
    ],
  },
  {
    name: "Rema",
    flag: "🇳🇬",
    slug: "rema",
    songs: [
      ["Calm Down", 123],
      ["Secondhand", 5],
      ["Baby (Is It A Crime)", 1],
    ],
  },
  {
    name: "Tyla",
    flag: "🇿🇦",
    slug: "tyla",
    songs: [
      ["Water", 67],
      ["Chanel", 19],
      ["Push 2 Start", 15],
      ["She Did It Again", 2],
      ["Jump", 1],
    ],
  },
];
