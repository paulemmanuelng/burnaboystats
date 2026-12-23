import { cardinalWord } from "../lib/plural";

/**
 * Burna Boy's films, television, award nights, big games, video games,
 * sessions, interviews and brands (Paul, 23 Dec 2026: a page of its own, in the pattern of the
 * other artists' Career Records).
 *
 * Every row was read on its own source page in the board research of 22 and
 * 23 December 2026 (docs/sweeps/board-research-2026-12-23.md), and its line
 * says only what that page says. A programme he was on more than once has one
 * row for each time. Nothing here is counted anywhere else: award wins, live
 * shows and chart places have pages of their own.
 */
export interface ScreenRow {
  /** The day, month or year, as closely as the source gives it (ISO). */
  date: string;
  title: string;
  text: string;
  source: { name: string; url: `https://${string}` };
}

export interface ScreenGroup {
  id: string;
  label: string;
  rows: ScreenRow[];
}

/** The day every row was last read: the page's own date. */
export const FILM_TV_BRANDS_READ_ON = "2026-12-23";

const films: ScreenRow[] = [
  { date: "2026-07", title: "Children of Blood and Bone", text: "Named the film's executive music consultant in July 2026.", source: { name: "BellaNaija", url: "https://www.bellanaija.com/2026/07/tems-executive-producer-children-of-blood-and-bone-soundtrack/" } },
  { date: "2025-06-27", title: "F1", text: "“Don't Let Me Drown”, on F1: The Album, out on 27 June 2025.", source: { name: "NotJustOk", url: "https://notjustok.com/news/burna-boy-mr-eazi-others-shine-on-official-soundtrack-for-upcoming-f1-movie/" } },
  { date: "2024-05", title: "3 Cold Dishes", text: "An executive producer of Asurf Oluseyi's thriller, with his Spaceship Films. He joined in May 2024.", source: { name: "NotJustOk", url: "https://notjustok.com/news/burna-boy-ventures-into-filmmaking-with-3-cold-dishes/" } },
  { date: "2023-07-19", title: "Apple Music Live: Burna Boy", text: "His London Stadium show of June 2023, on Apple Music from 19 July 2023.", source: { name: "Rolling Stone UK", url: "https://www.rollingstone.co.uk/music/burna-boys-historic-london-stadium-show-to-stream-on-apple-music-31281/" } },
  { date: "2022-12", title: "Whiskey", text: "A short documentary on flooding and pollution in Port Harcourt, made as the film for his song.", source: { name: "The Line of Best Fit", url: "https://www.thelineofbestfit.com/news/burna-boy-shares-whiskey-documentary-highlighting-issues-in-nigerian-hometown" } },
  { date: "2022-11", title: "Black Panther: Wakanda Forever", text: "“Alone”, on the soundtrack album of November 2022.", source: { name: "NotJustOk", url: "https://notjustok.com/article/afrobeat-songs-featured-in-hollywood-movies/" } },
  { date: "2022", title: "Top Boy", text: "“Gbona” opens the British series' second Netflix season.", source: { name: "NotJustOk", url: "https://notjustok.com/article/afrobeat-songs-featured-in-hollywood-movies/" } },
  { date: "2021-09-17", title: "Sex Education", text: "The music of “Anybody” plays at the Lagos wedding in the third season.", source: { name: "Pulse Nigeria", url: "https://www.pulse.ng/story/the-nine-nigerian-songs-featured-in-british-tv-series-sex-education-soundtrack-2024081823451927469" } },
  { date: "2021-03", title: "Coming 2 America", text: "A guest on the title song of the soundtrack album, out in March 2021.", source: { name: "Afrocritik", url: "https://afrocritik.com/how-nigerian-music-hollywood/" } },
  { date: "2020-09-19", title: "Nations United", text: "“Level Up”, performed in the film the United Nations made for its 75 years, shown on 19 September 2020.", source: { name: "NotJustOk", url: "https://notjustok.com/news/burna-boy-performs-level-up-for-united-nations-nations-united-watch/" } },
  { date: "2019-11", title: "Queen & Slim", text: "“My Money, My Baby”, recorded for the film and its soundtrack.", source: { name: "NotJustOk", url: "https://notjustok.com/news/did-you-know-burna-boy-is-on-the-queen-and-slim-soundtrack-listen/" } },
  { date: "2019-07-19", title: "The Lion King: The Gift", text: "“Ja Ara E”, on Beyoncé's album for the film.", source: { name: "BellaNaija", url: "https://www.bellanaija.com/2019/07/its-here-listen-to-beyonces-the-lion-king-the-gift-album-feat-wizkid-tiwa-savage-burna-boy-mr-eazi-yemi-alade-tekno/" } },
  { date: "2019-03-26", title: "YouTube Artist Spotlight Story", text: "YouTube Music's own film about his rise, launched on 26 March 2019.", source: { name: "YouTube", url: "https://artists.youtube/news/youtube-teams-up-with-nigerian-musical-sensation-burna-boy-for-latest-artist-spotlight-story/" } },
  { date: "2019", title: "Ballers", text: "“Anybody” and “Innocent Man” play in the fifth season of HBO's comedy.", source: { name: "Afrocritik", url: "https://afrocritik.com/how-nigerian-music-hollywood/" } },
  { date: "2012-11", title: "Gidi Up", text: "In the cast of NdaniTV's web drama about young Lagos, announced in November 2012.", source: { name: "BellaNaija", url: "https://www.bellanaija.com/2012/11/something-for-the-cool-kids-ndanitv-presents-gidi-up-new-web-drama-series-featuring-oreka-godis-lynxxx-burna-boy-temi-dollface-makida-moka/" } },
];

