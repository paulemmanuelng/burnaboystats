import { describe, it, expect } from "vitest";

import { GET as artistRoute } from "../app/api/v1/board/[artist]/route";
import { GET as careerRoute } from "../app/api/v1/board/[artist]/career/route";
import { careerCountry, careerFor, careers, type Career } from "../app/data/careers";
import { careerStreams } from "../app/data/careerStreams";
import { careerTracklists } from "../app/data/careerTracklists";
import { careerCovers } from "../app/data/careerCovers";
import { albums as siteAlbums } from "../app/data/albums";
import { revenueShows, revenueStands } from "../app/data/tourRevenue";
import { afrobeatsArtists } from "../app/data/afrobeats";
import { ceremonies } from "../app/data/awards";
import { bigShowFigures, careerDate, careerPartsOf, CAREER_PARTS, careerTotals, festivalName, ownShows, runWhen, timelineOf, wasPlayed } from "../app/lib/careerRecords";
import { careerFeed, ceremonyWeight, streamsShown } from "../app/lib/boardFeeds/career";
import { streamsAnchors } from "../app/data/careerStreamsAnchors";
import { boardArtists, longDay } from "../app/lib/boardFeeds/shared";
import { standDays } from "../app/lib/multiNightRuns";
import { withRows } from "./fixtures/careerRows";

/**
 * The career records (data/careers.ts) and their feed
 * (lib/boardFeeds/career.ts): what a row has to carry, what the figures add up
 * to, and the orders round 16 asks for. boardFeeds.test.tsx holds the body to
 * the schema the feeds serve.
 */

const all = Object.values(careers);

/** Wizkid's songs on the board with nobody else on them. */
const OWN_SONGS: readonly string[] = [
  "Kese",
  "Bad to Me",
  "Reckless",
  "No Stress",
  "Money & Love",
  "Troubled Mind",
  "Bend",
  "Diamonds",
  "Karamo",
  "Pray",
  "Time",
  "One Love (Bob Marley: One Love)",
  "A Million Blessings",
  "Break Me Down",
  "Energy",
  "Soji",
  "Anoti",
  "Balance",
  "Mighty Wine",
  "Don't Care",
  "Everyday",
  "Lose",
  "Sweet One",
  "Flower Pads",
  "Grace",
  "Frames (Who's Gonna Know)",
  "Gyrate",
  "Pressure",
  "Deep",
  "Plenty Loving",
  "Ojuelegba",
  "Joro",
  "Fever",
  "Bad To Me",
  "Love My Baby",
];
const req = (path: string) => new Request(`https://burnaboystats.com${path}`);
const params = (artist: string) => ({ params: Promise.resolve({ artist }) });
const shape = /^\d{4}(-(0[1-9]|1[0-2])(-(0[1-9]|[12]\d|3[01]))?)?$/;
const key = (d: string) => `${d}${"-00".repeat(3 - d.split("-").length)}`;

/** Every list of dated lines, by name. */
const datedLines = (c: Career) => ({ firsts: c.firsts, albums: c.albums ?? [], moments: c.moments ?? [], screen: c.screen ?? [], deals: c.deals ?? [], honours: c.honours ?? [] });
const everySource = (c: Career) => [
  ...c.shows.flatMap((s) => s.sources),
  ...Object.values(c.awardSources),
  ...Object.values(datedLines(c)).flatMap((rows) => rows.map((r) => r.source)),
  ...(c.songs ?? []).flatMap((s) => (s.source ? [s.source] : [])),
  ...(c.undatedSongs ?? []).map((s) => s.source),
];

/** The register titles that tell a song from another of its name by who is
 *  credited, in brackets: "On God (Kashy)", "On God (Vibez Inc, …)". */
const creditedTitles = (x: { title: string; onBoard?: readonly string[] }) =>
  (x.onBoard ?? []).filter((t) => t !== x.title && t.startsWith(`${x.title} (`) && !/\b(?:remix|mix|version|live|single|sped|slowed|acoustic|reimagined|re-up)\b/i.test(t));

describe("career records: the rows", () => {
  it("belong to an artist on the board, under the artist's own slug", () => {
    for (const [slug, c] of Object.entries(careers)) {
      expect(c.slug).toBe(slug);
      expect(boardArtists.map((a) => a.slug)).toContain(slug);
    }
    // An object's own names only: no artist is called this.
    expect(careerFor("constructor")).toBeUndefined();
  });

  it("every row names a source, by a name and an https address", () => {
    for (const c of all) {
      for (const s of c.shows) expect(s.sources.length, `${s.date} ${s.city}`).toBeGreaterThan(0);
      for (const a of c.awards) for (const r of a.results) expect(r.from.length, `${a.ceremony} ${r.year} ${r.category}`).toBeGreaterThan(0);
      // A shared song's source is its own page on Spotify, or a named one.
      for (const s of c.songs ?? []) expect(s.spotify ?? s.source, s.title).toBeTruthy();
      for (const [name, url] of everySource(c)) {
        expect(name.trim(), url).not.toBe("");
        expect(new URL(url).protocol, url).toBe("https:");
      }
    }
  });

  it("the award rows' source keys all exist, and no source is left unused", () => {
    for (const c of all) {
      const used = new Set(c.awards.flatMap((a) => a.results.flatMap((r) => r.from)));
      expect([...used].filter((k) => !(k in c.awardSources))).toEqual([]);
      expect(Object.keys(c.awardSources).filter((k) => !used.has(k))).toEqual([]);
    }
  });

  it("no date is malformed, or later than the day the rows were read", () => {
    for (const c of all) {
      const lines = Object.values(datedLines(c)).flatMap((rows) => rows.map((r) => r.date));
      for (const d of [...c.shows.filter((s) => s.status !== "upcoming").map((s) => s.date), ...lines, ...c.biggest.flatMap((b) => b.dates)]) {
        expect(d).toMatch(shape);
        expect(d <= c.readOn, d).toBe(true);
      }
      // Still to come when the rows were read, and dated to the day.
      for (const s of c.shows.filter((x) => x.status === "upcoming")) {
        expect(s.date, s.event).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        expect(s.date >= c.readOn, s.date).toBe(true);
      }
      for (const s of c.songs ?? []) expect(s.year, s.title).toBeLessThanOrEqual(Number(c.readOn.slice(0, 4)));
      // A result still to be decided is from the ceremony's coming edition and isn't a win yet; every other was decided.
      for (const r of c.awards.flatMap((a) => a.results)) {
        if (r.pending) {
          expect(r.won, r.category).toBe(false);
          expect(r.year, r.category).toBeGreaterThanOrEqual(Number(c.readOn.slice(0, 4)));
        } else expect(r.year, r.category).toBeLessThanOrEqual(Number(c.readOn.slice(0, 4)));
      }
    }
  });

  it("lists each show, each result and each claim once", () => {
    for (const c of all) {
      const once = (xs: string[]) => expect(xs.filter((x, i) => xs.indexOf(x) !== i)).toEqual([]);
      once(c.shows.map((s) => `${s.date} ${s.city} ${s.kind} ${s.venue ?? ""} ${s.event ?? ""}`));
      once(c.awards.flatMap((a) => a.results.map((r) => `${a.ceremony} ${r.year} ${r.category} ${r.work ?? ""}`)));
      once(c.awards.map((a) => a.ceremony));
      once(timelineOf(c).map((m) => m.claim));
      once((c.albums ?? []).map((a) => a.title));
      // Two songs of one name are two rows only where the register tells each of them apart.
      const songs = (c.songs ?? []).map((s) => ({ title: s.title, credited: creditedTitles(s)[0] }));
      once(songs.map((s) => s.credited ?? s.title));
      expect(songs.filter((s) => !s.credited && songs.filter((x) => x.title === s.title).length > 1), c.slug).toEqual([]);
      once((c.songs ?? []).flatMap((s) => (s.spotify ? [s.spotify] : [])));
      once((c.screen ?? []).map((s) => `${s.title} ${s.date}`));
      once([...(c.deals ?? []), ...(c.honours ?? [])].map((m) => `${m.claim} ${m.date}`));
    }
  });

  it("a festival and a guest spot have their name, a headline show its venue, its name, its tour or its town, and only a headline show a tour", () => {
    for (const s of all.flatMap((c) => c.shows)) {
      const where = `${s.date} ${s.city ?? s.c}`;
      if (s.kind === "headline") {
        // Where the source names no hall, the town stands alone.
        expect(s.venue ?? s.event ?? s.tour ?? s.city, where).toBeTruthy();
      } else {
        expect(s.event, where).toBeTruthy();
        expect(s.tour, where).toBeUndefined();
      }
    }
  });

  // Sold out and headlined are said of a night that happened.
  it("a show that wasn't played is never called sold out or headlined", () => {
    expect(all.flatMap((c) => c.shows).filter((s) => !wasPlayed(s) && (s.soldOut || s.headlined)).map((s) => `${s.date} ${s.city}`)).toEqual([]);
  });

  it("every country has a name, a flag and a continent, and an unknown one throws", () => {
    for (const s of all.flatMap((c) => c.shows)) {
      const c = careerCountry(s.c);
      expect(c.name, s.c).toBeTruthy();
      expect(c.flag, s.c).toBeTruthy();
      expect(c.continent, s.c).toBeTruthy();
    }
    expect(() => careerCountry("ZZ")).toThrow(/no country for ZZ/);
  });
});

