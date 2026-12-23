// Search index for the site. Two halves: the hand-written page docs below, and
// searchIndex.generated.ts, which carries the site's own RECORDS — releases,
// award bodies, countries.
//
// This file still imports no datasets. That rule was about bundle size, and it
// holds: the generated half is names, paths and keywords, no figures, 5KB
// gzipped and cached once for the whole site — where importing the datasets
// would ship megabytes and passing them as props would bill every page, since
// the palette is in the header everywhere.
//
// It exists because this file alone could find pages and never records. Against
// the real data, 63 of 85 certified titles returned nothing, "Location" among
// them, as did all 46 award bodies and every charting country — the exact four
// categories the search box's own placeholder invites.
//
// Each doc carries extra `keywords` so a query like "grammy", "net worth" or
// "ferrari" lands on the right page even when the word isn't in the title.

export type SearchDoc = {
  title: string;
  path: string;
  /** The tag on the result row and its filter chip. For a page the menu lists,
   *  it is the menu's name for where it sits (lib/navGroups): a top-level row
   *  is its own section (Certifications, Live charts, Compare, Updates), a
   *  "Deep data" row is Records, a "The site" row is Site. Certifications was
   *  filed under Music, Live charts under Records and the Dai Dai story under
   *  Records while the menu put it under The site (SH-20, 8 Oct 2026). */
  section: string;
  description: string;
  keywords: string[];
  /** Set on docs built from the datasets (searchIndex.generated.ts). They rank
   *  below the hand-written page docs on anything short of an exact title
   *  match — a curated keyword is somebody deliberately mapping a word to a
   *  page, and that should beat a record whose title merely starts with it.
   *  Without this, "billboard" returned the Billboard Music Awards instead of
   *  the chart records page. */
  generated?: true;
  /** The language of a translated edition ("es" on Dai Dai en español). An
   *  edition ranks below the English pages it translates: see EDITION_WEIGHT. */
  lang?: string;
};

import { generatedDocs } from "./searchIndex.generated";
import embedWidgetList from "../data/embedWidgetList.json";
import { LIVE_CADENCE } from "./liveChartMeta";