const television: ScreenRow[] = [
  { date: "2025-12-07", title: "The Tonight Show Starring Jimmy Fallon", text: "“Update” and “Love”, on 7 December 2025.", source: { name: "Rolling Stone", url: "https://www.rollingstone.com/music/music-news/burna-boy-perform-love-update-tonight-show-1235479778/" } },
  { date: "2025-11", title: "The Jennifer Hudson Show", text: "An interview on Afrobeats and his grandfather, around the start of November 2025.", source: { name: "NotJustOk", url: "https://notjustok.com/news/burna-boys-recent-tv-appearance-sparks-buzz-after-family-revelation/" } },
  { date: "2022-10-08", title: "Later… with Jools Holland", text: "“Last Last”, on his first time on the BBC show, 8 October 2022.", source: { name: "BBC", url: "https://www.bbc.co.uk/programmes/m001d2cq" } },
  { date: "2022-09-12", title: "The Tonight Show Starring Jimmy Fallon", text: "“Last Last”, live, on 12 September 2022.", source: { name: "NotJustOk", url: "https://notjustok.com/news/reactions-to-burna-boys-performance-on-american-show/" } },
  { date: "2022-04", title: "The Daily Show with Trevor Noah", text: "A second interview, in April 2022, days before he played Madison Square Garden.", source: { name: "NotJustOk", url: "https://notjustok.com/news/takeaways-from-burna-boys-interview-on-the-daily-show-with-trevor-noah/" } },
  { date: "2021-01-04", title: "Late Night with Seth Meyers", text: "A performance, on 4 January 2021.", source: { name: "NotJustOk", url: "https://notjustok.com/news/watch-burna-boys-performance-on-late-night-with-seth-meyers/" } },
  { date: "2020-10", title: "Sky News", text: "An interview on the End SARS protests, in October 2020.", source: { name: "NotJustOk", url: "https://notjustok.com/news/burna-boy-talks-current-stages-of-the-endsars-movement-on-sky-news/" } },
  { date: "2020-08-26", title: "The Tonight Show Starring Jimmy Fallon", text: "“Wonderful” and “Monsters You Made”, on 26 August 2020.", source: { name: "NME", url: "https://www.nme.com/news/music/watch-burna-boy-perform-two-cuts-from-twice-as-tall-for-the-tonight-show-2739678" } },
  { date: "2020-08-26", title: "Big Brother Naija", text: "Twice As Tall was played to the housemates of the fifth season on 26 August 2020.", source: { name: "NotJustOk", url: "https://notjustok.com/news/bbnaija-burna-boy-to-preview-twice-as-tall-to-housemates/" } },
  { date: "2020-04-18", title: "One World: Together at Home", text: "“African Giant” and “Hallelujah”, from his home in Lagos, in Global Citizen's broadcast of 18 April 2020.", source: { name: "OkayAfrica", url: "https://www.okayafrica.com/burna-boy-one-world-together-at-home-global-citizen-concert-performance-african-giant-hallelujah/" } },
  { date: "2019-12-03", title: "The Tonight Show Starring Jimmy Fallon", text: "“Anybody”, live, on 3 December 2019.", source: { name: "NotJustOk", url: "https://notjustok.com/news/burna-boy-performs-anybody-on-the-tonights-show-starring-jimmy-fallon/" } },
  { date: "2019-08-13", title: "The Daily Show with Trevor Noah", text: "An interview, on 13 August 2019.", source: { name: "NotJustOk", url: "https://notjustok.com/news/trevor-noah-hosts-burna-boy-on-daily-show/" } },
  { date: "2019-07-23", title: "Jimmy Kimmel Live!", text: "His first time on the show, with a performance, on 23 July 2019.", source: { name: "Rolling Stone", url: "https://www.rollingstone.com/music/music-news/watch-burna-boy-anybody-kimmel-862768/" } },
  { date: "2013-08", title: "MTV Base Official Naija Top 10", text: "Co-host for a week in August 2013, with his own “Run My Race” at No. 5.", source: { name: "BellaNaija", url: "https://www.bellanaija.com/2013/08/p-squares-personally-still-no-1-on-the-mtv-base-official-naija-top-10-chart-burna-boy-co-hosts/" } },
];

