/**
 * The award shows Africa's Biggest counts wins at, and the wins of artists on
 * those leaderboards whom the Board doesn't list (Paul, 23 Dec 2026: "Yes, add
 * them"). The Board's own artists' wins are read from their Career pages
 * (career.<slug>.ts), where every row carries its source; each row here is
 * one win, with the winners list or report it was read in.
 *
 * The first four shows' winners were read in full on 23 Dec 2026, for every
 * African artist: the MTV Video Music Awards from 1984, the American Music
 * Awards from 1974, the MTV Europe Music Awards from 1994 and every All Africa
 * Music Awards from 2014. A leaderboard shows the first three places, so an
 * artist on it with fewer wins than the third place isn't listed here.
 *
 * The Grammy Awards and the BET Awards joined on 30 Dec 2026, each read in
 * full that day: every Grammy ceremony to the 68th (1 Feb 2026), from the
 * Recording Academy's artist and ceremony pages, and every BET Awards from
 * 2001 to 2026, from BET's own winners pages. A Grammy counts as the Academy
 * credits it to the artist, lead, featured or shared, in the competitive
 * categories only: a group counts as itself, so a member's credit for the
 * group's win doesn't count again; producer, engineer, arranger, songwriter
 * and video-director credits don't count, and neither do special merit
 * honours such as the Lifetime Achievement Award. A BET Award counts in every
 * category, the international awards included; the BET Hip Hop Awards are a
 * separate show. No African music artist off the Board has more than one BET
 * Award, so none is listed here. Idris Elba's two (Best Actor, 2010 and 2011)
 * are an actor's, and BET calls him British.
 *
 * What counts is what a show's winners list credits to the artist: featured
 * and shared credits count, and so does a video award, for each artist
 * credited on the video (as the Career pages count Wizkid's 2021 VMA for the
 * cinematography of "Brown Skin Girl"). A regional award counts where the show
 * names a winner for the region: MTV's Best African Act, its Best Middle East
 * Act and its 2015–17 Best Worldwide Act winners by region. A voting round that
 * led only to one overall winner does not.
 */

export type AwardShowId = "vmas" | "amas" | "emas" | "afrima" | "grammys" | "bet";

/** Each show, by the names the Career pages file its ceremonies under, and the
 *  day its winners were read in full. */