export const searchIndex: SearchDoc[] = [
  {
    title: "Home",
    path: "/",
    section: "Site",
    description: "The unofficial stats home of Burna Boy — every record in one place.",
    keywords: ["home", "start", "overview", "burna boy stats"],
  },
  {
    title: "The Spotify Correction",
    path: "/analysis/spotify-unmerge",
    section: "Analysis",
    description:
      "Did Burna Boy lose Spotify streams to bots? No — two remixes were un-merged and ~309M streams moved to the original recordings.",
    keywords: [
      "bot streams", "bots", "fake streams", "stream farming", "fraud",
      "spotify deduction", "streams removed", "streams deducted", "lost streams",
      "unmerge", "un-merge", "merged streams", "february 2026", "enjoy yourself",
      "finders keepers", "pop smoke", "chartmasters", "9.2 billion", "309 million",
    ],
  },
  {
    title: "Career Timeline",
    path: "/timeline",
    section: "Site",
    description: "Burna Boy's career year by year — from Port Harcourt to the World Cup Final, every milestone dated.",
    keywords: ["timeline", "career", "history", "biography", "story", "milestones", "year by year", "journey"],
  },
  {
    title: "On This Day",
    path: "/on-this-day",
    section: "Site",
    description: "Burna Boy on this day — a calendar of dated milestones: releases, No. 1s, certifications, awards and shows, each on its anniversary.",
    keywords: ["on this day", "this day", "today in history", "anniversary", "anniversaries", "calendar", "date", "what happened today", "burna boy on this day"],
  },
  {
    title: "L.I.F.E",
    path: "/music/albums/life",
    section: "Album",
    description: "Burna Boy's 2013 debut album — “Like to Party”, “Tonight”, and Album of the Year nominations at the 2014 Headies and NEA.",
    keywords: ["life", "l.i.f.e", "album", "debut", "2013", "like to party", "tonight", "run my race", "aristokrat", "leaving an impact for eternity"],
  },
  {
    title: "On a Spaceship",
    path: "/music/albums/on-a-spaceship",
    section: "Album",
    description: "Burna Boy's self-released 2015 album — 19 tracks with Wizkid, Phyno and AKA, home of “Rizzla”.",
    keywords: ["on a spaceship", "album", "2015", "rizzla", "spaceship", "wizkid", "phyno"],
  },
  {
    title: "Outside",
    path: "/music/albums/outside",
    section: "Album",
    description: "Home of “Ye” — the 2018 album, his first under Atlantic, with J Hus, Lily Allen and Mabel.",
    keywords: ["outside", "album", "2018", "ye", "j hus", "lily allen", "mabel", "atlantic"],
  },
  {
    title: "African Giant",
    path: "/music/albums/african-giant",
    section: "Album",
    description: "The Grammy-nominated 2019 statement — Platinum in France, Gold in six more countries.",
    keywords: ["african giant", "album", "2019", "coachella", "damian marley", "angelique kidjo", "future", "jorja smith", "anybody", "on the low"],
  },
  {
    title: "Love, Damini",
    path: "/music/albums/love-damini",
    section: "Album",
    description: "The 2022 album — UK and Dutch No. 2, 5× Platinum in Nigeria, home of “Last Last”.",
    keywords: ["love damini", "album", "2022", "last last", "for my hand", "ed sheeran", "j balvin", "khalid", "damini"],
  },
  {
    title: "I Told Them…",
    path: "/music/albums/i-told-them",
    section: "Album",
    description: "The 2023 UK No. 1 — the first Afrobeats album to top the British chart, with the record $30.46M tour.",
    keywords: ["i told them", "album", "2023", "uk no 1", "city boys", "sittin on top of the world", "21 savage", "j cole", "dave", "gza", "rza"],
  },
  {
    title: "No Sign of Weakness",
    path: "/music/albums/no-sign-of-weakness",
    section: "Album",
    description: "The 2025 album — No. 1 in Nigeria, with Travis Scott, Mick Jagger and Shaboozey; the springboard for “Dai Dai”.",
    keywords: ["no sign of weakness", "nsow", "album", "2025", "tatata", "travis scott", "mick jagger", "shaboozey", "empty chairs"],
  },
  {
    title: "Twice as Tall",
    path: "/music/albums/twice-as-tall",
    section: "Album",
    description: "Burna Boy's Grammy-winning 2020 album — charts in 12 countries, features from Stormzy, Chris Martin and Youssou N'Dour.",
    keywords: ["twice as tall", "album", "best global music album", "2020", "level up", "monsters you made", "real life", "wonderful", "23"],
  },
  {
    title: "Last Last",
    path: "/music/last-last",
    section: "Song",
    description: "Burna Boy's “Last Last” — No. 1 in South Africa, Diamond in France, 12 certifications.",
    keywords: ["last last", "song", "love damini", "toni braxton", "he wasn't man enough", "igbo and shayo", "heartbreak", "certifications", "charts"],
  },
  {
    title: "Ye",
    path: "/music/ye",
    section: "Song",
    description: "Burna Boy's “Ye” — the 2018 Outside anthem that carried him worldwide, certified Platinum across seven countries.",
    keywords: ["ye", "song", "outside", "platinum", "2018", "i no wan die", "afro fusion anthem"],
  },
  {
    title: "On the Low",
    path: "/music/on-the-low",
    section: "Song",
    description: "Burna Boy's “On the Low” — certified Diamond in France, from African Giant.",
    keywords: ["on the low", "song", "african giant", "diamond", "france", "snep", "love song"],
  },
  {
    title: "WGFT",
    path: "/music/wgft",
    section: "Song",
    description: "Gunna ft. Burna Boy “WGFT” — Burna's highest-ever Billboard Hot 100 peak at No. 16.",
    keywords: ["wgft", "gunna", "song", "billboard hot 100", "the last wun", "no 16", "highest us peak"],
  },
  {
    title: "City Boys",
    path: "/music/city-boys",
    section: "Song",
    description: "Burna Boy's “City Boys” from I Told Them… — No. 2 in Nigeria and 4× Platinum at home.",
    keywords: ["city boys", "song", "i told them", "2023", "nigeria", "platinum", "anthem"],
  },
  {
    title: "Jerusalema (Remix)",
    path: "/music/jerusalema",
    section: "Song",
    description: "Master KG, Burna Boy & Nomcebo “Jerusalema” remix — No. 1 in five countries, Diamond in France.",
    keywords: ["jerusalema", "remix", "master kg", "nomcebo", "song", "dance challenge", "diamond", "2020"],
  },
  {
    title: "Alone",
    path: "/music/alone",
    section: "Song",
    description: "Burna Boy's “Alone” from Black Panther: Wakanda Forever — No. 19 France, No. 28 UK, No. 1 UK Afrobeats.",
    keywords: ["alone", "wakanda forever", "black panther", "marvel", "soundtrack", "2022", "song", "afrobeats chart"],
  },
  {
    title: "23",
    path: "/music/23",
    section: "Song",
    description: "Burna Boy's “23” from the Grammy-winning Twice as Tall — named for Michael Jordan's number.",
    keywords: ["23", "twice as tall", "michael jordan", "2020", "song", "platinum"],
  },
  {
    title: "TaTaTa",
    path: "/music/tatata",
    section: "Song",
    description: "Burna Boy & Travis Scott “TaTaTa” from No Sign of Weakness (2025).",
    keywords: ["tatata", "travis scott", "no sign of weakness", "2025", "song", "collaboration"],
  },
  {
    title: "Rizzla",
    path: "/music/rizzla",
    section: "Song",
    description: "Burna Boy's “Rizzla” from On a Spaceship (2015) — the early Nigerian era.",
    keywords: ["rizzla", "on a spaceship", "2015", "song", "early", "pre-outside"],
  },
  {
    title: "Boshe Nlo",
    path: "/music/boshe-nlo",
    section: "Song",
    description: "Burna Boy's “Boshe Nlo” from the 2016 Redemption EP.",
    keywords: ["boshe nlo", "redemption", "ep", "2016", "song"],
  },
  {
    title: "Darko",
    path: "/music/darko",
    section: "Song",
    description: "Burna Boy & DJDS “Darko” from the Steel & Copper EP (2019).",
    keywords: ["darko", "steel and copper", "djds", "ep", "2019", "song"],
  },
  {
    title: "Like to Party",
    path: "/music/like-to-party",
    section: "Song",
    description: "Burna Boy's breakout single (2012) and the lead from his debut album L.I.F.E.",
    keywords: ["like to party", "l.i.f.e", "life", "debut", "2012", "first hit", "breakout", "song"],
  },
  {
    title: "Smoke",
    path: "/music/smoke",
    section: "Song",
    description: "Burna Boy's “Smoke” (feat. Onosz) from the 2011 Aristokrat compilation — his earliest release.",
    keywords: ["smoke", "onosz", "aristokrat", "best of burn series", "2011", "earliest", "first release", "song"],
  },
  {
    title: "Bigger",
    path: "/music/bigger",
    section: "Song",
    description: "Burna Boy's “Bigger”, track 13 of Grand Theft Auto VI: The Album (2026).",
    // "gta6" and "gtavi" as fans tag the game: the scorer matches by
    // substring, and no other word of this doc contains either.
    keywords: ["bigger", "gta", "gta 6", "gta6", "gta vi", "gtavi", "grand theft auto", "grand theft auto vi", "soundtrack", "2026", "song"],
  },
  {
    title: "Hello",
    path: "/music/hello",
    section: "Song",
    description: "“Hello” by No Limit, Tiakola, Burna Boy & Skread, a single out 11 December 2026.",
    keywords: ["hello", "tiakola", "no limit", "skread", "single", "2026", "song", "collaboration"],
  },
  {
    title: "Discography",
    path: "/music",
    section: "Music",
    description: "Every album, EP and single — the full Burna Boy discography.",
    keywords: ["music", "albums", "eps", "singles", "songs", "tracklist", "african giant", "twice as tall", "love damini", "i told them", "no sign of weakness"],
  },
  {
    title: "Certifications",
    path: "/certifications",
    section: "Certifications",
    description: "Every gold, platinum and diamond certification across the world.",
    keywords: ["certifications", "riaa", "bpi", "gold", "platinum", "diamond", "silver", "plaques"],
  },
  // Burna Boy's 19 head-to-head pair pages (/compare/burna-boy-vs-<artist>)
  // are generated docs — see buildSearchDocs.ts; this file imports no
  // datasets. The compare tool, the other pairs, the country boards, the
  // Afrobeats Board and box office by country moved to FaveIQ on launch day
  // (S2, app/lib/faveiqMove.ts), and their docs left with them.
  {
    title: "Career Records",
    path: "/records",
    section: "Records",
    description: "Charts, awards, tours and firsts — the record hub.",
    keywords: ["records", "career", "milestones", "achievements"],
  },
  {
    title: "Chart Records",
    path: "/records/charts",
    section: "Records",
    description: "Billboard Hot 100, Global 200 and worldwide chart peaks and No. 1s.",
    keywords: ["charts", "billboard", "hot 100", "global 200", "peak", "number one", "no 1", "official charts", "snep", "dai dai"],
  },
  {
    title: "Awards & Nominations",
    path: "/records/awards",
    section: "Records",
    description: "Every Grammy, BET, BRIT, MOBO and MTV win and nomination.",
    keywords: ["awards", "grammy", "grammys", "bet", "brit", "mobo", "mtv", "naacp", "soul train", "nominations", "wins", "honours"],
  },
  {
    title: "Tours & Live",
    path: "/records/tours",
    section: "Records",
    description: "World tours, sold-out arenas and the biggest African touring runs.",
    keywords: ["tours", "concerts", "live", "shows", "arena", "stadium", "world tour"],
  },
  {
    title: "Festivals & Shows",
    path: "/records/tours/festivals",
    section: "Records",
    description: "Afro Nation, Coachella and every big-stage festival billing.",
    keywords: ["festivals", "afro nation", "coachella", "glastonbury", "north sea jazz", "headline"],
  },
  {
    title: "Highest-Grossing Shows",
    path: "/records/tours/revenue",
    section: "Records",
    description: "Box-office and highest-grossing concert figures.",
    // "biggest shows" is the label of the buttons that link here (#422), and
    // "Multi-night runs" the board's own chip (#418): the search found Tours &
    // Live and Dai Dai for the first and nothing for the second (D-06, 4 Oct
    // 2026). The runs are a view of this page, so they land here.
    keywords: ["highest-grossing shows", "biggest shows", "biggest concerts", "multi-night runs", "multi-night", "multi night", "stands", "revenue per show", "highest revenue per show", "revenue", "box office", "grossing", "highest grossing", "boxscore", "touringdata", "earnings", "tour money"],
  },
  {
    title: "Where the World Listens",
    path: "/music/listeners",
    section: "Music",
    description: "The cities with the most Burna Boy listeners on Spotify, mapped and ranked, every count dated to the day it was read.",
    keywords: ["listeners", "monthly listeners", "cities", "spotify", "where people listen", "audience", "lagos", "london", "map", "fans"],
  },
  {
    title: "Where He's Performed",
    path: "/records/tours/map",
    section: "Records",
    description: "An interactive world map of every country Burna Boy has performed in.",
    keywords: ["map", "world map", "countries", "performed", "cities", "where"],
  },
  {
    title: "Film, TV & Brands",
    path: "/records/film-tv-brands",
    section: "Records",
    description: "Burna Boy's films, series, TV shows, award nights, video games and brand deals, each with its source.",
    keywords: ["film", "movie", "movies", "tv", "television", "actor", "acting", "soundtrack", "gidi up", "3 cold dishes", "tiny desk", "jimmy fallon", "jimmy kimmel", "daily show", "breakfast club", "halftime", "gta", "fifa", "brand", "brands", "brand ambassador", "endorsement", "endorsements", "pepsi", "star lager", "martell", "burberry", "calvin klein", "boss", "sportybet", "chipper cash"],
  },
  {
    title: "Car Collection",
    path: "/records/cars",
    section: "Records",
    description: "Every car in Burna Boy's collection and what it's worth.",
    keywords: ["cars", "car collection", "ferrari", "lamborghini", "rolls royce", "cullinan", "bentley", "mclaren", "garage", "net worth", "wealth", "lifestyle"],
  },
  {
    title: "Firsts & Records",
    path: "/records/firsts",
    section: "Records",
    description: "Historic firsts — the milestones no African artist reached before.",
    keywords: ["firsts", "first african artist", "history", "milestone", "record breaking"],
  },
  {
    title: "Africa's Biggest",
    path: "/records/africas-biggest",
    section: "Records",
    description: "Africa's biggest artists by Billboard and Spotify — Burna Boy in context.",
    keywords: ["africas biggest", "wizkid", "tems", "rema", "tyla", "asake", "davido", "afrobeats", "most streamed african artist", "highest charting african album", "spotify album chart", "spotify top artists chart", "days on spotify chart", "500 million streams", "500m songs", "compare"],
  },
  {
    title: "By the Numbers",
    path: "/records/by-the-numbers",
    section: "Records",
    description: "The whole career distilled into headline stats.",
    keywords: ["by the numbers", "stats", "statistics", "totals", "at a glance"],
  },
  {
    title: "Stat Cards",
    path: "/share",
    section: "Site",
    description: "Pick a Burna Boy record and download a shareable 1080×1080 card.",
    keywords: ["stat card", "share", "download", "image", "instagram", "story", "wallpaper", "receiptify", "generator", "poster", "card maker"],
  },
  {
    title: "Visualized",
    path: "/records/visualized",
    section: "Records",
    description: "Charts and graphs of the data behind the records.",
    keywords: ["visualized", "visualised", "data", "charts", "graphs", "infographic", "visualization"],
  },
  {
    title: "Dai Dai — the World Cup Anthem",
    path: "/dai-dai",
    section: "Site",
    description: "Shakira & Burna Boy's World Cup anthem — No. 1 worldwide, and live at the 2026 Final halftime show.",
    keywords: ["dai dai", "dai dai story", "world cup song", "world cup halftime show", "world cup halftime 2026", "who is performing at the world cup halftime", "shakira burna boy halftime", "world cup final performers", "shakira burna boy", "fifa world cup 2026", "biggest song in the world", "global 200"],
  },
  {
    title: "Latest Updates",
    path: "/updates",
    section: "Updates",
    description: "A running log of real Burna Boy news as it happens.",
    keywords: ["updates", "news", "latest", "new", "changelog", "recent"],
  },
  {
    title: "FAQ",
    path: "/faq",
    section: "Site",
    // No "net worth": the FAQ has no such answer (its money question is the car
    // collection's worth, which /records/cars answers under that keyword).
    description: "Burna Boy's real name, age, Grammys, No. 1s and more — answered.",
    keywords: ["faq", "questions", "real name", "damini ogulu", "how many grammys", "age", "born"],
  },
  {
    title: "Live Charts",
    path: "/live-charts",
    section: "Live charts",
    description: `Where every Burna Boy release is charting right now on Spotify, Apple Music, iTunes, Deezer, Shazam and YouTube — ${LIVE_CADENCE}.`,
    keywords: ["live charts", "charting now", "right now", "apple music", "itunes", "shazam", "deezer", "youtube", "how many countries", "currently charting"],
  },
  {
    title: "Chart Analysis",
    path: "/analysis",
    section: "Site",
    description: "What Burna Boy's chart and certification record actually shows — the data-led findings.",
    keywords: ["analysis", "what the numbers say", "insights", "findings", "uk vs us", "diamond france", "breakdown", "interpretation"],
  },
  {
    title: "Open Data API",
    path: "/api",
    section: "Site",
    description: "Free JSON access to every verified chart entry, certification and streaming figure.",
    keywords: ["api", "json", "open data", "dataset", "developers", "download data", "raw data", "csv"],
  },
  {
    title: "Methodology & Sources",
    path: "/methodology",
    section: "Site",
    description: "How every figure is sourced, verified and kept current.",
    keywords: ["methodology", "sources", "how verified", "accuracy", "corrections", "trust"],
  },
  {
    title: "Dai Dai — en español",
    path: "/dai-dai/es",
    section: "Site",
    lang: "es",
    description: "La historia de “Dai Dai”, el himno del Mundial 2026, en español.",
    keywords: ["dai dai español", "espanol", "spanish", "mundial", "cancion del mundial", "himno"],
  },
  {
    title: "About the Curator",
    path: "/curator",
    section: "Site",
    description: "Who researches, verifies and maintains Burna Boy Stats.",
    keywords: ["curator", "about", "who runs", "ukpaka emmanuel", "paul emmanuel", "owner"],
  },
  {
    title: "Naija @ 66 — Independence Day Hunt",
    path: "/naija66",
    section: "Site",
    // Typed, not imported: this file imports no hunt code (see the top). The
    // prize's words are lib/naija66/copy.ts PRIZE.long, which
    // tests/naija66Copy.test.ts holds this line to.
    description: "Nigeria at 66: five codes hid on pages of the site on 1 October 2026, each worth a month of Spotify Premium Nigeria (₦3,000). The hunt has ended — the final board and the rules.",
    keywords: ["naija", "naija 66", "nigeria", "independence day", "1 october", "key hunt", "treasure hunt", "hunt", "giveaway", "competition", "prize"],
  },
  {
    title: "Press & Data Kit",
    path: "/press",
    section: "Site",
    description: "Verified figures free to use with attribution — citations, CSV downloads, API, stat cards.",
    keywords: ["press", "data kit", "cite", "citation", "attribution", "media", "journalists", "csv", "download data", "spreadsheet", "excel"],
  },
  {
    title: "Embed Burna Boy's Stats",
    path: "/embed",
    section: "Site",
    // Named from the widget list (generated from app/lib/embedWidgets.ts,
    // which imports the datasets this file must not).
    description: `Live stat boxes for your own site — ${embedWidgetList.slice(0, -1).map((w) => w.phrase).join(", ")} and ${embedWidgetList.at(-1)?.phrase}.`,
    keywords: ["embed", "widget", "iframe", "live stats", "blog", "fan page", "website", "html", "snippet", "badge"],
  },
  {
    title: "About Burna Boy",
    path: "/about",
    section: "Site",
    description: "Biography and career timeline of the African Giant.",
    keywords: ["about", "biography", "bio", "damini ebunoluwa ogulu", "port harcourt", "timeline", "born"],
  },
  {
    title: "Contact",
    path: "/contact",
    section: "Site",
    description: "Report a correction or get in touch.",
    keywords: ["contact", "email", "correction", "report", "get in touch"],
  },
];