/** Performances at award shows. What he won there is on /records/awards. */
const awardNights: ScreenRow[] = [
  { date: "2024-02-04", title: "Grammy Awards", text: "“On Form”, “City Boys” and “Sittin' on Top of the World”, the last with Brandy and 21 Savage, on 4 February 2024.", source: { name: "NME", url: "https://www.nme.com/news/music/watch-burna-boy-perform-with-brandy-and-21-savage-at-grammys-2024-3582714" } },
  { date: "2022-05-15", title: "Billboard Music Awards", text: "“Last Last” and “Kilometre”, to close the show in Las Vegas, on 15 May 2022.", source: { name: "OkayAfrica", url: "https://www.okayafrica.com/burna-boy-billboard-awards-live/" } },
  { date: "2021-03-14", title: "Grammy Awards Premiere Ceremony", text: "“Level Up”, “Onyeka” and “Ye”, to close the ceremony where Twice As Tall won, on 14 March 2021.", source: { name: "Grammy.com", url: "https://www.grammy.com/news/burna-boy-wins-best-global-music-album-twice-tall-2021-grammy-awards-show/" } },
  { date: "2020-10", title: "BET Hip Hop Awards", text: "“Monsters You Made”, before footage of the End SARS protests and with Chris Martin on screen, in October 2020.", source: { name: "OkayAfrica", url: "https://www.okayafrica.com/watch-burna-boy-chris-martins-electric-performance-at-the-bet-hip-hop-awards-2020/187818" } },
  { date: "2020-02-18", title: "BRIT Awards", text: "“Own It”, with Stormzy, and his own “Anybody”, at The O2 in London on 18 February 2020.", source: { name: "NME", url: "https://www.nme.com/news/music/stormzy-explosive-guest-heavy-brit-awards-performance-fans-react-2611398" } },
];

