// FIRSTS & RECORDS — history-making milestones, grouped.
// Every entry was verified against multiple sources during the build of the
// Tours, Charts and Awards pages (June 2026). Only firsts/records that could be
// confirmed are listed — nothing is included on a single unverified claim.

import { totalAwards, countryCount, certsInYear, bestIntlYearBefore } from "./certifications";
import { BURNA_YT_AUDIENCE_WORDS, BURNA_YT_AUDIENCE_SET_ON_LONG, BURNA_HOT_100_ENTRIES_WORD, streamsRecord2025 } from "./africasBiggest";
import { revenueShows } from "./tourRevenue";
import { siteHref, type FaveiqAddress } from "../lib/faveiqMove";

/**
 * The outside page that states a first, for its "Proof ↗" (Paul, 4 Nov 2026:
 * every proof links the real source). Each was opened on 4 Nov 2026 with the
 * "burnaboystats-bot" user agent, after its host's robots.txt was read, and
 * holds `quote` as read: the page's own words, or the table row it prints.
 * docs/sourcing/FIRSTS-PROOF-2026-11-04.md records every one, and why the
 * others have none yet.
 */
export interface FirstSource {
  url: `https://${string}`;
  /** The page's words (or row) that state the first, verbatim. */
  quote: string;
  /** ISO day the page was read. */
  readOn: string;
}

/**
 * A first's "Proof ↗" (Job 4 · J4-7, fixes 83 and 85; Paul's decision (b)).
 * The outside source that states it, where one was found on a host we may
 * read (FirstSource, above). Otherwise where the site prints the figure: a
 * page path; or the live moment whose page holds it (lib/liveMomentLinks); or
 * a tour night, by its venue in tours.ts, whose On This Day day holds it;
 * or, where that page moved to FaveIQ (lib/faveiqMove.ts), its new address.
 * lib/firstProof resolves the last two, so no day is ever typed. An in-site
 * proof was set only where the target was opened on both layouts and found to
 * print the figure (14 Oct 2026): no such page, no field, no link. The firsts
 * whose source sits on billboard.com or TouringData's X keep theirs until
 * Paul rules, as do the two counts only this site derives.
 */
export type FirstProof = `/${string}` | FaveiqAddress | { moment: string } | { night: string } | FirstSource;

export interface First {
  year: string;
  title: string;
  text: string;
  proof?: FirstProof;
  /** ISO day of the reading the text quotes, where it quotes a dated one. The
   *  item's stat card (/stat-card?stat=first-…) prints it as its "As of";
   *  without it the card falls back to the site's newest update. */
  asOf?: string;
}

export interface FirstGroup {
  label: string;
  items: First[];
}

/**
 * THE ORDER INSIDE A CATEGORY (Paul, 6 Oct 2026, records-15): headline first.
 * Every category opens with its biggest or most notable first — the item its
 * `opensWith` names — and the rest follow newest first by year; items of the
 * same year keep the order they are written in below. So nothing here is
 * hand-sorted, a new item lands in its year on its own, and both layouts
 * (records/firsts/page.tsx and MobileFirsts) and the home page's
 * one-per-category strip read the same order.
 *
 * The categories had mixed newest-first, oldest-first and appended order
 * (debug pass 5 Oct 2026). An `opensWith` that names no item in its category
 * leaves the category newest-first, and tests/debug1005Rulings.test.tsx fails.
 */
export interface DraftGroup extends FirstGroup {
  /** The title of the item the category opens with: its headline. */
  opensWith: string;
}

export function orderFirsts({ label, opensWith, items }: DraftGroup): FirstGroup {
  const lead = items.find((f) => f.title === opensWith);
  const rest = items.filter((f) => f !== lead).sort((a, b) => Number(b.year) - Number(a.year));
  return { label, items: lead ? [lead, ...rest] : rest };
}

const bestPriorCertYear = bestIntlYearBefore(2026);

// ---------------------------------------------------------------------------
// “Last Last” on Apple Music's Global Top 100 — a FINISHED run, published for
// six weeks as a live one.
//
// The 200 has exactly one home: the updates entry of 22 July 2026, which reads
// "Two hundred days AND COUNTING". That was true when written; nothing re-read
// it afterwards, and the milestone below went on saying "has spent 200
// consecutive days" as though the count were current. It is the “48 days as
// YouTube's most-viewed” failure again (RETRACTIONS.md #6): a figure copied
// forward as fresh because nothing tied it to the date it was read.
//
// Read at the body on 4 Sep 2026 — Apple Music's own "Top 100: Global"
// playlist, the chart this milestone names — “Dai Dai” sits at No. 18 and
// “Last Last” is not on it at all. So the run is over. What its final length
// was is NOT established: it may have run past 200 after 22 July, which is why
// the prose says "at least" and names the day the 200 was counted.
//
// Do NOT date the end from kworb. Its Worldwide Apple Music Song Chart is a
// points aggregate over country charts, not Apple's Global Top 100, and the
// two demonstrably disagree: on 22 July 2026 — the very day of the 200-day
// reading — “Last Last” was absent from kworb's 200-row table as well. kworb
// cannot see this chart, so it can neither confirm the run nor time its end.
export const APPLE_TOP_100 = {
  /** The last count actually taken, and the day it was taken. */
  days: 200,
  countedOn: "2026-07-22",
  /** The day the chart was read again and the song was no longer on it. */
  absentOn: "2026-09-04",
} as const;