export const AWARD_SHOWS: Readonly<Record<AwardShowId, { name: string; ceremonies: readonly string[]; readOn: string }>> = {
  vmas: { name: "MTV Video Music Awards", ceremonies: ["MTV Video Music Awards"], readOn: "2026-12-23" },
  amas: { name: "American Music Awards", ceremonies: ["American Music Awards"], readOn: "2026-12-23" },
  emas: { name: "MTV Europe Music Awards", ceremonies: ["MTV Europe Music Awards"], readOn: "2026-12-23" },
  afrima: { name: "All Africa Music Awards", ceremonies: ["All Africa Music Awards", "All Africa Music Awards (AFRIMA)", "AFRIMA"], readOn: "2026-12-23" },
  grammys: { name: "Grammy Awards", ceremonies: ["Grammy Awards"], readOn: "2026-12-30" },
  // Never "BET Hip Hop Awards": that is a separate show.
  bet: { name: "BET Awards", ceremonies: ["BET Awards"], readOn: "2026-12-30" },
};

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
const GRAMMY_KIDJO = ["Recording Academy", "https://www.grammy.com/artists/angelique-kidjo/9915/"] as const;
const GRAMMY_LADYSMITH = ["Recording Academy", "https://www.grammy.com/artists/ladysmith-black-mambazo/9949/"] as const;
const GRAMMY_TOURE = ["Recording Academy", "https://www.grammy.com/artists/ali-farka-toure/6452/"] as const;
const GRAMMY_SOWETO = ["Recording Academy", "https://www.grammy.com/artists/soweto-gospel-choir/8063/"] as const;
const GRAMMY_KELLERMAN = ["Recording Academy", "https://www.grammy.com/artists/wouter-kellerman/18528/"] as const;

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

  // Grammy Awards, each year the ceremony's, as the Recording Academy's pages give it
  { name: "Angélique Kidjo", flag: "🇧🇯", show: "grammys", year: 2008, category: "Best Contemporary World Music Album", work: "Djin Djin", source: GRAMMY_KIDJO },
  { name: "Angélique Kidjo", flag: "🇧🇯", show: "grammys", year: 2015, category: "Best World Music Album", work: "Eve", source: GRAMMY_KIDJO },
  { name: "Angélique Kidjo", flag: "🇧🇯", show: "grammys", year: 2016, category: "Best World Music Album", work: "Sings", source: GRAMMY_KIDJO },
  { name: "Angélique Kidjo", flag: "🇧🇯", show: "grammys", year: 2020, category: "Best World Music Album", work: "Celia", source: GRAMMY_KIDJO },
  { name: "Angélique Kidjo", flag: "🇧🇯", show: "grammys", year: 2022, category: "Best Global Music Album", work: "Mother Nature", source: GRAMMY_KIDJO },
  { name: "Ladysmith Black Mambazo", flag: "🇿🇦", show: "grammys", year: 1988, category: "Best Traditional Folk Recording", work: "Shaka Zulu", source: GRAMMY_LADYSMITH },
  { name: "Ladysmith Black Mambazo", flag: "🇿🇦", show: "grammys", year: 2005, category: "Best Traditional World Music Album", work: "Raise Your Spirit Higher", source: GRAMMY_LADYSMITH },
  { name: "Ladysmith Black Mambazo", flag: "🇿🇦", show: "grammys", year: 2009, category: "Best Traditional World Music Album", work: "Ilembe: Honoring Shaka Zulu", source: GRAMMY_LADYSMITH },
  // A tie: the Gipsy Kings won the category too.
  { name: "Ladysmith Black Mambazo", flag: "🇿🇦", show: "grammys", year: 2014, category: "Best World Music Album", work: "Live: Singing for Peace Around the World", source: GRAMMY_LADYSMITH },
  {
    name: "Ladysmith Black Mambazo",
    flag: "🇿🇦",
    show: "grammys",
    year: 2018,
    category: "Best World Music Album",
    work: "Shaka Zulu Revisited: 30th Anniversary Celebration",
    source: GRAMMY_LADYSMITH,
  },
  // With Ry Cooder (1995) and Toumani Diabaté (2006 and 2011); the 2011 album won after his death in 2006.
  { name: "Ali Farka Touré", flag: "🇲🇱", show: "grammys", year: 1995, category: "Best World Music Album", work: "Talking Timbuktu", source: GRAMMY_TOURE },
  { name: "Ali Farka Touré", flag: "🇲🇱", show: "grammys", year: 2006, category: "Best Traditional World Music Album", work: "In the Heart of the Moon", source: GRAMMY_TOURE },
  { name: "Ali Farka Touré", flag: "🇲🇱", show: "grammys", year: 2011, category: "Best Traditional World Music Album", work: "Ali and Toumani", source: GRAMMY_TOURE },
  { name: "Soweto Gospel Choir", flag: "🇿🇦", show: "grammys", year: 2007, category: "Best Traditional World Music Album", work: "Blessed", source: GRAMMY_SOWETO },
  { name: "Soweto Gospel Choir", flag: "🇿🇦", show: "grammys", year: 2008, category: "Best Traditional World Music Album", work: "African Spirit", source: GRAMMY_SOWETO },
  { name: "Soweto Gospel Choir", flag: "🇿🇦", show: "grammys", year: 2019, category: "Best World Music Album", work: "Freedom", source: GRAMMY_SOWETO },
  // Shared with Ricky Kej (2015), with Zakes Bantwini and Nomcebo Zikode (2023), and with Eru Matsumoto and Chandrika Tandon (2025).
  { name: "Wouter Kellerman", flag: "🇿🇦", show: "grammys", year: 2015, category: "Best New Age Album", work: "Winds of Samsara", source: GRAMMY_KELLERMAN },
  { name: "Wouter Kellerman", flag: "🇿🇦", show: "grammys", year: 2023, category: "Best Global Music Performance", work: "Bayethe", source: GRAMMY_KELLERMAN },
  { name: "Wouter Kellerman", flag: "🇿🇦", show: "grammys", year: 2025, category: "Best New Age, Ambient, or Chant Album", work: "Triveni", source: GRAMMY_KELLERMAN },
];