const WORLD_CUP_SONG = "FIFA World Cup 2026";
const games: ScreenRow[] = [
  { date: "2026-10-25", title: "NFL Paris Game", text: "The halftime show of France's first NFL regular-season game, at the Stade de France, on 25 October 2026.", source: { name: "NotJustOk", url: "https://notjustok.com/news/highlight-of-burna-boys-nfl-halftime-performance-in-france/" } },
  { date: "2026-07-19", title: "FIFA World Cup final", text: "“Dai Dai”, with Shakira, in the halftime show at MetLife Stadium, on 19 July 2026.", source: { name: "NBC New York", url: "https://www.nbcnewyork.com/world-cup/2026-world-cup-final-halftime-show/6527713/" } },
  { date: "2026-06-11", title: "FIFA World Cup opening ceremony", text: "“Dai Dai”, with Shakira, in Mexico City's Azteca stadium, on 11 June 2026.", source: { name: "Rolling Stone", url: "https://www.rollingstone.com/music/music-news/shakira-burna-boy-perform-dai-dai-fifa-2026-world-cup-1235574123/" } },
  { date: "2026-05-15", title: WORLD_CUP_SONG, text: "“Dai Dai”, with Shakira, the tournament's official song.", source: { name: "FIFA", url: "https://inside.fifa.com/organisation/media-releases/shakira-burna-boy-dai-dai-official-world-cup-2026" } },
  { date: "2025-07-29", title: "England women's Euro 2025 homecoming", text: "“For My Hand” before Buckingham Palace, a surprise for head coach Sarina Wiegman, on 29 July 2025.", source: { name: "England Football", url: "https://www.englandfootball.com/articles/2025/Jul/29/sarina-wiegman-euro-2025-homecoming-celebrations-burna-boy-dance-20252907" } },
  { date: "2023-06-10", title: "UEFA Champions League final", text: "The opening show in Istanbul, with Anitta, on 10 June 2023. He sang “Last Last” and “It's Plenty”.", source: { name: "NotJustOk", url: "https://notjustok.com/sports/burna-boys-performance-at-the-champions-league-finals/" } },
  { date: "2023-02-19", title: "NBA All-Star Game", text: "The halftime show in Salt Lake City, with Rema and Tems, on 19 February 2023.", source: { name: "NotJustOk", url: "https://notjustok.com/news/burna-boy-rema-tems-performance-at-nba-halftime-show/" } },
];

const videoGames: ScreenRow[] = [
  { date: "2026-11-19", title: "Grand Theft Auto VI", text: "“Bigger”, on the game's official album, and one of the two voices of its African station, AfroBank FM.", source: { name: "Hypebeast", url: "https://hypebeast.com/2026/10/gta-6-radio-stations-host-lineup-details" } },
  { date: "2020-12-15", title: "Grand Theft Auto Online: The Cayo Perico Heist", text: "“Gettin' Money”, the song of the December 2020 update and its trailer.", source: { name: "NotJustOk", url: "https://notjustok.com/news/burna-boys-new-single-gettin-money-premieres-on-trailer-of-grand-theft-auto/" } },
  { date: "2020-10", title: "FIFA 21", text: "“Location”, with Dave, on the soundtrack.", source: { name: "NotJustOk", url: "https://notjustok.com/news/rema-on-fifa-22-soundtrack/" } },
  { date: "2019-12", title: "Grand Theft Auto Online", text: "“Killin Dem”, with Zlatan, on the new station iFruit Radio in December 2019.", source: { name: "NotJustOk", url: "https://notjustok.com/news/burna-boy-zlatan-ibile-naira-marley-make-gta-5-radio-station-playlist/" } },
];