// Score a doc against a query. Higher = better. 0 = no match.
// (The Afrobeats Board's docs, damped here to 0.7 so they never crowded out
// his own pages, moved to FaveIQ with the board on launch day.)

/**
 * A translated edition ranks below the English pages it translates. For "dai",
 * "Dai Dai — en español" took the second place, above the English "Dai Dai"
 * release record, because a page's title prefix (80) outranks a record's (50)
 * (design review SH-20, 8 Oct 2026). At 0.6 the edition's 80 is 48: under the
 * English story and record, still above a keyword match on a page that only
 * mentions the song. A query in its own language ("dai dai español",
 * "mundial", "spanish") matches the edition alone, so it still leads there.
 */
const EDITION_WEIGHT = 0.6;

function score(doc: SearchDoc, q: string): number {
  return raw(doc, q) * (doc.lang ? EDITION_WEIGHT : 1);
}

/**
 * Fold a string the way titles are folded elsewhere, so "I Told Them..." and
 * "I Told Them…" are the same query. app/lib/titleKey.ts does this for data
 * joins; search needs it for the same reason and did not have it — three dots
 * returned nothing while the ellipsis character worked.
 *
 * Accents fold away too (5 Oct 2026): Colombia's body took its accent, "Pro
 * Música Colombia" (core-08), and a reader typing "pro musica" — as the site
 * itself spelt it until then — must still find it.
 *
 * Everything before the whitespace step only changes a string with a
 * non-ASCII character in it, and fold runs on every title, description and
 * keyword of every doc for each query word: NFD on all of them doubled the
 * search test's run and timed it out under the full suite (review of the
 * 5 Oct debug PR). A plain-ASCII string, nearly all of them, skips it.
 */
