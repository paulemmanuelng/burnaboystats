/**
 * MOLIY’s career records: the shows, the award results, the firsts, the
 * albums and shared songs, the films, the deals and the honours that the
 * Career Records pages list (lib/boardFeeds/career.ts). Every row names its
 * source; careers.ts holds the rules a row has to meet.
 *
 * How they were gathered (22 and 23 Dec 2026): the press and the bodies'
 * own pages from the artist's first year on, each row's page opened and read
 * against the row, then read again by a second reader. A show counts as
 * played only where a report says it happened. A nomination whose result no
 * page gives is listed as a nomination.
 */
import type { Career } from "./careers";

export const moliyCareer: Career = {
  slug: "moliy",
  readOn: "2026-12-23",
  born: { date: "2001-10-04", place: "Accra, Ghana", source: ["DailyGuide", "https://dailyguidenetwork.com/moliy-graces-billboard-magazine-cover/"] },

  // Newest first. A date is as exact as its source: a day, a month or a year.
  shows: [
    { date: "2026-06-24", kind: "guest", status: "unconfirmed", event: "Skillibeng: Badman She Love Tour", venue: "Cry Baby", city: "Oakland", c: "US", sources: [["DancehallMag", "https://www.dancehallmag.com/2026/06/24/news/skillibeng-brings-bad-man-she-love-tour-to-oakland-on-june-24-with-moliy.html"]] },
    { date: "2026-05-24", kind: "guest", status: "unconfirmed", event: "Skillibeng: Badman She Love Tour", city: "New York", c: "US", sources: [["Ghana Weekend", "https://ghanaweekend.com/2026/04/07/from-hit-song-to-world-stage-moliy-joins-skillibeng-for-north-american-tour/"], ["MyJoyOnline", "https://www.myjoyonline.com/moliy-releases-baddies-3-moliy-mixtape-featuring-tyla-sarkodie-shenseea-and-skillibeng/"], ["Music In Africa", "https://musicinafrica.net/magazine/ghana-moliy-announces-baddies-moliy-mixtape-unveils-featured-artists/"]] },
    { date: "2025-12-28", kind: "festival", event: "AfroFuture", venue: "El Wak Sports Stadium", city: "Accra", c: "GH", sources: [["Yen", "https://yen.com.gh/entertainment/music/297163-afrofuture-day-1-asake-moliy-king-paluta-king-promise-set-el-wak-stadium-ablaze/"], ["MyJoyOnline", "https://www.myjoyonline.com/afrofuture-festival-day-one-delivers-late-night-thrills-as-asake-shuts-down-the-stage/"], ["Ghana Weekend", "https://ghanaweekend.com/2025/12/30/asake-rema-kidi-and-more-thrill-fans-at-afrofuture-festival-2025/"]] },
    { date: "2025-12-21", kind: "festival", status: "unconfirmed", event: "Coca-Cola Rhythm Unplugged (Flytime Fest)", venue: "Eko Convention Centre", city: "Lagos", c: "NG", sources: [["NotJustOk", "https://notjustok.com/news/flytime-confirms-full-lineup-for-coca-cola-rhythm-unplugged-2025-in-lagos/"]] },
    { date: "2025-11-15", kind: "festival", event: "Tidal Rave Festival", venue: "La Palm Royal Beach Hotel", city: "Accra", c: "GH", sources: [["DailyGuide Network", "https://dailyguidenetwork.com/shatta-wale-olivetheboy-ayra-starr-thrill-tidal-rave-patrons/"]] },
    { date: "2025-11-08", kind: "festival", event: "Afro Nation Punta Cana", venue: "Pearl Beach Club", city: "Punta Cana", c: "DO", sources: [["Hip-HopVibe", "https://hip-hopvibe.com/news/sexyy-red-olamide-and-more-headline-afro-nation-punta-cana/"], ["Audible Treats", "https://audibletreats.com/afro-nation_pr22/"]] },
    { date: "2025-10", kind: "guest", event: "Spotify’s Greasy Tunes Café", city: "Lagos", c: "NG", sources: [["Spotify", "https://newsroom.spotify.com/2025-10-28/greasy-tunes-cafe-lagos-pop-up/"], ["BrandSpur Nigeria", "https://brandspurng.com/2025/10/14/odumodublvck-the-cavemen-ignite-fans-with-hip-hop-and-ancestral-grooves-at-greasy-tunes/"]] },
    { date: "2025-07-19", kind: "festival", status: "unconfirmed", event: "BLASTFEST", venue: "Fisher Pavilion, Seattle Center", city: "Seattle", c: "US", sources: [["Seattle Center", "https://centerspotlight.seattle.gov/2025/04/15/blastfest-returns-july-19-with-its-biggest-lineup-yet/"]] },
    { date: "2025-07-17", kind: "festival", event: "Reggae Sumfest (Global Fete)", venue: "Catherine Hall Stadium", city: "Montego Bay", c: "JM", sources: [["Jamaica Observer", "https://www.jamaicaobserver.com/2025/07/24/moliy-grateful-support/"], ["Caribbean National Weekly", "https://www.caribbeannationalweekly.com/posts/reggae-sumfest-2025-stalk-ashley-yung-bredda-moliy-shine-sound-clash-ignites"], ["Jamaica Observer", "https://www.jamaicaobserver.com/2025/05/30/reggae-sumfest-2025-ignites-buzz-star-studded-montego-bay-launch/"]] },
    { date: "2025-07-13", kind: "guest", event: "Wireless Festival (Vybz Kartel’s set)", venue: "Finsbury Park", city: "London", c: "GB", sources: [["Kaboom", "https://www.kaboommag.com/post/wireless-spectacular-drake-shares-stage-with-dancehall-heavyweights-in-historic-finale"], ["Music In Africa", "https://musicinafrica.net/magazine/ghana-moliy-shares-new-single-backie/"]] },
    { date: "2025-07-12", kind: "festival", event: "Ghana Party in the Park (20th edition)", venue: "Barnet Playing Fields", city: "London", c: "GB", sources: [["MyJoyOnline", "https://www.myjoyonline.com/ghana-party-in-the-park-2025-was-a-great-success-albert-nii-amartey-armah/"], ["Yen", "https://yen.com.gh/entertainment/celebrities/287639-moliys-performances-memorable-singer-reacts-strongly-nyb-negative-comments/"]] },
    { date: "2025-07-05", kind: "festival", event: "Essence Festival of Culture", venue: "Caesars Superdome", city: "New Orleans", c: "US", sources: [["Hype Hair", "https://hypehair.com/8299/curls-culture-concerts-essence-festival-2025-was-a-crown-worthy-celebration/"], ["Jamaica Observer", "https://www.jamaicaobserver.com/2025/07/24/moliy-grateful-support/"], ["NotJustOk", "https://notjustok.com/news/davido-to-perform-at-2025-essence-festival-of-culture-in-new-orleans/"]] },
    { date: "2025-06-26", kind: "festival", status: "unconfirmed", event: "AfroJam Jamaica", venue: "Wavz Beach", city: "Negril", c: "JM", sources: [["DancehallMag", "https://www.dancehallmag.com/2025/04/30/news/moliy-yung-wylin-and-more-to-perform-at-afrojam-jamaica.html"]] },
    { date: "2025-06-20", kind: "festival", event: "Hot 97 Summer Jam, Who’s Next Festival Stage", venue: "Mulberry Commons, outside the Prudential Center", city: "Newark", c: "US", sources: [["The Knockturnal", "https://theknockturnal.com/hot-97s-summer-jam-2025-ignites-newark-with-an-unforgettable-night-of-hip-hop/"]] },
    { date: "2025-06-09", kind: "guest", event: "BET Awards", venue: "Peacock Theater", city: "Los Angeles", c: "US", sources: [["OkayAfrica", "https://www.okayafrica.com/how-african-stars-showed-up-at-the-2025-bet-awards-red-carpet/282307"], ["DailyGuide Network", "https://dailyguidenetwork.com/moliy-flies-ghanas-flag-high-with-bet-awards-performance/"]] },
    { date: "2025-05-31", kind: "festival", status: "absent", event: "One Caribbean Music Festival", venue: "Queen’s Park Savannah", city: "Port of Spain", c: "TT", sources: [["World Music Views", "https://worldmusicviews.com/vybz-kartel-moliy-pull-out-of-2025-one-caribbean-music-festival-lineup-over-contract-obligations/"]] },
    { date: "2025-05-10", kind: "guest", event: "Telecel Ghana Music Awards (26th)", venue: "Grand Arena, Accra International Conference Centre", city: "Accra", c: "GH", sources: [["Pulse Ghana", "https://www.pulse.com.gh/story/tgma-2025-7-grammy-worthy-performances-that-set-social-media-ablaze-2025051213425608107"], ["Yen", "https://yen.com.gh/entertainment/music/283223-tgma-2025-top-performances-ghanaian-artistes-event/"]] },
    { date: "2025-04-12", kind: "guest", event: "Reggae Fest: The Return of Vybz Kartel", venue: "Barclays Center", city: "Brooklyn", c: "US", sources: [["World Music Views", "https://worldmusicviews.com/put-some-respect-on-dancehalls-name-cj-milan-of-reggae-fest-breaks-down-the-history-making-vybz-kartel-return-at-barclays/"], ["Yen", "https://yen.com.gh/entertainment/281512-vybz-kartel-signs-moliy-joint-performance-hints-coming-ghana-december/"]] },
    { date: "2024-12-21", kind: "guest", event: "Black Sherif’s Zaama Disco", venue: "Untamed Empire", city: "Accra", c: "GH", sources: [["3News", "https://3news.com/showbiz/music/in-photos-3rd-edition-of-black-sherifs-annual-zaama-disco-concert"], ["MyJoyOnline", "https://www.myjoyonline.com/black-sherif-stamps-authority-with-aura-as-high-as-his-shoulder-pads-at-zaama-disco-concert/"]] },
    { date: "2022-05-01", kind: "festival", event: "GoldBlock Party, third edition", city: "Accra", c: "GH", sources: [["BellaNaija", "https://www.bellanaija.com/2022/05/buju-victony-kwesi-arthur-goldblock-party/"]] },
  ],
  biggest: [
  ],
  awardSources: {
    graphic: ["Graphic Online", "https://www.graphic.com.gh/entertainment/showbiz-news/gma-usa-unveils-2026-nominees-check-out-full-list-of-nominees.html"],
    graphic2: ["Graphic Online", "https://www.graphic.com.gh/entertainment/showbiz-news/wendy-shay-wins-artiste-of-the-year-at-ghana-music-awards-usa.html"],
    afrima: ["AFRIMA", "https://afrima.org/2026/01/21/9th-afrima-rema-beats-davido-burna-boy-tyla-dj-maphorisa-amr-diab-shallipopi-to-win-artiste-of-the-year/"],
    notjustok: ["NotJustOk", "https://notjustok.com/news/full-list-of-winners-at-the-2026-mobo-awards/"],
    iheartmed: ["iHeartMedia", "https://www.iheartmedia.com/press/iheartmedia-and-fox-entertainment-announce-nominees-2026-iheartradio-music-awards"],
    graphic3: ["Graphic Online", "https://www.graphic.com.gh/entertainment/showbiz-news/ghanas-moliy-wins-world-artist-of-the-year-at-2026-iheartradio-music-awards.html"],
    hollywood: ["The Hollywood Reporter", "https://www.hollywoodreporter.com/music/music-news/2026-iheartradio-music-awards-winners-list-1236548440/"],
    ghanamusi: ["Ghana Music Awards", "https://ghanamusicawards.com/27th-tgmas-winners-nominees/"],
    myjoyonli: ["MyJoyOnline", "https://www.myjoyonline.com/moliy-snatches-best-international-collaboration-at-27th-tgmas-with-star-studded-shake-it-to-the-max-remix/"],
    yen: ["Yen", "https://yen.com.gh/entertainment/celebrities/304275-moliy-speaks-winning-2026-tgma-award-shake-max-remix/"],
    irawma: ["IRAWMA", "https://irawma.com/nominees/"],
    gbcghanao: ["Ghana Broadcasting Corporation", "https://www.gbcghanaonline.com/entertainment/moliy-becomes-first-ghanaian/2026/"],
    bellanaij: ["BellaNaija", "https://www.bellanaija.com/2026/05/tyla-wins-two-2026-ama-awards/"],
    turntable: ["TurnTable", "https://turntablecharts.com/news/2245"],
    notjustok2: ["NotJustOk", "https://notjustok.com/news/2026-afrimma-awards-full-list-of-nominees/"],
    afrimma: ["AFRIMMA", "https://afrimma.com/"],
    notjustok3: ["NotJustOk", "https://notjustok.com/news/full-list-of-winners-at-the-2026-afrimma-awards/"],
    worldmusi: ["World Music Views", "https://worldmusicviews.com/lady-lava-leads-caribbean-music-awards-2026-with-9-nominations/"],
    jamaicagl: ["Jamaica Gleaner", "https://jamaica-gleaner.com/article/entertainment/20260924/shenseea-leads-dancehall-cmas-lila-ike-tops-reggae"],
    worldmusi2: ["World Music Views", "https://worldmusicviews.com/2026-caribbean-music-awards-full-winners-list/"],
    caribbean: ["Caribbean National Weekly", "https://www.caribbeannationalweekly.com/posts/ghanas-moliy-makes-history-at-caribbean-music-awards-in-trinidad"],
    bizcommun: ["Bizcommunity", "https://www.bizcommunity.com/article/tyla-kabza-de-small-and-zee-nxumalo-lead-2026-urban-music-awards-nominations-417189a"],
    musicinaf: ["Music In Africa", "https://musicinafrica.net/magazine/ghana-mr-eazi-and-moliys-comfort-earns-urban-music-awards-nomination/"],
    aeausa: ["African Entertainment Awards USA", "https://aeausa.net/wp-content/uploads/2026/12/AEAUSA-2026-Winners.pdf"],
    musicinaf2: ["Music In Africa", "https://musicinafrica.net/magazine/metro-fm-awards-2025-all-winners/"],
    gna: ["Ghana News Agency", "https://gna.org.gh/2025/03/full-list-of-nominees-for-2025-tgma-announced/"],
    cbsnews: ["CBS News", "https://www.cbsnews.com/live-updates/vma-winners-2025-list/"],
    nme: ["NME", "https://www.nme.com/news/music/mtv-vmas-2025-here-are-all-the-winners-3890669"],
    myjoyonli2: ["MyJoyOnline", "https://www.myjoyonline.com/ghana-music-awards-europe-2025-full-nominees-list-unveiled-at-star-studded-event-in-accra/"],
    yen2: ["Yen", "https://yen.com.gh/entertainment/celebrities/295327-2025-yen-entertainment-awards-stonebwoy-mcbrown-blacko-vivian-jill-kudu-lisa-quama-win/"],
    jornaldeb: ["Jornal de Brasília", "https://jornaldebrasilia.com.br/entretenimento/katia-flavia/breaktudo-awards-2025-veja-a-lista-de-indicados-em-cada-categoria/"],
    vote: ["AEAUSA", "https://vote.aeausa.net/wp-content/uploads/2025/12/AEAUSA-2025-Winners.pdf"],
    aeausa2: ["African Entertainment Awards USA", "https://aeausa.net/winners/"],
    theheadie: ["The Headies", "https://theheadies.com/check-out-the-full-16th-headies-nominees-list/"],
    citinewsr: ["Citi Newsroom", "https://citinewsroom.com/2022/02/black-sherif-amaarae-ob-amponsah-others-earn-nominations-in-2022-entertainment-achievement-awards/"],
    musicinaf3: ["Music In Africa", "https://musicinafrica.net/magazine/ghana-entertainment-achievement-awards-2022-announce-winners/"],
    musicinaf4: ["Music In Africa", "https://musicinafrica.net/magazine/3music-awards-2022-all-nominees/"],
    musicinaf5: ["Music In Africa", "https://musicinafrica.net/magazine/3music-awards-2022-kidi-edges-black-sherif-win-top-honour/"],
    citinewsr2: ["Citi Newsroom", "https://www.citinewsroom.com/2022/03/nominees-for-23rd-vodafone-ghana-music-awards-announced-full-list/"],
    myjoyonli3: ["MyJoyOnline", "https://www.myjoyonline.com/vgma23-check-out-the-full-list-of-winners/"],
    ghanamusi2: ["Ghana Music Awards", "https://ghanamusicawards.com/winner/gma-edition-winners/"],
    musicinaf6: ["Music In Africa", "https://musicinafrica.net/node/221550"],
    notjustok4: ["NotJustOk", "https://notjustok.com/news/vgma23-full-list-of-winners-at-the-vodafone-ghana-music-awards/"],
    musicinaf7: ["Music In Africa", "https://musicinafrica.net/magazine/ghana-music-awards-france-2022-all-nominees/"],
    musicinaf8: ["Music In Africa", "https://musicinafrica.net/magazine/ghana-music-awards-uk-2022-all-winners/"],
    gmauk: ["Ghana Music Awards UK", "https://gmauk.co.uk/wp-content/uploads/2025/02/ALTERNATIVE-SONG.jpg"],
    tgj25: ["That Grape Juice", "https://thatgrapejuice.net/2025/12/that-grape-juice-end-of-year-awards-2025-winners/"],
    umauk26n: ["Urban Music Awards", "https://urbanmusicawards.org/Nominees"],
    umauk26: ["Urban Music Awards", "https://urbanmusicawards.org/uma-2026-winners"],
  },
  awards: [
    {
      ceremony: "Ghana Music Awards USA",
      results: [
        { year: 2026, category: "Most Popular Song of the Year", work: "Shake It to the Max (Fly) (Remix) (with Shenseea, Skillibeng & Silent Addy)", won: false, from: ["graphic", "graphic2"] },
      ],
    },
    {
      ceremony: "All Africa Music Awards",
      results: [
        { year: 2026, category: "Best Female Artiste in Western Africa", won: false, from: ["afrima"] },
        { year: 2026, category: "Breakout Artiste of the Year", won: false, from: ["afrima"] },
        { year: 2026, category: "Best African Act Reggae, Ragga & Dancehall", work: "Shake It to the Max (Fly) (Remix)", won: false, from: ["afrima"] },
        { year: 2026, category: "Best African Collaboration", work: "Shake It to the Max (Fly) (Remix)", won: false, from: ["afrima"] },
        { year: 2026, category: "Song of the Year", work: "Shake It to the Max (Fly) (Remix)", won: false, from: ["afrima"] },
      ],
    },
    {
      ceremony: "MOBO Awards",
      results: [
        { year: 2026, category: "Best African Music Act", won: false, from: ["notjustok"] },
        { year: 2026, category: "Best International Act", won: false, from: ["notjustok"] },
      ],
    },
    {
      ceremony: "iHeartRadio Music Awards",
      results: [
        { year: 2026, category: "Best New Artist (Hip-Hop)", won: false, from: ["iheartmed", "graphic3"] },
        { year: 2026, category: "World Artist of the Year", won: true, from: ["hollywood", "graphic3"] },
        { year: 2026, category: "Best Music Video", work: "Shake It to the Max (Fly) (Remix) (with Shenseea, Skillibeng & Silent Addy)", won: false, from: ["iheartmed", "hollywood"] },
      ],
    },
    {
      ceremony: "Ghana Music Awards",
      results: [
        { year: 2026, category: "Best International Collaboration", work: "Body Go", won: false, from: ["ghanamusi"] },
        { year: 2026, category: "Best Afrobeats/Afropop Artiste", won: false, from: ["ghanamusi"] },
        { year: 2026, category: "Most Popular Song of the Year", work: "Shake It to the Max (Fly) (Remix)", won: false, from: ["ghanamusi"] },
        { year: 2026, category: "Best International Collaboration", work: "Shake It to the Max (Fly) (Remix)", won: true, from: ["ghanamusi", "myjoyonli"] },
        { year: 2026, category: "Best Reggae/Dancehall Song", work: "Shake It to the Max (Fly) (Remix)", won: true, from: ["ghanamusi", "yen"] },
        { year: 2025, category: "Best Reggae/Dancehall Song", work: "Shake It to the Max", won: false, from: ["gna"] },
        { year: 2022, category: "Best Afropop Song", work: "Sad Girlz Luv Money", won: false, from: ["citinewsr2", "myjoyonli3"] },
        { year: 2022, category: "Record of the Year", work: "Sad Girlz Luv Money (Remix)", won: true, from: ["ghanamusi2", "musicinaf6"] },
        { year: 2022, category: "International Collaboration of the Year", work: "Sad Girlz Luv Money (Remix)", won: false, from: ["citinewsr2", "notjustok4"] },
      ],
    },
    {
      ceremony: "International Reggae and World Music Awards (IRAWMA)",
      results: [
        { year: 2026, category: "Most Promising Entertainer", won: false, from: ["irawma"] },
        { year: 2026, category: "Best Crossover Entertainer", won: false, from: ["irawma"] },
        { year: 2026, category: "Best Collaboration Song – Reggae & Other Genres", work: "Shake It to the Max (with Shenseea & Skillibeng)", won: false, from: ["irawma"] },
        { year: 2026, category: "Best Music Video", work: "Shake It to the Max (with Shenseea, Skillibeng & Silent Addy)", won: false, from: ["irawma"] },
      ],
    },
    {
      ceremony: "American Music Awards",
      results: [
        { year: 2026, category: "Best Afrobeats Artist", won: false, from: ["gbcghanao", "bellanaij"] },
      ],
    },
    {
      ceremony: "The Headies",
      results: [
        { year: 2026, category: "Best West African Artiste", won: false, pending: true, from: ["turntable"] },
        { year: 2023, category: "Best ‘Alternative’ Song", work: "In a Loop", won: false, from: ["theheadie"] },
      ],
    },
    {
      ceremony: "AFRIMMA",
      results: [
        { year: 2026, category: "Best Female Reggae/Dancehall", won: false, from: ["notjustok2", "afrimma"] },
        { year: 2026, category: "Best Female West Africa", won: false, from: ["notjustok2", "afrimma"] },
        { year: 2026, category: "Song of the Year", work: "Shake It to the Max", won: false, from: ["notjustok2", "notjustok3"] },
      ],
    },
    {
      ceremony: "Caribbean Music Awards",
      results: [
        { year: 2026, category: "Dancehall Video of the Year", work: "Shake It to the Max (Fly) (Remix) (with Shenseea, Skillibeng & Silent Addy)", won: false, from: ["worldmusi", "jamaicagl"] },
        { year: 2026, category: "Dancehall Collaboration of the Year", work: "Shake It to the Max (Fly) (Remix) (with Silent Addy, Skillibeng & Shenseea)", won: true, from: ["worldmusi2", "jamaicagl"] },
        { year: 2026, category: "Dancehall Song of the Year", work: "Shake It to the Max (Fly) (Remix) (with Shenseea, Skillibeng & Silent Addy)", won: true, from: ["caribbean", "jamaicagl"] },
      ],
    },
    {
      ceremony: "Urban Music Awards South Africa",
      results: [
        { year: 2026, category: "Best International Collaboration", work: "Body Go (with Tyla)", won: false, from: ["bizcommun"] },
      ],
    },
    {
      ceremony: "Urban Music Awards",
      results: [
        { year: 2026, category: "Best Single", work: "Comfort (Mr Eazi ft. MOLIY)", won: false, from: ["musicinaf"] },
        { year: 2026, category: "Best Afrobeats Act", won: false, from: ["umauk26n", "umauk26"] },
        { year: 2026, category: "Artist of the Year (Africa)", won: false, from: ["umauk26n", "umauk26"] },
        { year: 2026, category: "Best Single", work: "Do You Mind (Remix) (Kyla x Moliy)", won: false, from: ["umauk26n", "umauk26"] },
        { year: 2026, category: "Best Collaboration", work: "Do You Mind (Remix) (Kyla x Moliy)", won: false, from: ["umauk26n", "umauk26"] },
      ],
    },
    {
      ceremony: "African Entertainment Awards USA",
      results: [
        { year: 2026, category: "Best Female Artist – Central/West Africa", won: false, from: ["aeausa"] },
        { year: 2026, category: "Best New Artist/Group", won: false, from: ["aeausa"] },
        { year: 2026, category: "Best Reggae/Dancehall Artist", won: false, from: ["aeausa"] },
        { year: 2026, category: "Best Collaboration", work: "Shake It to the Max", won: false, from: ["aeausa"] },
        { year: 2025, category: "Song of the Year", work: "Shake It to the Max (Fly) (Remix)", won: false, from: ["vote", "aeausa2"] },
        { year: 2025, category: "Best Collaboration", work: "Shake It to the Max (Fly) (Remix)", won: true, from: ["aeausa2"] },
      ],
    },
    {
      ceremony: "Metro FM Music Awards",
      results: [
        { year: 2025, category: "Best R&B Song", work: "Risk (Shekhinah ft. Moliy)", won: false, from: ["musicinaf2"] },
      ],
    },
    {
      ceremony: "MTV Video Music Awards",
      results: [
        { year: 2025, category: "Best Afrobeats", work: "Shake It to the Max (Fly) (Remix) (with Silent Addy, Skillibeng & Shenseea)", won: false, from: ["cbsnews", "nme"] },
        { year: 2025, category: "Song of Summer", work: "Shake It to the Max (Fly) (Remix) (with Silent Addy, Skillibeng & Shenseea)", won: false, from: ["cbsnews"] },
      ],
    },
    {
      ceremony: "Ghana Music Awards Europe",
      results: [
        { year: 2025, category: "Best New Artiste of the Year", won: false, from: ["myjoyonli2"] },
      ],
    },
    {
      ceremony: "YEN Entertainment Awards",
      results: [
        { year: 2025, category: "Female Artiste of the Year", won: false, from: ["yen2"] },
      ],
    },
    {
      ceremony: "BreakTudo Awards",
      results: [
        { year: 2025, category: "International Collaboration of the Year", work: "Shake It to the Max (Fly) (Remix) (with Silent Addy, Skillibeng & Shenseea)", won: false, from: ["jornaldeb"] },
      ],
    },
    {
      ceremony: "That Grape Juice End of Year Awards",
      results: [
        { year: 2025, category: "Single of the Year", work: "Shake It to the Max (Fly) (Remix)", won: true, from: ["tgj25"] },
        { year: 2025, category: "Viral Song of the Year", work: "Shake It to the Max", won: true, from: ["tgj25"] },
        { year: 2025, category: "Best Collaboration", work: "Body Go Down", won: false, from: ["tgj25"] },
      ],
    },
    {
      ceremony: "Entertainment Achievement Awards",
      results: [
        { year: 2022, category: "Best Music Video", work: "Sad Girlz Luv Money", won: true, from: ["citinewsr"] },
        { year: 2022, category: "Song of the Year", work: "Sad Girlz Luv Money (Amaarae ft. Moliy)", won: false, from: ["musicinaf3"] },
      ],
    },
    {
      ceremony: "3Music Awards",
      results: [
        { year: 2022, category: "Emerging Woman of the Year", won: false, from: ["musicinaf4", "musicinaf5"] },
        { year: 2022, category: "Best Alternative Song of the Year", work: "Deja Vu", won: false, from: ["musicinaf4", "musicinaf5"] },
        { year: 2022, category: "Best Alternative Song of the Year", work: "Sad Girlz Luv Money", won: true, from: ["musicinaf5"] },
      ],
    },
    {
      ceremony: "Ghana Music Awards France",
      results: [
        { year: 2022, category: "Afropop Song of the Year", work: "Sad Girlz Luv Money (Remix)", won: false, from: ["musicinaf7"] },
        { year: 2022, category: "Video of the Year", work: "Sad Girlz Luv Money (Remix)", won: false, from: ["musicinaf7"] },
      ],
    },
    {
      ceremony: "Ghana Music Awards UK",
      results: [
        { year: 2022, category: "Alternative Song of the Year", work: "Deja Vu", won: false, from: ["musicinaf8", "gmauk"] },
        { year: 2022, category: "Alternative Song of the Year", work: "Sad Girlz Luv Money (Remix)", won: true, from: ["musicinaf8", "gmauk"] },
      ],
    },
  ],
  firsts: [
    { kind: "history", date: "2026-09-19", claim: "First Ghanaian artist to win at the Caribbean Music Awards", source: ["Now Accra", "https://nowaccra.com/2026/09/22/moliy-named-first-ghanaian-to-win-caribbean-music-award/"] },
    { kind: "history", date: "2026-04-14", claim: "First Ghanaian artist nominated at the American Music Awards", source: ["Yen", "https://yen.com.gh/entertainment/music/302919-molly-history-ghanaian-nominated-american-music-awards/"] },
    { kind: "history", date: "2026-01-08", claim: "Most nominations of any African artist at the 2026 iHeartRadio Music Awards (three)", source: ["World Music Views", "https://worldmusicviews.com/moliy-shenseea-and-skillibeng-nominated-at-the-2026-iheartradio-music-awards-see-full-list/"] },
    { kind: "history", date: "2025-06-09", claim: "First Ghanaian artist to perform at the BET Awards", source: ["Rolling Stone", "https://www.rollingstone.com/music/music-lists/best-afropop-songs-of-2025-1235487623/"] },
    { kind: "career", date: "2025-05-13", claim: "First No. 1 on Billboard’s U.S. Afrobeats Songs chart (Shake It To The Max)", source: ["World Music Views", "https://worldmusicviews.com/shake-it-to-the-max-fly-by-moliy-silent-addy-skillibeng-shenseea-exits-the-billboard-afrobeats-songs-chart-after-more-than-a-year/"] },
    { kind: "career", date: "2021-11-16", claim: "First entry on the Billboard Hot 100 (Sad Girlz Luv Money, No. 80)", source: ["OkayAfrica", "https://www.okayafrica.com/amaarae-moliys-sad-girlz-luv-money-remix-debuts-on-billboard-hot-100/271690"] },
  ],
  albums: [
    { title: "BADDIES <3 MOLIY", kind: "album", date: "2026-07-31", form: "mixtape", source: ["MyJoyOnline", "https://www.myjoyonline.com/moliy-releases-baddies-3-moliy-mixtape-featuring-tyla-sarkodie-shenseea-and-skillibeng/"] },
    { title: "Honey Doom", kind: "ep", date: "2022-10-19", source: ["MoreBranches", "https://www.morebranches.com/moliy-interview-ive-had-to-embrace-myself-for-who-i-am-and-care-less-about-what-people-think/"] },
    { title: "Mahogany Street", kind: "ep", date: "2022-04-28", source: ["The NATIVE", "https://thenativemag.com/best-new-music-moliy-9-to-5/"] },
    { title: "Wondergirl", kind: "ep", date: "2020-08-07", source: ["Pulse Ghana", "https://www.pulse.com.gh/story/moliy-set-to-drop-first-wondergirl-ep-an-empowerment-piece-2024081104472149143"] },
  ],
  // By the rule in careers.ts: a plaque, a chart entry or 100 million Spotify streams.
  songs: [
    { title: "SAD GIRLZ LUV MONEY", with: "Amaarae and Kali Uchis", year: 2021, onBoard: ["SAD GIRLZ LUV MONEY"], source: ["The FADER", "https://www.thefader.com/2021/09/16/amaarae-remix-sad-girlz-luv-money-kali-uchis"] },
    { title: "Off My Mind", with: "Yumbs, Focalistic, Joeboy and Bien", year: 2024, onBoard: ["Off My Mind"], source: ["TurnTable", "https://www.turntablecharts.com/charts/1"] },
    { title: "Shake It to the Max (Fly) (Remix)", with: "Silent Addy, Skillibeng and Shenseea", year: 2025, onBoard: ["Shake It To The Max (FLY) (Remix)"], source: ["Kworb", "https://kworb.net/spotify/artist/2hVWBpjLW4Q7fboYz2pVYK_songs.html"] },
    { title: "Body Go", with: "Tyla", year: 2025, onBoard: ["Body Go"], source: ["OkayAfrica", "https://www.okayafrica.com/moliy-teams-up-with-grammy-winning-tyla-for-a-club-ready-banger-body-go/1414805"] },
    { title: "Comfort", with: "Mr Eazi", year: 2026, onBoard: ["Comfort"], source: ["NotJustOk", "https://notjustok.com/songs/mr-eazi-moliy-comfort/"] },
    { title: "Shake It To The Max (FLY)", with: "Silent Addy", year: 2024, onBoard: ["Shake It To The Max (FLY)"], spotify: "1ErzFR9pq5D8XtEU4TcRKd" },
  ],
  moments: [
    { date: "2026-10-01", claim: "The headline tour of Europe and the UK is postponed", source: ["Pulse Ghana", "https://www.pulse.com.gh/story/moliy-explains-why-she-postponed-her-europe-and-uk-tour-2026100109385474541"] },
    { date: "2026-02", claim: "The Shake It To The Max remix passes one billion streams across all platforms", source: ["World Music Views", "https://worldmusicviews.com/moliy-silent-addy-skillibeng-shenseeas-shake-it-to-the-max-fly-remix-surpasses-one-billion-streams/"] },
    { date: "2025-12-08", claim: "No. 1 of the year on Billboard’s U.S. Afrobeats Songs chart, 2025 (Shake It To The Max)", source: ["World Music Views", "https://worldmusicviews.com/shake-it-to-the-max-fly-remix-is-the-no-1-song-on-the-billboard-year-end-afrobeats-chart/"] },
    { date: "2025-09", claim: "Signs a publishing deal with Warner Chappell in the UK", source: ["The FADER", "https://www.thefader.com/2025/09/12/moliy-shake-it-to-the-max-interview"] },
    { date: "2025-02-21", claim: "The remix of Shake It To The Max (FLY) comes out, with Skillibeng and Shenseea", source: ["DancehallMag", "https://www.dancehallmag.com/2026/02/25/news/second-us-gold-certification-for-moliy-shenseea-and-skillibeng-via-shake-it-to-the-max-remix.html"] },
    { date: "2024-12-03", claim: "Shake It To The Max (FLY), with Silent Addy, comes out", source: ["swisscharts.com", "https://swisscharts.com/showinterpret.asp?interpret=Moliy"] },
    { date: "2019-11", claim: "Moves back to Ghana to give music one year", source: ["The NATIVE", "https://thenativemag.com/moliy-interview-native/"] },
    { date: "2018", claim: "First song, Jonny, goes up on SoundCloud", source: ["The FADER", "https://www.thefader.com/2025/09/12/moliy-shake-it-to-the-max-interview"] },
    { date: "2001-10-04", claim: "Born Moliy Ama Montgomery in Accra, Ghana", source: ["DailyGuide Network", "https://dailyguidenetwork.com/moliy-graces-billboard-magazine-cover/"] },
  ],
  screen: [
    { date: "2026-01", title: "Vevo", what: "Filmed live performance", source: ["Music In Africa", "https://musicinafrica.net/magazine/ghana-moliy-shares-new-single-backie/"] },
    { date: "2025-12-08", title: "Fortnite", what: "“Shake It To The Max”, in the video game", source: ["Ghana Weekend", "https://ghanaweekend.com/2025/12/08/moliy-makes-history-as-first-ghanaian-artiste-featured-in-fortnite/"] },
  ],
  deals: [
    { date: "2025-09", brand: "Burger King", claim: "Burger King used Shake It to the Max in an advert in September 2025", source: ["Yen", "https://yen.com.gh/entertainment/celebrities/290765-burger-king-uses-moliys-shake-max-advert/"] },
  ],
  honours: [
    { date: "2026-12-14", claim: "3News: 100 top Ghanaian songs of 2026 (three songs)", source: ["3News", "https://3news.com/showbiz/music/biggest-ghanaian-songs-2026"] },
    { date: "2026-12-02", claim: "Spotify Wrapped 2026: Ghana’s most exported artist", source: ["MyJoyOnline", "https://www.myjoyonline.com/black-sherif-dominates-ghanas-spotify-wrapped-2026/"] },
    { date: "2026-06", claim: "Forbes Africa 30 Under 30, class of 2026", source: ["Pulse Ghana", "https://www.pulse.com.gh/story/forbes-africas-30-under-30-moliy-makes-the-list-of-change-makers-included-in-the-class-of-2026-2026061914235795038"] },
    { date: "2026-05-11", claim: "On the cover of NME", source: ["NME", "https://www.nme.com/the-cover/moliy-11-05-2026-3944822"] },
    { date: "2026-03", claim: "On the cover of Billboard Africa", source: ["DailyGuide Network", "https://dailyguidenetwork.com/moliy-graces-billboard-magazine-cover/"] },
    { date: "2026-01", claim: "Spotify EQUAL Africa artist of the month (January 2026)", source: ["Music In Africa", "https://musicinafrica.net/magazine/ghana-moliy-named-spotify-equal-africa-artist-january/"] },
    { date: "2025-12-30", claim: "The NATIVE: best songs of 2025, No. 8 (Shake It To The Max)", source: ["The NATIVE", "https://thenativemag.com/native-mags-best-songs-of-2025/"] },
    { date: "2025-12-27", claim: "No. 1 and No. 42 of the 45 Best Afropop Songs of 2025: Shake It To The Max and Body Go, Rolling Stone", source: ["Rolling Stone", "https://www.rollingstone.com/music/music-lists/best-afropop-songs-of-2025-1235487623/"] },
    { date: "2025-12-22", claim: "Pulse Ghana: ten top Ghanaian artists of 2025, No. 2", source: ["Pulse Ghana", "https://www.pulse.com.gh/story/pulse-picks-top-10-ghanaian-artists-in-2025-2025122112402136118"] },
    { date: "2025-12-04", claim: "OkayAfrica: best Afrobeats songs of 2025 (Goodboy (Kweku))", source: ["OkayAfrica", "https://www.okayafrica.com/the-best-afrobeats-songs-of-2025/1418892"] },
    { date: "2025-12", claim: "Billboard: 100 best songs of 2025, No. 17 (Shake It To The Max)", source: ["Jamaica Observer", "https://www.jamaicaobserver.com/2025/12/12/shake-it-to-the-max-fly-remix-producer-excited-about-songs-inclusion-on-best-of-lists/"] },
    { date: "2025-12", claim: "Spotify Wrapped 2025: Ghana’s most exported artist", source: ["Music In Africa", "https://musicinafrica.net/magazine/ghana-moliy-named-spotify-equal-africa-artist-january/"] },
    { date: "2025-11-20", claim: "Billboard Africa: Hitmaker of the Year 2025", source: ["Now Accra", "https://nowaccra.com/2025/11/21/billboard-africa-declares-moliy-hitmaker-of-the-year/"] },
    { date: "2025-08-19", claim: "Billboard: 50 best Afrobeats songs of all time, No. 29 (Sad Girlz Luv Money)", source: ["NotJustOk", "https://notjustok.com/news/billboard-announce-the-best-50-afrobeats-songs-of-all-time/"] },
    { date: "2025-07-18", claim: "Spotify: Ghana’s most exported song, first half of 2025 (Shake It To The Max)", source: ["Graphic Online", "https://www.graphic.com.gh/entertainment/showbiz-news/moliys-shake-it-to-the-max-fly-conquers-ghana-on-spotifys-global-impact-list-black-sherif-dominates-chart.html"] },
    { date: "2025-06-18", claim: "Billboard: African Rookie of the Month (June 2025)", source: ["Yen", "https://yen.com.gh/entertainment/286299-stonebwoy-reacts-billboard-names-moliy-rookie-month/"] },
    { date: "2023-03-28", claim: "On Kamala Harris’s Africa playlist (Ghana Bop)", source: ["BellaNaija", "https://www.bellanaija.com/2023/03/kamala-harris-travels-playlist/"] },
    { date: "2022-06", claim: "Spotify EQUAL Africa ambassador (June 2022)", source: ["MyJoyOnline", "https://www.myjoyonline.com/spotify-names-moliy-as-equal-ambassador-for-june/"] },
  ],
};