const sessions: ScreenRow[] = [
  { date: "2021-11", title: "Men's Health", text: "A video interview on what he eats, in November 2021.", source: { name: "NotJustOk", url: "https://notjustok.com/news/burna-boy-on-mens-health-magazine-video/" } },
  { date: "2021-09", title: "Architectural Digest, Open Door", text: "A tour of his home in Lagos, in September 2021.", source: { name: "BellaNaija", url: "https://www.bellanaija.com/2021/09/a-tour-of-burna-boy-lagos-home/" } },
  { date: "2020-10", title: "BBC Radio 1Xtra Live", text: "“Real Life”, performed for the 2020 edition, which Tiwa Savage also played.", source: { name: "BellaNaija", url: "https://www.bellanaija.com/2020/10/burna-boy-tiwa-savage-1xtra/" } },
  { date: "2020-08", title: "The Breakfast Club", text: "A second interview on New York's Power 105.1, in August 2020, a week after Twice As Tall.", source: { name: "NotJustOk", url: "https://notjustok.com/news/burna-boy-talks-power-of-black-unity-on-the-breakfast-club-watch-full-video/" } },
  { date: "2019-07-26", title: "The Breakfast Club", text: "An interview on Power 105.1 the day African Giant came out, 26 July 2019.", source: { name: "BellaNaija", url: "https://www.bellanaija.com/2019/07/burna-boy-on-the-breakfast-club-watch-him-talk-about-fusing-hip-hop-with-afrobeat-fela-kuti-inspiration-nipsey-hussle-more/" } },
  { date: "2019-07", title: "Apple Music Up Next", text: "A short documentary, and an interview with Julie Adenuga on Beats 1, in July 2019.", source: { name: "OkayAfrica", url: "https://www.okayafrica.com/burna-boy-is-apple-musics-new-up-next-artist/245246" } },
  { date: "2019", title: "NPR Tiny Desk Concert", text: "Four songs: “Gbona”, “Wetin Man Go Do”, “Dangote” and “Ye”.", source: { name: "BellaNaija", url: "https://www.bellanaija.com/2026/07/our-favourite-tiny-desk-concert-performances-by-nigerian-artists/" } },
  { date: "2016-10", title: "Noisey, The Questionnaire of Life", text: "A filmed interview for VICE's music channel, in October 2016.", source: { name: "BellaNaija", url: "https://www.bellanaija.com/2016/10/what-kind-of-stupid-question-is-that-burna-boy-to-reporter-asking-him-to-pick-between-wizkid-fela-kuti-beenie-man/" } },
  { date: "2016-07", title: "Tim Westwood TV, Crib Session", text: "Fifteen minutes of freestyle, in July 2016.", source: { name: "BellaNaija", url: "https://www.bellanaija.com/2016/07/watch-burna-boys-15-minute-freestyle-on-tim-westwoods-crib-session/" } },
  { date: "2016-06", title: "Factory78 TV", text: "An interview on his return to the UK, in June 2016.", source: { name: "BellaNaija", url: "https://www.bellanaija.com/2016/06/i-never-asked-you-to-write-about-me-burna-boy-has-a-message-for-nigerian-bloggers-in-this-interesting-interview/" } },
  { date: "2015-06", title: "The Truth with Olisa Adibua", text: "An interview on his new label, and on being left out of the MTV Base awards, in June 2015.", source: { name: "BellaNaija", url: "https://www.bellanaija.com/2015/06/burna-boy-talks-new-label-new-music-not-being-nominated-for-the-mtv-base-2015-mama-awards-on-the-truth-with-olisa-adibua/" } },
  { date: "2014-11", title: "Soundcity", text: "An interview on leaving Aristokrat Records, in November 2014.", source: { name: "BellaNaija", url: "https://www.bellanaija.com/2014/11/what-has-burna-boy-been-up-to-watch-as-he-speaks-on-aristokrat-split-daddy-showkeys-influence-new-international-deals/" } },
  { date: "2014-08", title: "Tracy Nwapa's Reality Access", text: "An interview, in the August 2014 episode with DRB Lasgidi and Ms. Jaie.", source: { name: "BellaNaija", url: "https://www.bellanaija.com/2014/08/burna-boy-ms-jaie-drb-lasgidi-watch-episode-5-of-tracy-nwapas-reality-access/" } },
  { date: "2013-08", title: "The Juice, NdaniTV", text: "An interview with Toolz in August 2013, days after L.I.F.E came out.", source: { name: "BellaNaija", url: "https://www.bellanaija.com/2013/08/must-watch-video-burna-boy-gives-toolz-all-the-scoop-on-his-superstar-life-on-ndani-tvs-the-juice/" } },
  { date: "2013-07", title: "Jimmy's Jump Off", text: "A freestyle on Cool DJ Jimmy Jatt's show, in July 2013.", source: { name: "BellaNaija", url: "https://www.bellanaija.com/2013/07/you-dont-war-watch-burna-boys-freestyle-session-on-jimmys-jump-off/" } },
  { date: "2013-01", title: "Soundcity, 1 on 1 with Moet Abebe", text: "An interview, in January 2013.", source: { name: "BellaNaija", url: "https://www.bellanaija.com/2013/01/moet-abebe-goes-1-on-1-with-burna-boy-watch-the-soundcity-interview/" } },
];

/** A deal's own brand, where the row's title says more than the name. */
export interface BrandRow extends ScreenRow {
  brand: string;
  /** He was named its ambassador (the source's word), not only seen in a campaign. */
  ambassador?: true;
}