const NON_ASCII = /[^\x00-\x7f]/;
const fold = (s: string) =>
  (NON_ASCII.test(s)
    ? s
        .normalize("NFD")
        .replace(/\p{M}/gu, "")
        .replace(/…/g, "...")
        .replace(/[‘’]/g, "'")
        .replace(/[“”]/g, '"')
    : s
  )
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();

/**
 * How many docs carry each keyword. A generated doc's keywords are of two
 * kinds: a name for it ("uk" for the United Kingdom, a collaborator) and the
 * category it sits in ("chart" on every charting country, "award" on every
 * awards body). Only the first says "this doc IS that word".
 */
let keywordDocs: Map<string, number> | null = null;
function docsWithKeyword(k: string): number {
  if (!keywordDocs) {
    keywordDocs = new Map();
    for (const d of [...searchIndex, ...generatedDocs])
      for (const w of new Set(d.keywords.map(fold))) keywordDocs.set(w, (keywordDocs.get(w) ?? 0) + 1);
  }
  return keywordDocs.get(k) ?? 0;
}
/** At most this many docs share a keyword that names one of them. */
const NAMING_KEYWORD = 5;

/**
 * Each doc's fields folded once, not once per query word: the docs are static,
 * and scoring folded every title, description and keyword of all of them for
 * every word typed (review of the 5 Oct 2026 debug PR).
 */
