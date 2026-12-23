// The full career timeline (/timeline) — the site's chronological spine.
// Every entry restates a fact that already lives (dated and sourced) in
// firsts.ts, awards.ts, albums.ts, tours.ts or the About bio — or, for an
// announcement no record page holds, in updates.ts's entry of the day; nothing
// here is asserted for the first time. The /about page keeps its own nine-row abridged
// strip — this is the deep version, linking out to the pages that hold the
// working.

import { tours } from "./tours";
import { siteHref } from "../lib/faveiqMove";

// "certification" since 8 Oct 2026: the 100th Platinum entry was filed as an
// "award" and its badge read AWARD — a plaque is never an award (design
// review B-10). Awards are the Grammy kind of thing.
// "career" since 8 Oct 2026: /timeline badges "milestone" as FIRST, so a
// career moment that is no first needs a word of its own — AfroBank FM went
// up as a "milestone" and printed FIRST beside a role the record shows is not
// one (tests/gta6AfrobankFm.test.tsx).
export type TimelineKind = "album" | "milestone" | "career" | "award" | "certification" | "tour" | "chart";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/**
 * A tour's run — first and last month — read off its own itinerary.
 *
 * The I Told Them… span was typed here, ending in July 2025, and went stale
 * the day the Waldbühne show moved from 5 July to 15 August 2025 (#351): the
 * tour data moved, the sentence did not. The dates live in tours.ts, so the span does
 * too. Show dates are "Nov 3, 2023"; anything else fails the build rather than
 * printing a wrong month.
 */
export function tourRun(tourName: string): { from: string; to: string; years: string } {
  const dates = tours.find((t) => t.name === tourName)?.dates ?? [];
  if (!dates.length) throw new Error(`timeline: no dated tour named "${tourName}" in tours.ts`);
  const keys = dates.map(({ date }) => {
    const m = /^([A-Z][a-z]{2}) \d{1,2}, (\d{4})$/.exec(date);
    const month = m ? MONTHS.findIndex((name) => name.startsWith(m[1])) : -1;
    if (!m || month < 0) throw new Error(`timeline: unreadable show date "${date}" on ${tourName}`);
    return Number(m[2]) * 12 + month;
  });
  const label = (k: number) => `${MONTHS[k % 12]} ${Math.floor(k / 12)}`;
  const first = Math.min(...keys);
  const last = Math.max(...keys);
  const [y0, y1] = [Math.floor(first / 12), Math.floor(last / 12)];
  return { from: label(first), to: label(last), years: y0 === y1 ? `${y0}` : `${y0}–${String(y1).slice(-2)}` };
}

const iToldThemRun = tourRun("I Told Them… Tour");

export interface TimelineEntry {
  date: string; // display label — year, or a fuller date where the record has one
  /**
   * The On This Day event (lib/onThisDay.ts, by id) that holds this
   * milestone's day — the release, chart issue or show date the site already
   * files. Where it is set, /timeline prints that day ("12 Aug 2013") in place
   * of `date`, which stays as the label's fallback and must agree with it
   * (tests/designReviewCopy1008). Half the entries printed a bare year until
   * 8 Oct 2026 under a lede promising "every milestone dated" (design review
   * C-13). Kept as a string here, not resolved: this file reaches the browser
   * through the nav, and onThisDay.ts is server-only.
   */
  otd?: string;
  /**
   * The entry is one of the firsts and records on /records/firsts: set ONLY
   * where firsts.ts lists the same milestone (tests/colourRoles.test.tsx holds
   * the map from each flagged title to its firsts.ts line). /timeline prints it
   * as an ink outline "First" flag beside the kind (Job 0 colour roles, J0-6
   * with fix 5). Until 8 Oct 2026 "First" was the word the milestone badge
   * wore, on any milestone, whether or not it was one.
   */
  first?: true;
  title: string;
  text: string;
  href?: string;
  kind: TimelineKind;
}

