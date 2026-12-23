/**
 * The award shows Africa's Biggest counts wins at, and the wins of artists on
 * those leaderboards whom the Board doesn't list (Paul, 23 Dec 2026: "Yes, add
 * them"). The Board's own artists' wins are read from their Career pages
 * (career.<slug>.ts), where every row carries its source; each row here is
 * one win, with the winners list or report it was read in.
 *
 * Every show's winners were read in full on 23 Dec 2026, for every African
 * artist: the MTV Video Music Awards from 1984, the American Music Awards
 * from 1974, the MTV Europe Music Awards from 1994 and every All Africa Music
 * Awards from 2014. A leaderboard shows the first three places, so an artist
 * on it with fewer wins than the third place isn't listed here.
 *
 * What counts is what a show's winners list credits to the artist: featured
 * and shared credits count, and so does a video award, for each artist
 * credited on the video (as the Career pages count Wizkid's 2021 VMA for the
 * cinematography of "Brown Skin Girl"). A regional award counts where the show
 * names a winner for the region: MTV's Best African Act, its Best Middle East
 * Act and its 2015–17 Best Worldwide Act winners by region. A voting round that
 * led only to one overall winner does not.
 */

export type AwardShowId = "vmas" | "amas" | "emas" | "afrima";

/** Each show, by the names the Career pages file its ceremonies under. */
export const AWARD_SHOWS: Readonly<Record<AwardShowId, { name: string; ceremonies: readonly string[] }>> = {
  vmas: { name: "MTV Video Music Awards", ceremonies: ["MTV Video Music Awards"] },
  amas: { name: "American Music Awards", ceremonies: ["American Music Awards"] },
  emas: { name: "MTV Europe Music Awards", ceremonies: ["MTV Europe Music Awards"] },
  afrima: { name: "All Africa Music Awards", ceremonies: ["All Africa Music Awards", "All Africa Music Awards (AFRIMA)", "AFRIMA"] },
};

/** The day every show's winners were read in full. */
export const AWARD_WINS_READ_ON = "2026-12-23";

export interface OffBoardAwardWin {
  name: string;
  flag: string;
  show: AwardShowId;
  /** The year of the ceremony. */
  year: number;
  category: string;
  work?: string;
  source: readonly [name: string, url: string];
}

const EMA_AFRICAN_ACT = ["Wikipedia", "https://en.wikipedia.org/wiki/MTV_Europe_Music_Award_for_Best_African_Act"] as const;
const AFRIMA_2015 = ["Music In Africa", "https://www.musicinafrica.net/magazine/diamond-platnumz-and-charlotte-dipanda-win-big-2015-afrima"] as const;
const AFRIMA_2016 = ["Music In Africa", "https://www.musicinafrica.net/magazine/afrima-2016-wizkid-wins-diamond-platnumz-dominates"] as const;
const AFRIMA_2021 = ["Music In Africa", "https://musicinafrica.net/magazine/afrimas-2021-all-winners/"] as const;

export const OFF_BOARD_AWARD_WINS: readonly OffBoardAwardWin[] = [
  // MTV Europe Music Awards
  { name: "Diamond Platnumz", flag: "🇹🇿", show: "emas", year: 2015, category: "Best African Act", source: ["Wikipedia", "https://en.wikipedia.org/wiki/2015_MTV_Europe_Music_Awards"] },
  {
    name: "Diamond Platnumz",
    flag: "🇹🇿",
    show: "emas",
    year: 2015,
    category: "Best Worldwide Act (Africa and India)",
    source: ["Wikipedia", "https://en.wikipedia.org/wiki/MTV_Europe_Music_Award_for_Best_Worldwide_Act"],
  },
  { name: "Diamond Platnumz", flag: "🇹🇿", show: "emas", year: 2023, category: "Best African Act", source: ["Wikipedia", "https://en.wikipedia.org/wiki/2023_MTV_Europe_Music_Awards"] },
  { name: "D’banj", flag: "🇳🇬", show: "emas", year: 2007, category: "Best African Act", source: EMA_AFRICAN_ACT },
  { name: "D’banj", flag: "🇳🇬", show: "emas", year: 2012, category: "Best African Act", source: EMA_AFRICAN_ACT },
  { name: "Ahmed Soultan", flag: "🇲🇦", show: "emas", year: 2012, category: "Best Middle East Act", source: ["Wikipedia", "https://en.wikipedia.org/wiki/2012_MTV_Europe_Music_Awards"] },
  { name: "Ahmed Soultan", flag: "🇲🇦", show: "emas", year: 2013, category: "Best Middle East Act", source: ["Wikipedia", "https://en.wikipedia.org/wiki/2013_MTV_Europe_Music_Awards"] },

  // All Africa Music Awards
  {
    name: "Diamond Platnumz",
    flag: "🇹🇿",
    show: "afrima",
    year: 2014,
    category: "Best Male Artiste in Eastern Africa",
    source: ["WAAfrika Online", "https://www.waafrikaonline.com/2014/12/vanessa-mdee-elani-davido-radio-weasel.html"],
  },
  { name: "Diamond Platnumz", flag: "🇹🇿", show: "afrima", year: 2015, category: "Artiste of the Year", source: AFRIMA_2015 },
  { name: "Diamond Platnumz", flag: "🇹🇿", show: "afrima", year: 2015, category: "Song of the Year", work: "Nasema Nawe", source: AFRIMA_2015 },
  { name: "Diamond Platnumz", flag: "🇹🇿", show: "afrima", year: 2015, category: "Best Male Artiste in Eastern Africa", source: AFRIMA_2015 },
  { name: "Diamond Platnumz", flag: "🇹🇿", show: "afrima", year: 2016, category: "Best Artiste in African Pop", work: "Utanipenda", source: AFRIMA_2016 },
  { name: "Diamond Platnumz", flag: "🇹🇿", show: "afrima", year: 2016, category: "Song of the Year", work: "Utanipenda", source: AFRIMA_2016 },
  { name: "Diamond Platnumz", flag: "🇹🇿", show: "afrima", year: 2016, category: "Best Male Artiste in Eastern Africa", source: AFRIMA_2016 },
  { name: "Diamond Platnumz", flag: "🇹🇿", show: "afrima", year: 2021, category: "Best African Video", work: "Berna Reloaded", source: AFRIMA_2021 },
  {
    name: "Diamond Platnumz",
    flag: "🇹🇿",
    show: "afrima",
    year: 2021,
    category: "Best Artiste, Duo or Group in African Dance or Choreography",
    work: "Berna Reloaded",
    source: AFRIMA_2021,
  },
  {
    name: "Diamond Platnumz",
    flag: "🇹🇿",
    show: "afrima",
    year: 2026,
    category: "Best African Video of the Year",
    work: "Ololufe",
    source: ["AFRIMA", "https://afrima.org/2026/01/21/9th-afrima-rema-beats-davido-burna-boy-tyla-dj-maphorisa-amr-diab-shallipopi-to-win-artiste-of-the-year/"],
  },
];