type FoldedDoc = { title: string; desc: string; keywords: string[] };
const foldedDocs = new WeakMap<SearchDoc, FoldedDoc>();
function folded(doc: SearchDoc): FoldedDoc {
  let f = foldedDocs.get(doc);
  if (!f) foldedDocs.set(doc, (f = { title: fold(doc.title), desc: fold(doc.description), keywords: doc.keywords.map(fold) }));
  return f;
}

/** Score one field against one word. */
function exactWordScore(doc: SearchDoc, w: string): number {
  const { title, desc, keywords } = folded(doc);
  // An exact title is an exact title wherever it came from — typing "Location"
  // should reach the record, not a page that merely mentions it.
  if (title === w) return 100;
  const g = doc.generated === true;
  // A record's own name as a keyword is the next-best thing. It sat below a
  // bare title prefix and substring, so "uk" put Ukraine 2nd and the United
  // Kingdom 7th, and "us" led with Jerusalema (Remix), whose title merely
  // contains the letters (24 Sep 2026). A category keyword stays where it was,
  // or "chart" would fill the palette with forty countries.
  if (g && keywords.includes(w) && docsWithKeyword(w) <= NAMING_KEYWORD) return 75;
  if (title.startsWith(w)) return g ? 50 : 80;
  if (title.includes(w)) return g ? 30 : 60;
  if (keywords.includes(w)) return g ? 40 : 55;
  if (keywords.some((k) => k.startsWith(w))) return g ? 25 : 45;
  if (keywords.some((k) => k.includes(w))) return g ? 18 : 35;
  if (desc.includes(w)) return g ? 10 : 20;
  return 0;
}