export interface TimelineEra {
  name: string;
  span: string;
  intro: string;
  entries: TimelineEntry[];
}

export const timelineEras: TimelineEra[] = [
  {
    name: "Port Harcourt to Lagos",
    span: "2010 – 2015",
    intro:
      "A decade before the records, the foundations: mixtapes out of Port Harcourt, a debut on Aristokrat, and a sound already fluent in Fela's afrobeat and dancehall.",
    entries: [
      { date: "2010", title: "The career begins", text: "Burna Boy starts releasing music out of Port Harcourt, working with producer LeriQ in the Aristokrat camp.", kind: "milestone" },
      { date: "2012", title: "“Like to Party” breaks through", text: "The breakout single that carried him onto Nigerian radio, later the lead track of his debut album.", href: "/music/like-to-party", kind: "chart" },
      { date: "2013", otd: "release:l-i-f-e", title: "L.I.F.E — the debut album", text: "Leaving an Impact for Eternity, released on Aristokrat Records. It earned Album of the Year nominations at the 2014 Headies and Nigeria Entertainment Awards.", href: "/music/albums/life", kind: "album" },
      { date: "2015", otd: "release:on-a-spaceship", title: "On a Spaceship", text: "The second album, self-released on his own Spaceship label — the imprint still on every record since.", href: "/music/albums/on-a-spaceship", kind: "album" },
    ],
  },
  {
    name: "The World Catches Up",
    span: "2017 – 2019",
    intro:
      "An Atlantic deal, a song called “Ye”, and the album that told everyone exactly who he was — he had been ready for years.",
    entries: [
      { date: "2017", title: "Signs with Atlantic Records", text: "The major-label deal that set up his international run.", kind: "milestone" },
      { date: "2018", otd: "release:outside", title: "Outside — and “Ye” goes global", text: "His major-label debut wins Album of the Year at the Nigeria Entertainment Awards, and “Ye” becomes his international calling card.", href: "/music/albums/outside", kind: "album" },
      { date: "2019", otd: "release:african-giant", title: "African Giant", text: "The statement album — his first Grammy nomination followed, plus the Edison Award and certifications across Europe and North America.", href: "/music/albums/african-giant", kind: "album" },
      { date: "2019", otd: "show:2019-11-03:the-sse-arena-wembley", first: true, title: "First Afrobeats artist to sell out the SSE Arena, Wembley", text: "The London arena sellout that announced the live draw — and the BET Award for Best International Act arrives the same year.", href: "/records/firsts", kind: "tour" },
    ],
  },
  {
    name: "The Crown",
    span: "2020 – 2021",
    intro: "Recorded in lockdown, crowned on the Grammy stage.",
    entries: [
      // Top of the chart dated 3 Jan 2020 — No. 2 at Christmas 2019 (OCC).
      { date: "Jan 2020", otd: "chart:uk:own-it", title: "A UK No. 1 single — “Own It”", text: "With Stormzy and Ed Sheeran, Burna Boy tops the UK Singles Chart — the first No. 1 of 2020.", href: "/records/charts", kind: "chart" },
      { date: "Aug 2020", otd: "release:twice-as-tall", title: "Twice as Tall", text: "The fifth album, executive-produced by his mother and manager, Bose Ogulu — features reaching from Youssou N'Dour to Stormzy.", href: "/music/albums/twice-as-tall", kind: "album" },
      { date: "Mar 2021", first: true, title: "The Grammy", text: "Twice as Tall wins Best Global Music Album — the first winner of the category under that name.", href: "/records/awards", kind: "award" },
      { date: "2021", otd: "show:2021-10-08:hollywood-bowl", first: true, title: "First African artist to headline the Hollywood Bowl", text: "The Los Angeles landmark joins the list of firsts.", href: "/records/firsts", kind: "tour" },
    ],
  },
  {
    name: "The Giant Era",
    span: "2022 – 2024",
    intro:
      "Madison Square Garden, stadiums on two continents, a UK No. 1 album and the Grammys' main stage — the era the records piled up.",
    entries: [
      { date: "Apr 2022", otd: "show:2022-04-28:madison-square-garden-one-night-in-space", first: true, title: "First Nigerian artist to headline & sell out Madison Square Garden", text: "One night at the Garden, the Space Drift tour finale, two weeks after his sold-out Ziggo Dome night in Amsterdam.", href: "/records/firsts", kind: "tour" },
      { date: "Jul 2022", otd: "release:love-damini", title: "Love, Damini — and “Last Last”", text: "The personal album reaches No. 2 in the UK and the Netherlands — the highest-charting Nigerian album in Billboard 200 history at No. 14 — while “Last Last” becomes one of the most-certified African songs ever.", href: "/music/albums/love-damini", kind: "album" },
      { date: "Jun 2023", first: true, title: "First African artist to perform at a UEFA Champions League final", text: "Istanbul, before Manchester City vs Inter — his first global football stage.", href: "/records/firsts", kind: "milestone" },
      // Jun–Jul 2023, in its place in the year: London Stadium 3 Jun, Citi Field
      // 8 Jul (tours.ts). A bare "2023" sat after "Sep 2023" (5 Oct 2026, core-17).
      { date: "Jun–Jul 2023", first: true, title: "Stadium history, twice", text: "First African artist to headline and sell out a UK stadium (London Stadium) and a US stadium (Citi Field) — in the same year.", href: "/records/firsts", kind: "tour" },
      // No. 1 on the Official Albums Chart dated 1 Sep 2023 (released 25 Aug).
      { date: "Sep 2023", otd: "chart:uk:i-told-them:album", first: true, title: "I Told Them… debuts at UK No. 1", text: "The first Afrobeats album ever to top the UK Official Albums Chart — and a No. 1 in Nigeria.", href: "/music/albums/i-told-them", kind: "album" },
      { date: iToldThemRun.years, first: true, title: "The I Told Them… Tour", text: `The arena-and-stadium run behind the album, ${iToldThemRun.from} to ${iToldThemRun.to}. When Billboard Boxscore published the full tally in 2025, it stood at $30.46M and 302,801 tickets — the highest-grossing tour ever by an African artist.`, href: "/records/tours", kind: "tour" },
      { date: "Feb 2024", first: true, title: "First African artist on the Grammys' main telecast stage", text: "A medley from I Told Them… with Brandy and 21 Savage.", href: "/records/firsts", kind: "milestone" },
      { date: "2024", otd: "show:2024-06-29:london-stadium", first: true, title: "The biggest single show by any African artist", text: "London Stadium: $6.15M grossed and 58,973 tickets in one night.", href: "/records/tours/revenue", kind: "tour" },
    ],
  },
  {
    name: "No Sign of Weakness",
    span: "2025",
    intro: "An eighth album and a year of firsts, from Red Rocks to the Stade de France.",
    entries: [
      { date: "Jul 2025", otd: "release:no-sign-of-weakness", title: "No Sign of Weakness", text: "Album eight: No. 1 in Nigeria, with Travis Scott, Mick Jagger and Shaboozey — AFRIMA's Album of the Year.", href: "/music/albums/no-sign-of-weakness", kind: "album" },
      { date: "2025", first: true, title: "Red Rocks, Stade de France, New Zealand", text: "First Nigerian artist to headline Red Rocks, first African artist to headline the Stade de France, and the first African stadium headline in New Zealand.", href: "/records/firsts", kind: "tour" },
      { date: "2025", first: true, title: "Five albums on the Billboard 200", text: "The first Nigerian artist to chart five albums on the US album chart.", href: "/records/firsts", kind: "chart" },
    ],
  },
  {
    name: "The World Cup Era",
    span: "2026",
    intro:
      "“Dai Dai” with Shakira — the official FIFA World Cup song — turns a career of firsts into a global No. 1 machine.",
    entries: [
      { date: "May 2026", otd: "release:dai-dai", title: "“Dai Dai” arrives", text: "The official 2026 FIFA World Cup song, with Shakira — released 15 May.", href: "/dai-dai", kind: "chart" },
      { date: "Jun 2026", first: true, title: "First African artist to headline a FIFA World Cup opening ceremony", text: "Mexico City, alongside Shakira, performing the tournament's own song.", href: "/records/firsts", kind: "milestone" },
      { date: "2026", first: true, title: "No. 1 on the Billboard Global 200", text: "The first African artist to top it — and the highest-charting World Cup song in Billboard Hot 100 history.", href: "/records/charts", kind: "chart" },
      { date: "19 Jul 2026", otd: "show:2026-07-19:fifa-world-cup-final-halftime-show", first: true, title: "The World Cup Final halftime show", text: "The first-ever FIFA World Cup Final halftime show — and the first African artist to perform at it, alongside Madonna, Shakira, BTS, Justin Bieber and Coldplay.", href: "/dai-dai", kind: "milestone" },
      { date: "8 Aug 2026", first: true, title: "60 million monthly listeners", text: "The first African artist to reach 60 million on Spotify — after being the first to 50 million weeks earlier.", href: siteHref("/records/africas-biggest"), kind: "milestone" },
      { date: "Aug 2026", title: "The 100th Platinum certification", text: "“Dai Dai” goes Platinum in Hungary — Burna Boy's 100th current Platinum certification worldwide.", href: "/certifications", kind: "certification" },
      // Rockstar Games' Newswire and GTA VI music page, 8 Oct 2026 — sourced on
      // updates.ts's entry of that day, which links here, so this row carries
      // the detail: the source, both hosts and the release date
      // (rockstargames.com/VI: "November 19, 2026"). No record page holds an
      // announcement, so no href. Not on the On This Day calendar: no dataset it
      // reads files a game role. Co-host, not host, and no "first" — so kind
      // "career", never "milestone", whose badge reads FIRST
      // (tests/gta6AfrobankFm.test.tsx).
      { date: "8 Oct 2026", title: "Co-host of AfroBank FM in Grand Theft Auto VI", text: "Rockstar Games' Newswire announces AfroBank FM, a station in the game “hosted by Burna and Palmsy” — Burna Boy and DJ Palms Trax — playing amapiano, African classics and 3-step. The game is due on 19 November 2026.", kind: "career" },
      // Peace and Sport's own page, 26 Oct 2026 (peace-sport.org/news/2026-
      // socrates-award-bukayo-saka-a-champion-on-the-pitch-and-a-role-model-for-
      // an-entire-generation/, re-read 4 Nov 2026), the body that set up the
      // award with the L'Équipe Group: "At the 70th Ballon d'Or™ ceremony,
      // Bukayo Saka was named the winner of the 2026 Sócrates Award", for "his
      // humanitarian work on behalf of children in Nigeria"; "When the award
      // was presented by the international artist Burna Boy". Arsenal's own
      // pages give the London Palladium. Sourced on updates.ts's entry of that
      // day, which links here. A presenter's role and no "first" (press called
      // him the first Nigerian artist to present; neither page does), so kind
      // "career", and no href: no record page holds it.
      { date: "26 Oct 2026", title: "Presenter at the Ballon d'Or", text: "Burna Boy presents the 2026 Sócrates Award to Bukayo Saka at the 70th Ballon d'Or, held at the London Palladium — honouring Saka's humanitarian work on behalf of children in Nigeria.", kind: "career" },
    ],
  },
];

export const timelineEntryCount = timelineEras.reduce((n, e) => n + e.entries.length, 0);

/** The career's first dated year — the timeline's first entry. */
export const careerStartYear = Number(timelineEras[0].entries[0].date.slice(-4));
/** Years since, at build time. "Sixteen years" was typed in three places and
 *  would have read sixteen through 2027; the site rebuilds daily, so a
 *  build-time year is fresh enough. */
export const careerYears = new Date().getUTCFullYear() - careerStartYear;