const dayMonthYear = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

// The Stade de France night, read off the Boxscore row rather than typed. The
// first said "sell out" and "the 80,000-capacity Paris stadium" beside the
// site's own row of 43,881 tickets; Paul ruled on 24 Sep 2026 that the first is
// the headline, not a sell-out (NPC-03).
const stadeDeFrance = revenueShows.find((r) => r.artist === "Burna Boy" && r.venue === "Stade de France");
const stadeDeFranceGross = stadeDeFrance ? ` — a $${(stadeDeFrance.revenue / 1e6).toFixed(2)}M night` : "";

/** As written — `firstGroups`, below, is what every page reads. */
export const draftFirstGroups: DraftGroup[] = [
  {
    label: "Stadiums & arenas",
    opensWith: "First African artist to headline & sell out a US stadium",
    // Proofs, 4 Nov 2026: the venue's own page where it states the first
    // (Stade de France; London Stadium's owner, Queen Elizabeth Olympic Park).
    // Where no venue page does, the touring trade's paper of record (Pollstar)
    // or the Recording Academy's artist bio, quoted as read. The four still
    // linked inside the site have no readable page that states the first:
    // docs/sourcing/FIRSTS-PROOF-2026-11-04.md.
    items: [
      { year: "2025", title: "First Nigerian artist to headline Red Rocks Amphitheatre", text: "Opening the North American leg of the No Sign of Weakness tour at the iconic Colorado venue (12 November 2025).", proof: { url: "https://news.pollstar.com/2025/06/20/burna-boy-announces-no-sign-of-weakness-north-american-tour/", quote: "making Burna Boy the first Nigerian artist to ever headline the iconic venue", readOn: "2026-11-04" } },
      { year: "2025", title: "First African artist to headline a stadium concert in New Zealand", text: "Headlining the inaugural Afrosoul Festival at Auckland's Go Media Stadium.", proof: "/records/tours/map?country=nz" },
      { year: "2025", title: "First African artist to headline the Stade de France", text: `The Paris stadium, April 2025${stadeDeFranceGross}.`, proof: { url: "https://www.stadefrance.com/en/le-stade/burna-boy-stade-de-france", quote: "becoming the first African artist to perform a solo concert at this legendary stadium", readOn: "2026-11-04" } },
      { year: "2023", title: "First African artist to headline & sell out a UK stadium", text: "London Stadium, to around 60,000 fans, on the Love, Damini tour.", proof: { url: "https://www.queenelizabetholympicpark.co.uk/whats-on/burna-boy-london-stadium", quote: "Following his 2023 sellout show … Burna Boy made history in his recent performance at London Stadium as the first African artist to headline a UK stadium.", readOn: "2026-11-04" } },
      { year: "2023", title: "First African artist to headline & sell out a US stadium", text: "Citi Field, New York.", proof: { url: "https://www.grammy.com/artists/burna-boy/251682/", quote: "Burna Boy became the first African artist to headline and sell out major stadium venues in the U.S. and Europe", readOn: "2026-11-04" } },
      { year: "2022", title: "First Nigerian artist to headline & sell out Madison Square Garden", text: "His “One Night in Space” show — the Space Drift World Tour finale.", proof: { moment: "Madison Square Garden (sold out)" } },
      { year: "2022", title: "First African artist to sell out the Ziggo Dome", text: "The Netherlands' biggest entertainment venue (17,000 capacity), on the Space Drift World Tour — Ziggo presented him a plaque marking the milestone.", proof: "/records/tours/map?country=nl" },
      { year: "2021", title: "First African artist to headline the Hollywood Bowl", text: "His debut at the legendary Los Angeles amphitheatre.", proof: { url: "https://news.pollstar.com/2021/11/03/bringing-burna-boy-to-the-bowl-duke-concept-builds-the-u-s-into-a-viable-touring-market-for-top-african-talent/", quote: "Burna Boy’s Oct. 8 headline show at the Hollywood Bowl is being hailed as the first by an African artist.", readOn: "2026-11-04" } },
      { year: "2019", title: "First Afrobeats artist to sell out the SSE Arena, Wembley", text: "A sold-out London arena show that earned him a special plaque — an early breakthrough for the genre.", proof: { night: "The SSE Arena, Wembley" } },
      { year: "2022", title: "First African artist to sell out State Farm Arena, Atlanta", text: "On 31 July 2022, and he sold it out again on 9 March 2024.", proof: { url: "https://www.qed.ng/burna-boy-beats-wizkid-davido-as-first-african-artiste-to-sell-out-state-farm-arena-in-atlanta/", quote: "Burna Boy becomes the first African artiste to sell out the State Farm Arena", readOn: "2026-12-22" } },
      { year: "2022", title: "First Nigerian artist to sell out Dublin's 3Arena", text: "On 17 March 2022, on the Space Drift World Tour. The arena holds 13,000.", proof: { url: "https://www.bellanaija.com/2022/03/burna-boy-concert-3arena/", quote: "becoming the first Nigerian artist to sell out the 13,000-capacity arena", readOn: "2026-12-22" } },
      { year: "2022", title: "First Nigerian artist to sell out the Accor Arena in Paris twice", text: "In November 2021 and again in March 2022, both on the Space Drift World Tour.", proof: { url: "https://guardian.ng/saturday-magazine/burna-boy-becomes-first-nigerian-artiste-to-sell-out-accor-arena-twice/", quote: "the first Nigerian artiste to sell out the 20,300-capacity stadium in Paris, twice", readOn: "2026-12-22" } },
      { year: "2019", title: "First Nigerian artist to sell out the Apollo Theater in Harlem", text: "New York, 5 April 2019.", proof: { url: "https://www.okayafrica.com/burna-boy-african-giant-tour-concert-show-nyc-apollo-theatre/", quote: "he is the first Nigerian artist to have accomplished this feat", readOn: "2026-12-22" } },
    ],
  },
  {
    label: "World stages",
    opensWith: "First African artist to perform at a FIFA World Cup Final halftime show",
    items: [
      { year: "2026", title: "First African artist to perform at a FIFA World Cup Final halftime show", text: "Took the 2026 final's halftime stage (19 July) — the first African artist ever to do so — alongside Madonna, Shakira, BTS, Justin Bieber and Coldplay.", proof: { url: "https://inside.fifa.com/organisation/media-releases/justin-bieber-world-cup-2026-final-halftime-show-madonna-shakira-bts", quote: "To represent Africa on the first-ever FIFA World Cup Final Halftime Show is a privilege and a responsibility", readOn: "2026-11-04" } },
      { year: "2026", title: "First African artist to headline a FIFA World Cup opening ceremony", text: "Mexico City, performing the official tournament song “Dai Dai” with Shakira.", proof: { moment: "FIFA World Cup Opening Ceremony" } },
      { year: "2026", title: "Fastest music video of his career to 600 million views", text: "“Dai Dai” with Shakira reached 600 million YouTube views in 67 days — the quickest either artist has managed, and the first and only 2026 music video to pass the mark.", proof: "/dai-dai" },
      { year: "2026", title: "Highest-charting World Cup song in Billboard Hot 100 history", text: "“Dai Dai” with Shakira peaked at No. 17 on the Hot 100 dated 1 August 2026 — higher than any official World Cup song before it, including Shakira's own “Waka Waka”.", proof: "/dai-dai" },
      { year: "2024", title: "First African artist to perform on the Grammys' main telecast stage", text: "A medley from I Told Them… with Brandy and 21 Savage.", proof: { url: "https://www.grammy.com/news/burna-boy-no-sign-of-weakness-review-takeaways/", quote: "the African giant broke precedent as the first African artist to perform on the 2024 GRAMMYs stage", readOn: "2026-11-04" } },
      { year: "2023", title: "First African artist to perform at a UEFA Champions League final", text: "The kick-off show ahead of the final in Istanbul.", proof: { moment: "UEFA Champions League Final" } },
    ],
  },
  {
    label: "Awards & honours",
    opensWith: "First winner of the Grammy for Best Global Music Album",
    items: [
      { year: "2021", title: "First winner of the Grammy for Best Global Music Album", text: "Twice as Tall took the award in its debut year — the category renamed from Best World Music Album.", proof: { url: "https://www.grammy.com/news/burna-boy-wins-best-global-music-album-twice-tall-2021-grammy-awards-show/", quote: "They are the first winner of the recently renamed category, formerly known as Best World Music Album.", readOn: "2026-11-04" } },
      { year: "2023", title: "First African artist to win a Billboard Music Award as lead artist", text: "Recognised at the Billboard Music Awards as a headline act — the first African to win one in his own right.", proof: "/records/awards#body=Billboard%20Music%20Awards" },
      { year: "2024", title: "First African lead artist nominated for a Grammy outside the global categories", text: "His Best Melodic Rap Performance nod broke African artists into the Grammys' mainstream genre fields.", proof: "/records/awards#body=Grammy%20Awards" },
      { year: "2026", title: "Most certified African artist worldwide", text: `${totalAwards()} certifications across ${countryCount} countries — Gold, Silver, Platinum and Diamond combined — more than any other African artist.`, proof: "/certifications" },
      // Was "First African artist with 40 certifications in a single year". The 40
      // was a threshold he passed months ago and had grown to 53, so the headline
      // named a milestone the sentence beneath it had already outrun — and "first"
      // is not the claim being made. It is a standing record now, like the row
      // above it, with both figures read from the log so neither can go stale.
      { year: "2026", title: "Most certifications by an African artist in a single year", text: `${certsInYear(2026)} international song and album certifications in 2026${bestPriorCertYear ? ` — past his own previous best of ${bestPriorCertYear[1]} in ${bestPriorCertYear[0]}` : ""}, led by the “Dai Dai” World Cup run.`, proof: "/certifications" },
      { year: "2025", title: "First Nigerian artist with Grammy nominations for five studio albums in a row", text: "African Giant, Twice as Tall, Love, Damini, I Told Them… and No Sign of Weakness.", proof: { url: "https://www.tvcnews.tv/burna-boy-sets-record-as-first-nigerian-with-five-grammy-album-nominations/", quote: "This marks Burna Boy's fifth consecutive album nomination", readOn: "2026-12-22" } },
      { year: "2026", title: "Most Grammy nominations by a Nigerian artist", text: "Fourteen, counting the nomination of November 2026 for “Dai Dai” with Shakira.", proof: { url: "https://www.bellanaija.com/2026/11/african-artists-nominated-69th-grammy-awards-2027/", quote: "extends his record as Nigeria’s most-nominated artist in Grammy history with 14 career nods", readOn: "2026-12-22" } },
      { year: "2016", title: "First winner of the Metro FM Music Awards' One Africa Award", text: "“Soke”, at the ceremony of 27 February 2016, the first with the category.", proof: { url: "https://musicinafrica.net/magazine/newcomers-emtee-and-fifi-cooper-win-big-metro-fm-awards/", quote: "Burna Boy ended up winning the category", readOn: "2026-12-22" } },
    ],
  },
  {
    label: "Charts & streaming",
    opensWith: "First African artist to reach No. 1 on the Billboard Global 200",
    items: [
      { year: "2026", title: "First African artist to reach No. 1 on the Billboard Global 200", text: "“Dai Dai” (with Shakira) topped Billboard's flagship worldwide chart in July 2026 — no African artist had ever led the US-inclusive Global 200 before.", proof: siteHref("/records/africas-biggest") },
      // ChartMasters' own post, 14 Oct 2026 ("the first Afrobeats artist to pass
      // 2 billion streams across all credits in 2026"), with the board's own
      // row (2,003,483,056 through 12 Oct, ChartMasters' public page, read
      // 14 Oct: docs/sourcing/chartmasters/reads/2026-10-14.json; the kworb
      // ledger it replaced had 2,003,033,441). The previous best year by
      // any African artist is the board's 2025 row, his own (streamsRecord2025).
      { year: "2026", title: "First African artist to pass 2 billion Spotify streams in a calendar year", text: `Burna Boy passed two billion Spotify streams in 2026 by 14 October, across lead and featured credits, as ChartMasters confirmed that day. The biggest year by any African artist before it was his own ${streamsRecord2025?.year ?? "2025"}, at ${(streamsRecord2025?.value ?? "").replace(/B$/, " billion")}.`, asOf: "2026-10-14", proof: siteHref("/records/africas-biggest") },
      { year: "2026", title: "First African artist to top Spotify's Global Music Video Chart", text: "“Dai Dai” (with Shakira) debuted at No. 1 on Spotify's newly launched Global Music Video Chart in July 2026 — the first African artist ever to top it.", proof: "/dai-dai" },
      { year: "2026", title: "First African artist with four albums past 500 million Spotify streams", text: "“Outside” crossed the mark in August 2026, joining “Love, Damini” (1.71 billion), “African Giant” (1.35 billion) and “I Told Them…” (868 million), as read on 22 August 2026. Among Nigerian acts the next-highest tally is three.", proof: { url: "https://kworb.net/spotify/artist/3wcj11K77LjEY1PkEazffa_albums.html", quote: "Love, Damini 1,762,815,518 · African Giant 1,425,213,509 · I Told Them... 900,025,302 · Outside 513,742,850", readOn: "2026-11-04" } },
      { year: "2026", title: "First African artist with a song over 6 million Spotify streams in a day", text: "“Dai Dai” drew a single-day high of 6.72 million Spotify streams — the first time any African artist's song has crossed 6 million daily streams.", proof: { url: "https://kworb.net/spotify/track/0kosUz0jePvjiz4ctmR6wL.html", quote: "Peak · Global · 1 (6,723,310)", readOn: "2026-11-04" } },
      { year: "2026", title: "First African artist to reach 60 million Spotify monthly listeners", text: "Crossed 60 million on 8 August 2026 — 60,012,272 listeners at No. 37 among all artists worldwide, the first and only African act ever at that height. The next-closest African peak is under 47 million.", proof: { url: "https://chartmasters.org/artist/burna-boy/", quote: "2026-08-08 Listeners 60,000,000", readOn: "2026-11-04" } },
      { year: "2026", title: "First African artist to reach 50 million Spotify monthly listeners", text: "Crossed 50 million in July 2026 — the first African artist ever to reach the mark, powered by the “Dai Dai” World Cup run — then kept climbing.", proof: { url: "https://chartmasters.org/artist/burna-boy/", quote: "2026-07-06 Listeners 50,000,000", readOn: "2026-11-04" } },
      // YouTube's own counters, both videos opened four seconds apart on 23 Dec
      // 2026 (15:44 UTC). "Calm Down" is the version with Selena Gomez, on her
      // channel; Rema's own video has 718.6 million. The 248 music videos above
      // these two on kworb's all-time list were read the same day: none has a
      // Nigerian artist on it. "Nigerian", not "African": French Montana, born
      // in Casablanca, is on "Unforgettable", which has more.
      { year: "2026", title: "Most-viewed music video by a Nigerian artist", text: "“Dai Dai” with Shakira passed “Calm Down” by Rema and Selena Gomez on YouTube on 23 December 2026: 1,566,736,555 views against 1,566,311,977.", asOf: "2026-12-23", proof: { url: "https://www.youtube.com/watch?v=fcnDmrtj6Sk", quote: "1,566,736,555 views", readOn: "2026-12-23" } },
      { year: "2026", title: "First Nigerian artist to surpass 4 billion YouTube views", text: "His channel passed 4 billion views across 344 videos — 4,029,086,804 read at youtube.com/@BurnaBoy on 3 September 2026. The next-highest Nigerian tally is Wizkid's 2.66 billion, then Rema (2.60B) and Davido (2.47B), so the mark is his alone by more than a billion views.", proof: { url: "https://www.youtube.com/@BurnaBoy/about", quote: "4,112,644,501 views", readOn: "2026-11-04" } },
      // A peak, not a reading of today (929M was set 12 Aug 2026; the platform
      // showed 875M on a later day), and YouTube, as the board it links to
      // names it. It said "now 929 million" on "YouTube Music" until 5 Oct
      // 2026 (records-09); the old title's stat card is aliased in
      // lib/statCards.ts.
      { year: "2026", title: "First African artist to surpass 700 million monthly audience on YouTube", text: `Burna Boy's monthly audience on YouTube passed 700 million in July 2026 and peaked at ${BURNA_YT_AUDIENCE_WORDS} on ${BURNA_YT_AUDIENCE_SET_ON_LONG} — a first for any African artist, and the sixth-biggest audience ever recorded worldwide, above Lady Gaga (862M) and Michael Jackson (741M).`, proof: siteHref("/records/africas-biggest") },
      { year: "2026", title: "Longest run by an African song on Apple Music's Global Top 100", text: `“Last Last” spent at least ${APPLE_TOP_100.days} consecutive days on the Apple Music Global Top 100, peaking at No. 12 — no other African song has spent even 120 days on the chart. A completed run, not a running one: ${APPLE_TOP_100.days} is the last count taken, on ${dayMonthYear(APPLE_TOP_100.countedOn)}, and the song was off the chart when it was read again on ${dayMonthYear(APPLE_TOP_100.absentOn)}.` },
      { year: "2026", title: "First entry on Billboard's Adult Contemporary chart", text: "“Dai Dai” with Shakira debuted at No. 14 on the Adult Contemporary chart dated 29 August 2026 — a radio format that had never played him before. It is Shakira's second entry on the chart, after “Hips Don't Lie” reached No. 24 in 2007." },
      { year: "2026", title: "First African artist to chart the Billboard Hot 100 six years running", text: "An unbroken run from 2021 through 2026." },
      { year: "2026", title: "Most Billboard Hot 100 entries by an African artist", text: `${BURNA_HOT_100_ENTRIES_WORD} career entries — the record for any African artist, extended by “Dai Dai”.`, proof: siteHref("/records/africas-biggest") },
      // The BPI/BRITs BRIT Billion list carries one Burna Boy entry, "Date
      // Awarded: 15/07/2024" (brits.co.uk/brit-billion, Wayback 18 Jul 2024) —
      // the KOKO Camden show for five years of African Giant, where the special
      // 2-billion trophy ("2,000,000,000 UK STREAMS") was presented. The BPI has
      // no 2-billion tier; "first African artist to reach this milestone" is
      // @chartdata's (17 Jul 2024), not the BPI's. "Backstage": Channels TV,
      // 16 Jul 2024. Read 24 Sep 2026.
      { year: "2024", title: "First African artist to surpass 2 billion UK streams", text: "Presented with a special BRIT Billion award for over 2 billion UK streams, backstage at KOKO Camden on 15 July 2024 — the first African artist to reach the milestone.", proof: "/records/awards" },
      // Not a first, by Paul's choice (24 Sep 2026). "First African artist to
      // surpass 1 billion UK streams (2024)" could not stand as dated: the BPI
      // verified Wizkid over 1 billion when it presented his award on 30 Jul
      // 2023. Presentation is not crossing — the award is given when a label
      // chooses (Eminem's came at 7 billion; Drake and Taylor Swift have none) —
      // but no body publishes crossing dates, so who crossed first cannot be
      // shown either way. What can: Atlantic Records UK's Austin Daboh told
      // Music Week on 6 Sep 2023 that Burna had over two billion UK streams (a
      // label figure), and his 1-billion plaque came at London Stadium on
      // 29 Jun 2024 (Music In Africa, 1 Jul 2024; OkayAfrica, 2 Jul 2024).
      { year: "2024", title: "Past 2 billion UK streams before his first BRIT Billion", text: "His label, Atlantic Records UK, put his UK total at over 2 billion streams in September 2023 — nearly ten months before his first BRIT Billion plaque, for 1 billion, was presented at his London Stadium show on 29 June 2024. A BRIT Billion is dated to its presentation, not to the day the mark is crossed.", proof: { url: "https://www.musicweek.com/labels/read/a-global-music-juggernaut-austin-daboh-toasts-burna-boy-s-no-1-promises-more-success/088460", quote: "Over two billion streams in the UK across Burna's catalogue", readOn: "2026-11-04" } },
      { year: "2022", title: "Highest-charting Nigerian album in Billboard 200 history", text: "Love, Damini debuted at No. 14 — passing the previous Nigerian best, Wizkid's Made in Lagos (No. 28).", proof: "/records/charts" },
      { year: "2025", title: "First Nigerian artist to chart five albums on the Billboard 200", text: "African Giant, Twice as Tall, Love, Damini, I Told Them… and No Sign of Weakness.", proof: "/records/charts" },
      { year: "2024", title: "First African artist with two albums over 1 billion Spotify streams", text: "Love, Damini and African Giant have each crossed a billion streams — and in August 2026 Love, Damini passed 1.7 billion, his first album to that mark and only the second Nigerian album ever to reach it.", proof: { url: "https://kworb.net/spotify/artist/3wcj11K77LjEY1PkEazffa_albums.html", quote: "Love, Damini 1,762,815,518 · African Giant 1,425,213,509", readOn: "2026-11-04" } },
      { year: "2023", title: "First Afrobeats artist to top the UK Official Albums Chart", text: "I Told Them… debuted at No. 1 in Britain — one better than Love, Damini's record No. 2.", proof: "/records/charts" },
      // OCC: "Own It" reached No. 1 on the singles chart dated 3 Jan 2020 (5→1,
      // "the UK's first Number 1 single of 2020", three weeks); its 2019 peak was
      // No. 2, behind LadBaby at Christmas. I Told Them… was No. 1 on the albums
      // chart dated 1 Sep 2023. "African" is by nationality (Paul, 17 Sep 2026):
      // Akon, who has both, is American; Sade and Seal are British. Wizkid's best
      // UK album is No. 14 and Tems' is No. 25, though both have a No. 1 single
      // ("One Dance", 2016; "Raindance" with Dave, 2026). Read 24 Sep 2026.
      { year: "2023", title: "First African artist to earn a UK No. 1 album and No. 1 single", text: "“Own It” (with Stormzy & Ed Sheeran) topped the UK Singles Chart in January 2020, and I Told Them… topped the UK Albums Chart in 2023 — no other African artist had held both.", proof: { url: "https://www.officialcharts.com/artist/29059/burna-boy/", quote: "OWN IT STORMZY/ ED SHEERAN/ BURNA BOY Peak: 1 … I TOLD THEM... BURNA BOY Peak: 1", readOn: "2026-11-04" } },
      { year: "2023", title: "First African artist to reach 1 billion streams on Audiomack", text: "A milestone on the streaming platform where Afrobeats has its biggest home.", proof: { url: "https://audiomack.com/burna-boy", quote: "Total Account Plays 2,157,520,462", readOn: "2026-11-04" } },
      { year: "2026", title: "First African artist to top the Billboard Colombia Hot 100", text: "“Dai Dai” with Shakira reached No. 1 in Colombia.", proof: "/records/charts" },
      { year: "2026", title: "First African artist to top the Billboard Argentina Hot 100", text: "“Dai Dai” with Shakira reached No. 1 in Argentina — the first African act ever to lead the chart.", proof: "/records/charts" },
      { year: "2026", title: "First African artist with two No. 1 singles in Belgium", text: "Both “Jerusalema (Remix)” and “Dai Dai” have topped Belgium's Ultratop 50.", proof: "/records/charts" },
      { year: "2026", title: "First African artist to appear on the Billboard Vietnam Hot 100", text: "“Dai Dai” with Shakira debuted at No. 93 — afrobeats breaking onto Vietnam's chart.", proof: "/records/charts" },
      { year: "2026", title: "One of only two African artists to top the Billboard Global 200 (Excl. US)", text: "“Dai Dai” (with Shakira) reached No. 1 — Burna Boy joins Rema (“Calm Down”) as the only African acts ever to lead the chart.", proof: "/records/charts" },
      { year: "2026", title: "First African artist to reach No. 1 on Spotify's Global Songs chart", text: "“Dai Dai” (with Shakira) topped both Spotify's Daily and Weekly Top Songs Global charts — no African artist had done it before. Also the highest-peaking FIFA World Cup anthem in the chart's history.", proof: { url: "https://newsroom.spotify.com/2026-09-03/songs-of-summer-reveal/", quote: "It spent 37 days at No. 1 on our Global Charts", readOn: "2026-11-04" } },
      // WHO COUNTS AS AN AFRICAN ARTIST here — Paul's ruling, 17 Sep 2026:
      // nationality and where the career sits, not birthplace or parentage.
      // Akon is an American artist (born in Missouri, Senegalese parents);
      // GIMS (born in Kinshasa), Aya Nakamura (born in Bamako), Ninho, Damso and
      // the rest of the French and Belgian rap school are French and Belgian
      // artists. They are not on these boards. Every African artist on kworb's
      // index was counted on the 16 Sep 2026 pages — an artist absent from
      // that index has too few streams to hold any of these counts.
      //
      // Counts are deliberately loose ("more than 20", "five") where a
      // crossing is days away and nothing in watched-metrics.json tracks the
      // figure; the exact numbers live in the dated feed entries.
      //
      // "Dai Dai" is dated by the first reading in the repo that has it past
      // 400M: the stats bot's refresh of 1 Sep 2026 wrote DAI_DAI_SPOTIFY_STREAMS
      // 399M → 406M (commit 52ebc7f1), and the /updates entry of 2 Sep already
      // lists it among the five. This said "on the 16 September 2026 reading"
      // until 27 Sep, which read as a crossing two weeks after the fact.
      //
      // The rivals' counts are NOT in this repo (no per-song figures for other
      // artists), so they are dated to the page they were read from — kworb's
      // artist pages stamped 2026/09/26. Past 400M: Tems four — "Wait For U"
      // 1,415,842,511, "Raindance" 843,041,903, "Me & U" 418,226,014, "Essence"
      // 400,738,347; Tyla three — "Water" 1,478,362,838, "Push 2 Start"
      // 527,420,713, "Chanel" 413,775,115. Past 300M: Tyla six (adds "Truth or
      // Dare" 359.1M, "Show Me Love" 346.0M, "Jump" 321.1M); Tems five (adds
      // "Free Mind" 325.7M). Burna Boy's nine past 300M on the same day's page
      // run from "Location" 738.4M to "wgft" 313.7M. This said "Tems and Tyla
      // are next with three each" until 27 Sep; "Essence" had since crossed.
      { year: "2026", title: "First African artist with five songs past 400 million Spotify streams", text: "“Dai Dai” became the fifth by the 1 September 2026 reading (406 million), joining “Location”, “Last Last”, “On the Low” and “Own It”. On kworb's 26 September 2026 pages, Tems is next with four and Tyla with three; nine of his songs are past 300 million, where Tyla is next with six.", asOf: "2026-09-26", proof: { url: "https://kworb.net/spotify/artist/3wcj11K77LjEY1PkEazffa_songs.html", quote: "* Location (feat. Burna Boy) 745,069,648 … * Own It (feat. Ed Sheeran & Burna Boy) 417,838,026", readOn: "2026-11-04" } },
      // The split is by his role on each song (Rule C, Paul, 7 Oct 2026; app/
      // data/songRoles.ts): SONGS_PAST_100M below, recounted by
      // tests/songRoles.test.ts. Until 7 Oct 2026 it said "the rest as a
      // featured artist" of eleven songs, four of which are his co-leads
      // ("Dai Dai", "WGFT", "My Oasis", "Play Play").
      { year: "2026", title: "First African artist with more than 20 songs past 100 million Spotify streams", text: "Twenty-three of his songs have each passed 100 million streams on Spotify — nine of them solo, three as lead with a guest, four as a co-lead, and seven as a featured artist. “Sungba (Remix)” was the 23rd, on 16 September 2026; Wizkid is next with 18.", proof: { url: "https://kworb.net/spotify/artist/3wcj11K77LjEY1PkEazffa_songs.html", quote: "* Sungba (feat. Burna Boy) - Remix 102,981,111", readOn: "2026-11-04" } },
      // The rivals' counts are dated to the pages they were counted from, as the
      // 400M entry's are: kworb's artist pages stamped 2026/11/03, every song
      // row at or past 50,000,000 — Wizkid 40, Asake 32 (Burna Boy 52 on his
      // page of the same day; the proof's quote is the 52nd of those rows).
      // Asake was 31 on the 2026/10/20 pages this quoted until 4 Nov 2026, and
      // "Wizkid is next with 39, Asake with 29", undated, from the 16 Sep 2026
      // reading, until 21 Oct 2026. docs/sourcing/BOARD-READINGS-2026-11-04.md.
      { year: "2026", title: "First African artist with 50 songs past 50 million Spotify streams", text: "“4 Kampé II” was the fiftieth, on the 16 September 2026 reading. On kworb's 3 November 2026 pages, Wizkid is next with 40, Asake with 32.", asOf: "2026-11-03", proof: { url: "https://kworb.net/spotify/artist/3wcj11K77LjEY1PkEazffa_songs.html", quote: "* Miss You Bad 50,276,935", readOn: "2026-11-04" } },
      { year: "2021", title: "First artist to reach 100 million streams on Boomplay", text: "The African streaming service, in April 2021.", proof: { url: "https://www.pulse.ng/story/burnaboy-becomes-the-first-artiste-to-hit-100-million-streams-on-boomplay-2024081810465126719", quote: "He became the first artiste to hit 100 million streams on streaming platform", readOn: "2026-12-22" } },
      { year: "2020", title: "First No. 1 of Nigeria's TurnTable Top 50", text: "“Ginger”, with Wizkid, led the first edition of the chart, published on 9 November 2020.", proof: { url: "https://www.bellanaija.com/2020/11/wizkid-burna-ginger-turntable/", quote: "made history as the first number 1 song on the maiden edition of TurnTable", readOn: "2026-12-22" } },
    ],
  },
  {
    label: "Box office",
    opensWith: "Highest-grossing single concert by any African artist",
    items: [
      { year: "2025", title: "Highest-grossing tour ever by an African artist", text: "The I Told Them… Tour grossed $30.46M across 22 reported shows.", proof: "/records/tours" },
      { year: "2024", title: "Highest-grossing single concert by any African artist", text: "London Stadium — $6.15M from 58,973 fans.", proof: "/records/tours/revenue" },
      { year: "2025", title: "First African artist to gross over $1M from a single Oceania concert", text: "On the No Sign of Weakness Oceania run (which grossed $3.12M in total).", proof: "/records/tours/revenue" },
      { year: "2025", title: "Highest-grossing tour by an African artist in Oceania", text: "The No Sign of Weakness Oceania run grossed $3.12M from 30,946 tickets across four shows." },
      { year: "2025", title: "First African artist to play four arena-scale shows in a single Oceania tour", text: "The four-date No Sign of Weakness run — also the most tickets (30,946) sold in the region by an African act." },
    ],
  },
];