/** Whether `w` stands as a word of its own in `s`. */
const hasWord = (s: string, w: string) =>
  s.split(/[^a-z0-9]+/).includes(w);

/**
 * One word, forgiving a plural: a word that matches nothing is tried again
 * without its final "s", so "grammys" reaches Grammy Awards — it returned
 * two results and not that one. Only where the singular is a WORD of the
 * title or a keyword ("cars" is not "career"), at half weight so a doc
 * matching the word as typed still leads ("charts" keeps Live Charts first),
 * and only from four letters, so "us" stays "us".
 */
function wordScore(doc: SearchDoc, w: string): number {
  const s = exactWordScore(doc, w);
  if (s || w.length < 4 || !w.endsWith("s")) return s;
  const one = w.slice(0, -1);
  const { title, keywords } = folded(doc);
  if (!hasWord(title, one) && !keywords.some((k) => hasWord(k, one))) return 0;
  return Math.round(exactWordScore(doc, one) / 2);
}

/**
 * Score a whole query.
 *
 * The old scorer matched the entire query as one string, so any multi-word
 * question — "burna boy grammy", "how old", "no 1 songs" — scored zero against
 * everything. Words are scored separately and summed, and a doc must match
 * EVERY word to place at all, which keeps two-word queries precise rather than
 * returning anything that matched "boy".
 */