export const brandRows: BrandRow[] = [
  { date: "2026-01", brand: "Sporty Group", ambassador: true, title: "Sporty Group (SportyBet)", text: "Global ambassador. The campaign For Everybody came out in January 2026, and its television advert in February.", source: { name: "Graphic Online", url: "https://www.graphic.com.gh/entertainment/showbiz-news/burna-boy-sporty-group-launch-global-campaign-celebrating-african-culture-and-influence.html" } },
  { date: "2025-09", brand: "On", ambassador: true, title: "On", text: "Global ambassador of the sportswear label, unveiled in September 2025.", source: { name: "NotJustOk", url: "https://notjustok.com/news/burna-boy-named-global-ambassador-for-sportswear-brand-on/" } },
  { date: "2024-08", brand: "BOSS", title: "BOSS", text: "The campaign of August 2024, with David Beckham, Naomi Campbell and Gisele Bündchen.", source: { name: "NotJustOk", url: "https://notjustok.com/news/video-of-burna-boys-mum-reacting-to-his-boss-campaign/" } },
  { date: "2022-11", brand: "oraimo", ambassador: true, title: "oraimo", text: "Brand ambassador, named in November 2022.", source: { name: "NotJustOk", url: "https://notjustok.com/news/burna-boy-announced-as-oraimos-new-brand-ambassador/" } },
  { date: "2022-11", brand: "Burberry", title: "Burberry, The Night Before", text: "The festive campaign of November 2022, with Shakira.", source: { name: "NotJustOk", url: "https://notjustok.com/news/burna-boy-feature-in-burberrys-christmas-campaign-alongside-shakira/" } },
  { date: "2022-02", brand: "Calvin Klein", title: "Calvin Klein", text: "The Spring 2022 campaign, with Solange and Dominic Fike.", source: { name: "NotJustOk", url: "https://notjustok.com/news/burna-boy-calvin-klein-campaign-with-solange/" } },
  { date: "2021-12-10", brand: "Dior", title: "Dior", text: "He read from On the Road in the video campaign for the Men's Fall 2022 show, out on 10 December 2021.", source: { name: "NotJustOk", url: "https://notjustok.com/news/burna-boy-in-dior-men-campaign-2022-video/" } },
  { date: "2021-02-22", brand: "Spotify", title: "Spotify", text: "The voice of the clip that announced its launch in Nigeria and other African countries, on 22 February 2021.", source: { name: "NotJustOk", url: "https://notjustok.com/news/spotify-set-to-launch-in-nigeria-burna-boy-joins-campaign/" } },
  { date: "2021", brand: "Pepsi", title: "Pepsi, Fizz to Life", text: "“Rotate”, with Becky G, the song of its worldwide campaign with the Champions League.", source: { name: "NotJustOk", url: "https://notjustok.com/article/pepsis-most-iconic-music-collaborations/" } },
  { date: "2021", brand: "Chipper Cash", ambassador: true, title: "Chipper Cash", text: "Global ambassador of the payments app.", source: { name: "Innovation Village", url: "https://innovation-village.com/chipper-cash-launches-in-the-united-states-engages-burna-boy-as-its-global-ambassador" } },
  { date: "2020-09-30", brand: "boohooMAN", title: "boohooMAN", text: "A streetwear collection he designed with the label, in September 2020.", source: { name: "BellaNaija", url: "https://www.bellanaija.com/2020/09/burna-boy-x-boohooman-collection/" } },
  { date: "2019-06-30", brand: "Pepsi", ambassador: true, title: "Pepsi", text: "Brand ambassador, unveiled with Teni on stage at the Big Brother Naija opening show, 30 June 2019.", source: { name: "BellaNaija", url: "https://www.bellanaija.com/2019/07/pepsi-new-brand-ambassadors/" } },
  { date: "2019-01", brand: "Star Lager", ambassador: true, title: "Star Lager", text: "The beer's first brand ambassador, announced in January 2019.", source: { name: "Marketing Edge", url: "https://marketingedge.com.ng/star-radler-goes-bullish-as-it-partners-tiwa-savage-to-drive-brand-growth/" } },
  { date: "2016-05-12", brand: "the Nigerian Stock Exchange", ambassador: true, title: "Nigerian Stock Exchange", text: "An ambassador of its Corporate Challenge, with Seyi Shay, from 12 May 2016.", source: { name: "BellaNaija", url: "https://www.bellanaija.com/2016/05/seyi-shay-burna-boy-announced-as-ambassadors-for-nses-corporate-challenge/" } },
  { date: "2015-12-28", brand: "Martell", ambassador: true, title: "Martell", text: "Ambassador of the cognac, from 28 December 2015.", source: { name: "BellaNaija", url: "https://www.bellanaija.com/2015/12/burna-boy-is-officially-a-martell-ambassador/" } },
  { date: "2015-08-14", brand: "Hennessy", title: "Hennessy Artistry", text: "A headliner of the 2015 edition in Lagos, with Praiz and Vector.", source: { name: "BellaNaija", url: "https://www.bellanaija.com/2015/08/vector-praiz-burna-boy-announced-as-hennessy-artistry-headliners-for-2015-photos-from-the-unveiling/" } },
  { date: "2013-05", brand: "Glo", ambassador: true, title: "Globacom (Glo)", text: "Already an ambassador in May 2013, the year of his first album.", source: { name: "BellaNaija", url: "https://www.bellanaija.com/2013/05/find-out-about-dbanj-tiwa-savage-nadia-buari-banky-w-oluchi-dencia-iyanya-lynxxx-more-in-episode-3-of-workflow-your-weekly-entertainment-news-bulletin/" } },
];