describe("career records: the biggest shows", () => {
  it("are nights the shows list holds, at the same venue", () => {
    for (const c of all)
      for (const b of c.biggest)
        for (const d of b.dates)
          expect(
            c.shows.some((s) => s.kind === "headline" && wasPlayed(s) && s.date === d && s.venue === b.venue && s.city === b.city && s.c === b.c),
            `${b.venue} ${d}`,
          ).toBe(true);
  });

  // The box office board is the one home of these figures (tourRevenue.ts). A
  // show added there and forgotten here would leave this page "Not reported"
  // under a figure the board prints.
  // A box-office night that no report shows went ahead would stay off the
  // biggest shows, which are played nights only, and be named here by year,
  // venue and city. A TouringData figure on the box office board is such a
  // report (Paul, 18 Dec: a night with TouringData's ticket figures happened),
  // so every night the board holds a figure for is played and joins the
  // biggest shows: none is named.
  const UNREPORTED: Readonly<Record<string, readonly (readonly [string, string, string])[]>> = {};

  it("carry every figure the box office board holds for the artist", () => {
    for (const c of all) {
      const { name } = boardArtists.find((a) => a.slug === c.slug)!;
      const found = c.biggest.map((b) => bigShowFigures(name, b)).filter((f) => f !== null);
      const skip = UNREPORTED[c.slug] ?? [];
      for (const [year, venue, city] of skip) {
        const night = c.shows.filter((s) => s.date.startsWith(year) && s.venue === venue && s.city === city);
        expect(night.length, venue).toBe(1);
        expect(wasPlayed(night[0]), venue).toBe(false);
      }
      const shows = revenueShows.filter((r) => !skip.some(([y, v, ci]) => r.year === y && r.venue === v && r.city === ci));
      const rows = [...shows, ...revenueStands].filter((r) => r.artist === name);
      expect(found.map((f) => f.revenue.value).sort()).toEqual(rows.map((r) => r.revenue).sort());
      expect(found.map((f) => f.tickets).sort()).toEqual(rows.map((r) => r.tickets).sort());
    }
  });

  it("Wizkid's two reported runs are the board's own words for them", () => {
    const wizkid = careers.wizkid;
    const run = revenueStands.find((s) => s.artist === "Wizkid")!;
    expect(standDays(run.dates)).toEqual([...wizkid.biggest[0].dates]);
    expect(runWhen(wizkid.biggest[0].dates)).toBe("28 and 29 Nov, 1 Dec 2021");
    expect(revenueShows.find((s) => s.artist === "Wizkid")!.tour).toBe(wizkid.shows.find((s) => s.venue === "Madison Square Garden" && wasPlayed(s))!.tour);
  });
});

/** The titles on the board's two ledgers: the chart entries' and the plaques'. */
const ledgerOf = (slug: string) => {
  const a = boardArtists.find((x) => x.slug === slug)!;
  const titles = (albums: boolean) => new Set([...a.charts, ...a.releases].filter((r) => (r.kind === "Albums") === albums).map((r) => r.title));
  return { songs: titles(false), albums: titles(true) };
};