function raw(doc: SearchDoc, q: string): number {
  const whole = wordScore(doc, q);
  const words = q.split(" ").filter(Boolean);
  if (words.length < 2) return whole;
  let sum = 0;
  for (const w of words) {
    const s = wordScore(doc, w);
    if (s === 0) return whole; // not every word matched — fall back to the phrase
    sum += s;
  }
  // The phrase matching outright still beats a bag of words.
  return Math.max(whole, Math.round(sum / words.length) + 5);
}

// Rank the index for a query. Empty query returns [] (callers show a default).
// `path` is NOT a unique identifier for a SearchDoc, by design: many docs point
// at one page — 91 at /certifications, 55 at /records/charts and 47 at
// /records/awards when this was written (most now carry a #release=, #song=,
// #country= or #body= fragment, but nothing guarantees it), each with its own
// title, and that is what makes record-level search work. Keying on it gave
// React duplicate sibling keys, so it could not
// match old rows to new ones and kept stale rows alive alongside fresh ones —
// 270 visible rows against a LIMIT of 60 in a production build, where the
// warning that exposes it is stripped out. section|title|path is unique across
// all 302 docs; path|title is not (the hand-written /music docs each have a
// generated twin with the same title).
export function searchDocs(query: string, limit = 8): SearchDoc[] {
  const q = fold(query);
  if (!q) return [];
  return [...searchIndex, ...generatedDocs]
    .map((doc) => ({ doc, s: score(doc, q) }))
    .filter((r) => r.s > 0)
    .sort((a, b) => b.s - a.s)
    .slice(0, limit)
    .map((r) => r.doc);
}