/** His songs past 100 million Spotify streams, as the "more than 20 songs"
 *  first counts them: the 23 on kworb's 2026/10/06 page, the same 23 since
 *  "Sungba (Remix)" crossed on 16 Sep 2026. Site titles. The entry's split
 *  (solo / lead with a guest / co-lead / featured) is recounted from
 *  songRoles by tests/songRoles.test.ts. */
export const SONGS_PAST_100M = [
  "Location", "Last Last", "Dai Dai", "On the Low", "Own It", "Be Honest", "For My Hand", "Ye", "WGFT", "City Boys",
  "Gbona", "We Pray", "It's Plenty", "Alone", "My Oasis", "Loved by You", "Ginger", "Anybody", "Real Life", "Gum Body",
  "Play Play", "Tested, Approved & Trusted", "Sungba (Remix)",
] as const;

export const firstGroups: FirstGroup[] = draftFirstGroups.map(orderFirsts);

/**
 * A category's anchor id, from its label ("Stadiums & arenas" →
 * "stadiums-arenas"): the desktop section's id, and the phone's with "m-" in
 * front, so the two layouts slug a category one way (Job 4 · J4-10).
 */
export const firstGroupId = (label: string) =>
  label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const allFirsts: First[] = firstGroups.flatMap((g) => g.items);
export const firstsCount = allFirsts.length;