describe("career records: the cover and the songs of each album and EP", () => {
  /** Not on Apple Music, and no page opened so far gives its songs in order (Burna Boy's L.I.F.E is
   *  there only as its deluxe edition, not the standard one his row is). */
  const UNLISTED: readonly string[] = [
    "olamide: 2 Kings", "mr-eazi: About to Blow",
    "burna-boy: L.I.F.E: Leaving an Impact for Eternity", "burna-boy: Burn Identity", "burna-boy: Burn Notice",
  ];
  const listed = Object.entries(careerTracklists).flatMap(([slug, own]) => Object.entries(own!).map(([title, x]) => ({ slug, title, ...x! })));

  it("every release has both, but the ones Apple Music doesn't list", () => {
    expect(all.flatMap((c) => (c.albums ?? []).filter((al) => !careerTracklists[c.slug]?.[al.title]).map((al) => `${c.slug}: ${al.title}`))).toEqual(UNLISTED);
  });

  it("no cover or song waits for a release the pages don't list", () => {
    expect(listed.filter((x) => !careers[x.slug]?.albums?.some((al) => al.title === x.title)).map((x) => `${x.slug}: ${x.title}`)).toEqual([]);
  });

  it("each cover is Apple's own picture, and each song a title with its guests beside it", () => {
    for (const x of listed) {
      const at = `${x.slug}, ${x.title}`;
      expect(x.cover, at).toMatch(/^https:\/\/is1-ssl\.mzstatic\.com\/image\/thumb\/\S+\/600x600bb\.jpg$/);
      expect(x.songs.length, at).toBeGreaterThan(2);
      // One song twice is two recordings, told apart by who is on it.
      expect(new Set(x.songs.map((s) => `${s.title}, ${s.with}`)).size, at).toBe(x.songs.length);
      for (const s of x.songs) {
        expect(s.title, at).toBe(s.title.trim());
        expect(`${s.title} ${s.with ?? ""}`, `${at}, ${s.title}`).not.toMatch(/[([](?:feat|ft|featuring)\b|[\u200b-\u200f\u2060\ufeff\u00ae]/i);
        expect((s.with ?? "").split(/, | and /).map((n) => n.toLowerCase()), `${at}, ${s.title}`).not.toContain(boardArtists.find((a) => a.slug === x.slug)!.name.toLowerCase());
      }
    }
  });

  it("the feed sends them beside the release, and says where they were read", () => {
    const rows = careerFeed("wizkid")!.data.albums!.rows;
    const made = rows.find((r) => r.title === "Made in Lagos")!;
    expect(made.cover).toBe(careerTracklists.wizkid!["Made in Lagos"]!.cover);
    expect(made.tracklist!.songs).toHaveLength(14);
    expect(made.tracklist!.songs[5]).toEqual({ title: "Smile", with: "H.E.R." });
    expect(made.tracklist!.source).toEqual({ name: "Apple Music", url: "https://music.apple.com/gb/album/1531532301" });
    // A release without them goes out plain, never with an empty list.
    const plain = careerFeed("mr-eazi")!.data.albums!.rows.find((r) => r.title === "About to Blow")!;
    expect("cover" in plain || "tracklist" in plain).toBe(false);
  });

  it("a release Apple Music doesn't list keeps a store's cover where one has it, and no songs", () => {
    // Paul, 23 Dec 2026: "look for the cover for L.I.F.E album and other covers that doesnt have cover art".
    const covered = Object.entries(careerCovers).flatMap(([slug, own]) => Object.keys(own!).map((title) => `${slug}: ${title}`));
    expect(covered).toEqual(["burna-boy: L.I.F.E: Leaving an Impact for Eternity", "olamide: 2 Kings"]);
    expect(covered.filter((x) => !UNLISTED.includes(x))).toEqual([]);
    const life = careerFeed("burna-boy")!.data.albums!.rows.find((r) => r.title === "L.I.F.E: Leaving an Impact for Eternity")!;
    expect(life.cover).toBe(siteAlbums.find((a) => a.title === "L.I.F.E")!.cover);
    expect("tracklist" in life).toBe(false);
    const kings = careerFeed("olamide")!.data.albums!.rows.find((r) => r.title === "2 Kings")!;
    expect(kings.cover).toMatch(/^https:\/\/cdn-images\.dzcdn\.net\/images\/cover\/[0-9a-f]{32}\/500x500-000000-80-0-0\.jpg$/);
    expect("tracklist" in kings).toBe(false);
  });
});

describe("career records: the albums and the shared songs, against the board's ledgers", () => {
  it("every title they name is on a ledger", () => {
    for (const c of all) {
      const ledger = ledgerOf(c.slug);
      expect((c.albums ?? []).flatMap((x) => x.onBoard ?? []).filter((t) => !ledger.albums.has(t))).toEqual([]);
      expect([...(c.songs ?? []), ...(c.undatedSongs ?? [])].flatMap((x) => x.onBoard ?? []).filter((t) => !ledger.songs.has(t))).toEqual([]);
    }
  });

  // The register files two songs called “On God”: Vibez Inc's, Gold, and
  // Kashy's, Silver. One row held both until 22 Dec 2026, so the hub called
  // the pair Seyi Vibez's biggest song.
  it("one row is one song: a title on the ledger belongs to one row alone, and a shared row names one recording", () => {
    for (const c of all) {
      const titles = [...(c.songs ?? []), ...(c.undatedSongs ?? [])].flatMap((x) => x.onBoard ?? []);
      expect(titles.filter((t, i) => titles.indexOf(t) !== i), c.slug).toEqual([]);
      // One row may carry the plain title and one credited title, never two.
      for (const x of [...(c.songs ?? []), ...(c.undatedSongs ?? [])]) expect(creditedTitles(x).length, `${c.slug}, ${x.title}`).toBeLessThanOrEqual(1);
    }
    // The two of them, each with the certification of its own, wherever Kashy's
    // stands: among the shared songs once its year is found.
    const { songs = [], undatedSongs = [] } = careers["seyi-vibez"];
    const onGod = [...songs, ...undatedSongs].filter((x) => x.title === "On God");
    const registered = (row: { onBoard?: readonly string[] }) => boardArtists.find((a) => a.slug === "seyi-vibez")!.releases.filter((r) => row.onBoard!.includes(r.title)).map((r) => r.title);
    expect(Object.fromEntries(onGod.map((x) => [x.with, registered(x)]))).toEqual({ "Tml Vibez and ODUMODUBLVCK": ["On God (Vibez Inc, ODUMODUBLVCK & Tml Vibez)"], Kashy: ["On God (Kashy)"] });
  });

  it("a shared song whose year no source gives waits, and is on no page", () => {
    for (const c of all) {
      const sent = careerFeed(c.slug, "2026-12-22")!.data.collaborations?.rows ?? [];
      for (const x of c.undatedSongs ?? []) {
        expect("year" in x, x.title).toBe(false);
        expect(sent.filter((r) => r.title === x.title && r.with === x.with), `${x.title}, with ${x.with}`).toEqual([]);
      }
    }
    // And nowhere else in the feed: one made up, so there is always one to look for.
    const waiting = { title: "A Song Nobody Dated", with: "Somebody Else", onBoard: [], source: ["A source", "https://example.com/"] } as const;
    const sent = withRows("seyi-vibez", { undatedSongs: [waiting] }, () => JSON.stringify(careerFeed("seyi-vibez", "2026-12-22")));
    expect(sent).toContain("Seyi Vibez");
    for (const words of [waiting.title, waiting.with]) expect(sent).not.toContain(words);
  });

  it("every album the board has a row for is listed", () => {
    for (const c of all) {
      const named = new Set((c.albums ?? []).flatMap((x) => x.onBoard ?? []));
      expect([...ledgerOf(c.slug).albums].filter((t) => !named.has(t))).toEqual([]);
    }
  });

  // A song added to a ledger and forgotten here would be missing from
  // Collaborations with nothing to say so: it is either a shared song in
  // career.<artist>.ts, or one of the artist's own, named here.
  it("every song the board has a row for is a shared song, or one of the artist's own", () => {
    const own: Readonly<Record<string, readonly string[]>> = {
      wizkid: OWN_SONGS,
      tems: ["African Love Story", "Big Daddy", "Burning", "Crazy Tings", "Damages", "Free Mind", "Higher", "Live Life", "Love Me JeJe", "Me & U", "No Woman No Cry", "Not An Angel", "Replay", "The Key", "What You Need", "Wickedest"],
    tyla: ["Art", "Bliss", "Breathe Me", "Chanel", "Double Blind", "Is It", "Is It Love", "Mr. Nonchalant", "Push 2 Start", "Safer", "That Girl", "Truth or Dare", "Water"],
    "ayra-starr": ["All the Love", "Amina", "Away", "Birds Sing of Money", "Bloody Samaritan", "Commas", "Control", "Dangerous", "Fashion Killer", "Hot Body", "Jazzy's Song", "Lagos Love Story", "Midnight in New York", "Misunderstood", "Rhythm & Blues", "Rush", "Sability", "Tornado", "Treasure", "Where Do We Go"],
    "burna-boy": ["20 10 20", "23", "28 Grams", "Alone", "Anybody", "Bank On It", "Big 7", "Bigger", "Born Winner", "Bundle by Bundle", "Buy You Life", "City Boys", "Collateral Damage", "Come Gimme", "Common Person", "Dem Dey", "Dey Play", "Dirty Secrets", "Gbona", "Higher", "How Bad Could It Be", "If I'm Lying", "It's Plenty", "Jagele", "Kabiyesi", "Kilometre", "Last Last", "Love", "No Fit Vex", "No Panic", "No Sign of Weakness", "Normal", "On Form", "On the Low", "Onyeka (Baby)", "Science", "Sekkle Down", "Sittin' on Top of the World", "Sweet Love", "Tested, Approved & Trusted", "Update", "Vanilla", "Virgil", "Way Too Big", "Whiskey", "Wonderful", "Ye"],
    "fireboy-dml": ["Afro Highlife", "Airplane Mode", "All Of Us (Ashawo)", "All of Us (Ashawo)", "BY FIRE!", "call me", "Change", "change your life", "Coming Back For You", "Count On Me", "Dopamine", "Everyday", "Hell And Back", "hell and back", "Hustler", "iseoluwa", "Iseoluwa", "Like I Do", "Nobody", "Obaa Sima", "Ogaranya", "Oh My", "ONE MAN REGIMENT", "One Of A Kind", "Outside", "Ozumba Mbadiwe (Remix)", "Playboy", "Playboy (single)", "Pressure", "She Knows", "Sofri", "Someone", "Timoti", "Vibration", "Yawa", "YAWA"],
    "omah-lay": ["AMEN", "ARTIFICIAL HAPPINESS", "Bad Influence", "Bend You", "bend you", "Blessings", "Can't Relate", "CANADA BREEZE", "come closer", "Come Closer", "Confession", "Damn", "Do Not Disturb", "DON'T LOVE ME", "Free My Mind", "Godly", "Hello Brother", "Holy Ghost", "How To Luv", "how to luv", "i", "I", "I AM", "I'm A Mess", "i'm a mess", "It's Yours", "it's yours", "JAH JAH KNOWS", "Joanna", "joanna", "JULIA", "Lo Lo", "MARY GO ROUND", "Moving", "My Bebe", "Never Forget", "never forget", "Peaches (Masterkraft Remix)", "reason", "Reason", "recognize", "Recognize", "Safe Haven", "safe haven", "soso", "Take It On (Sprite Limelight)", "Temptations", "temptations", "understand", "Understand", "Waist", "WATER SPIRIT", "Woman", "Ye Ye Ye", "You"],
    davido: ["10 Kilo", "Activate (Stonebwoy & Davido)", "Activate (Stonebwoy ft. Davido)", "Alaska", "All (Rexxie ft. Davido)", "Already Falling", "Anything", "Assurance", "Away", "Baddest Boy", "Be There Still", "Bum Bum (PaBrymo ft. Davido)", "CFMF", "Constantly", "Dodo", "Don't Know", "E Pain Me", "Easy On Me (Logos Olori & Davido)", "Fall", "Feel", "FEM", "Fem", "Five By Alhanislam", "For the Road", "Godfather", "Guide", "Heaven", "If", "Jowo", "Julie", "Lately", "LCND", "Magician (Morravey & Davido)", "Maserati (Remix) (Olakira ft. Davido)", "Nuttin Dey", "On the Road", "Over Dem", "Precision", "Risky / Risk", "Something Fishy", "Sunlight", "Very Special", "Yebo Lapho", "Zanzibar"],
    "seyi-vibez": ["234", "40 BTC", "90's", "Abu Dhabi", "Accidentally", "Akpan Akpari", "Alafia", "Alaska", "Albert Einstein", "All The Time", "Alubarika", "AMA", "Ama", "Amdallah", "Apala Interlude", "BACK 2 U", "Bad Type", "Bank Of America", "BD Baby", "Big Vibe", "Billion Dollar", "Blacka Rhythm", "Bullion Van", "C Major", "Cana", "Casablanca", "Cash", "Catalyst", "Chance (Na Ham)", "Dejavu", "Diamonds", "Different Pattern", "Doha", "El Jaja", "Flakky", "For the Gods", "For The Gods", "FUJI HOUSE", "Fuji House", "Fuji Interlude", "Fuji Moto", "FUJI MOTO (single)", "G.O.A.T", "Gangsta", "Gangsta (original)", "Go Low", "GOD", "God Sent", "GTA", "HAPPY SONG", "Happy Song", "Hat-Trick", "HOW ARE YOU", "How Are You", "Hushpuppi", "Ife", "IG Story", "Ilome", "IQ", "Karma", "Kingdom", "Kun Faya Kun (Be and It Is)", "Kun Faya Kun (Be And It Is)", "Lagos", "Man of the Year", "Man Of The Year", "Manchester", "MARIO KART", "Mario Kart", "Melanin", "Migos", "NSNV", "Oble (Original)", "Ogochukwu", "Over Sabi", "Pansa", "Para Boi", "Pressure", "Professor", "Professor Peller", "Psalm 23", "Santorini", "Saro", "SHAOLIN", "Shaolin", "Shazam", "Superstar", "Today", "Tortoise Mambo", "Trumpet", "UNIVERSE", "Universe", "Volume"],
    rema: ["Amina", "Are You There?", "AZAMAN", "Azaman", "Baby", "Bounce", "Bout U", "Charm", "Corny", "DND", "Don't Leave", "Dumebi", "EGUNGUN", "Egungun", "Fame – A COLORS ENCORE", "FUN", "Fun", "Ginger Me", "HEHEHE", "HeHeHe", "HEIS", "HEIS (single)", "Holiday", "Hov", "Jollof On The Jet", "Kelebu", "MARCH AM", "March Am", "NOW I KNOW", "Now I Know", "Oh No", "OZEBA", "Ozeba", "Peace of Mind", "Reason You", "Red Potion", "Smooth Criminal", "Soundgasm", "SUGA", "TEA", "Too Correct", "Too Correct (Crayon & Rema)", "Trouble Maker", "Velvet", "VILLAIN", "Woman", "YAYO", "Yayo"],
    asake: ["02:30", "2:30", "Ako (Live in London)", "Amen", "Awodi", "Baba God", "Bad Boy (Live in London)", "Basquiat", "BROTHER", "Dull", "Dupe", "Ego (Live in London)", "Forgiveness", "Fuji Vibe", "Gratitude", "Great Guy", "I Believe", "I Swear", "Introduction", "Joha", "Ligali", "Lonely At The Top", "MCBH", "Mentally", "Military", "Mogbe", "Mood", "Muse", "My Heart", "Nzaza", "Oba", "Olorun", "Only Me", "Organise", "Ototo", "Peace Be Unto You (PBUY)", "Psycho (Live in London)", "Remember", "Rora", "Skating", "Skilful", "Start", "Sungba", "Sunmomi", "Sunshine", "Terminator", "Trabaye", "Uhh Yeahh", "Wa", "What's Up My G", "Why Love", "Worldwide", "Yoga"],
    "adekunle-gold": ["5 Star", "Believe", "Coco Money", "Do You Mind?", "It Is What It Is", "Life Of The Faaji", "Many People", "Mercy", "Obimo", "Ogaranya", "Okay", "Omo Eko", "Rodo", "The Life I Chose"],
    "black-sherif": ["45", "Body", "Dreamer", "Eye Open", "First Sermon", "January 9th", "Jolie", "Konongo Zongo", "Kwaku The Traveller", "OH NO", "Oh Paradise", "Oil In My Head", "One", "PopStar", "Rebel Music", "Sacrifice", "Soja", "Soma Obi", "SWAGGA", "The Homeless Song", "The Victory Song", "Top Of The Morning", "Wasteman"],
    bnxn: ["16", "5hrs Till Nairobi", "Ashimolowo", "Bad Man Wicked", "Bad Since '97", "Best Of Me", "Captain", "Cutesy", "Daniel Benson", "Deliberate Work", "Eleyi", "For Days", "I Alone", "If You Like", "In My Mind", "In My Mind - A COLORS SHOW", "Jies", "Laye Mi", "Loose Emotions", "Mukulu", "My Life", "Never Stopped", "Omo Elewa", "Online", "Outside", "Party Don't Stop", "Phenomena", "Pidgin & English", "Pray", "Right Energy", "Say My Name", "So Lovely", "Sweet Tea (Aduke)", "Testimony", "Totori", "Toxic", "Traboski", "Yes Sir"],
    ckay: ["BADAMINTON", "by now", "E CLEAR", "Egwu Eji", "Emiliana", "Felony", "forever", "In My Bed", "IS IT YOU?", "love nwantiti (ah ah ah)", "mmadu", "MYSTERIOUS LOVE", "nwayi", "SHEGE", "you"],
    "kizz-daniel": ["Addict", "Anchovy", "Black Girl Magic", "Boys Are Bad", "Burn", "Double", "Eh God (Barnabas)", "Eyo", "Flex", "Holy Romance", "Lie", "Marhaba", "My G", "Pour Me Water", "Red & Green", "RTID (Rich Till I Die)", "Showa", "Shu-Peru", "Sooner", "To Be A Man", "Too Busy To Be Bae"],
    "mr-eazi": ["Advice", "Casanova", "Chop Time, No Friend", "Corny", "Fefe Ne Fefe", "Leg Over", "Legalize", "Love Me Now", "Make E No Tey", "Panadol"],
    odumodublvck: ["2:02PM IN LONDON (FREESTYLE)", "ADAMMA BEKE", "BANZA BOY", "CANDY MUSIC", "COMMEND", "DECLAN RICE", "Dog Eat Dog", "HAMMER TIME", "INDUSTRY MACHINE", "ISALE EKO", "LEGOLAS", "MC OLUOMO", "NOT ALL THAT", "SHOOT AND GO HOME", "THEY LOVE ME", "VINICIUS", "WAGE WAR"],
    olamide: ["1 Shot", "Alujon", "Another Level", "Burukutu", "Celebrate", "Cup of Tea", "Doom", "Duro", "Elohim", "Eru", "Gaza", "Green Light", "Hardcore", "Hasibunallah", "Hybrid", "Idan Buruku (Freestyle)", "Jinja", "Jogor", "Julie", "Lalakipo", "Life Goes On", "Luvaluvah", "Makaveli", "Metaverse", "Morowore", "Need For Speed", "No Worries", "Problem", "Rock", "Rock Me Gentle", "Ruba", "Skoskola", "So Much More", "Special", "Street Jam", "Supplier", "We Outside"],
    oxlade: ["ARABAMBI", "DOINGZ", "KATIGORI", "Ku Lo Sa", "Ku Lo Sa - A COLORS SHOW"],
    ruger: ["All Die", "Asiwaju", "Bounce", "Dior", "Girlfriend", "I Want Peace", "Jay Jay", "Jonzing Boy", "Kristy", "Luv Again", "Make Way", "Muhammad Ali (Can't Relate)", "Red Flags", "Snapchat", "Toro (A Colors Show)", "Tour", "WeWe"],
    "tiwa-savage": ["10%", "African Baddie", "Forgiveness", "Koroba", "Lost Time", "Mega Money Mega", "Pick Up", "You4Me"],
    victony: ["2FRESH", "All Power", "Anita", "Apollo", "Ba$tard, Don't Be Silly", "Everything", "FRE$H", "FYNE", "Glory", "Kolomental", "MISSIN PIECE", "My Darling", "Ordinary Things", "Risk", "SLICK", "TOO LIT", "TYPO"],
    };
    for (const c of all) {
      const known = new Set([...[...(c.songs ?? []), ...(c.undatedSongs ?? [])].flatMap((x) => x.onBoard ?? []), ...(own[c.slug] ?? [])]);
      expect([...ledgerOf(c.slug).songs].filter((t) => !known.has(t)), c.slug).toEqual([]);
    }
  });

  it("a shared song has a plaque, a chart entry or 100 million Spotify streams", () => {
    for (const c of all) {
      const streamed = new Set((careerStreams[c.slug]?.songs ?? []).map((s) => s.id));
      expect((c.songs ?? []).filter((s) => !s.onBoard?.length && !streamed.has(s.spotify ?? "")).map((s) => s.title)).toEqual([]);
    }
  });

  it("the streams are one reading per artist with career records: every song past the mark, most first, once", () => {
    expect(Object.keys(careerStreams).sort()).toEqual(Object.keys(careers).sort());
    for (const [slug, read] of Object.entries(careerStreams)) {
      const { songs, total, updated } = read!;
      expect(updated, slug).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(songs.every((s) => s.streams >= 100_000_000), slug).toBe(true);
      expect(songs.map((s) => s.streams), slug).toEqual(songs.map((s) => s.streams).sort((a, b) => b - a));
      expect(new Set(songs.map((s) => s.id)).size, slug).toBe(songs.length);
      expect(total, slug).toBeGreaterThan(songs.reduce((n, s) => n + s.streams, 0));
    }
  });
});

describe("career records: dates and runs", () => {
  it("prints a date as exact as its source", () => {
    expect(careerDate("2023-07-29")).toEqual({ iso: "2023-07-29", short: "29 Jul 2023" });
    expect(careerDate("2021-12-01")).toEqual({ iso: "2021-12-01", short: "1 Dec 2021" });
    expect(careerDate("2019-12")).toEqual({ iso: "2019-12", short: "Dec 2019" });
    expect(careerDate("2016")).toEqual({ iso: "2016", short: "2016" });
    for (const bad of ["2016-13", "2016-00", "2016-1-2", "16", ""]) expect(() => careerDate(bad)).toThrow();
  });

  it("writes a run's nights in order, each month once and each year once", () => {
    expect(runWhen(["2022-11-16"])).toBe("16 Nov 2022");
    expect(runWhen(["2024-02-24", "2024-02-25"])).toBe("24 and 25 Feb 2024");
    expect(runWhen(["2024-02-23", "2024-02-24", "2024-02-25"])).toBe("23, 24 and 25 Feb 2024");
    expect(runWhen(["2021-12-31", "2022-01-01"])).toBe("31 Dec 2021, 1 Jan 2022");
    expect(() => runWhen(["2021-12", "2022-01"])).toThrow(/needs its days/);
  });
});

describe("career records: the feed", () => {
  const feed = careerFeed("wizkid")!.data;

  it("answers only for an artist with career records", () => {
    for (const a of afrobeatsArtists.filter((x) => !careerFor(x.slug))) expect(careerFeed(a.slug), a.slug).toBeNull();
    expect(careerFeed("nobody")).toBeNull();
  });

  it("every career page's search title fits in 60 characters and its description in 155, for every artist", () => {
    for (const c of all) {
      for (const [part, s] of Object.entries(careerFeed(c.slug)!.data.seo)) {
        if (!s) continue;
        expect(s.title.length, `${c.slug} ${part}: ${s.title}`).toBeLessThanOrEqual(60);
        expect(s.description.length, `${c.slug} ${part}: ${s.description}`).toBeLessThanOrEqual(155);
      }
    }
  });

  it("the first and the latest album the answers name are studio albums, never a compilation or a live recording", () => {
    for (const c of all) {
      for (const { q, a } of careerFeed(c.slug)!.data.faqs.albums ?? []) {
        if (!/(first|latest) album\?$/.test(q)) continue;
        const row = c.albums?.find((x) => x.title === /“([^”]+)”/.exec(a)?.[1]);
        expect(row?.kind, `${c.slug}: ${a}`).toBe("album");
        expect(row?.form, `${c.slug}: ${a}`).toBeUndefined();
      }
    }
  });

  it("each tile counts what its page lists", () => {
    const n = Object.fromEntries(feed.parts.map((p) => [p.key, p.count]));
    // A tour none of whose nights was played is listed, not counted.
    expect(n.tours).toBe(feed.tours!.tours.filter((t) => t.rows.length > 0).length);
    expect(n["biggest-shows"]).toBe(feed.biggest!.rows.length);
    expect(n.places).toBe(feed.places!.continents.flatMap((c) => c.countries).length);
    expect(n.festivals).toBe(new Set(feed.festivals!.rows.map((r) => r.under)).size);
    expect(n.awards).toBe(feed.awards!.ceremonies.flatMap((c) => c.results).length);
    expect(n.firsts).toBe(feed.firsts!.history.length + feed.firsts!.career.length);
    expect(n.albums).toBe(feed.albums!.rows.filter((r) => r.kind === "album").length);
    expect(feed.albums!.count + feed.albums!.eps).toBe(feed.albums!.rows.length);
    expect(n.collaborations).toBe(feed.collaborations!.rows.length);
    expect(n.streaming).toBe(feed.streaming!.groups.flatMap((g) => g.songs).length);
    expect(n.timeline).toBe(feed.timeline!.years.flatMap((y) => y.rows).length);
    expect(n["film-tv"]).toBe(new Set(feed.filmTv!.rows.map((r) => r.title)).size);
    expect(n["brands-honours"]).toBe(feed.brandsHonours!.deals.length + feed.brandsHonours!.honours.length);
  });

  // Some rows of the data give a festival's edition and some don't: Ayra
  // Starr's "Wireless Festival 2024" and "Wireless Festival" were counted as two
  // festivals until 22 Dec 2026, which her page's title would have repeated.
  it("a festival played in two years is one festival, whether or not its data gives the year", () => {
    expect(["Wireless Festival 2024", "2024 Wireless Festival", "Wireless Festival"].map(festivalName)).toEqual(Array(3).fill("Wireless Festival"));
    // A number that is part of the name stays.
    expect(["Stadium 5000", "1000 Drums Festival"].map(festivalName)).toEqual(["Stadium 5000", "1000 Drums Festival"]);
    for (const c of all) {
      const f = careerFeed(c.slug)!.data.festivals;
      if (!f) continue;
      for (const r of [...f.rows, ...(f.unplayed ?? [])]) expect(r.under, `${c.slug} ${r.date.iso}`).not.toMatch(/^(?:19|20)\d{2} | (?:19|20)\d{2}$/);
      expect(f.count, c.slug).toBe(new Set(f.rows.map((r) => r.under)).size);
    }
  });

  it("the parts are the schema's, in the order their tiles stand", () => {
    expect(feed.parts.map((p) => p.key)).toEqual([...CAREER_PARTS]);
    expect(Object.keys(feed.seo)).toEqual(["hub", ...CAREER_PARTS]);
    for (const p of feed.parts) expect(feed.seo[p.key], p.key).toBeTruthy();
  });

  // What a search result shows before it cuts: about 60 and 155 characters.
  it("every page has its own search title and description, short enough to be shown whole", () => {
    const seos = Object.values(feed.seo).map((s) => s!);
    expect(new Set(seos.map((s) => s.title)).size).toBe(seos.length);
    expect(new Set(seos.map((s) => s.description)).size).toBe(seos.length);
    for (const s of seos) {
      expect(s.title.length, s.title).toBeLessThanOrEqual(60);
      expect(s.description.length, s.description).toBeLessThanOrEqual(155);
      expect(s.title).toContain("Wizkid");
    }
  });

  it("the headline figures, the parts and the certifications page's card say one number each", async () => {
    const card = ((await (await artistRoute(req("/api/v1/board/wizkid"), params("wizkid"))).json()) as { data: { careerCard: unknown } }).data.careerCard;
    expect(card).toEqual({ href: feed.href, awardsWon: feed.figures.awardsWon, countries: feed.figures.countries, firsts: feed.figures.firsts });
    expect(feed.figures.awardsWon).toBe(feed.awards!.won);
    // The nominations that didn't win: every nomination but those still to be decided.
    const pending = feed.awards!.ceremonies.reduce((s, c) => s + c.results.filter((r) => r.pending).length, 0);
    expect(pending).toBeGreaterThan(0);
    expect(feed.figures.awardsNominated).toBe(feed.awards!.nominated - pending);
    expect(feed.awards!.ceremonies.reduce((s, c) => s + c.won, 0)).toBe(feed.awards!.won);
    expect(feed.awards!.ceremonies.reduce((s, c) => s + c.nominated, 0)).toBe(feed.awards!.nominated);
    expect(feed.figures.countries).toBe(feed.places!.count);
    expect(feed.figures.firsts).toBe(feed.firsts!.count);
  });

  it("a card for Burna Boy's career records too, now that the feed carries them", async () => {
    // Paul, 23 Dec 2026: his Career page on the board like every other artist's; this site's own
    // pages keep the search ranking (the board's copies are noindex, below).
    const burna = (await (await artistRoute(req("/api/v1/board/burna-boy"), params("burna-boy"))).json()) as { data: { careerCard: { href: string } | null } };
    expect(burna.data.careerCard?.href).toBe("/afrobeats/burna-boy/career");
  });

  it("every show of the artist's own that was played is on Places performed, and on Tours or Festivals", () => {
    const shows = feed.places!.continents.flatMap((c) => c.countries).reduce((s, c) => s + c.shows, 0);
    const listed = feed.tours!.tours.reduce((s, t) => s + t.rows.length, 0) + feed.tours!.others!.rows.length + feed.festivals!.rows.length;
    expect(shows).toBe(feed.places!.shows);
    expect(listed).toBe(feed.places!.shows);
    expect(listed).toBe(ownShows(careers.wizkid).length);
    for (const c of feed.places!.continents) expect(c.shows).toBe(c.countries.reduce((s, x) => s + x.shows, 0));
  });

  // Read on the day the file was. The check looked for a show still to come in
  // today's feed, which has none from the day after the last one listed: it
  // would have failed from 25 December 2026 on.
  it("every show announced is on a page once, whatever became of it, and only the played ones are counted", () => {
    const { tours, festivals } = careerFeed("wizkid", careers.wizkid.readOn)!.data;
    const lists = [...tours!.tours, tours!.others!, tours!.guests!, festivals!];
    const played = careers.wizkid.shows.filter(wasPlayed).length;
    expect(lists.reduce((n, l) => n + l.rows.length, 0)).toBe(played);
    expect(lists.reduce((n, l) => n + (l.unplayed?.length ?? 0), 0)).toBe(careers.wizkid.shows.length - played);
    for (const l of lists) expect(l.shows).toBe(l.rows.length);
    // The guest spots stand apart: not one is in the artist's own figures.
    expect(tours!.guests!.rows.length + ownShows(careers.wizkid).length).toBe(played);
    // Each of the rest says what the file says became of it.
    const sent = lists.flatMap((l) => l.unplayed ?? []).map((r) => `${r.date.iso} ${r.status}`);
    expect(sent.sort()).toEqual(careers.wizkid.shows.filter((s) => !wasPlayed(s)).map((s) => `${s.date} ${s.status}`).sort());
    // The check has something to check.
    for (const became of ["unconfirmed", "cancelled", "postponed", "absent"]) expect(sent.some((x) => x.endsWith(` ${became}`)), became).toBe(true);
  });

  it("a show still to come reads as unconfirmed from the day after it, until its report is in", () => {
    const announced: Career["shows"][number] = { date: "2026-12-18", kind: "festival", status: "upcoming", event: "Detty December Fest", city: "Lagos", c: "NG", sources: [["NotJustOk", "https://notjustok.com/news/wizkid-announced-as-detty-december-fest-2026s-first-headliner/"]] };
    const shows = [announced, ...careers.wizkid.shows.filter((s) => s.date !== announced.date)];
    const upcoming = (today: string) =>
      withRows("wizkid", { shows }, () => careerFeed("wizkid", today)!.data.festivals!.unplayed!)
        .filter((r) => r.date.iso === announced.date)
        .map((r) => r.status);
    expect(upcoming("2026-12-17")).toEqual(["upcoming"]);
    expect(upcoming("2026-12-18")).toEqual(["upcoming"]);
    expect(upcoming("2026-12-19")).toEqual(["unconfirmed"]);
  });

  // It said "with the next show" up to the day itself until 22 Dec 2026. A
  // result outlives the day it was read, so the line speaks only of dates more
  // than two weeks off, and says how many there are: one, or more than one.
  it("the tour page's description has dates still to come only while they are more than two weeks off", () => {
    const seen = new Set<string>();
    for (const c of all) {
      for (const today of ["2026-12-01", "2026-12-22", "2027-01-15", "2027-06-24", "2027-06-25", "2027-06-26", "2099-01-01"]) {
        const { tours, seo } = careerFeed(c.slug, today)!.data;
        if (!tours) continue;
        const twoWeeksOn = new Date(Date.parse(today) + 14 * 86_400_000).toISOString().slice(0, 10);
        const ahead = [...tours.tours, tours.others, tours.guests].flatMap((l) => l?.unplayed ?? []).filter((r) => r.status === "upcoming" && r.date.iso > twoWeeksOn).length;
        const said = /(a date|the dates) still to come/.exec(seo.tours!.description)?.[1] ?? "none";
        expect(said, `${c.slug} on ${today}: ${seo.tours!.description}`).toBe(ahead === 0 ? "none" : ahead === 1 ? "a date" : "the dates");
        seen.add(said);
      }
    }
    expect(seen).toContain("none");
  });

  it("a show that wasn't played says the venue it was announced for, wherever its record has one", () => {
    let venues = 0;
    for (const c of all) {
      const { tours, festivals } = careerFeed(c.slug)!.data;
      const rows = [...(tours ? [...tours.tours, tours.others, tours.guests] : []), festivals].flatMap((l) => l?.unplayed ?? []);
      const sent = rows.map((r) => `${r.date.iso} ${r.venue ?? "-"}`).sort();
      const held = c.shows.filter((s) => !wasPlayed(s) && (tours || s.kind === "festival")).map((s) => `${s.date} ${s.venue ?? "-"}`).sort();
      expect(tours === null, c.slug).toBe(!c.shows.some((s) => s.kind === "headline" && wasPlayed(s)));
      expect(sent, c.slug).toEqual(held);
      venues += rows.filter((r) => r.venue).length;
    }
    expect(venues).toBeGreaterThan(0);
  });

  it("the timeline holds every first, every album and the moments no other list has, each once", () => {
    const rows = feed.timeline!.years.flatMap((y) => y.rows);
    const claims = rows.map((r) => r.claim);
    const { firsts, albums = [], moments = [] } = careers.wizkid;
    for (const x of [...firsts, ...moments]) expect(claims.filter((y) => y === x.claim), x.claim).toHaveLength(1);
    for (const al of albums) expect(claims.filter((y) => /released: |First album: /.test(y) && y.includes(`“${al.title}”`)), al.title).toHaveLength(1);
    const years = feed.timeline!.years.map((y) => y.year);
    expect(years).toEqual([...new Set(years)].sort((a, b) => b - a));
    expect(feed.timeline!.from).toBe(years.at(-1));
    for (const y of feed.timeline!.years) expect(new Set(y.rows.map((r) => Number(r.date.iso.slice(0, 4))))).toEqual(new Set([y.year]));
  });

  it("every part has its questions, each asked once and answered whole", () => {
    expect(Object.keys(feed.faqs)).toEqual(["hub", ...CAREER_PARTS]);
    const asked = Object.entries(feed.faqs).flatMap(([part, faqs]) => faqs.map((f) => ({ part, ...f })));
    for (const part of ["hub", ...CAREER_PARTS]) expect(asked.filter((f) => f.part === part).length, part).toBeGreaterThan(0);
    expect(new Set(asked.map((f) => f.q)).size).toBe(asked.length);
    for (const f of asked) {
      expect(f.q, f.part).toMatch(/Wizkid.*\?$/);
      // It stands on its own: the artist's name, a full stop, and no gap where a figure should be.
      expect(f.a, f.q).toMatch(/Wizkid/);
      expect(f.a, f.q).toMatch(/\.$/);
      expect(f.a, f.q).not.toMatch(/undefined|null|NaN|\s{2}|,,|\(\)/);
    }
  });

  it("a year of birth without its day is said as a year, and asks no age", () => {
    const own = Object.values(careerFeed("amaarae")!.data.faqs).flat();
    expect(own.find((f) => f.q === "What is Amaarae's real name?")!.a).toBe("Amaarae's real name is Ama Serwah Genfi. Amaarae was born in 1994 in the Bronx, New York.");
    expect(own.some((f) => f.q === "How old is Amaarae?")).toBe(false);
  });

  it("a mixtape is listed and counted, and is never called the first album", () => {
    const { albums, faqs } = careerFeed("odumodublvck")!.data;
    const mixtapes = careers.odumodublvck.albums!.filter((x) => x.form === "mixtape").map((x) => x.title);
    expect(mixtapes).toEqual(["THE MACHINE IS COMING", "EZIOKWU"]);
    for (const title of mixtapes) expect(albums!.rows.some((r) => r.title === title), title).toBe(true);
    const said = Object.values(faqs).flat();
    expect(said.find((f) => f.q === "What was ODUMODUBLVCK's first album?")!.a).toContain("“Odiegwu”");
    expect(said.find((f) => f.q === "What is ODUMODUBLVCK's latest album?")!.a).toContain("“INDUSTRY MACHINE”");
  });

  it("the answers say what the rows add up to", () => {
    const a = (q: string) => Object.values(feed.faqs).flat().find((f) => f.q === q)!.a;
    expect(a("What is Wizkid's real name?")).toBe("Wizkid's real name is Ayodeji Ibrahim Balogun. Wizkid was born on 16 July 1990 in Surulere, Lagos.");
    expect(a("How many awards has Wizkid won?")).toContain(`As of ${longDay(careers.wizkid.readOn)}, Wizkid has won ${feed.awards!.won} awards and has ${feed.awards!.nominated} more nominations`);
    expect(a("How many Grammys does Wizkid have?")).toBe("Wizkid has 1 Grammy, and 6 more nominations, 1 of them still to be decided at the 2027 Grammys. The win is Best Music Video for “Brown Skin Girl” (2021).");
    expect(a("How many countries has Wizkid performed in?")).toContain(`at least ${feed.places!.count} countries. The Afrobeats Board counts ${feed.places!.shows} shows a report says were played`);
    expect(a("Which venues has Wizkid sold out?")).toContain("The O2 Arena in London (2018, 2019 and 2021)");
    expect(a("What is Wizkid's biggest show?")).toContain(feed.biggest!.rows[0].figures!.tickets);
    expect(a("What is Wizkid's most streamed song on Spotify?")).toContain(feed.streaming!.groups[0].songs[0].streams);
    expect(a("What songs do Wizkid and Drake have together?")).toBe("Wizkid and Drake have at least 2 songs together: “One Dance” (2016) and “Come Closer” (2017).");
    expect(a("How many times has Wizkid sold out The O2 Arena in London?")).toBe("Reports say Wizkid has sold out The O2 Arena in London 5 times: 26 May 2018, 19 October 2019, 28 November 2021, 29 November 2021 and 1 December 2021.");
    expect(a("Has Wizkid performed at Coachella?")).toBe(
      "Only as a guest: Wizkid joined Tems’ Coachella set (14 April 2024) and Justin Bieber’s Coachella set (11 April 2026). Wizkid was billed for 14 April 2018 and 21 April 2018, and didn’t appear.",
    );
    expect(a("Has Wizkid performed at Glastonbury?")).toBe("Yes. Wizkid played Glastonbury Festival in Pilton on 23 June 2023.");
    expect(a("Which films and TV series use Wizkid's songs?")).toBe(
      "Wizkid's songs are in, or on the soundtrack of, The Burbs (“Essence”, 2026), Spider-Man: Across the Spider-Verse (“Link Up”, 2023), Ted Lasso (“Essence”, 2023), Sex Education (“Joro”, 2021) and Pacific Rim Uprising (“Daddy Yo”, 2018). Wizkid is also on the music released with Bob Marley: One Love (“One Love”, 2024) and The Lion King: The Gift (“Brown Skin Girl”, 2019).",
    );
    expect(a("When is Wizkid's new album coming out?")).toBe(
      `Wizkid had announced no release date by ${longDay(careers.wizkid.readOn)}. The next album, the seventh, is called “Sexy”, the title given at a party in Paris on 25 June 2026, and Wizkid told the crowd at Live Out Loud Music Festival in Abuja on 13 December 2026 that it is finished.`,
    );
    expect(a("Does Wizkid have a Guinness World Record?")).toBe("Yes. Guinness World Records lists Wizkid for the most All Africa Music Awards, 8 (2021) and the most Artist of the Year wins at the All Africa Music Awards, 3 (2021).");
    expect(a("Which Rolling Stone lists is Wizkid on?")).toBe("Wizkid is on 4 Rolling Stone lists: 250 greatest songs of the 21st century (“Essence”, at No. 22), 250 greatest albums of the 21st century (“Made in Lagos”, at No. 228), 500 Greatest Songs of All Time (“Essence”, at No. 414) and best song of 2021 (“Essence”).");
    // The album with plaques in the most countries, each plaque as the page has it.
    const made = feed.albums!.rows.find((r) => r.title === "Made in Lagos")!;
    expect(a("What is Wizkid's most certified album?")).toContain(`“Made in Lagos” (2020), certified in ${new Set(made.certs.map((x) => x.c)).size} countries: the United States (${made.certs[0].label})`);
    // An age is whole years, and moves on the birthday.
    const age = (today: string) => careerFeed("wizkid", today)!.data.faqs.hub.find((f) => f.q === "How old is Wizkid?")!.a;
    expect([age("2026-12-17"), age("2027-07-15"), age("2027-07-16")].map((x) => /is (\d+) years old, born on 16 July 1990\.$/.exec(x)?.[1])).toEqual(["36", "36", "37"]);
    // The next show, until its day has passed; then the last one played. Dated
    // with the day the rows were read, or the day after a listed show that has
    // passed since: on 17 December the next show was the 18th's, not the 24th's.
    // His shows as the file had them that day: a report that comes in moves the
    // page, and these sentences stay as they are.
    const announced: Career["shows"] = [
      { date: "2026-12-24", kind: "festival", status: "upcoming", event: "Flytime Fest", city: "Lagos", c: "NG", sources: [["WithinNigeria", "https://www.withinnigeria.com/2026/12/07/wizkid-davido-asake-olamides-ybnl-reunion-others-detty-december-2026-concert-lineup-dates-and-venues/"]] },
      { date: "2026-12-18", kind: "festival", status: "upcoming", event: "Detty December Fest", city: "Lagos", c: "NG", sources: [["NotJustOk", "https://notjustok.com/news/wizkid-announced-as-detty-december-fest-2026s-first-headliner/"]] },
    ];
    const asRead = { readOn: "2026-12-17", shows: [...announced, ...careers.wizkid.shows.filter((s) => s.date <= "2026-12-13")] };
    const next = (today: string) => withRows("wizkid", asRead, () => careerFeed("wizkid", today)!.data.faqs.tours[0].a);
    expect(next("2026-12-17")).toBe("As of 17 December 2026, Wizkid's next shows are Detty December Fest in Lagos, Nigeria, on 18 December 2026 and Flytime Fest in Lagos, Nigeria, on 24 December 2026.");
    expect(next("2026-12-19")).toBe("As of 19 December 2026, Wizkid's next show is Flytime Fest in Lagos, Nigeria, on 24 December 2026.");
    expect(next("2026-12-22")).toBe("As of 19 December 2026, Wizkid's next show is Flytime Fest in Lagos, Nigeria, on 24 December 2026.");
    // Two listed shows have passed with no report, so the last one played isn't the last one listed.
    expect(next("2026-12-25")).toBe(
      "As of 25 December 2026, the Afrobeats Board lists no announced Wizkid show. The most recent one it lists as played is Live Out Loud Music Festival in Abuja, Nigeria, on 13 December 2026.",
    );
  });

  it("an album still to come has its days among the moments, and goes once it is out", () => {
    for (const c of all) {
      if (!c.nextAlbum) continue;
      const { title, titled, finished } = c.nextAlbum;
      const on = (day: string) => c.moments!.filter((m) => m.date === day).map((m) => m.claim).join(" ");
      expect(on(titled.date)).toContain(`“${title}”`);
      if (finished) expect(on(finished.date)).toContain("album is finished");
      expect(c.albums!.filter((x) => x.title === title || (x.kind === "album" && x.date >= titled.date)).map((x) => x.title)).toEqual([]);
    }
  });

  it("asks after the three biggest partnerships, and after every one with another artist on the board", () => {
    const board = new Set(boardArtists.map((x) => x.name));
    const songsWith = (star: string) => feed.collaborations!.rows.filter((r) => r.with.split(/, | and /).includes(star));
    const asked = feed.faqs.collaborations.flatMap((f) => /^What songs do Wizkid and (.+) have together\?$/.exec(f.q)?.[1] ?? []);
    expect(asked.slice(0, 3)).toEqual(["Drake", "Tems", "Asake"]);
    for (const star of asked.slice(3)) expect(board.has(star), star).toBe(true);
    const stars = new Set(feed.collaborations!.rows.flatMap((r) => r.with.split(/, | and /)));
    expect([...stars].filter((x) => board.has(x) && songsWith(x).length > 1 && !asked.includes(x))).toEqual([]);
    for (const star of asked) expect(feed.faqs.collaborations.find((f) => f.q.includes(` and ${star} have`))!.a, star).toContain(` have at least ${songsWith(star).length} songs together: `);
  });

  it("an album's and a shared song's peaks and plaques are the board's own rows for it", () => {
    const wizkid = boardArtists.find((a) => a.slug === "wizkid")!;
    const entries = (title: string) => wizkid.charts.filter((r) => r.title === title).flatMap((r) => r.entries).length;
    const plaques = (title: string) => wizkid.releases.filter((r) => r.title === title).flatMap((r) => r.certs).length;
    const made = feed.albums!.rows.find((r) => r.title === "Made in Lagos")!;
    expect([made.peaks.length, made.certs.length]).toEqual([entries("Made in Lagos"), plaques("Made in Lagos")]);
    const dance = feed.collaborations!.rows[0];
    expect([dance.title, dance.with, dance.peaks.length, dance.certs.length]).toEqual(["One Dance", "Drake and Kyla", entries("One Dance"), plaques("One Dance")]);
    for (const r of [...feed.albums!.rows, ...feed.collaborations!.rows]) expect(r.peaks.map((x) => x.peak), r.title).toEqual(r.peaks.map((x) => x.peak).sort((a, b) => a - b));
    // Every plaque is named by its country, heaviest first (the US Diamond leads One Dance's).
    for (const r of [...feed.albums!.rows, ...feed.collaborations!.rows]) for (const x of r.certs) expect(x.country.length > 2 && x.flag.length > 0, `${r.title}, ${x.c}`).toBe(true);
    expect([dance.certs[0].country, dance.certs[0].label]).toEqual(["United States", "Diamond (15× Platinum)"]);
    // The solo song of 2023 keeps its entry: it isn't the one with Skepta.
    expect(feed.collaborations!.rows.find((r) => r.title === "Energy (Stay Far Away)")!.peaks).toHaveLength(1);
  });

  it("the streams are grouped by the mark each song is past, and a shared song carries its own", () => {
    const { groups, total, readOn } = feed.streaming!;
    const n = (s: string) => Number(s.replace(/,/g, ""));
    const floor: Readonly<Record<string, number>> = { "1 billion": 1e9, "500 million": 5e8, "100 million": 1e8 };
    for (const g of groups) for (const s of g.songs) expect(n(s.streams), s.title).toBeGreaterThanOrEqual(floor[g.mark]);
    const all = groups.flatMap((g) => g.songs.map((s) => n(s.streams)));
    expect(all).toEqual([...all].sort((a, b) => b - a));
    // ChartMasters' count (Paul, 18 Dec 2026); its rules: tests/careerStreamsAnchors.test.ts.
    const shown = streamsShown(careerStreams.wizkid!, streamsAnchors.wizkid, "Wizkid");
    expect([n(total), readOn.iso]).toEqual([shown.total, shown.updated]);
    const essence = groups.flatMap((g) => g.songs).find((s) => s.title === "Essence")!;
    expect(essence.with).toBe("Tems");
    expect(feed.collaborations!.rows.find((r) => r.title === "Essence")!.streams).toBe(essence.streams);
  });

  it("the orders round 16 asks for", () => {
    const desc = (xs: readonly number[]) => expect(xs).toEqual([...xs].sort((a, b) => b - a));
    const newest = (xs: readonly { date: { iso: string } }[]) => {
      const k = xs.map((x) => key(x.date.iso));
      expect(k).toEqual([...k].sort().reverse());
    };
    const played = (xs: readonly { date: { iso: string } }[]) => {
      const k = xs.map((x) => key(x.date.iso));
      expect(k).toEqual([...k].sort());
    };
    // Tours newest first, each tour's dates as they were played.
    const lasts = feed.tours!.tours.map((t) => key((t.rows.at(-1) ?? t.unplayed!.at(-1)!).date.iso));
    expect(lasts).toEqual([...lasts].sort().reverse());
    for (const t of feed.tours!.tours) {
      played(t.rows);
      played(t.unplayed ?? []);
    }
    for (const l of [feed.tours!.others!, feed.tours!.guests!, feed.festivals!]) newest(l.unplayed ?? []);
    newest(feed.tours!.guests!.rows);
    newest(feed.albums!.rows);
    newest(feed.filmTv!.rows);
    newest(feed.brandsHonours!.deals);
    newest(feed.brandsHonours!.honours);
    newest(feed.timeline!.years.flatMap((y) => y.rows));
    desc(feed.collaborations!.rows.map((r) => r.peaks.length + r.certs.length));
    newest(feed.tours!.others!.rows);
    newest(feed.festivals!.rows);
    newest(feed.firsts!.history);
    newest(feed.firsts!.career);
    desc(feed.places!.continents.map((c) => c.shows));
    for (const c of feed.places!.continents) desc(c.countries.map((x) => x.shows));
    // The weightiest ceremonies first (Paul, 18 Dec 2026: the Grammys at the top); within a weight, the most results.
    const weights = feed.awards!.ceremonies.map((c) => ceremonyWeight(c.name));
    expect(weights).toEqual([...weights].sort((a, b) => a - b));
    expect(feed.awards!.ceremonies[0].name).toBe("Grammy Awards");
    for (const w of new Set(weights)) desc(feed.awards!.ceremonies.filter((c) => ceremonyWeight(c.name) === w).map((c) => c.results.length));
    for (const c of feed.awards!.ceremonies) desc(c.results.map((r) => r.year));
    // Reported box office first, most money first, "Not reported" after it.
    const money = feed.biggest!.rows.map((r) => (r.figures ? Number(r.figures.revenue.replace(/[$,]/g, "")) : -1));
    desc(money);
    expect(feed.biggest!.rows.map((r) => r.rank)).toEqual(feed.biggest!.rows.map((_, i) => String(i + 1).padStart(2, "0")));
    expect(feed.biggest!.rows[0].figures!.width).toBe(100);
  });

  it("Wizkid's figures, typed as they were read on 30 Dec 2026", () => {
    // 178 -> 181 wins and 419 -> 423 nominations (awards 605 -> 612) later on 30 Dec 2026:
    // the awards sweep's ceremony rows. Ghana Entertainment Awards USA 2017 (Best Male
    // Artist, Best Collaboration) won, and the Urban Music Awards 2022 Artist of the Year
    // (Africa) read as won on the body's own list; six nominations joined and the NEA
    // 2017 Best Music Video row came off (docs/sweeps/awards-ceremonies-2026-12-30.md).
    // 181 -> 170 wins and 423 -> 421 nominations (awards 612 -> 599), 61 -> 68 honours
    // (brands and honours 78 -> 85), later still on 30 Dec 2026: the ruling on wins and
    // honours. Seven wins move to his honours: the songwriter citations (ASCAP 2017, BMI
    // London 2022 for "Essence" and its remix), Apple Music's 2021 pick, AEAUSA 2023's Best
    // Dressed, and the Daily Californian's 2019 pick and West Africa On Point's 2025 honour,
    // each cited from a page that can be read. Four wins come off: BMI London and BMI
    // R&B/Hip-Hop 2017 and African Pride UK 2016, whose only source was a saved copy of a
    // site that refuses readers, and Amazon Music 2021, which no readable page shows.
    // MUMA Awards 2021 is the Muzikol Music Awards under another name, so its two wins
    // replace the two Muzikol nominations for the same categories.
    // 170 -> 172 wins and 421 -> 422 nominations (awards 599 -> 602) on 31 Dec 2026: That
    // Grape Juice's 2026 winners page. Best Collaboration (Jogodo) and Most Active Fanbase
    // won; Best International Act a nomination.
    expect(feed.figures).toEqual({
      awardsWon: 172,
      awardsNominated: 422,
      countries: 39,
      firsts: 61,
      top: { tickets: "50,814", shows: 3, venue: "The O2 Arena", city: "London", year: 2021 },
    });
    // The streaming count is a machine's reading, so it isn't typed here.
    expect(feed.parts.filter((p) => p.key !== "streaming").map((p) => [p.key, p.count])).toEqual([
      ["tours", 5],
      ["biggest-shows", 13],
      ["places", 39],
      ["festivals", 74],
      ["awards", 602],
      ["firsts", 61],
      ["albums", 6],
      ["collaborations", 86],
      ["timeline", 116],
      ["film-tv", 29],
      ["brands-honours", 85],
    ]);
    const tour = (name: string) => {
      const t = feed.tours!.tours.find((x) => x.name === name)!;
      return [t.from, t.to, t.shows, t.countries, t.unplayed?.length ?? 0];
    };
    expect(tour("Made in Lagos Tour")).toEqual([2021, 2022, 22, 3, 6]);
    expect(tour("More Love, Less Ego Tour")).toEqual([2022, 2023, 2, 2, 41]);
    expect(tour("North American Tour 2017")).toEqual([2017, 2017, 0, 0, 5]);
    expect([feed.tours!.guests!.shows, feed.festivals!.shows, careers.wizkid.shows.length]).toEqual([82, 96, 410]);
  });

  it("a part with no rows has no tile, no page and no body", () => {
    const none: Career = { slug: "nobody", readOn: "2026-12-17", shows: [], biggest: [], awardSources: {}, awards: [], firsts: [] };
    expect(careerPartsOf(none)).toEqual([]);
    expect(careerTotals(none)).toEqual({ awardsWon: 0, awardsNominated: 0, countries: 0, firsts: 0 });
    const oneFestival: Career = { ...none, shows: [careers.wizkid.shows.find((s) => s.kind === "festival" && wasPlayed(s))!] };
    expect(careerPartsOf(oneFestival)).toEqual(["places", "festivals"]);
    // Dates that came to nothing, and nights on somebody else's stage, are not
    // a career on the road.
    const never: Career = { ...none, shows: careers.wizkid.shows.filter((s) => !wasPlayed(s) || s.kind === "guest") };
    expect(careerPartsOf(never)).toEqual([]);
  });

  it("the route answers an address without career records with the JSON 404", async () => {
    // Every artist on the board has career records since 23 Dec 2026 (Burna Boy's joined last).
    const res = await careerRoute(req("/api/v1/board/nobody/career"), params("nobody"));
    expect(res.status).toBe(404);
    expect(await res.json()).toEqual({ error: "not-found", endpoint: "/api/v1/board/nobody/career" });
  });

  // 18 Dec 2026: three files spell it "BRIT Awards", the table "Brit Awards"; the BRITs fell below
  // every weighed ceremony, the 2026 Urban Music Awards included.
  it("weighs a ceremony the same however its name is capitalised", () => {
    expect(ceremonyWeight("BRIT Awards")).toBe(2);
    expect(ceremonyWeight("Brit Awards")).toBe(2);
    for (const slug of ["asake", "rema"]) {
      const names = careerFeed(slug)!.data.awards!.ceremonies.map((c) => c.name);
      expect(names.indexOf("BRIT Awards")).toBeGreaterThanOrEqual(0);
      expect(names.indexOf("BRIT Awards")).toBeLessThan(names.indexOf("Urban Music Awards"));
    }
    for (const slug of ["asake", "rema", "fireboy-dml"]) {
      const names = careerFeed(slug)!.data.awards!.ceremonies.map((c) => c.name);
      expect(names.indexOf("BRIT Awards")).toBeLessThan(names.indexOf("The Headies"));
    }
  });
});

// One result has one winner: where both files list a ceremony's category for
// the same year, they can't both call it won. Read from the two lists, so a
// name in one that the other spells differently is simply not compared.
describe("career records: against Burna Boy's own award list", () => {
  it("no result is won in both", () => {
    const key = (ceremony: string, year: number, category: string) => `${ceremony} ${year} ${category}`.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
    const his = new Map(ceremonies.flatMap((c) => c.noms.map((n) => [key(c.name, n.year, n.category), n.won] as const)));
    const shared = careers.wizkid.awards.flatMap((a) => a.results.map((r) => ({ k: key(a.ceremony, r.year, r.category), won: r.won }))).filter((r) => his.has(r.k));
    // The check has something to check.
    expect(shared.length).toBeGreaterThan(10);
    expect(shared.filter((r) => r.won && his.get(r.k)).map((r) => r.k)).toEqual([]);
  });
});