/** The seven groups, in the page's order; every one runs newest first. */
export const screenGroups: ScreenGroup[] = [
  { id: "films-and-series", label: "Films & series", rows: films },
  { id: "television", label: "Television", rows: television },
  { id: "award-nights", label: "Award nights", rows: awardNights },
  { id: "big-games", label: "The big games", rows: games },
  { id: "video-games", label: "Video games", rows: videoGames },
  { id: "sessions-and-interviews", label: "Sessions & interviews", rows: sessions },
  { id: "brands", label: "Brands", rows: brandRows },
];

const allRows = screenGroups.flatMap((g) => g.rows);
/** Every row of the page: the figure its card, its row and the search quote. */
export const screenCount = allRows.length;
export const onScreenCount = screenCount - brandRows.length;
/** Each brand once, newest first: Pepsi has two rows. */
export const brands = [...new Set(brandRows.map((r) => r.brand))];
export const ambassadorBrands = [...new Set(brandRows.filter((r) => r.ambassador).map((r) => r.brand))];
export const earliestScreenYear = Math.min(...allRows.map((r) => Number(r.date.slice(0, 4))));
export const screenYear = (r: Pick<ScreenRow, "date">) => r.date.slice(0, 4);

const list = (names: readonly string[]) => (names.length < 2 ? (names[0] ?? "") : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`);
const yearsOf = (title: string) => list([...new Set(television.filter((r) => r.title === title).map(screenYear))].sort());
const FALLON = "The Tonight Show Starring Jimmy Fallon";

/** The page's questions, answered from the rows above. */
export const screenFaqs = [
  {
    q: "Which brands has Burna Boy worked with?",
    a: `${cardinalWord(brands.length)[0].toUpperCase()}${cardinalWord(brands.length).slice(1)} brands are on record: ${list(brands)}. He was named an ambassador of ${cardinalWord(ambassadorBrands.length)} of them: ${list(ambassadorBrands)}.`,
  },
  {
    q: "Has Burna Boy acted in a film or series?",
    a: "Yes: he was in the cast of Gidi Up, NdaniTV's web drama about young Lagos, announced in November 2012. His other film work is behind the camera and on the soundtrack: he is an executive producer of 3 Cold Dishes and the executive music consultant of Children of Blood and Bone.",
  },
  {
    q: "Which American TV shows has Burna Boy been on?",
    a: `He performed on Jimmy Kimmel Live! (${yearsOf("Jimmy Kimmel Live!")}), Late Night with Seth Meyers (${yearsOf("Late Night with Seth Meyers")}) and The Tonight Show Starring Jimmy Fallon (${yearsOf(FALLON)}). He was interviewed on The Daily Show with Trevor Noah (${yearsOf("The Daily Show with Trevor Noah")}) and The Jennifer Hudson Show (${yearsOf("The Jennifer Hudson Show")}).`,
  },
  {
    q: "Which award shows has Burna Boy performed at?",
    a: `On record: ${list(awardNights.map((r) => `the ${r.title} in ${screenYear(r)}`))}.`,
  },
  {
    q: "Which big sports events has Burna Boy performed at?",
    a: `${list(games.filter((r) => r.title !== WORLD_CUP_SONG).map((r) => `the ${r.title} (${screenYear(r)})`)).replace(/^t/, "T")}.`,
  },
  {
    q: "Which video games have Burna Boy's music in them?",
    a: "Grand Theft Auto Online, FIFA 21 and Grand Theft Auto VI, whose official album has his song “Bigger”.",
  },
] as const;
