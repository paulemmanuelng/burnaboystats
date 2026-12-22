/**
 * Seyi Vibez’s career records: the shows, the award results, the firsts, the
 * albums and shared songs, the films, the deals and the honours that the
 * Career Records pages list (lib/boardFeeds/career.ts). Every row names its
 * source; careers.ts holds the rules a row has to meet.
 *
 * How the shows were gathered: the shows FaveIQ’s quiz already held, each
 * with its source; Songkick’s list of past concerts; and the press archives
 * of BellaNaija, NotJustOk, The NATIVE and Music In Africa, read for reports.
 * A show counts as played only where a report says it happened; a listed show
 * with no report found is unconfirmed, and its listing is its source.
 * The award results join FaveIQ’s sourced rows with Wikipedia’s list.
 */

import type { Career } from "./careers";

export const seyiVibezCareer: Career = {
  slug: "seyi-vibez",
  readOn: "2026-12-23",
  born: { date: "2000-07-12", place: "Lagos", source: ["Wikipedia", "https://en.wikipedia.org/wiki/Seyi_Vibez"] },

  // Newest first. A date is as exact as its source: a day, a month or a year.
  shows: [
    { date: "2026-12-29", kind: "headline", status: "upcoming", event: "SWAGUU Live in Concert", venue: "Tafawa Balewa Square", city: "Lagos", c: "NG", sources: [["WithinNigeria", "https://www.withinnigeria.com/2026/12/07/wizkid-davido-asake-olamides-ybnl-reunion-others-detty-december-2026-concert-lineup-dates-and-venues/"]] },
    { date: "2026-12-19", kind: "festival", status: "unconfirmed", event: "Apitainment Music Festival", venue: "Abuja Velodrome", city: "Abuja", c: "NG", sources: [["The Guardian Nigeria", "https://guardian.ng/?p=2954676"]] },
    { date: "2026-12-12", kind: "festival", event: "Goldberg Golden Xmas Concert", venue: "Ibadan Polo Club, Eleyele", city: "Ibadan", c: "NG", sources: [["BellaNaija", "https://www.bellanaija.com/2026/12/goldberg-seyi-vibez-wande-coal/"]] },
    { date: "2026-07-12", kind: "headline", status: "unconfirmed", venue: "Cave", city: "Birmingham", c: "GB", sources: [["Songkick", "https://www.songkick.com/concerts/43306828-seyi-vibez-at-cave"]] },
    { date: "2025-12-20", kind: "festival", event: "Motherland Festival", venue: "Motherland Grounds", city: "Lagos", c: "NG", sources: [["Legit.ng", "https://www.legit.ng/entertainment/celebrities/1689345-omah-lay-seyi-vibez-thrill-fans-motherland-festival-debut-lagos-bigger-december/"]] },
    { date: "2025-11-23", kind: "guest", event: "Olamide at OVO Arena Wembley", venue: "OVO Arena Wembley", city: "London", c: "GB", sources: [["Pulse Nigeria", "https://www.pulse.ng/story/olamide-shows-why-hes-the-king-in-sold-out-london-concert-2025112413392251019"]] },
    { date: "2025-08-23", kind: "headline", venue: "Tafawa Balewa Square", city: "Lagos", c: "NG", sources: [["Culture Custodian", "https://culturecustodian.com/nigerias-concert-culture-is-experiencing-a-renaissance-seyi-vibez-stadium-show-confirms-this/"], ["notjustOK", "https://notjustok.com/news/seyi-vibez-set-to-headline-major-lagos-concert-this-august/"], ["TurnTable", "https://www.turntablecharts.com/news/1863"]] },
    { date: "2025-08-09", kind: "headline", status: "unconfirmed", tour: "Canada tour", city: "Winnipeg", c: "CA", sources: [["NotJustOk", "https://notjustok.com/news/seyi-vibez-kicks-off-highly-anticipated-canada-tour-in-toronto/"]] },
    { date: "2025-08-08", kind: "headline", status: "unconfirmed", tour: "Canada tour", city: "Calgary", c: "CA", sources: [["NotJustOk", "https://notjustok.com/news/seyi-vibez-kicks-off-highly-anticipated-canada-tour-in-toronto/"]] },
    { date: "2025-08-01", kind: "headline", status: "unconfirmed", tour: "Canada tour", city: "Toronto", c: "CA", sources: [["NotJustOk", "https://notjustok.com/news/seyi-vibez-kicks-off-highly-anticipated-canada-tour-in-toronto/"]] },
    { date: "2025-05", kind: "guest", event: "Pressure All-White Party", city: "Cape Town", c: "ZA", sources: [["NotJustOk", "https://notjustok.com/news/seyi-vibez-premieres-wizkids-verse-on-unreleased-track-oblee-in-south-africa/"]] },
    { date: "2024-12-31", kind: "festival", event: "Greater Lagos Countdown", venue: "Tafawa Balewa Square", city: "Lagos", c: "NG", sources: [["NotJustOk", "https://notjustok.com/news/highlights-from-greater-lagos-countdown-2025-at-tafawa-balewa-square/"], ["THISDAY", "https://www.thisdaylive.com/2025/01/04/wizkid-others-shine-at-greater-lagos-concert/"]] },
    { date: "2024-11-02", kind: "guest", status: "unconfirmed", event: "Seyi Vibez with DJ Tunez, Larizzle, and 2 others", venue: "KOKO", city: "London", c: "GB", sources: [["Songkick", "https://www.songkick.com/concerts/42179646-dj-tunez-at-koko"]] },
    { date: "2024-08-25", kind: "headline", status: "unconfirmed", venue: "The Lighthouse", city: "Manchester", c: "GB", sources: [["NotJustOk", "https://notjustok.com/news/seyi-vibez-invades-uk-with-o2-arena-and-manchester-shows/"]] },
    { date: "2024-08-23", kind: "headline", venue: "indigo at The O2", city: "London", c: "GB", sources: [["WeTalkSound", "https://wetalksound.co/blog/Music/seyi-vibez-returns-to-londons-o2-indigo-with-wizkid-appearance-produced-by-dapper-live"], ["The O2", "https://www.theo2.co.uk/events/detail/seyi-vibez"], ["notjustOK", "https://notjustok.com/news/seyi-vibez-invades-uk-with-o2-arena-and-manchester-shows/"]] },
    { date: "2024-06-29", kind: "guest", event: "Burna Boy’s I Told Them... Tour", venue: "London Stadium", city: "London", c: "GB", sources: [["OkayAfrica", "https://www.okayafrica.com/burna-boy-keeps-proving-hes-the-african-giant/147360"], ["Vanguard", "https://www.vanguardngr.com/2024/06/video-burna-boy-sells-out-80000-capacity-london-stadium-for-second-time/"]] },
    { date: "2024-06-28", kind: "festival", event: "Afro Nation Portugal", venue: "Praia da Rocha", city: "Portimão", c: "PT", sources: [["NotJustOk", "https://notjustok.com/article/cover/best-afrobeats-artists-of-2024/"], ["Barlavento", "https://www.barlavento.pt/?p=350773"], ["Songkick", "https://www.songkick.com/festivals/3623870-afronation-portugal/id/41567103-afronation-portugal-2024"]] },
    { date: "2024-06-22", kind: "festival", event: "Afrojam Festival London", venue: "Hainault Forest Playing Fields", city: "London", c: "GB", sources: [["NotJustOk", "https://notjustok.com/article/cover/best-afrobeats-artists-of-2024/"], ["Songkick", "https://www.songkick.com/festivals/3672036-afrojam-london/id/41982208-afrojam-festival-london-2024"]] },
    { date: "2024-06-15", kind: "headline", status: "unconfirmed", venue: "Academy 2", city: "Manchester", c: "GB", sources: [["Songkick", "https://www.songkick.com/concerts/41944787-seyi-vibez-at-academy-2"]] },
    { date: "2024-04-11", kind: "festival", status: "unconfirmed", event: "Trench Fest Ibadan", venue: "Polo Club", city: "Ibadan", c: "NG", sources: [["NotJustOk", "https://notjustok.com/news/seyi-vibez-shallipopi-to-headline-trench-fest-ibadan/"]] },
    { date: "2023-12-27", kind: "headline", venue: "Eko Convention Centre, Eko Hotel", city: "Lagos", c: "NG", soldOut: true, sources: [["NotJustOk", "https://notjustok.com/news/burna-boy-and-seyi-vibez-performs-giza-at-concert-in-lagos/"], ["NotJustOk", "https://notjustok.com/news/celebrities-that-attended-seyi-vibezs-sold-out-concert-in-lagos/"], ["notjustOK", "https://notjustok.com/news/burna-boy-and-seyi-vibez-performs-giza-at-concert-in-lagos/"]] },
    { date: "2023-12-21", kind: "festival", event: "Rhythm Unplugged (Flytime Fest)", venue: "Eko Convention Centre", city: "Lagos", c: "NG", sources: [["BellaNaija", "https://www.bellanaija.com/2023/12/roddy-ricch-flytime-fest-2023/"]] },
    { date: "2023-12", kind: "festival", status: "cancelled", event: "Afro Nation Lagos", city: "Lagos", c: "NG", sources: [["NotJustOk", "https://notjustok.com/news/afronation-festival-lagos-edition-cancelled/"]] },
    { date: "2023-09-03", kind: "guest", event: "The Headies", city: "Atlanta", c: "US", sources: [["BellaNaija", "https://www.bellanaija.com/2023/09/major-highlights-from-16thheadies-award/"], ["TurnTable", "https://www.turntablecharts.com/news/1146"]] },
    { date: "2023-09-01", kind: "guest", status: "unconfirmed", event: "Seyi Vibez with Amaarae, JOEBOY, and 7 others", city: "London", c: "GB", sources: [["Songkick", "https://www.songkick.com/concerts/41387044-black-sherif-at-unknown-venue"]] },
    { date: "2023-08-31", kind: "guest", status: "unconfirmed", event: "Seyi Vibez with Cash freezo", venue: "O2 Wireless", city: "Leeds", c: "GB", sources: [["Songkick", "https://www.songkick.com/concerts/41331351-cash-freezo-at-o2-wireless"]] },
    { date: "2023-08-11", kind: "headline", venue: "indigo at The O2", city: "London", c: "GB", sources: [["WeTalkSound", "https://wetalksound.co/blog/Music/seyi-vibez-returns-to-londons-o2-indigo-with-wizkid-appearance-produced-by-dapper-live"], ["The Nollywood Reporter", "https://thenollywoodreporter.com/news/seyi-vibez-to-perform-at-londons-indigo-o2-today/"], ["notjustOK", "https://notjustok.com/news/seyi-vibez-set-to-perform-for-over-2500-fans-in-london/"]] },
    { date: "2023-08-05", kind: "festival", event: "AfroBeats Festival", venue: "Zitadelle Spandau", city: "Berlin", c: "DE", sources: [["The Nollywood Reporter", "https://thenollywoodreporter.com/?p=4524"], ["Songkick", "https://www.songkick.com/festivals/1615689-afrobeats/id/41122949-afrobeats-festival-2023"]] },
    { date: "2023-07-09", kind: "headline", event: "Homecoming concert", city: "Ikorodu", c: "NG", sources: [["NotJustOk", "https://notjustok.com/news/seyi-vibez-lagos-his-concert/"]] },
    { date: "2023-06", kind: "festival", event: "The Meisters Expression Festival", city: "Lagos", c: "NG", sources: [["BellaNaija", "https://www.bellanaija.com/2023/06/the-meisters-expression-festival-highlights/"]] },
    { date: "2023-05-25", kind: "guest", event: "Inauguration concert for Bola Tinubu", venue: "Moshood Abiola National Stadium", city: "Abuja", c: "NG", sources: [["NotJustOk", "https://notjustok.com/news/twitter-erupts-due-to-asake-fireboy-performance-at-tinubus-concert/"]] },
    { date: "2023-04-30", kind: "headline", status: "unconfirmed", venue: "EartH (Evolutionary Arts Hackney) in London", city: "London", c: "GB", sources: [["Songkick", "https://www.songkick.com/concerts/40931432-seyi-vibez-at-earth-in-london"]] },
    { date: "2023-02-11", kind: "guest", event: "Soundcity MVP Awards", venue: "Eko Convention Centre", city: "Lagos", c: "NG", sources: [["THEWILL", "https://thewillnews.com/burna-boy-kizz-daniel-rema-win-at-2023-soundcity-mvp-awards/"]] },
    { date: "2023-01-06", kind: "festival", event: "BWUFEST", venue: "Landmark Leisure Beach", city: "Lagos", c: "NG", sources: [["ThisDay", "https://thisdaylive.com/index.php/2023/01/27/seyi-vibez-asake-black-sherif-others-shut-down-bwufest"], ["The Culture Custodian", "https://culturecustodian.com/seyi-vibez-joins-asake-black-sheriff-others-for-bwufest/"]] },
    { date: "2022-12-17", kind: "guest", event: "Kizz Daniel Live in Lagos", venue: "Eko Convention Centre", city: "Lagos", c: "NG", sources: [["BellaNaija", "https://www.bellanaija.com/2022/12/livewire-concerts-kizz-daniel-concert/"]] },
  ],
  biggest: [
  ],
  awardSources: {
    list: ["Wikipedia", "https://en.wikipedia.org/wiki/Seyi_Vibez"],
    thehea: ["The Headies", "https://theheadies.com/check-out-the-full-16th-headies-nominees-list/"],
    thehea2: ["The Headies", "https://theheadies.com/check-out-the-full-16th-headies-winners-list/"],
    thehea3: ["The Headies", "https://theheadies.com/17th-headies-nominees-winners/"],
    musici: ["Music In Africa", "https://www.musicinafrica.net/node/327788"],
    bellan: ["BellaNaija", "https://www.bellanaija.com/2024/05/2024-bet-awards-nomination/"],
    notjus: ["notjustOK", "https://notjustok.com/news/nigerian-stars-shine-bright-at-2025-aaea-music-awards/"],
    nigeri: ["Nigerian News Direct", "https://nigeriannewsdirect.com/wizkid-burna-davido-tems-sweep-the-board-at-2025-aaea-awards"],
    musici2: ["Music In Africa", "https://www.musicinafrica.net/node/352058"],
    legit: ["Legit.ng", "https://www.legit.ng/entertainment/music/1642709-trace-award-2025-rema-mercy-chinwo-ayra-starr-win-big-nigerian-artists-bag-7-awards"],
    musici3: ["Music In Africa", "https://musicinafrica.net/magazine/soundcity-mvp-awards-2023-all-winners/"],
    notjus2: ["notJustOK", "https://notjustok.com/awards/soundcity-mvp-awards-2023-all-the-winners-2/"],
    bellan2: ["BellaNaija", "https://www.bellanaija.com/2023/02/smvp-2023-all-the-winners/"],
    afrima: ["AFRIMA", "https://afrima.org/2026/01/21/9th-afrima-rema-beats-davido-burna-boy-tyla-dj-maphorisa-amr-diab-shallipopi-to-win-artiste-of-the-year/"],
    musici4: ["Music In Africa", "https://musicinafrica.net/magazine/afrima-2026-all-winners/"],
    afrocr: ["Afrocritik", "https://afrocritik.com/2025-afrima-nominees/"],
    icirni: ["ICIR", "https://www.icirnigeria.org/16th-headies-burna-boy-leads-nominees-list/"],
    en: ["Wikipedia", "https://en.wikipedia.org/wiki/16th_Headies_Awards"],
    dailyt: ["Daily Trust", "https://dailytrust.com/headies-2023-burna-boy-rema-asake-win-big-in-us-full-winners-list/"],
    pulse: ["The Headies", "https://www.pulse.ng/story/here-is-the-full-nominations-list-for-the-17th-headies-awards-2025021215214372549"],
    en2: ["Wikipedia", "https://en.wikipedia.org/wiki/17th_Headies_Awards"],
    notjus3: ["notjustOK", "https://notjustok.com/news/list-of-winners-17th-edition-of-the-headies-awards/"],
    pulse2: ["The Headies", "https://www.pulse.ng/articles/entertainment/music/here-is-the-full-nominations-list-for-the-17th-headies-awards-2025021215214372549"],
    aeausa: ["African Entertainment Awards USA", "https://aeausa.net/wp-content/uploads/2023/11/WINNERS-2023_posted.pdf"],
    theheadie: ["The Headies", "https://theheadies.com/wp-content/uploads/2026/08/SONG-F-THE-YEAR1.webp"],
    theheadie2: ["The Headies", "https://theheadies.com/wp-content/uploads/2026/08/BEST-COLLABO-Olamide.webp"],
    bellanaij: ["BellaNaija", "https://www.bellanaija.com/2026/08/2026-headies-nominations-full-list/"],
    notjustok: ["NotJustOk", "https://notjustok.com/news/list-of-nominees-for-the-2026-headies-awards/"],
  },
  awards: [
    {
      ceremony: "The Headies",
      results: [
        { year: 2026, category: "Song of the Year", work: "99", won: false, pending: true, from: ["theheadie"] },
        { year: 2026, category: "Best Collaboration", work: "99", won: false, pending: true, from: ["theheadie2"] },
        { year: 2026, category: "Best Street-Hop Artiste", work: "Shaolin", won: false, pending: true, from: ["bellanaij", "notjustok"] },
        { year: 2026, category: "Digital Artiste of the Year", won: false, pending: true, from: ["bellanaij", "notjustok"] },
        { year: 2023, category: "Best Collaboration", work: "Gwagwalada", won: false, from: ["thehea", "thehea2", "list"] },
        { year: 2023, category: "Best Street-Hop Artiste", work: "Chance (Na Ham)", won: true, from: ["thehea", "thehea2", "list", "dailyt", "en"] },
        { year: 2023, category: "Next Rated", won: false, from: ["thehea", "thehea2", "list", "icirni", "en"] },
        { year: 2025, category: "Afrobeats Single of the Year", work: "Big Big Things", won: false, from: ["thehea3"] },
        { year: 2025, category: "Best Recording of the Year", work: "Different Pattern", won: false, from: ["thehea3", "notjus3", "pulse2", "list"] },
        { year: 2025, category: "Best Street-Hop Artiste", work: "Different Pattern", won: false, from: ["thehea3", "notjus3", "pulse2", "list"] },
        { year: 2025, category: "Headies’ Viewers’ Choice", work: "Big Big Things", won: false, from: ["thehea3", "list"] },
        { year: 2025, category: "Headies’ Viewers’ Choice", work: "Different Pattern", won: false, from: ["thehea3", "list", "pulse", "en2"] },
      ],
    },
    {
      ceremony: "All Africa Music Awards",
      results: [
        { year: 2026, category: "Best African Artiste, Duo or Group in African Pop", won: false, from: ["afrima", "afrocr"] },
        { year: 2026, category: "Best African Video of the Year", work: "Shaolin", won: false, from: ["afrima", "musici4", "afrocr"] },
      ],
    },
    {
      ceremony: "BET Awards",
      results: [
        { year: 2024, category: "Viewer’s Choice: Best New International Act", won: false, from: ["musici", "bellan", "list"] },
      ],
    },
    {
      ceremony: "Soundcity MVP Awards",
      results: [
        { year: 2023, category: "Best New MVP", won: false, from: ["musici3", "notjus2", "bellan2"] },
      ],
    },
    {
      ceremony: "Trace Awards",
      results: [
        { year: 2025, category: "Best Artist (Western Africa Anglophone)", won: false, from: ["musici2", "legit"] },
      ],
    },
    {
      ceremony: "African Entertainment Awards USA",
      results: [
        { year: 2023, category: "Best Male Artist – Central/West Africa", won: false, from: ["aeausa"] },
        { year: 2023, category: "Best New Artist", won: false, from: ["aeausa"] },
        { year: 2023, category: "Rising Star of the Year", won: false, from: ["aeausa"] },
      ],
    },
    {
      ceremony: "Africa Arts Entertainment Awards",
      results: [
        { year: 2025, category: "Best Male Artist, West Africa", won: true, from: ["notjus", "nigeri", "list"] },
      ],
    },
  ],
  firsts: [
    { kind: "history", date: "2026-09-29", claim: "First song to reach No. 1 in Nigeria on streams alone: VOLUME", source: ["TurnTable", "https://www.turntablecharts.com/news/2278"] },
    { kind: "history", date: "2026-01-22", claim: "First artist past 700 million streams in Nigeria in one year: 724 million in 2025", source: ["Pulse Nigeria", "https://www.pulse.ng/story/seyi-vibez-sets-new-record-for-biggest-streaming-year-for-an-artist-in-nigeria-2026012315400271005"] },
    { kind: "history", date: "2025-12-13", claim: "Most streamed African artist ever on Audiomack, with over 2.2 billion streams by December 2025", source: ["The Sun Nigeria", "https://thesun.ng/nigerian-star-seyi-vibez-hits-historic-2-2-billion-streams-on-audiomack-leads-continental-charge/"] },
    { kind: "career", date: "2025-03-04", claim: "First No. 1 in Nigeria as lead artist: SHAOLIN", source: ["TurnTable", "https://www.turntablecharts.com/news/1609"] },
    { kind: "history", date: "2023-11-02", claim: "Most weeks at No. 1 of any album in Nigeria at the time: Billion Dollar Baby, 14", source: ["TurnTable", "https://www.turntablecharts.com/news/1146"] },
    { kind: "history", date: "2023-02-23", claim: "First artist at No. 1 on Nigeria’s songs, albums and artists charts in the same week", source: ["TurnTable", "https://www.turntablecharts.com/news/1146"] },
    { kind: "history", date: "2023", claim: "Most projects by a Nigerian star in 2023", source: ["BellaNaija", "https://www.bellanaija.com/2024/02/seyi-vibez-has-different-patterns-to-make-you-listen/"] },
  ],
  // Newest first. Chart peaks and plaques are read off the board by `onBoard`.
  albums: [
    { title: "SWAGUU", kind: "album", date: "2026-09-17", onBoard: ["Swaguu"], source: ["Apple Music", "https://music.apple.com/gb/album/swaguu/6803950183"] },
    { title: "FUJI MOTO", kind: "album", date: "2025-11-14", onBoard: ["FUJI MOTO"], source: ["Apple Music", "https://music.apple.com/gb/album/fuji-moto/1847762551"] },
    { title: "Children of Africa", kind: "ep", date: "2025-02-21", onBoard: ["Children Of Africa – EP"], source: ["Apple Music", "https://music.apple.com/gb/album/children-of-africa-ep/1794857561"] },
    { title: "Loseyi Professor", kind: "album", date: "2024-07-12", onBoard: ["Loseyi Professor"], source: ["Apple Music", "https://music.apple.com/gb/album/loseyi-professor/1756913968"] },
    { title: "Vibez Incorporation Mixtape, Vol. 1", kind: "album", date: "2024", with: "Vibez Inc", form: "compilation", onBoard: ["Vibez Incorporation Mixtape, Vol. 1"], source: ["NotJustOk", "https://notjustok.com/lyrics/on-god-lyrics-by-seyi-vibez-odumodublvck-tml-vibez/"] },
    { title: "Nahamciaga", kind: "ep", date: "2023-12-08", onBoard: ["NAHAMciaga – EP"], source: ["Apple Music", "https://music.apple.com/gb/album/nahamciaga-ep/1772966664"] },
    { title: "Thy Kingdom Come", kind: "album", date: "2023-06-23", onBoard: ["Thy Kingdom Come"], source: ["Apple Music", "https://music.apple.com/gb/album/thy-kingdom-come/1710231871"] },
    { title: "Vibe Till Thy Kingdom Come", kind: "album", date: "2023-06-08", onBoard: ["Vibe Till Thy Kingdom Come"], source: ["Apple Music", "https://music.apple.com/gb/album/vibe-till-thy-kingdom-come/1708464533"] },
    { title: "Memory Card", kind: "ep", date: "2023-01-06", onBoard: ["Memory Card – EP"], source: ["Qobuz", "https://www.qobuz.com/gb-en/album/memory-card-seyi-vibez/myz34l98u04ia"] },
    { title: "Billion Dollar Baby 2.0", kind: "album", date: "2022-12-09", onBoard: ["Billion Dollar Baby 2.0"], source: ["Apple Music", "https://music.apple.com/gb/album/billion-dollar-baby-2-0/1818005561"] },
    { title: "Billion Dollar Baby", kind: "album", date: "2022-11-02", onBoard: ["Billion Dollar Baby"], source: ["Qobuz", "https://www.qobuz.com/gb-en/album/billion-dollar-baby-seyi-vibez/b7ayslxtwaloc"] },
    { title: "NSNV", kind: "ep", date: "2021-10-01", onBoard: ["NSNV"], source: ["Apple Music", "https://music.apple.com/gb/album/nsnv/1711277405"] },
  ],
  // By the rule in careers.ts: a plaque, a chart entry or 100 million Spotify streams.
  songs: [
    { title: "Gwagwalada", with: "BNXN and Kizz Daniel", year: 2023, onBoard: ["Gwagwalada"], spotify: "0YeUYYOh25Cn57DKTC8uS4" },
    { title: "Bad Vibes", with: "Ayra Starr", year: 2024, onBoard: ["Bad Vibes"], spotify: "6VX4hVDmDMfClxp6EwDNQP" },
    { title: "99", with: "Olamide, Asake, Young Jonn and Daecolm", year: 2025, onBoard: ["99"], spotify: "4sm7xhaW2PT4iLuTtXaKa1" },
    { title: "Instagram", with: "Muyeez", year: 2024, onBoard: ["Instagram"], spotify: "1Ss5QjczHsdYkvNsiBmoqS" },
    { title: "Giza", with: "Burna Boy", year: 2023, onBoard: ["Giza"], spotify: "5HH25mofxlRRGJpKpQQWJK" },
    { title: "Where I’m From", with: "Tml Vibez", year: 2024, onBoard: ["Where I'm From"], spotify: "1oFabnkoJ01ksmSmyjELDl" },
    { title: "My Healer", with: "Omah Lay", year: 2026, onBoard: ["MY HEALER", "My Healer"], spotify: "3tENXWy5Yf1iJJV4EYqZh1" },
    { title: "Big Big Things", with: "Young Jonn and Kizz Daniel", year: 2024, onBoard: ["Big Big Things"], spotify: "7MaM9JVq1UXAGZQ4JFNXMg" },
    { title: "Apala Disco (Remix)", with: "DJ Tunez, Wizkid and Terry Apala", year: 2024, onBoard: ["Apala Disco", "Apala Disco (Remix)"], spotify: "55nKxeuQ63YLqhtxPWMCgN" },
    { title: "Realize", with: "Balloranking", year: 2022, onBoard: ["Realize"], spotify: "3mF2s0wG5hePizS9cpevL1" },
    { title: "247", with: "Tml Vibez, Muyeez, Billion Solar and Nerryckole", year: 2024, onBoard: ["247"], spotify: "4IBFL0LGePPUtRt6trsAvE" },
    { title: "WhatsApp", with: "Bloody Civilian", year: 2024, onBoard: ["WhatsApp"], spotify: "2DRHfIWD9Mg70QgTxAKn4m" },
    { title: "Free", with: "Olamide and Muyeez", year: 2025, onBoard: ["Free"], spotify: "75NaRkat24l3uKOyfymyzJ" },
    { title: "Different Conversation Live 4", with: "Lyta", year: 2021, onBoard: ["Different Conversation Live 4"], spotify: "2ptzlRGPAn02ME6hjXkSol" },
    { title: "Set Up", with: "BNXN", year: 2025, onBoard: ["Set Up"], spotify: "7dTEOkCQWc8YuHjuaSolSX" },
    { title: "Emo (Remix)", with: "Muyeez", year: 2024, onBoard: ["Emo (Remix)"], spotify: "1fBzU9kseA8Tmq8rV2R1eC" },
    { title: "Let There Be Light", with: "Zlatan", year: 2023, onBoard: ["Let There Be Light"], spotify: "7qcOfwTMGLkzOmC1sIFwfr" },
    { title: "Goated", with: "Tml Vibez", year: 2023, onBoard: ["Goated"], spotify: "33j3dZqaSkgIktA8geVsuL" },
    // Vibez Inc's song: the 2024 recording, the chart entry and the Gold are its
    // own. Kashy's of the same name is another song (undatedSongs, below).
    { title: "On God", with: "Tml Vibez and ODUMODUBLVCK", year: 2024, onBoard: ["On God", "On God (Vibez Inc, ODUMODUBLVCK & Tml Vibez)"], spotify: "5MK0laOw0gGrdzejgs2viA" },
    { title: "Ogo", with: "Tion Wayne", year: 2024, onBoard: ["Ogo"], spotify: "1zM2WWrMOt5Jt2jR39cBDp" },
    { title: "Macho", with: "NLE Choppa", year: 2025, onBoard: ["MACHO", "Macho"], spotify: "0pKSwyEL3dcOTbSenJOYXV" },
    { title: "Darling", with: "Simi", year: 2022, onBoard: ["Darling"], spotify: "4poZqVkmRcBoR04BZGnHEw" },
    { title: "OPERA MINI", with: "Poco Lee", year: 2026, onBoard: ["OPERA MINI"], spotify: "41SH4tiHf1tblXPqQKujG9" },
    { title: "Richer", with: "J Hus", year: 2025, onBoard: ["Richer"], spotify: "0gi0hs7oBAfFt8ux8yyczu" },
    { title: "Bounce", with: "Bella Shmurda", year: 2025, onBoard: ["Bounce"], spotify: "1i2TCvURTJo8Oa6ZfIXbEw" },
    { title: "UP", with: "Trippie Redd", year: 2025, onBoard: ["UP", "Up"], spotify: "3txOxWfFWDxo5e8mxqIdgL" },
    { title: "Suddenly", with: "Young Jonn", year: 2023, onBoard: ["Suddenly"], spotify: "1JmuRVKRhEg27KYXWR5o0y" },
    { title: "Swaguu", with: "Quavo", year: 2026, onBoard: ["Swaguu (single)"], spotify: "0VUoOzAvpCECmoEdkkDEpE" },
    { title: "4ck Up", with: "Tml Vibez", year: 2024, onBoard: ["4ck Up"], spotify: "2tzSfitokwXg3owCxwuQJA" },
    { title: "Loml", with: "Ami Faku", year: 2023, onBoard: ["Loml"], spotify: "2RJODsiuTZqwjxWr9dwN8W" },
    { title: "Highlife Interlude", with: "Phyno", year: 2023, onBoard: ["Highlife Interlude"], spotify: "4tI64vrhopglIfnWSfnAJY" },
    { title: "Gang", with: "Ayo Maff", year: 2025, onBoard: ["Gang"], spotify: "0SmcKaXjPCCK7nq0coN6B2" },
    { title: "Fuji Party", with: "Olamide", year: 2025, onBoard: ["FUJI PARTY", "Fuji Party"], spotify: "6YOByn9plxYPTA6oeLlRkb" },
    { title: "Shine", with: "Nerryckole", year: 2024, onBoard: ["Shine"], spotify: "0yNkxI74HcFTTtoqnONzCd" },
    { title: "Ten", with: "Mayorkun", year: 2022, onBoard: ["Ten"], spotify: "7aFgGeBVogJ53SZKpv2Wlr" },
    { title: "Money Matter", with: "Focalistic", year: 2023, onBoard: ["Money Matter"], spotify: "7tCFfOPSURQdhEwFlD7598" },
    { title: "Pay Day", with: "Reekado Banks", year: 2021, onBoard: ["Pay Day"], spotify: "6sFRgxuKuTJRScLF8S80pa" },
    { title: "Malaika", with: "Stonebwoy", year: 2024, onBoard: ["Malaika"], spotify: "4exL6dbobrj1WM2HmNvBJc" },
    { title: "Fakosi (Remix)", with: "Reekado Banks and Del B", year: 2024, onBoard: ["Fakosi (Remix)"], spotify: "3yFntP1ZfDbHkNWWOCZt7O" },
    { title: "Mamba", with: "larrylanes and Bella Shmurda", year: 2024, onBoard: ["Mamba"], spotify: "2dyny0cqxTu0hEVLBUMyV2" },
    { title: "YSF", with: "Wale and Teni", year: 2025, onBoard: ["YSF"], spotify: "1Xrb4Mg1DAyUrvYxLBrZj0" },
    { title: "No Caution (Gbemidebe)", with: "Bella Shmurda", year: 2021, onBoard: ["No Caution (Gbemidebe)"], spotify: "60r7znKnGe6rnk0EvKEEvW" },
    { title: "Gangsta (Remix)", with: "Jibrille and Russ", year: 2023, onBoard: ["Gangsta (Remix)"], spotify: "69MJk1HZpBj5A8uVeAVZfy" },
    { title: "Gatti", with: "WiiLii", year: 2024, onBoard: ["Gatti"], spotify: "4TCcVFaOO3V2PHbR7iSf6p" },
    { title: "Para Mode", with: "Teni", year: 2021, onBoard: ["Para Mode"], spotify: "0Jl3xyz3lNxlmEjUaZE04d" },
    { title: "CBN", with: "Skiibii, Teni, Reekado Banks and Mayorkun", year: 2023, onBoard: ["CBN"], spotify: "5J16DL8jxllKceT3ngAzX6" },
    { title: "Love Is War", with: "YXNG K.A", year: 2024, onBoard: ["Love Is War"], spotify: "1CrEkpGdOrIAmoF4GqXotl" },
    { title: "Ndu Ka Aku", with: "Phyno", year: 2026, onBoard: ["Ndu Ka Aku"], spotify: "5lElgpZdAd2UtOmuxXV3mT" },
  ],
  // The register files two songs called “On God”, each with its own award. One
  // row held both until 22 Dec 2026, so Vibez Inc's Gold and Kashy's Silver
  // stood under Vibez Inc's year, names and Spotify page.
  undatedSongs: [
    { title: "On God", with: "Kashy", onBoard: ["On God (Kashy)"], source: ["TurnTable", "https://turntablecharts.com/certification"] },
  ],
  moments: [
    { date: "2026-09", claim: "Burna Boy executive-produced SWAGUU", source: ["notjustOK", "https://notjustok.com/songs/albums/seyi-vibez-swaguu/"] },
    { date: "2026-07", claim: "Named GTA after Grand Theft Auto", source: ["notJustOK", "https://notjustok.com/songs/seyi-vibez-gta/"] },
    { date: "2026-06", claim: "Opera Mini, a single named after the phone browser", source: ["Opera", "https://punchng.com/why-nigeria-is-dancing-to-opera-mini/"] },
    { date: "2025-11", claim: "Chinese characters on Fuji Moto’s tracklist", source: ["Afrocritik", "https://afrocritik.com/seyi-vibez-fuji-moto-review/"] },
    { date: "2025-08", claim: "A 360-degree stage at Tafawa Balewa Square", source: ["TurnTable", "https://www.turntablecharts.com/news/1863"] },
    { date: "2025-02", claim: "NSNV Inc", source: ["TheNET.ng", "https://thenet.ng/seyi-vibez-delivers-big-on-children-of-africa-without-long-time-producer-dibs/"] },
    { date: "2025-02", claim: "Children of Africa, made without Dibs", source: ["TheNET.ng", "https://thenet.ng/seyi-vibez-delivers-big-on-children-of-africa-without-long-time-producer-dibs/"] },
    { date: "2025", claim: "Pressure, sung almost entirely in English", source: ["Premium Times", "https://www.premiumtimesng.com/entertainment/music/796126-music-review-in-pressure-seyi-vibez-switches-lane-embraces-softer-side.html"] },
    { date: "2025", claim: "TG Omori directed the SHAOLIN video", source: ["BellaNaija", "https://www.bellanaija.com/2025/02/seyi-vibez-shaolin-music-video/"] },
    { date: "2024-09", claim: "Went independent from Dapper Music", source: ["Pulse Nigeria", "https://www.pulse.ng/story/seyi-vibez-part-ways-with-dapper-music-becomes-independent-2024092617575983987"] },
    { date: "2024-07", claim: "Loseyi Professor came out days ahead of schedule", source: ["BellaNaija", "https://www.bellanaija.com/2024/07/seyi-drops-loseyi-professor/"] },
    { date: "2024-07", claim: "Six Loseyi Professor songs named after cities", source: ["BellaNaija", "https://www.bellanaija.com/2024/07/seyi-drops-loseyi-professor/"] },
    { date: "2024", claim: "Vibez Inc Mixtape", source: ["TheNET.ng", "https://thenet.ng/seyi-vibez-delivers-big-on-children-of-africa-without-long-time-producer-dibs/"] },
    { date: "2023-12", claim: "NAHAMciaga took its name from a line in Hushpuppi", source: ["Apple Music", "https://music.apple.com/gb/album/nahamciaga-ep/1772966664"] },
    { date: "2023-12", claim: "Orlando Owoh sample on Different Pattern", source: ["Pulse Nigeria", "https://www.pulse.ng/story/a-review-of-nahamciaga-ep-by-seyi-vibez-2024072621364892351"] },
    { date: "2023-08", claim: "First UK headline show", source: ["The Nollywood Reporter", "https://thenollywoodreporter.com/news/seyi-vibez-to-perform-at-londons-indigo-o2-today/"] },
    { date: "2023-07", claim: "Free homecoming show in Ikorodu", source: ["notjustOK", "https://notjustok.com/news/seyi-vibez-throws-jab-at-zinoleesky-portable/"] },
    { date: "2023-06", claim: "Two albums two weeks apart", source: ["MoreBranches", "https://www.morebranches.com/thy-kingdom-come-review-seyi-vibez-ushers-in-his-dynasty-arc/"] },
    { date: "2023-01", claim: "TG Omori directed the Chance video", source: ["The Culture Custodian", "https://culturecustodian.com/seyi-vibez-unlocks-visuals-for-hit-single-chance-na-ham/"] },
    { date: "2023", claim: "Shared cash on arrival in Ikorodu", source: ["Legit.ng", "https://www.legit.ng/entertainment/celebrities/1543315-seyi-vibez-receives-massive-street-love-homecoming-concert-ikorodu-money-rain-arrival/"] },
    { date: "2023", claim: "Fans joked he dropped songs to repay a loan", source: ["Zikoko", "https://www.zikoko.com/pop/greatest-seyi-vibez-songs/"] },
    { date: "2022", claim: "Chance (Na Ham)", source: ["Zikoko", "https://www.zikoko.com/pop/seyi-vibez-misses-the-trenches-but-doesnt-regret-leaving/"] },
    { date: "2022", claim: "Billion Dollar Baby", source: ["Pulse Nigeria", "https://www.pulse.ng/story/seyi-vibez-sets-new-record-for-biggest-streaming-year-for-an-artist-in-nigeria-2026012315400271005"] },
    { date: "2021", claim: "No Seyi, No Vibez EP", source: ["Pan African Music", "https://pan-african-music.com/en/seyi-vibez-neo-fuji/"] },
    { date: "2020-08", claim: "God Sent", source: ["Audiomack", "https://djbooth.net/features/2021-07-20-seyi-vibez-interview-audiomack/"] },
  ],
  screen: [
    { date: "2026-11-19", title: "Grand Theft Auto VI", what: "Giza, with Burna Boy, on the station AfroBank FM", source: ["Arise News", "https://www.arise.tv/burna-boy-asake-seyi-vibez-feature-on-gta-6-afrobank-fm-playlist/"] },
  ],
  deals: [
    { date: "2023-08", brand: "Cardtonic", claim: "The gift card exchange platform named him a brand ambassador in August 2023, announced on Instagram with a", source: ["notjustOK", "https://notjustok.com/news/seyi-vibez-bags-ambassadorship-with-cardtonic/"] },
  ],
  honours: [
    { date: "2025-12-18", claim: "Barack Obama’s favourite music of 2025", source: ["Pulse Nigeria", "https://www.pulse.ng/story/barack-obama-songs-of-the-year-2025121908283728391"] },
  ],
};
