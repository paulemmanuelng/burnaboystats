// LATEST UPDATES — a running log of real facts about Burna Boy (chart peaks,
// certifications, records, streaming milestones), so a repeat visitor can see
// what's new without spotting the diff themselves. Add a new entry to the TOP
// of the array whenever a real fact changes — and move it to the top even if
// you're only updating an existing figure, so the freshest fact always leads.
//
// This list is Burna Boy news only — never log site/dev changes here (new
// filters, new pages, SEO tweaks, etc.). Nobody visiting this page cares that
// a meta description got shorter.
//
// Every entry must read as news ABOUT BURNA BOY, not as dev/changelog copy —
// state the fact itself, never "logged X, fixed Y, added a missing Z" (that's
// how the fact was produced, not the fact).
//
// CATCH-UP entries (facts that were true before today, logged late) must not
// use the phrases the home board's NEW detector matches — "No. 1s", "tops
// the", "topped the", "enters at No. 1" — next to a country name, or the
// board will badge that country's cell as breaking news. Reserve those
// phrases for genuinely-just-happened chart-toppings.
//
// Vary sentence openers — don't start every entry with "Burna Boy". Lead with
// the number, the song, or the milestone instead. Use past tense for facts
// that were true before today and are only being caught up on now (e.g. a
// career award tally) — reserve present/"just happened" phrasing for things
// that are genuinely new this week (a debut chart peak, a fresh streaming high).

// A dated entry is a SNAPSHOT (owner ruling, 4 Oct 2026): a running total it
// states — the plaque count, the garage's size and value — is the figure of
// its own day, typed, never interpolated from the live data. Interpolated, the
// 23 Sep sweep entry read "250 plaques in all" by 4 Oct, and the 8 Sep and
// 5 Jul garage entries counted a car bought on 23 Sep (debug pass 4 Oct, C-02).
// tests/updatesSnapshots.test.ts refuses a running total in any entry. A
// FIXED figure (a body's threshold) is still imported, so a typo cannot creep
// in beside the register's own number.
import { CERT_PROGRAMS, CERT_THRESHOLDS } from "./certThresholds";

const plSingle = CERT_THRESHOLDS.PL.single!;
const ukSingle = CERT_THRESHOLDS.UK.single!;
const nzSingle = CERT_THRESHOLDS.NZ.single!;
const beSingle = CERT_THRESHOLDS.BE.single!;
const itSingle = CERT_THRESHOLDS.IT.single!;
const esSingle = CERT_THRESHOLDS.ES.single!;
const ptSingle = CERT_THRESHOLDS.PT.single!;
const dkSingle = CERT_THRESHOLDS.DK.single!;
const trSingle = CERT_THRESHOLDS.TR.single!;
const caSingle = CERT_THRESHOLDS.CA.single!;
// ČNS IFPI states its levels in subscription streams, not units: the raw
// figures its rules print (5,000,000 for a Platinový singl).
const czSingle = CERT_THRESHOLDS.CZ.singleRaw!;
// ZPAV states its single levels in złoty of revenue, not units: the raw
// figures its rules print (250,000 zł for a Platynowa Płyta). "zl" for złoty,
// since plSingle above holds the same levels converted to units.
const zlSingle = CERT_THRESHOLDS.PL.singleRawPln!;
// "la": the RIAA's Latin programme (Premios de Oro y Platino), a US award
// scheme priced on its own scale — not a country, and not Latin America.
const laSingle = CERT_PROGRAMS["RIAA Latin"].single;

export type UpdateCategory = "Charts" | "Certifications" | "Streaming" | "Firsts & Records" | "Awards" | "Tours" | "Lifestyle";

export interface Update {
  date: string; // ISO "YYYY-MM-DD"
  category: UpdateCategory;
  text: string;
  href: string;
  /**
   * A headliner for the Saturday digest (lib/digest.ts): the week's entries
   * marked `big` lead the email, the rest follow ranked by category. Mark the
   * one entry per story that a reader who sees nothing else should see — a
   * new record, a new plaque tier, a chart run's milestone — not every tick.
   */
  big?: true;
}

export const updates: Update[] = [
  {
    // RMNZ's own register, read 2 Jan 2027 (RadioScope's single certification
    // search, TablePress table 2052): "J Hus feat. Burna Boy | Play Play | Gold |
    // 2026-12-17", its only Play Play row (certifications.ts, the release row;
    // docs/sweeps/targeted-sweep-2027-01-02.md). Dated the day it was read: the
    // batch was not in the register at the 22 Dec read. A new plaque, so the
    // week's headliner.
    date: "2027-01-02",
    category: "Certifications",
    big: true,
    text: `“Play Play” with J Hus is Gold in New Zealand: RMNZ's register dates the award 17 December 2026, the song's first plaque outside the UK — ${nzSingle.gold!.toLocaleString("en-US")} units.`,
    href: "/certifications",
  },
  {
    // Owner, 31 Dec 2026: "Fix both". Dallas: TouringData's LOVE, DAMINI post
    // of 16 Jun 2023, read from the owner's screenshot (12 Apr 2023, 6,050
    // tickets, $559,332). Space Drift: TouringData's 3/14 total, $3,302,776
    // from 36,255 tickets, the board's three Space Drift rows exactly.
    date: "2026-12-31",
    category: "Tours",
    text: "The Love, Damini Tour now lists its Dallas night (12 Apr 2023, $559,332), and the Space Drift World Tour shows its reported box office: $3,302,776 from 36,255 tickets, 3 of its 14 shows.",
    href: "/records/tours",
  },
  {
    // TouringData's X posts (LOVE, DAMINI), read from the owner's screenshots:
    // its #Update of 20 Dec 2023 reads "$8,107,361 Revenue ($1,158,194 avg.)
    // / 95,476 Tickets Sold (13,639 avg.) / $84.92 Average Price / 7/22
    // Reported Shows", the board's seven rows exactly (tours.ts,
    // tourRevenue.ts). The $11.8M was BusinessDay's sum (16 Feb 2024) of eight
    // concerts over two years. Owner, 31 Dec 2026: "for the tour gross only
    // box office counts".
    date: "2026-12-31",
    category: "Tours",
    text: "A correction to the Love, Damini Tour: TouringData reports $8,107,361 from 95,476 tickets, with 7 of its 22 shows reported — not the $11.8M the page carried, a press total for eight concerts over two years.",
    href: "/records/tours",
  },
  {
    // YouTube's own counters, both videos opened four seconds apart (15:44 UTC).
    date: "2026-12-23",
    category: "Firsts & Records",
    big: true,
    text: "The most-viewed music video ever by a Nigerian artist: “Dai Dai” with Shakira has passed “Calm Down” by Rema and Selena Gomez on YouTube, 1,566,736,555 views to 1,566,311,977.",
    href: "/records/firsts",
  },
  // <research of 23 Dec 2026>
  {
    // Sony Music's own "FIFA World Cup Official Song 2026" plaque, whose 2x
    // PLATINUM column lists South Africa (owner's screenshots, 6-7 Oct 2026;
    // counted by the owner's ruling of 23 Dec 2026: certifications.ts, the
    // release row). No award date is printed, so none is given.
    date: "2026-12-23",
    category: "Certifications",
    big: true,
    text: "“Dai Dai” with Shakira is 2× Platinum in South Africa, on Sony Music's own plaque for the World Cup song: the 21st country to certify it.",
    href: "/certifications",
  },
  {
    // SNEP's Top Singles, week 51 of 2026, read on snepmusique.com on 22 Dec
    // 2026: 62, its first week (charts.ts, the "Hello" row).
    date: "2026-12-23",
    category: "Charts",
    text: "“Hello”, with No Limit, Tiakola and Skread, entered France's Top Singles at No. 62 in week 51 of 2026, its first week there.",
    href: "/music/hello",
  },
  {
    // TurnTable's Official Top 100 Albums, issue of 27 Nov to 3 Dec 2026, read
    // 18 Dec 2026: 16, past its 17 of February 2023 (charts.ts, the album row).
    date: "2026-12-23",
    category: "Charts",
    text: "Six years after its release, “Twice as Tall” has a new best on Nigeria's albums chart: No. 16 in the issue of 3 December 2026, one place above its peak of February 2023.",
    href: "/records/charts",
  },
  // </research of 23 Dec 2026>
  {
    // Pulse Nigeria and Vistanaij, both of 23 Dec 2026 (tours.ts, the
    // `otherShows` row): he wasn't on the night's bill, and the two sang Last
    // Last and Anybody. Dated the night itself, as the festival rows are.
    date: "2026-12-22",
    category: "Tours",
    text: "Davido brought Burna Boy out as a surprise guest at Flytime Fest in Lagos on Tuesday 22 December, and they sang “Last Last” and “Anybody” together.",
    href: "/records/tours/festivals",
  },
  {
    // The night itself. Dated the night it was played, as the 19 Oct entry
    // below is dated the day the lineup was announced; logged 13 Dec 2026,
    // when the row was filed with the festivals headlined. Sources in full
    // over that row in tours.ts `festivals`: the bill on the festival's
    // District page (read 21 Oct, 4 Nov and 13 Dec 2026), "his first
    // appearance in India" from the lineup press of 19 Oct 2026, and the Free
    // Press Journal's report of the night (posted 10:10 pm IST, 12 Dec 2026),
    // which says he "made his much-awaited India debut". That report was the
    // only one of the set itself when this was logged, so the set list and
    // the tribute it describes stay out of this line. "Headlined", never
    // "topped the": the home board's NEW detector reads that phrase beside a
    // country name as a chart No. 1.
    date: "2026-12-12",
    category: "Tours",
    big: true,
    text: "His first show in India: Burna Boy headlined the opening night of Rolling Loud India at Loud Park in Kharghar, Navi Mumbai, on Saturday 12 December.",
    href: "/records/tours/festivals",
  },
  {
    // Spotify's page for the single (open.spotify.com/album/6gYV3JBdpOv1WAT92zGTfw),
    // read in a browser on 12 Dec 2026: "Hello", by No Limit, Tiakola, Burna Boy
    // and Skread, 3:16, dated 11 December 2026, "℗ 2026 NO LIMIT PROD,
    // distributed by Epic Records France" (songs.ts, the "hello" row).
    date: "2026-12-12",
    category: "Streaming",
    text: "New music with Tiakola: “Hello”, a single credited to No Limit, Tiakola, Burna Boy and Skread, came out on 11 December.",
    href: "/music/hello",
  },
  {
    // ChartMasters' Best-Selling Artists of All-Time board, all 733 rows read
    // 12 Dec 2026 (EAS_READING in africasBiggest.ts; docs/sourcing/eas-board-2026-12-12.md).
    date: "2026-12-12",
    category: "Streaming",
    text: "Past 16 million: ChartMasters' all-time board now has Burna Boy on 16,028,000 equivalent album sales to Wizkid's 15,565,000, a gap of 463,000, both counted to 10 December.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-12-09",
    category: "Certifications",
    big: true,
    // FIMI's own register, read 9 Dec 2026 (the search behind
    // fimi.it/top-of-the-music/certificazioni/): "DAI DAI | SHAKIRA & BURNA BOY
    // | platino 1° | Settimana 49 | Anno 2026", above the week-33 "oro" row
    // (certifications.ts, the release row; docs/sweeps/targeted-sweep-2026-12-09.md).
    // The register prints a week, not a day. An upgrade, so his plaque count
    // holds; a new tier for the song's story, so it leads too.
    text: `“Dai Dai” with Shakira is Platinum in Italy: FIMI's register lists the step up from Gold in week 49 of 2026 — ${itSingle.platinum!.toLocaleString("en-US")} units.`,
    href: "/certifications",
  },
  {
    date: "2026-12-09",
    category: "Certifications",
    big: true,
    // RMNZ's own register, read 9 Dec 2026 (RadioScope's single certification
    // search, TablePress table 2052): "Burna Boy | Bank On It | Gold |
    // 2026-12-03", its only Bank On It row (certifications.ts, the release row;
    // docs/sweeps/targeted-sweep-2026-12-09.md). Dated the day it was read: the
    // batch was not in the register at the 18 Nov read. A new plaque, so the
    // week's headliner.
    text: `“Bank On It” is Gold in New Zealand: RMNZ's register dates the award 3 December 2026, the song's first plaque outside Nigeria — ${nzSingle.gold!.toLocaleString("en-US")} units.`,
    href: "/certifications",
  },
  {
    date: "2026-12-09",
    category: "Certifications",
    big: true,
    // Ultratop's 2026 singles award list, the roster it publishes for BRMA,
    // read 9 Dec 2026 in Paul's own browser (its Cloudflare check bars this
    // site's tooling): "Shakira x Burna Boy | Dai dai | 10/08/2026: Goud |
    // 24/11/2026: Platina" (certifications.ts, the release row;
    // docs/sweeps/targeted-sweep-2026-12-09.md). An upgrade, so his plaque count
    // holds; a new tier for the song's story, so it leads too.
    text: `“Dai Dai” with Shakira is Platinum in Belgium: Ultratop's list dates the step up from Gold to 24 November 2026 — ${beSingle.platinum!.toLocaleString("en-US")} units.`,
    href: "/certifications",
  },
  {
    // Billboard's chart story, published 3 Dec 2026 (18:37 UTC) and read
    // 13 Dec 2026 as syndicated on Yahoo Entertainment, Billboard credited as
    // its provider (billboard.com's own page refused the automated browser,
    // HTTP 402): "Bigger" launched at No. 1 on the U.S. Afrobeats Songs chart
    // dated 5 December, on 1.2 million official U.S. streams in the 20–26
    // November tracking week (Luminate), his second leader there after "Last
    // Last", which ruled for eight weeks in July–September 2022. Dated the day
    // Billboard published it; logged 13 Dec, so past tense. A genre chart: a
    // line here, never a row in charts.ts (official charts only).
    date: "2026-12-03",
    category: "Charts",
    text: "A second No. 1 on Billboard's U.S. Afrobeats Songs chart: “Bigger”, his song on Grand Theft Auto VI: The Album, debuted on top of the chart dated 5 December with 1.2 million official U.S. streams in its first week (Luminate). “Last Last” led it for eight weeks in 2022.",
    href: "/music/bigger",
  },
  {
    date: "2026-11-25",
    category: "Certifications",
    // Audiogest's full list of every certification it has issued for Burna
    // Boy, emailed to a fan by its Operations Specialist and relayed by Paul as
    // a screen recording on 25 Nov 2026 (certifications.ts, the release rows;
    // docs/sweeps/targeted-sweep-2026-11-25.md). Two upgrades, both issued 12
    // Jul 2024, so his plaque count holds. Not `big`.
    text: `“Gbona” is Platinum and “Location” with Dave is 2× Platinum in Portugal: Audiogest's own list dates both upgrades from Gold to 12 July 2024.`,
    href: "/certifications",
  },
  {
    date: "2026-11-23",
    category: "Certifications",
    // AFP/Audiogest's emailed reply to a fan, signed by its Operations
    // Specialist and relayed by Paul as a screen recording on 23 Nov 2026: "On
    // the Low: Gold (2 June 2026) - For My Hand: Platinum (12 July 2024) - Last
    // Last: Platinum (2 October 2026)", counted as he ruled on 21 Nov 2026 for
    // Audiogest's emailed answers (certifications.ts, the release rows;
    // docs/sweeps/targeted-sweep-2026-11-23.md). Two new plaques. Not `big`.
    // Corrected 25 Nov 2026: Audiogest's full list prints "On the Low"'s issue
    // date as 02/06/2021, not the reply's 2 June 2026
    // (docs/sweeps/targeted-sweep-2026-11-25.md).
    text: `“On the Low” is Gold and “For My Hand” with Ed Sheeran is Platinum in Portugal: Audiogest dates them 2 June 2021 and 12 July 2024 — ${ptSingle.gold!.toLocaleString("en-US")} and ${ptSingle.platinum!.toLocaleString("en-US")} units at its current levels.`,
    href: "/certifications",
  },
  {
    date: "2026-11-21",
    category: "Certifications",
    // AFP/Audiogest's own card of October's Platinum awards, slide 9 of 13 of
    // its post of 21 Nov 2026 on Instagram (and Facebook): "1ª PLATINA | Last
    // Last | Burna Boy | Warner Music", read by Paul by hand from his
    // screenshots (certifications.ts, the release row;
    // docs/sweeps/targeted-sweep-2026-11-21.md). Dated the day it was read; the
    // card prints no day of award. Not `big`: the 21 Nov digest keeps its two
    // headliners.
    text: `“Last Last” is Platinum in Portugal: Audiogest's card of October's Platinum awards, posted 21 November, lists it at Platina — ${ptSingle.platinum!.toLocaleString("en-US")} units at its current levels.`,
    href: "/certifications",
  },
  {
    date: "2026-11-20",
    category: "Certifications",
    // Music Canada's own register, read 20 Nov 2026
    // (musiccanada.com/gold-platinum/?_gp_search=wizkid): "November 20, 2026 |
    // Platinum Single | Wizkid, Burna Boy | Ginger", up from the Gold of
    // 13 Dec 2022 (certifications.ts, the release row;
    // docs/sweeps/targeted-sweep-2026-11-20.md). An upgrade, not a new plaque,
    // so not `big`: the band keeps the 19 Nov GTA line (Paul, 19 Nov 2026) and
    // the 21 Nov digest keeps its two headliners.
    text: `“Ginger” with Wizkid is Platinum in Canada: Music Canada's register dates the award 20 November 2026, up from Gold in December 2022 — ${caSingle.platinum!.toLocaleString("en-US")} units.`,
    href: "/certifications",
  },
  {
    date: "2026-11-19",
    category: "Lifestyle",
    // big: Paul, 19 Nov 2026 ("switch to gta news"): the band under the nav
    // shows the newest big entry of the week (lib/bandHeadline.ts), so this
    // takes it from the 18 Nov NZ Gold. The Saturday digest of 21 Nov is
    // unchanged: big entries sort by CATEGORY_RANK (Lifestyle last), so its
    // two full-print headliners stay the NZ Gold and the Grammy nomination.
    big: true,
    // Spotify's page for Grand Theft Auto VI: The Album, by the artist "Grand
    // Theft Auto VI" (open.spotify.com/album/5BYKG4MHfySZthe2W6r7n4), read in
    // a browser on 19 Nov 2026, by hand: its robots.txt bars every bot. The
    // tracklist preview lists "Bigger", Burna Boy, 2:49, at No. 13; the page
    // says "Releases on 20 November 2026"; the artist bio, "34 original
    // tracks" (songs.ts, the "bigger" row). The
    // station goes unnamed because tests/gta6AfrobankFm.test.tsx holds
    // AfroBank FM to its one dated entry, 8 Oct, the line this points back to.
    text: "Burna Boy has a song on the Grand Theft Auto VI album: “Bigger” is track 13 of 34 on Grand Theft Auto VI: The Album, out on 20 November. He also co-hosts one of the game's radio stations.",
    href: "/music/bigger",
  },
  {
    date: "2026-11-18",
    category: "Certifications",
    big: true,
    // RMNZ's own register, read 18 Nov 2026 (RadioScope's single certification
    // search, TablePress table 2052): "Shakira And Burna Boy | Dai Dai | Gold |
    // 2026-10-22", its only Dai Dai row (certifications.ts, the release row;
    // docs/sweeps/targeted-sweep-2026-11-18.md). Dated the day it was read: the
    // batch was not in the register at the 11 Nov read. A new plaque in a
    // twentieth country, so one of the week's two headliners in the Saturday
    // digest of 21 Nov, with the Grammy nomination below.
    text: `“Dai Dai” with Shakira is Gold in New Zealand: RMNZ's register dates the award 22 October 2026, a twentieth country for the song — ${nzSingle.gold!.toLocaleString("en-US")} units.`,
    href: "/certifications",
  },
  {
    date: "2026-11-16",
    category: "Awards",
    big: true,
    // The Recording Academy's own artist page (grammy.com/artists/burna-boy/
    // 251682), read 18 Nov 2026: "69th Annual Grammy Awards | Best Global Music
    // Performance | - Nominee | Dai Dai. | Shakira, Burna Boy", and "Wins 1 |
    // Nominations 14" (awards.ts, Grammy Awards, and pendingResults for the
    // date and place, from grammy.com's own announcement). Dated the day the
    // nominations were announced, as the Kids' Choice and LOS40 lines are. The
    // week's other headliner in the digest of 21 Nov.
    text: "A 14th Grammy nomination: “Dai Dai” with Shakira is up for Best Global Music Performance at the 69th Grammy Awards, announced 16 November. The show airs live from Crypto.com Arena in Los Angeles on 7 February 2027.",
    href: "/records/awards",
  },
  {
    date: "2026-11-13",
    category: "Tours",
    big: true,
    // TouringData's X posts of 13 Nov 2026 (NO SIGN OF WEAKNESS), read from the
    // owner's screenshot: "$5.96M Revenue (North America) / 70,355 (60.07%)
    // Tickets Sold / 13/13 Reported Shows" and "$9,086,866 Revenue / 101,301
    // Tickets Sold / 17/21 Reported Shows" (tours.ts, tourRevenue.ts). One of
    // the week's two headliners in the Saturday digest.
    text: "No Sign of Weakness in North America: TouringData reports $5.96M from 70,355 tickets across 13 reported shows, taking the tour to $9,086,866 from 101,301 tickets, with 17 of 21 shows reported.",
    href: "/records/tours",
  },
  {
    date: "2026-11-13",
    category: "Certifications",
    big: true,
    // The BPI register's own award card, read by Paul by hand on 13 Nov 2026:
    // "BURNA BOY | SEKKLE DOWN | Single | ATLANTIC | Latest Certification
    // 13.11.2026 | Released 11.12.2017 | Award Silver" (certifications.ts, the
    // release row). A new plaque, so the week's second headliner.
    text: `“Sekkle Down” with J Hus is Silver in the UK: the BPI's register dates the award 13 November 2026, the first plaque for the 2017 single from Outside — ${ukSingle.silver!.toLocaleString("en-US")} units.`,
    href: "/certifications",
  },
  {
    date: "2026-11-04",
    category: "Certifications",
    big: true,
    // AFP/Audiogest's weekly TOP, Semana 44 de 2026 (posted 4 Nov): "3PL Dai Dai
    // Shakira & Burna Boy" in the Top 200 Singles and Streams (certifications.ts,
    // the release row). 19 plaques: the release row's count on that day.
    text: `“Dai Dai” is 3× Platinum in Portugal: AFP's week-44 chart marks it triple platinum, up from 2× Platinum — ${(3 * ptSingle.platinum!).toLocaleString("en-US")} units at its current levels. An upgrade, so the song stays on 19 plaques.`,
    href: "/certifications",
  },
  {
    date: "2026-11-04",
    category: "Streaming",
    // kworb's Burna Boy albums page (kworb.net/spotify/artist/
    // 3wcj11K77LjEY1PkEazffa_albums.html), the source the site quotes for album
    // totals (firsts.ts, the four-albums-past-500M first): "Love, Damini
    // 1,762,815,518 · African Giant 1,425,213,509 · I Told Them... 900,025,302 ·
    // Outside 513,742,850", read 4 Nov 2026
    // (docs/sourcing/FIRSTS-PROOF-2026-11-04.md). The read before it in git is
    // 878,210,010, on 16 Sep 2026 (docs/audits/freshness-2026-09/
    // audit-batch1-raw.json), and the page's own date stamp was not recorded
    // for the 4 Nov read, so the crossing day is not in evidence: dated by the
    // first reading that shows it, and worded "by". Those four are the albums
    // past 500 million, so this is the third past 900 million. A snapshot of
    // that day, typed. Logged 18 Nov; not big.
    text: "A third album past 900 million: “I Told Them…” was past 900 million Spotify streams by 4 November — 900,025,302 on kworb's count that day — joining “Love, Damini” (1.76 billion) and “African Giant” (1.43 billion).",
    href: "/music/albums/i-told-them",
  },
  {
    date: "2026-10-29",
    category: "Tours",
    big: true,
    // Played Thursday 29 Oct 2026 (tours.ts, concerts: "Burna Boy: Apple Music
    // Live", filed 4 Nov 2026). Read that day: Apple Music's own Music Videos
    // page opens with "EXCLUSIVE PERFORMANCE — Watch Burna Boy bringing his
    // giant hits to London's Apple Music Hall.", the stream the venue's page
    // links as "Watch live"; DICE's event reads off-sale at doors, not
    // cancelled. 600 capacity and livestreamed (apple.com/newsroom, 21 Sep
    // 2026), the eight-show opening run (applemusichall.com, 25 Sep), sold out
    // the day it went on sale (DICE, read 22 Oct). No "first": the lead's
    // "first African artist to perform live at the Apple Music Hall" is not
    // established, and tests/upcomingShows.test.ts holds every feed line on the
    // venue to the opening-run sentence below. The week's newest headliner, so
    // it leads the band.
    text: "A sold-out night at Apple Music Hall: Burna Boy played Apple's 600-capacity London venue on 29 October, livestreamed worldwide on Apple Music. He was the only African artist among the eight shows announced for its opening run.",
    href: "/records/tours",
  },
  {
    date: "2026-10-28",
    category: "Streaming",
    // The board's own 2026 ledger (scripts/watched-metrics.json, the
    // streams-2026 group): the stats bot's run of 29 Oct 2026, 13:14 UTC
    // (e170ef23), rolled all five checkpoints to 28 Oct — Burna Boy
    // 2,106,206,601, Wizkid 2,056,832,681, Tems 2,029,992,683, printed 2.106B,
    // 2.057B and 2.030B on /records/africas-biggest as of 28 Oct. Through 27 Oct
    // he stood on 2,099,347,107, so 2.1 billion fell on the 28th; dated by the
    // reading that first shows it, as the 12 Oct line was. A snapshot: typed,
    // not derived. Not big, as the 1.9 billion line of 28 Sep was not.
    text: "Past 2.1 billion Spotify streams in 2026: Burna Boy's catalogue reached 2,106,206,601 for the year through 28 October, still the most-streamed African artist of 2026, ahead of Wizkid (2,056,832,681) and Tems (2,029,992,683).",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-10-26",
    category: "Lifestyle",
    big: true,
    // Peace and Sport's own page, 26 Oct 2026, 21:53 UTC (peace-sport.org/news/
    // 2026-socrates-award-bukayo-saka-a-champion-on-the-pitch-and-a-role-model-
    // for-an-entire-generation/; robots: "User-agent: * / Disallow:"), the body
    // that set up the award with the L'Équipe Group in 2022: "At the 70th
    // Ballon d'Or™ ceremony, Bukayo Saka was named the winner of the 2026
    // Sócrates Award", for "his humanitarian work on behalf of children in
    // Nigeria"; "When the award was presented by the international artist
    // Burna Boy". Arsenal's own pages the same evening (arsenal.com/news/
    // bukayo-saka-wins-socrates-award-asLDv9B0SYpF, …/our-2026-ballon-dor-
    // results-in-full-aM34k3e4zgpu): "London hosted the 70th edition", "the
    // London Palladium ceremony". Press called him the first Nigerian artist to
    // present at the Ballon d'Or; neither page says so, so no "first"
    // (francefootball.fr bars its news pages to every robot). No record page
    // holds a presenter's role, so it links to the career timeline, as the
    // AfroBank FM line does.
    text: "On stage at the Ballon d'Or: Burna Boy presented the 2026 Sócrates Award to Bukayo Saka at the 70th ceremony, held at the London Palladium on 26 October, honouring Saka's humanitarian work for children in Nigeria.",
    href: "/timeline",
  },
  {
    date: "2026-10-26",
    category: "Streaming",
    // The stats bot's reading of the video's own page (scripts/watched-
    // metrics.json, dai-dai-video-views; youtube.com/watch?v=fcnDmrtj6Sk): its
    // run of 26 Oct 2026, 13:22 UTC (6916387a), read 1,304,803,946, the first
    // past 1.3 billion; the run before, 25 Oct 04:58 UTC, read 1,298,508,436.
    // /dai-dai's DAI_DAI_VIDEO_VIEWS went from "1.29B" to "1.30B" in that run.
    // A snapshot: typed. Not big, as the billion line of 6 Sep was not.
    text: "1.3 billion views for the “Dai Dai” video: YouTube's count for the official clip read 1,304,803,946 on 26 October.",
    href: "/dai-dai",
  },
  {
    date: "2026-10-25",
    category: "Tours",
    big: true,
    // Played Sunday 25 Oct 2026 (liveMoments.ts, "NFL Paris Game halftime
    // show", filed 4 Nov 2026). Read that day: the New Orleans Saints' own
    // gallery for the game, "the entertainment photos from the New Orleans
    // Saints game against the Pittsburgh Steelers for Week 7 of the 2026 NFL
    // season on Oct. 25, 2026 at the Stade de France featuring Burna Boy". The
    // "first" is the NFL's own, in its announcement (nfl.com/news/burna-boy-
    // headline-halftime-show-2026-nfl-paris-game-oct-25, re-read 4 Nov 2026):
    // "will be the first regular-season NFL game played in France". The guests
    // press reported on stage are on neither page, so none is named.
    text: "Halftime at the Stade de France: Burna Boy headlined the show at the NFL's Paris Game on 25 October, Pittsburgh Steelers v New Orleans Saints, the first regular-season NFL game played in France.",
    href: "/records/tours",
  },
  {
    date: "2026-10-23",
    category: "Awards",
    big: true,
    // NRJ's own palmarès (nrj.fr/music-awards/palmares) and winners article
    // (…-71367252, 24/10/2026 00:20): "Collab' Internationale : Shakira & Burna
    // Boy "Dai Dai"", "ce vendredi 23 octobre, en direct du Palais des
    // Festivals de Cannes" (awards.ts, NRJ Music Awards). Dated the ceremony.
    text: "Collab' Internationale at the 2026 NRJ Music Awards: “Dai Dai” with Shakira won the category over David Guetta & Jennifer Lopez, Hugel & Solto, Justė / Jaxstyle / Jon, Martin Garrix & Ed Sheeran and Tame Impala & Jennie in Cannes on 23 October.",
    href: "/records/awards",
  },
  {
    date: "2026-10-22",
    category: "Awards",
    big: true,
    // Billboard's own winners page, "Crossover Artist of the Year / Bruno Mars
    // / WINNER: Burna Boy / DJ Snake / Shenseea / Steve Aoki" (Paul's hand
    // read, 23 Oct 2026), with Telemundo's winners page (telemundo.com/shows/
    // premios-billboard/ganadores-de-los-premios-billboard-de-la-musica-latina-
    // 2026-rcna605155): "Miami, FL — 22 de octubre de 2026"; the finalists
    // page: winners "según lo determinan las reconocidas listas semanales de
    // Billboard" (awards.ts, Billboard Latin Music Awards). Dated the ceremony.
    // Sits above the ZPAV line; it led the feed and the home band until the
    // NRJ line of 23 Oct (the weekly email ranks Certifications first, so it
    // prints below them there).
    text: "Crossover Artist of the Year at the 2026 Billboard Latin Music Awards: Burna Boy won the category over Bruno Mars, DJ Snake, Shenseea and Steve Aoki in Miami on 22 October. Billboard's own charts decide the award.",
    href: "/records/awards",
  },
  {
    date: "2026-10-22",
    category: "Certifications",
    big: true,
    // ZPAV's own award register, read 22 Oct 2026 (POST olis.pl/api/search,
    // platynowe płyty): "Shakira, Burna Boy | Dai Dai | Sony Music
    // Entertainment | singiel", date_1 2026-10-21, the 1× step; the public
    // list prints "data przyznania 21.10.2026" (certifications.ts, the release
    // row; docs/sweeps/targeted-sweep-2026-10-22.md). Dated the day the row
    // appeared on olis.pl, as the Polish Gold's entry took its posting day. An
    // upgrade, so the plaque count holds and no total is stated.
    text: `“Dai Dai” is Platinum in Poland: ZPAV's own register lists Shakira & Burna Boy's single on its platynowe płyty list of 21 October, the tier for ${zlSingle.platinum!.toLocaleString("en-US")} zł in revenue, upgrading the Gold it carried since August.`,
    href: "/dai-dai",
  },
  {
    date: "2026-10-22",
    category: "Awards",
    // los40.com/los40_music_awards/2026/nominados/, LOS40's own full list:
    // "SHAKIRA Y BURNA BOY / DAI DAI" under "Mejor canción latina" (Global
    // Latina), one of six; its Global Latina article of 22 Oct 2026: the gala
    // "el próximo 20 de noviembre en el Palau Sant Jordi de Barcelona"
    // (awards.ts, pendingResults). Announced 22 Oct 2026.
    text: "Up for a LOS40 Music Award: “Dai Dai” with Shakira is one of six nominees for Mejor Canción Latina on LOS40's own 2026 list. The gala is in Barcelona on 20 November.",
    href: "/records/awards",
  },
  {
    date: "2026-10-21",
    category: "Certifications",
    big: true,
    // ČNS IFPI's own CZ Singles Digital Top 100, week 42/2026, read 21 Oct 2026
    // (ifpicr.cz/hitparada/30): No. 29, "Dai Dai | SHAKIRA & BURNA BOY - SONY
    // MUSIC | Platinový singl"; week 41 printed "Zlatý singl" (certifications.ts,
    // the release row; docs/sweeps/targeted-sweep-2026-10-21.md). The chart
    // prints no award date, so the entry takes the day of the read. An upgrade,
    // so the plaque count holds and no total is stated.
    text: `“Dai Dai” is Platinum in the Czech Republic: ČNS IFPI's own singles chart now prints “Platinový singl” on Shakira & Burna Boy's row, the tier for ${czSingle.platinum!.toLocaleString("en-US")} subscription streams, upgrading the Gold it carried since August.`,
    href: "/dai-dai",
  },
  {
    date: "2026-10-21",
    category: "Streaming",
    // Spotify's own table, the Daily Top Songs Global chart dated 19 Oct 2026
    // (charts.spotify.com, read 21 Oct): No. 50, Streak 151, Total days on chart
    // 152. The streak read 146 on the 14 Oct chart and the song was on every
    // chart between (kworb's history: 38, 42, 26, 36, 50), so the 150th
    // straight day was the chart of 18 October. A snapshot: typed, not derived.
    // docs/sourcing/DAI-DAI-READINGS-2026-10-21.md.
    text: "150 straight days on Spotify's global chart: “Dai Dai” reached the mark on the Daily Top Songs Global chart dated 18 October, and stands on 151 through 19 October, at No. 50. It has not left the chart since 22 May.",
    href: "/dai-dai",
  },
  {
    date: "2026-10-19",
    category: "Tours",
    big: true,
    // Dated the day the lineup was announced (Hollywood Reporter India, Time
    // Out India and TicketNews, all 19 Oct 2026); logged 21 Oct. The bill is
    // the festival's poster on its District ticket page, read 21 Oct: SATURDAY,
    // 12 DECEMBER, BURNA BOY · METRO BOOMIN first and largest; SUNDAY, KARAN
    // AUJLA · SKEPTA. Sources in full over the row in tours.ts `festivals`,
    // where it was filed once played (13 Dec 2026). A snapshot of 19 Oct, so
    // it stays as written, link included (the link is part of its feed id):
    // Skepta withdrew on 11 Nov 2026 and Gunna headed the Sunday with Karan
    // Aujla, as the row's note now says; the night has its own entry above.
    text: "Burna Boy will headline Rolling Loud India in Mumbai on Saturday 12 December: top of the opening day's bill with Metro Boomin; Karan Aujla and Skepta head the Sunday. It will be his first show in India.",
    href: "/records/tours",
  },
  {
    date: "2026-10-14",
    category: "Streaming",
    big: true,
    // ChartMasters' own post on X, 14 Oct 2026 08:41 (x.com/chartmastersorg/
    // status/2110274826229461502), read off Paul's screenshot: "Confirmed: Burna
    // Boy becomes the first Afrobeats artist to pass 2 billion streams across
    // all credits in 2026 today." The board agrees: re-anchored the same day on
    // ChartMasters' public artist pages, all five on one read
    // (docs/sourcing/chartmasters/reads/2026-10-14.json), Burna Boy's 2026 is
    // 2,003,483,056 through 12 Oct (kworb's 13 Oct page), printed 2.003B; the
    // kworb-daily ledger it replaced had 2,003,033,441 for the same day.
    // "First African artist": the board's 2025 row, his 1,986,007,572, is the
    // biggest year by an African artist on Spotify before 2026, and no other
    // was past two billion in 2026 on 14 Oct (Wizkid 1.968B).
    text: "Two billion Spotify streams in 2026, the first African artist to reach the mark in a calendar year, as ChartMasters confirmed on 14 October. His own 2025 record of 1,986,007,572 is already behind him, with 11 weeks of the year still to go.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-10-14",
    category: "Charts",
    // Talk of the Charts' "Biggest Global Hitmakers" (@talkofthecharts on X,
    // 14 Oct 2026, read off Paul's screenshot; top ten Olivia Rodrigo … Bruno
    // Mars). Ranked from its table at talkofthecharts.org/global-hitmakers-2020s
    // (no robots.txt; fetched 14 Oct with the site's own UA): "Official Global
    // singles chart data from December 20, 2019 to October 8, 2026 using a raw,
    // unweighted inverse points system". By the 2026 column Burna Boy is 23rd on
    // 3.5k points (top hit "Dai Dai"), between JENNIE (4.0k) and ADELA (2.9k);
    // the next African artist is Tyla, 50th on 0.6k. Shakira is 19th, also on
    // "Dai Dai". A third party's points table, not an official chart, so it is
    // credited by name and kept off the record pages (Paul: "just on updates").
    text: "The highest-ranked African artist on Talk of the Charts' list of 2026's biggest global hitmakers so far, at No. 23, with “Dai Dai” his top hit. The list scores the official Global singles charts through 8 October.",
    href: "/records/charts",
  },
  {
    date: "2026-10-12",
    category: "Streaming",
    big: true,
    // The board's own 2026 ledger (scripts/watched-metrics.json,
    // streams-2026-burna): checkpoint 1,996,343,307 through 12 Oct 2026, the
    // value /records/africas-biggest prints as 1.996B. 1.982B through 10 Oct,
    // so the 2025 mark fell on the 11th or 12th; dated by the reading that
    // first shows it. The 2025 row is the record the board names: "the biggest
    // streaming year by an African artist on Spotify before 2026".
    text: "His biggest Spotify year yet: 1,996,343,307 streams in 2026 through 12 October, past his own 2025 record of 1,986,007,572, the biggest year any African artist had had on Spotify. Nearly three months of the year are still to go.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-10-11",
    category: "Streaming",
    // Each count read at the artist's own Spotify page (About panel) on 11 Oct
    // 2026 — spotify.ts, spotifyFollowersRead. A fan post the same week quoted
    // ChartMasters' slightly older counts; these are Spotify's own.
    text: "18,121,851 Spotify followers, the most of any African artist and 5.08 million clear of Wizkid (13.04M), with Davido (12.18M), Rema (12.11M) and Asake (11.02M) next. Every count read at Spotify itself on 11 October.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-10-10",
    category: "Awards",
    // The Headies' own release, posted 10 Oct 2026 at theheadies.com/18th-
    // headies-toronto-finale-april-2027/ (re-read 4 Nov 2026; robots:
    // "User-agent: * / Disallow:"), dated "LAGOS, NIGERIA (October 8, 2026)":
    // "The Headies has announced plans to expand the programme for its 18th
    // edition across Nigeria and Canada, with its Toronto finale rescheduled to
    // April 10 and 11, 2027". awards.ts pendingResults carries the move (date
    // 2027-04-11, rescheduledFrom 2026-10-25), and his four 2026 nominations
    // stay pending. Dated the day the body published it; logged 4 Nov. No
    // result exists, so the line reports none.
    text: "The 18th Headies moved to April: the body rescheduled its Toronto finale from 25 October to 10–11 April 2027, so Burna Boy's four nominations will be decided then.",
    href: "/records/awards",
  },
  {
    date: "2026-10-09",
    category: "Awards",
    // forbesafrica.com/icons/2026, Forbes Africa's own page: 15 Icons for its
    // 15th anniversary, Burna Boy among them (awards.ts, honours). The
    // October–November 2026 issue went on sale in its shop on 9 Oct 2026.
    text: "Named one of Forbes Africa's 15 Icons in its 15th-anniversary issue, alongside Aliko Dangote, Ngozi Okonjo-Iweala, Angélique Kidjo and Trevor Noah.",
    href: "/records/awards",
  },
  {
    date: "2026-10-08",
    category: "Awards",
    // nickkcapress.com, Nickelodeon's own KCA press site: "Dai Dai" – Shakira,
    // Burna Boy, one of eight under FAVORITE MUSIC COLLABORATION; the show is
    // "LIVE ON SATURDAY, NOV. 14" from Television City (awards.ts,
    // pendingResults). Announced 8 Oct 2026, the day voting opened.
    text: "Up for a Kids' Choice Award: “Dai Dai” with Shakira is one of eight nominees for Favorite Music Collaboration on Nickelodeon's own 2026 list. The show airs live from Los Angeles on 14 November.",
    href: "/records/awards",
  },
  {
    date: "2026-10-08",
    category: "Charts",
    // Offizielle Deutsche Charts' own news of 8 Oct 2026 (offiziellecharts.de
    // /news/1708, read in the Wayback capture of that day; the live site answers
    // 403): GfK Entertainment's "Sonderauswertung … Juli bis September" — "'Dai
    // Dai' war auch der erfolgreichste Hit des dritten Quartals 2026" — and its
    // 13 No. 1 weeks are "die am längsten am Stück an der Spitze … platzierte
    // Single seit neun Jahren", after "Despacito" held No. 1 "17-mal
    // hintereinander" in 2017. The 13 is charts.ts's weeksAtPeak for the DE row,
    // final since GfK's release of 2 Oct; tests/leads1010Germany.test.ts holds
    // the two together. The article's "in a few days" 100 million German
    // streams is a forecast and is not logged.
    text: "Germany's No. 1 single of the third quarter: “Dai Dai” led GfK Entertainment's July–September 2026 count, and its 13 straight weeks at No. 1 are the longest unbroken run there since “Despacito” held 17 in 2017.",
    href: "/dai-dai",
  },
  {
    date: "2026-10-08",
    category: "Lifestyle",
    big: true,
    // Rockstar Games' Newswire, 8 Oct 2026, "The Music of Grand Theft Auto VI:
    // In-Game Radio Stations" (rockstargames.com/newswire/article/o3982oa93a23k4),
    // and the game's music page (rockstargames.com/VI/music/afrobank): the
    // station is "AfroBank FM", its host line "Hosted by Burna and Palmsy", its
    // card "Amapiano, African classics, 3-step, and more". Rockstar uses on-air
    // names for every host; Rolling Stone (8 Oct) names the pair as Burna Boy
    // and DJ Palms Trax. Release, rockstargames.com/VI: "November 19, 2026".
    // No "first": Femi Kuti (Nigerian) hosted IF99 in GTA IV, 2008 (Rockstar's
    // GTA IV music credits). tests/gta6AfrobankFm.test.tsx pins this line.
    text: "Burna Boy will co-host a radio station in Grand Theft Auto VI: Rockstar Games announced AfroBank FM on 8 October, “hosted by Burna and Palmsy” — him and DJ Palms Trax — with amapiano, African classics and 3-step. The game is due on 19 November.",
    href: "/timeline",
  },
  {
    date: "2026-10-08",
    category: "Streaming",
    // ChartMasters' Best-Selling Artists of All-Time board, all 1,014 rows read
    // 8 Oct 2026 (EAS_READING in africasBiggest.ts): 15,414,000 to 15,060,000,
    // both streams stamped 6 Oct. Typed, as a dated log line;
    // tests/easBoard1008.test.tsx holds it to that reading.
    text: "Still the best-selling African artist of all time: ChartMasters has Burna Boy on 15.41 million equivalent album sales to Wizkid's 15.06M, a 354,000 lead, both counted to 6 October.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-10-08",
    category: "Streaming",
    big: true,
    // Spotify's own track page (0kosUz0jePvjiz4ctmR6wL), read 8 Oct 2026 about
    // 04:15 UTC; kworb's page was still dated 6 Oct at 499,449,618. The 500M
    // board's count that day (african500m.ts, the roster's dated reading):
    // Burna Boy 3, then Rema, Tems, Tyla, CKay, Ayra Starr and Moliy on 2 —
    // tests/african500m.test.tsx holds this entry to that board.
    text: "“Dai Dai” passes 500 million Spotify plays: 501,627,594 on Spotify's own count on 8 October. It is Burna Boy's third song past the mark, after Dave's “Location” and “Last Last” — the most of any African artist.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-10-07",
    category: "Certifications",
    big: true,
    // RIAA's own database, read 7 Oct 2026: award 454813, "SHAKIRA & BURNA BOY |
    // DAI DAI | SONY LATIN | SINGLE | October 6, 2026", badge "LA level 19"; its
    // timeline prints "19X PLATINO" (certifications.ts, the release row). A US
    // award from the RIAA's Latin programme, an upgrade from the 6× of 24 Sep, so
    // the plaque count holds and no total is stated.
    text: `“Dai Dai” is 19× Platino in the US: the RIAA's own database lists Shakira & Burna Boy's World Cup anthem at 19X Platino in its Latin programme, certified 6 October — ${(19 * laSingle.platinum!).toLocaleString("en-US")} units at the programme's levels, up from 6×.`,
    href: "/dai-dai",
  },
  {
    date: "2026-10-07",
    category: "Certifications",
    big: true,
    // Label-issued, on the owner's ruling of 7 Oct 2026 (certifications.ts, the
    // release row): Turkey has no certification register, and Sony Music
    // Türkiye's own graphic says "certified DIAMOND SINGLE for 75,000 units sold
    // in Türkiye"; Sony Music's "FIFA World Cup Official Song 2026" plaque lists
    // Turkey under Diamond and Colombia under Platinum (the Gold was Sony Music
    // Colombia's). Labels issue Turkey's plaques, not Sony Music Türkiye alone
    // (Tyla's Turkish plaque is Epic Records'), so the line names it as this
    // plaque's issuer only. The ordinals are this day's count, guarded in
    // tests/daiDaiTurkeyDiamond.test.ts.
    text: `“Dai Dai” is Diamond in Turkey, which has no register, so labels issue its plaques: Sony Music Türkiye certifies it at ${trSingle.diamond!.toLocaleString("en-US")} units, and Sony Music's own plaque lifts Colombia to Platinum. A nineteenth country for the song, and Burna Boy's 251st plaque.`,
    href: "/dai-dai",
  },
  {
    date: "2026-10-07",
    category: "Streaming",
    // A total, not a run: his 400th day on the chart dated 4 Oct 2026, two days
    // before the 402 the board reads (SPOTIFY_TOP_ARTISTS_DAILY in
    // africasBiggest.ts). Typed, as a snapshot; tests/spotifyTopArtistsDays.test.ts
    // reconciles it, and the 16/17 Aug entries, with that reading.
    text: "400 days in all on Spotify's Global Daily Top Artists chart: Burna Boy reached the mark on the chart dated 4 October, the most of any African artist since the chart's archive began in October 2021. Rema is next on 328.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-10-04",
    category: "Certifications",
    big: true,
    // Hitlisten, IFPI Danmark's own Track Top-40, "Uge 38 - 2026": "SHAKIRA &
    // BURNA BOY | DAI DAI | SONY MUSIC | GULD" at No. 32; week 37 has no badge.
    // The register then ran only to 22.09.2026; it listed the row, dated
    // 29.09.2026, when read on 15 Oct 2026 (certifications.ts, the release row).
    // The ordinals are this day's count, guarded in tests/daiDaiDenmarkGold.
    text: `“Dai Dai” is Gold in Denmark: Hitlisten, IFPI Danmark's own chart, lists Shakira & Burna Boy's single at Guld in week 38 of 2026 — ${dkSingle.gold!.toLocaleString("en-US")} units. An eighteenth country for the song, and Burna Boy's 250th plaque.`,
    href: "/dai-dai",
  },
  {
    date: "2026-10-04",
    category: "Charts",
    // daiDai.ts DAI_DAI_SPOTIFY_TOP10_DAYS / BODY_READ: the 3 Oct chart, read off
    // Spotify Charts' own table in the screenshot Paul sent of @WITTIEWIZ's post
    // (No. 10, Prev 25, Streak 135, 2,652,451); kworb's global_daily_totals T10 85
    // is the check. The African record counts feature credits too, by the
    // artist's nationality, and is judged on Spotify's own chart, which starts on
    // 1 Jan 2017 (the owner's 24 Sep 2026 ruling on Spotify Global firsts). The
    // runners-up on kworb's T10 column: Rema's "Calm Down" 22, Dave & Tems'
    // "Raindance" 22, CKay's "love nwantiti" 6, Tyla's "CHANEL" 6. "One Dance"
    // (Wizkid featured) reads 187 there, almost all of it its 2016 run, before
    // Spotify's own chart begins.
    text: "Back inside Spotify’s global Top 10: “Dai Dai” rose 15 places to No. 10 on the chart dated 3 October with 2,652,451 streams — its 85th day in the Top 10 and a 135th straight day on the chart. No African song has spent longer in the global Top 10.",
    href: "/dai-dai",
  },
  {
    date: "2026-10-03",
    category: "Streaming",
    // @WITTIEWIZ's monthly tally, posted 2 Oct 2026 (September 1-30, Spotify).
    // The same account's career totals for 30 Sep match ChartMasters' Playcounts
    // Tool to the unit (Burna 11,117,228,942, read on Paul's account the same
    // day), so the month is ChartMasters-based; the site does not read the
    // 31 Aug total itself (the tool serves the last 15 days only).
    text: "224,512,885 Spotify streams in September 2026 made Burna Boy the most-streamed African artist of the month, ahead of Wizkid (183.1M) and Asake (171.0M), by @WITTIEWIZ's ChartMasters-based count.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-10-02",
    category: "Charts",
    big: true,
    // charts.ts "Dai Dai" DE/AT/CH rows, re-read in the 2 Oct 2026 charts sweep
    // (docs/sweeps/charts-sweep-2026-10-02.md): GfK's own releases of 25 Sep
    // ("zum 13. Mal"); the 2 Oct release (No. 2) was read by one verifier only, so it is a hand check, not a claim;
    // austriancharts.at 25.09.2026; swisscharts.com 27.09.2026.
    text: "Thirteen straight weeks at No. 1 in Germany for “Dai Dai”, to GfK's chart of 25 September, while Austria's Ö3 Top 40 of the same date gave it a 14th week at No. 1 and the Schweizer Hitparade of 27 September a 16th.",
    href: "/dai-dai",
  },
  {
    date: "2026-10-02",
    category: "Charts",
    // The featureCharts rows added in the 2 Oct 2026 charts sweep, each read at
    // the OCC's weekly issue; the CH/SE/DK/NO/LT/CZ/SK rows beside them.
    text: "Six more UK Top 100 hits on the record: “Play Play” with J Hus (No. 11), “Masculine” (24), “She's Not Anyone” (30), “Siberia” (35), “Cloak & Dagger” (47) and “Good Time” (88), each read at the Official Charts Company, alongside Swiss, Nordic and Baltic peaks back to 2019.",
    href: "/records/charts",
  },
  {
    date: "2026-10-02",
    category: "Streaming",
    // The 2 Oct 2026 reading in app/data/spotify.ts (each artist's own Spotify
    // page, About panel). Typed because this is a dated log line; the guard in
    // tests/followersDerived.test.ts holds it to that day's reading.
    text: "18,016,193 Spotify followers: past 18 million, the most of any African artist and 5.07 million clear of Wizkid (12.94M), with Davido (12.09M), Rema (12.02M) and Asake (10.90M) next. Every count read at Spotify itself on 2 October.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-09-30",
    category: "Certifications",
    // AFP/Audiogest's own award card: "Alone / Burna Boy / Universal", gold disc
    // (certifications.ts, the release row).
    text: `“Alone” is Gold in Portugal: AFP's own award card lists Burna Boy's single at Ouro, ${ptSingle.gold!.toLocaleString("en-US")} units at its current levels.`,
    href: "/certifications",
  },
  {
    date: "2026-09-30",
    category: "Streaming",
    text: "Still the best-selling African artist of all time: ChartMasters has Burna Boy on 15.34 million equivalent album sales to Wizkid's 15.00M, a 339,000 lead, both counted to 28 September.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-09-29",
    category: "Certifications",
    big: true,
    // AFP/Audiogest's weekly TOP, Semana 39 de 2026: "2PL Dai Dai Shakira & Burna
    // Boy" in the Top 200 Singles and Streams (certifications.ts, the release row).
    text: `“Dai Dai” is 2× Platinum in Portugal: AFP's week-39 chart marks it double platinum, up from Platinum — ${(2 * ptSingle.platinum!).toLocaleString("en-US")} units at its current levels. An upgrade, so the song stays on 17 plaques.`,
    href: "/certifications",
  },
  {
    date: "2026-09-28",
    category: "Streaming",
    // ChartMasters' Playcounts Tool, "Streams updated through September 27,
    // 2026": catalogue total 11,100,344,672, less the site's 2025 close of
    // 9,199,552,674 (the same arithmetic as the 24 Sep ledger anchor). Its day 27
    // is kworb's 28 Sep stamp, so the board's own ledger reaches the same figure
    // when kworb posts that day.
    text: "Past 1.9 billion Spotify streams in 2026: Burna Boy's catalogue stands at 1,900,791,998 for the year through 27 September, by ChartMasters' playcounts less his 2025 close — still the most-streamed African artist of 2026.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-09-28",
    category: "Certifications",
    big: true,
    // Promusicae's own award register: "DAI DAI | SHAKIRA / BURNA BOY | 2 ×
    // Discos de Platino | 2026 | Semana 39" (certifications.ts, the release row).
    text: `“Dai Dai” is 2× Platinum in Spain: Promusicae's register lists the double platino in week 39 of 2026, nine weeks after the first — ${(2 * esSingle.platinum!).toLocaleString("en-US")} units at its current levels. An upgrade, so the song stays on 17 plaques.`,
    href: "/certifications",
  },
  {
    date: "2026-09-28",
    category: "Certifications",
    big: true,
    // The BPI register's own award card: "Latest Certification 25.09.2026 |
    // Award Gold" (certifications.ts, the release row).
    text: `“Dai Dai” is Gold in the UK: the BPI's register dates the award 25 September 2026, up from the Silver of August — ${ukSingle.gold!.toLocaleString("en-US")} units for Shakira and Burna Boy's World Cup anthem. An upgrade, so the song stays on 17 plaques.`,
    href: "/certifications",
  },
  {
    date: "2026-09-25",
    category: "Tours",
    big: true,
    // applemusichall.com/tickets/burna-boy-29th-oct and the venue's eight-show
    // lineup, read 25 Sep 2026; livestreaming per apple.com/newsroom, 21 Sep.
    text: "Apple Music Hall will host Burna Boy on Thursday 29 October: Apple's new venue in London's Battersea Power Station, with its shows livestreamed worldwide on Apple Music. He is the only African artist among the eight shows announced for its opening run.",
    href: "/records/tours",
  },
  {
    date: "2026-09-25",
    category: "Streaming",
    // Read on charts.spotify.com's Weekly Top Albums Global pages, 25 Sep 2026.
    text: "Love, Damini's No. 17 on Spotify's Weekly Top Albums Global chart, in its first week in July 2022, is the highest any African act's own album has reached there: one place above Asake's M$NEY, with Morayo, Rave & Roses and a tied TYLA and 5ive completing the top five.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-09-25",
    category: "Awards",
    // blog.losheat.tv/archivos/entretenimiento/7963, the body's own nominee
    // post of 24 Sep 2026.
    text: "Three HEAT Latin Music Awards 2026 nominations for “Dai Dai” with Shakira, on the body's own list: Canción del Año, Mejor Video and Mejor Canción Viral. Fans vote in the LosHeat.tv app until 15 October; the gala is 5 November in Puerto Vallarta.",
    href: "/records/awards",
  },
  {
    date: "2026-09-24",
    category: "Streaming",
    text: "Still the best-selling African artist of all time: ChartMasters now has Burna Boy on 15.28 million equivalent album sales to Wizkid's 14.96M, a 324,000 lead, with Asake (11.45M) joining them as the third African artist on its 695-name board.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-09-24",
    category: "Streaming",
    text: "17.91 million Spotify followers, the most of any African artist and just over five million clear of Wizkid (12.86M) — with Davido (12.03M), Rema (11.94M) and Asake (10.77M) completing the five. Every count read at Spotify itself on 24 September.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-09-24",
    category: "Charts",
    // Billboard's Luxembourg Songs page, week of 26 Sep 2026: "LW 1 PEAK 1 WEEKS
    // AT NO. 1 12 WEEKS ON CHART 17". Spotify Switzerland daily chart dated
    // 22 Sep 2026 via kworb's mirror: Dai Dai No. 1 (x104); all-time list: Ordinary
    // 185, All I Want for Christmas Is You 135, Dance Monkey 133, Shape of You 111,
    // Dai Dai 104, rockstar 103 — fifth either way, whether or not pre-2017 runs
    // (Lean On, One Dance) are counted. Read 24 Sep 2026.
    text: "“Dai Dai” spends a 12th week at No. 1 on Billboard's Luxembourg Songs chart (issue of 26 September, 17 weeks on it), and 104 days atop Spotify Switzerland's daily chart through 22 September — the fifth-longest run there, past Post Malone's “rockstar” (103).",
    href: "/dai-dai",
  },
  {
    date: "2026-09-24",
    category: "Certifications",
    // RIAA's verified @riaa_awards Instagram, 23 Sep 2026 (post DdpKVUjjFVf,
    // slide 3): "RIAA LATIN PLATINUM 6X". Its database still read 2X Platino
    // (9 Jul 2026) on 24 Sep; Paul called it confirmed. See certifications.ts.
    text: "“Dai Dai” with Shakira is now 6× Platinum in the RIAA's Latin programme: the certifying body's own Songs of the Summer post carries a 6X Latin Platinum badge for the World Cup anthem — 360,000 units at the programme's levels, three times the 2× it earned in July.",
    href: "/dai-dai",
  },
  {
    date: "2026-09-24",
    category: "Firsts & Records",
    // Music Week, 6 Sep 2023 (Austin Daboh, Atlantic Records UK — a label
    // figure); Music In Africa, 1 Jul 2024 (London Stadium plaque); BPI/BRITs
    // BRIT Billion list, "Date Awarded: 15/07/2024" (KOKO). See firsts.ts.
    text: "Past 2 billion UK streams before his first BRIT Billion: Atlantic Records UK put his UK total over 2 billion in September 2023, nearly ten months before the 1 billion plaque at London Stadium on 29 June 2024. The special 2 billion award followed at KOKO Camden on 15 July.",
    href: "/records/firsts",
  },
  {
    date: "2026-09-23",
    category: "Certifications",
    // RIAA's own post (@riaa_awards on Instagram, 23 Sep 2026, 20:24 UTC). Its
    // Dai Dai slide carries a 6X Latin Platinum badge that RIAA's database does
    // not show (2X Platino, 9 Jul 2026). No level is claimed in this entry; the
    // 6X went on the site on 24 Sep 2026 by Paul's call (its 24 Sep entry).
    text: "RIAA names “Dai Dai” one of its 2026 Songs of the Summer: Shakira and Burna Boy's World Cup anthem is one of four records in the certifying body's summer wrap-up of songs that made waves in its Gold & Platinum Program, beside Zara Larsson, Ariana Grande and Ella Langley.",
    href: "/dai-dai",
  },
  {
    date: "2026-09-23",
    category: "Certifications",
    // TCSN's own register, read in its 21 Feb 2026 capture: rows added between
    // 8 and 21 Feb 2026, below the live page's 500-row cap. Hence past tense.
    // 248: the day's total (commit 86c3863f, "Burna Boy 239 -> 248").
    text: `Nine more Nigerian plaques, from TurnTable's own register: “No Panic”, “Buy You Life”, “28 Grams” and “Born Winner” were certified Gold, the title track “No Sign of Weakness”, “Change Your Mind”, “Empty Chairs”, “Sweet Love” and “4 Kampé II” Silver, and “Ye” rose to Gold — 248 plaques in all.`,
    href: "/certifications",
    big: true,
  },
  {
    date: "2026-09-23",
    category: "Awards",
    text: "Honoured by SESAC as a songwriter on “WGFT”, Gunna's hit featuring him — one of the past year's top songs, celebrated at SESAC's dinner in Malibu on 22 September alongside Ariana Grande, Dixson and Dahi. His third SESAC award.",
    href: "/records/awards",
  },
  {
    date: "2026-09-23",
    category: "Awards",
    text: "Two BreakTudo Awards 2026 nominations, on the Brazilian ceremony's own list: International Male Artist, and International Hit of the Year for “Dai Dai” with Shakira. Winners are named on 24 November in São Paulo.",
    href: "/records/awards",
  },
  {
    date: "2026-09-23",
    category: "Charts",
    text: "A 13th week atop Mediatraffic's United World Chart: “Dai Dai” holds No. 1 on the global ranking in the chart week dated 26 September, on 230,000 points — an unbroken run since the week dated 4 July.",
    href: "/dai-dai",
  },
  {
    date: "2026-09-23",
    category: "Certifications",
    // Poland's singles priced (Paul, 23 Sep 2026: "we have to use 62,500 until
    // anything changes"). The unit figures are the threshold table's own.
    text: `Burna Boy's Polish plaques in certified units: “Dai Dai”'s Gold is ${plSingle.gold!.toLocaleString("en-US")} units and “We Pray”'s Platinum ${plSingle.platinum!.toLocaleString("en-US")} — ZPAV's złoty levels, converted at the 2 zł a single its own tables used until the end of 2024.`,
    href: "/compare/in/poland",
  },
  {
    date: "2026-09-23",
    category: "Certifications",
    text: "“Dai Dai” is Gold in Germany — BVMI's own database lists Shakira & Burna Boy's single at 1x Gold, 300,000 units. A seventeenth country for the song, and Burna Boy's 239th plaque.",
    href: "/dai-dai",
    big: true,
  },
  {
    date: "2026-09-23",
    category: "Lifestyle",
    // Price: the $700,000 the car's page states (Paul, 23 Sep 2026: that
    // figure only). The count and total are the garage's of that day (commit
    // cb442b8a, "sixteen cars, $17.54M") — a snapshot, not the live figure.
    text: "A 2010 Mercedes-Benz SLS AMG — the gullwing, black over tan, about 6,000 miles — joined the garage in September, bought from Abuja Car in Abuja at a reported $700,000. The collection now stands at 16 cars worth a reported $17.54M.",
    href: "/records/cars/mercedes-sls-amg",
  },
  {
    date: "2026-09-23",
    category: "Certifications",
    // Rewritten the same day, after the 23 Sep register sweep: Wizkid's "Boom"
    // Danish Platinum put him ahead in Denmark, and Tems's and Rema's new Czech
    // and Slovak plaques drew level with Burna's there. Read off countryBoards().
    text: "Counted market by market, Burna Boy leads the Afrobeats board's certified units outright in 7 of the 27 countries where it holds a plaque — the UK (at least 13,960,000), France, Canada, South Africa, New Zealand, Switzerland and Austria — and is level with Rema and Tems in Czechia and Slovakia.",
    href: "/compare/in",
  },
  {
    date: "2026-09-22",
    category: "Certifications",
    text: "“Dai Dai” is 2× Platinum in Canada — Music Canada certified it Double Platinum on 21 September 2026, 160,000 units, straight past Gold and Platinum. A sixteenth country for the song, and Burna Boy's 238th plaque.",
    href: "/dai-dai",
    big: true,
  },
  {
    date: "2026-09-20",
    category: "Charts",
    text: "A 15th straight week at No. 1 in Switzerland: the Schweizer Hitparade dated 20 September kept “Dai Dai” at the top in its 18th week on the chart, and Austria's Ö3 Top 40 of 18 September gave it a 13th week at No. 1 there.",
    href: "/dai-dai",
  },
  {
    date: "2026-09-20",
    category: "Charts",
    text: "Back inside Spotify’s global Top 10: “Dai Dai” rose eight places to No. 7 on the chart dated 19 September with 2,934,986 streams — its 84th day in the Top 10 — and has now led Spotify Switzerland’s daily chart for 101 days, past the 99 that “One Dance” logged in 2016.",
    href: "/dai-dai",
  },
  {
    date: "2026-09-20",
    category: "Certifications",
    text: "“Dai Dai” is Platinum in Sweden — certificate no. 11317, dated 18 September 2026, in the Grammotex register. A fifteenth country for the song, two days after Belgium's Gold, and Burna Boy's 237th plaque.",
    href: "/dai-dai",
    big: true,
  },
  {
    date: "2026-09-19",
    category: "Certifications",
    text: "“Dai Dai” is Gold in Belgium — Ultratop dates the award 10 August 2026. That is a fourteenth country certifying the World Cup song, and Burna Boy's 236th plaque.",
    href: "/dai-dai",
    big: true,
  },
  {
    date: "2026-09-18",
    category: "Certifications",
    text: "“City Boys” is Gold in Portugal — AFP/Audiogest listed it in the April 2026 awards, the song's seventh plaque and its first Portuguese one, taking his certification count to 235 across 26 countries.",
    href: "/certifications",
  },
  {
    date: "2026-09-18",
    category: "Certifications",
    text: "“B. D'OR” with Wizkid is Platinum in Nigeria — TurnTable certified the 2021 single on 8 June 2023, the same record that peaked at No. 2 on the Nigeria Top 100.",
    href: "/certifications",
  },
  {
    date: "2026-09-18",
    category: "Charts",
    text: "Every issue of Nigeria's Top 100 since November 2020 has now been read: 59 more Burna Boy releases charted at home, led by “B. D'OR”, “Bundle by Bundle” and “Laho II” at No. 2, and “Loved by You” reached No. 4 — 89 of his releases hold a Nigerian peak.",
    href: "/records/charts",
    big: true,
  },
  {
    date: "2026-09-18",
    category: "Charts",
    text: "Twice as Tall's Nigerian albums-chart peak is No. 17, reached on 2 and 16 February 2023 — every TurnTable issue since the chart began in November 2022 was read, and the album is still on it 184 weeks later.",
    href: "/music/albums/twice-as-tall",
  },
  {
    date: "2026-09-18",
    category: "Charts",
    text: "Eight album peaks read at the bodies: No Sign of Weakness charted in Switzerland (28) and Portugal (66); I Told Them… in New Zealand (12), Denmark (13) and Austria (39); African Giant hit 12 in the Netherlands, 64 in Switzerland and 23 in Nigeria — and Ireland's peak was 80, not 12.",
    href: "/records/charts",
  },
  {
    date: "2026-09-18",
    category: "Certifications",
    text: "I Told Them… went Silver in the UK on 22 December 2023, BPI's register shows — the log had it under 2024. The count is unchanged; the year is now the register's.",
    href: "/certifications",
  },
  {
    date: "2026-09-17",
    category: "Firsts & Records",
    text: "A correction to the World Cup Final entry: Burna Boy was the first African artist to perform at the halftime show, on a bill headlined by Madonna, Shakira, BTS and Justin Bieber — FIFA's own announcement draws that line, and the site now does too.",
    href: "/timeline",
  },
  {
    date: "2026-09-17",
    category: "Awards",
    text: "Burna Boy's awards strike rate is 35%: 82 wins from 234 decided nominations, with 8 results still to come at ceremonies not yet held (Caribbean Music Awards, VMAs, NRJ, the Headies).",
    href: "/records/awards",
  },
  {
    date: "2026-09-17",
    category: "Streaming",
    text: "The two un-merged remixes re-read at Spotify: “Enjoy Yourself (Remix)” at roughly 52.1 million plays and “Finders Keepers (Remix)” at 3.4 million — still a fraction of the 232 million and 130 million they carried before February's correction.",
    href: "/analysis/spotify-unmerge",
  },
  {
    date: "2026-09-17",
    category: "Streaming",
    text: "Lagos is Burna Boy's biggest city on Spotify — 1,429,129 monthly listeners, with London (993,316), Port Harcourt and Abuja behind it. His top 50 cities span 29 countries, and Germany places eight of them, more than any other country.",
    href: "/music/listeners",
  },
  {
    date: "2026-09-17",
    category: "Charts",
    text: "Two chart entries withdrawn after reading the bodies: “Alone” never entered Sverigetopplistan's singles chart (Heatseeker only), and the “Jerusalema” remix's South Africa No. 1 predates the chart that would have carried it. 276 entries, 46 No. 1s.",
    href: "/records/charts",
  },
  {
    date: "2026-09-17",
    category: "Awards",
    text: "A correction to L.I.F.E's record: the debut was an Album of the Year nominee at the 2014 Nigeria Entertainment Awards, not the 2015 winner — the body's own 2015 nominee list does not include it. Its 2014 Best Collaboration nod (with D'banj) joins the count: 82 wins from 242 nominations.",
    href: "/music/albums/life",
  },
  {
    date: "2026-09-17",
    category: "Streaming",
    text: "86 million Spotify streams for the “Jerusalema” remix — the Burna Boy version alone, not the radio edit — while the “23” video passes 50 million YouTube views and “TaTaTa”'s 13 million, both read on 17 September.",
    href: "/music/jerusalema",
  },
  {
    date: "2026-09-17",
    category: "Charts",
    text: "Two song-page corrections: “Last Last” peaked at No. 3 on TurnTable's Nigeria chart (its Top 50 debut, May 2022), not No. 2 — 46 weekly issues re-read at the body; and “On the Low” is a 2018 single, released 16 November 2018, not a 2019 one.",
    href: "/music/last-last",
  },
  {
    date: "2026-09-17",
    category: "Awards",
    text: "A correction at the Headies: the “Music Video of the Year” nomination for “Bundle by Bundle” comes off his count. The body presents that award to the video's director, and its card names DK — the rule that keeps producer credits out applies. Four 2026 nominations stand; 241 in all.",
    href: "/records/awards",
  },
  {
    date: "2026-09-17",
    category: "Tours",
    big: true,
    text: "Burna Boy will headline the halftime show at the first NFL game ever played in France: Pittsburgh Steelers v New Orleans Saints at Stade de France on Sunday 25 October, 2:30 pm CET — the NFL's own announcement, and a return to the stadium he was the first African artist to headline in April 2025.",
    href: "/records/tours",
  },
  {
    date: "2026-09-17",
    category: "Streaming",
    text: "Fifty songs past 50 million Spotify streams — the first African artist to get there: “4 Kampé II” crossed on the 16 September reading at 50,236,513, with Wizkid next on 39. A 23rd song is past 100 million too, “Sungba (Remix)” at 100,642,822; Wizkid is next with 18.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-09-17",
    category: "Streaming",
    text: "Five songs past 400 million Spotify streams, the first African artist with that many: “Dai Dai” (449,530,883 on the 16 September reading) joins “Location” (736.6M), “Last Last” (611.1M), “On the Low” (428.2M) and “Own It” (414.3M). Tems and Tyla are next with three.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-09-17",
    category: "Streaming",
    big: true,
    text: "Burna Boy is the most-streamed African artist of 2026 so far: 1,810,927,983 Spotify streams through 16 September by the tracker's count, past Wizkid (1,808,204,727) and Tems (1,807,644,361) for the first time this year — 2.7 million clear, with 106 days of the year to run.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-09-17",
    category: "Tours",
    text: "Burna Boy's Toronto and Montreal shows, February 2024, were two-night stands that Boxscore reports as one figure each, never per night: $2,801,928 over 29,579 tickets and $1,904,384 over 26,303.",
    href: "/records/tours/revenue",
  },
  {
    date: "2026-09-17",
    category: "Tours",
    text: "Gurtenfestival 2024, re-read at the organisers' own count: 18,000 on his night, the Thursday, at a festival capped at 20,000 a day — not the 80,000 the page carried, which exceeded the whole edition's 73,000 entries. Sunny Hill 2024 loses its unsourced ~15,000.",
    href: "/records/tours/festivals",
  },
  {
    date: "2026-09-16",
    category: "Streaming",
    big: true,
    text: "Past 11 billion Spotify streams across every credit: ChartMasters' own count crossed on 14 September (11,002,971,256 through that day) and reads 11,010,480,657 through the 15th, read directly at the tool. The second African artist past the mark, after Wizkid (11.77 billion on the same read).",
    href: "/records/by-the-numbers",
  },
  {
    date: "2026-09-16",
    category: "Charts",
    text: "The French run closes at nine weeks: SNEP's Top Singles for the semaine du 11 septembre has “Dai Dai” at No. 3, down from No. 1, behind Mauvais Djo's “Maladie” — nine consecutive issues on top from the semaine du 10 juillet to the semaine du 4 septembre, and a 16th weekly issue on the chart.",
    href: "/dai-dai",
  },
  {
    date: "2026-09-16",
    category: "Charts",
    text: "The Billboard Global 200 run closes at seven weeks: “Dai Dai” is No. 3 on the chart dated 12 September, down from No. 1, behind Karol G's “BbY WOW” — its 15th week on the chart. On the Global Excl. US it is No. 2 after ten straight weeks at No. 1, 4 July to 5 September.",
    href: "/dai-dai",
  },
  {
    date: "2026-09-16",
    category: "Streaming",
    text: "Holding at No. 20: “Dai Dai” sits at No. 20 on Spotify's Daily Top Songs Global for 15 September with 2,430,949 filtered streams, unchanged from the day before — a 117th consecutive day on the chart by its own streak column, 118 days on the chart in all.",
    href: "/dai-dai",
  },
  {
    date: "2026-09-16",
    category: "Awards",
    text: "A fifth Headies nomination: the body's own nominee cards list No Sign of Weakness for Album of the Year at the 18th Headies, alongside the four nominations logged in August — Best Male Artiste, Afrobeats Album, Afrobeats Single and Music Video of the Year. Ceremony 25 October, Toronto.",
    href: "/records/awards",
  },
  {
    date: "2026-09-16",
    category: "Awards",
    text: "AFRIMMA 2026 resolved at the body: afrimma.com's official results name Fally Ipupa Artist of the Year and for Crossing Boundaries, Davido's 5ive Album of the Year and Ruger Best Male West Africa — so all four of his nominations at the 12 September ceremony in Dallas closed without a win.",
    href: "/records/awards",
  },
  {
    date: "2026-09-16",
    category: "Certifications",
    text: "“We Pray” with Coldplay is Gold in the UK: BPI's register dates the award 1 May 2026, the step up from the Silver of January 2025.",
    href: "/certifications",
  },
  {
    date: "2026-09-16",
    category: "Certifications",
    text: "A correction: “My Oasis” with Sam Smith is Silver in the UK, not Gold. BPI's register holds one award for the single — Silver, 22 August 2025 — so the plaque returns to the tier it held before July. The catalogue is still 234 awards across 26 countries.",
    href: "/certifications",
  },
  {
    date: "2026-09-16",
    category: "Certifications",
    text: "Two corrections to the dated log, read at the registers: “Last Last” went straight to Diamond in France (SNEP, 2 November 2023, no Platinum step) and is 2× Platinum in New Zealand as of December 2023, after Gold and Platinum in 2022; and Love, Damini's Dutch Gold dates to November 2022, not 2023.",
    href: "/certifications",
  },
  {
    date: "2026-09-16",
    category: "Streaming",
    text: "The 200-million-stream board re-read at kworb: Burna Boy still leads with 15 songs past 200M on Spotify, and nine past 300M. Tyla is next-deepest in the 300M tier with six, then Tems with five; CKay now has four songs past 200M, one clear of Wizkid and Omah Lay.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-09-16",
    category: "Certifications",
    big: true,
    text: "Platinum in Greece: IFPI Greece's own chart now marks “Dai Dai” P in its Award column, up from G, in the week-36 Digital Singles Chart (International) where it sits at No. 1 for a 13th week. An upgrade, so the song stays on 13 plaques.",
    href: "/certifications",
  },
  {
    date: "2026-09-16",
    category: "Awards",
    text: "Nominated at the NRJ Music Awards: “Dai Dai” is on NRJ's own list for Collab' Internationale at the 2026 ceremony, one of six against David Guetta & Jennifer Lopez, Martin Garrix & Ed Sheeran and Tame Impala & Jennie — 23 October, live from Cannes on TF1.",
    href: "/records/awards",
  },
  {
    date: "2026-09-16",
    category: "Streaming",
    text: "Out of the global Top 10 again: “Dai Dai” falls to No. 20 on Spotify's Daily Top Songs Global for 14 September with 2,423,416 filtered streams, down from No. 9 — a 116th consecutive day on the chart by its own streak column, 117 days on the chart in all.",
    href: "/dai-dai",
  },
  {
    date: "2026-09-14",
    category: "Streaming",
    big: true,
    text: "Back inside the global Top 10: “Dai Dai” sits at No. 9 on Spotify's Daily Top Songs Global for 13 September with 2,580,521 filtered streams — a 115th consecutive day on the chart, 116 days on the chart in all, an 83rd day inside the Top 10 and 37 days at No. 1.",
    href: "/dai-dai",
  },
  {
    date: "2026-09-14",
    category: "Streaming",
    text: "Past 350 million plays on Audiomack: I Told Them… reads 350,926,676 on its own Audiomack page, read on 14 September, on a platform where his account stands at 2.11 billion plays in all.",
    href: "/music/albums/i-told-them",
  },
  {
    date: "2026-09-14",
    category: "Certifications",
    text: "African Giant's UK history, read at the BPI's own register: certified Silver on 18 September 2020 — his first certified album in Britain — and Gold since 22 July 2022.",
    href: "/certifications",
  },
  {
    date: "2026-09-14",
    category: "Certifications",
    text: "A circulating 6,050,000 worldwide units for “Dai Dai” is not a certification: no certifying body or platform publishes worldwide units for a single, so the figure is streams converted to units at a ratio of the poster's choosing.",
    href: "/methodology",
  },
  {
    date: "2026-09-13",
    category: "Charts",
    big: true,
    text: "A 14th straight week at No. 1 in Switzerland: the Schweizer Hitparade dated 13 September keeps “Dai Dai” at the top for the 14th consecutive chart since 14 June, its 17th week on the Singles Top 100 — still the longest run atop the Swiss chart by any song this year.",
    href: "/dai-dai",
  },
  {
    date: "2026-09-13",
    category: "Charts",
    text: "A 12th week atop Mediatraffic's United World Chart: “Dai Dai” holds No. 1 on the global ranking in the chart week dated 19 September, on 246,000 points — an unbroken run since the week dated 4 July, and still the first Burna Boy record ever to lead it.",
    href: "/dai-dai",
  },
  {
    date: "2026-09-13",
    category: "Charts",
    text: "A 12th straight week at No. 1 on the Dutch Top 40: “Dai Dai” leads the Stichting Nederlandse Top 40's chart in the 12 September edition, its 16th week on that list. On the Single Top 100, where its run on top closed at seven weeks, it sits at No. 4 in a 16th week.",
    href: "/dai-dai",
  },
  {
    date: "2026-09-12",
    category: "Streaming",
    text: "A correction to the 2026 streaming race on Africa's Biggest: Burna Boy has not passed Wizkid. Through 9 September, Spotify's 2026 totals stand at Tems 1.770 billion, Wizkid 1.764 billion and Burna Boy 1.756 billion, with Asake at 1.420 billion and Tyla at 1.185 billion.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-09-12",
    category: "Certifications",
    text: "Burna Boy's international plaques, featured appearances included, add up to at least 30,215,157 certified units: 167 of his 171 priced at each body's own published level, and four that cannot yet be priced.",
    href: "/compare/burna-boy-vs-wizkid",
  },
  {
    date: "2026-09-11",
    category: "Streaming",
    text: "The “Dai Dai” video reached a billion YouTube views in 105 days: joint fifth-fastest music video in YouTube history, level with “APT.” by ROSÉ & Bruno Mars and behind only “Hello” (88 days), “Shape of You” and “Despacito” (97) and “Mi Gente” (103).",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-09-11",
    category: "Certifications",
    text: "A correction: “Ginger” with Wizkid is Gold in Switzerland, not Platinum. IFPI Schweiz's register prints a single row for the song, Gold, 2023; the catalogue is still 234 awards, one of them a tier lower than it was.",
    href: "/certifications",
  },
  {
    date: "2026-09-10",
    category: "Streaming",
    text: "The gap widens again at the top of the African all-time board: ChartMasters now has Burna Boy on 15,132,000 equivalent album sales to Wizkid's 14,848,000, read on 10 September — a lead of some 284,000, up from about 253,000 on 30 August.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-09-09",
    category: "Charts",
    text: "Billboard's summer recaps put “Dai Dai” top of the world outside America: No. 1 on the Global Excl. U.S. top 10 songs of summer 2026 and No. 4 on the Global 200 equivalent — the first official World Cup anthem ever to lead the weekly Global Excl. U.S. chart, ten straight weeks from 4 July.",
    href: "/records/charts",
  },
  {
    date: "2026-09-09",
    category: "Charts",
    text: "Fifteen weeks on the French chart, and nine of them at No. 1: SNEP has carried “Dai Dai” in every weekly Top Singles issue since the semaine du 29 mai, when it entered at No. 95, and has kept it on top since the semaine du 10 juillet.",
    href: "/records/charts",
  },
  {
    date: "2026-09-09",
    category: "Charts",
    text: "Greece brings its chart back and “Dai Dai” is still on top: IFPI Greece's Digital Singles Chart returns with a combined edition covering weeks 31-34 and has the song at No. 1 there and in week 35 — six chart editions at No. 1 in all, on a chart that now reads twelve weeks.",
    href: "/records/charts",
  },
  {
    date: "2026-09-09",
    category: "Streaming",
    text: "Back on top on YouTube: the “Dai Dai” video retakes No. 1 on the Global Daily Top Music Videos chart dated 7 September, up from No. 2, on its 108th day on the chart.",
    href: "/dai-dai",
  },
  {
    date: "2026-09-09",
    category: "Charts",
    text: "Nine weeks at No. 1 in France: SNEP's weekly Top Singles has “Dai Dai” leading every issue from the semaine du 10 juillet to the semaine du 4 septembre 2026, an unbroken run.",
    href: "/records/charts",
  },
  {
    date: "2026-09-09",
    category: "Streaming",
    text: "The Spotify run at No. 1 is over: Spotify's Global Daily Top Songs chart for 7 September has “Dai Dai” at No. 11, down five, with 110 days on the chart in total. A correction: six days off the chart since 15 May, not one; the 37 days at No. 1, through the 28 August chart, stand.",
    href: "/dai-dai",
  },
  {
    date: "2026-09-08",
    category: "Lifestyle",
    // The garage of 8 Sep: 15 cars at $16.84M once the Chiron was re-converted
    // (commit a46ca5c4: "moves the fleet total from $16.46M to $16.84M"). The
    // SLS, the sixteenth, came on 23 Sep; interpolated, this read 16 / $17.54M.
    text: `A correction to the garage total, now $16.84M across 15 cars: the Bugatti Chiron's ₦9 billion is re-converted at CBN's ₦1,370.19 to the dollar, the last trading day before the 4 July reveal — not the ₦1,454 it had been. Nothing about the car changed; only the arithmetic did.`,
    href: "/records/cars",
  },
  {
    date: "2026-09-06",
    category: "Streaming",
    text: "A billion views for “Dai Dai”: the official video reads 1,008,439,801 on YouTube, Burna Boy's first music video to a billion, from a 23 May release.",
    href: "/dai-dai",
  },
  {
    date: "2026-09-03",
    category: "Certifications",
    text: "Austria certifies “Dai Dai” Platinum: IFPI Austria's Gold & Platin database lists the single at PLATIN, dated 03.09.2026, for 30,000 units, the Austrian Platinum threshold. It is the song's 13th plaque and Burna Boy's 234th certification overall.",
    href: "/dai-dai",
  },
  {
    date: "2026-09-03",
    category: "Awards",
    text: "“Dai Dai” wins OMG Collaboration at Premios Juventud 2026 — Burna Boy's first win at the ceremony, shared with Shakira. Announced by Premios Juventud itself; the nomination had been carried as pending until the body named the winner.",
    href: "/records/awards",
  },
  {
    date: "2026-09-03",
    category: "Charts",
    text: "A Billboard No. 1: “Dai Dai” goes to No. 1 on Billboard's Rhythmic Airplay chart dated 5 September 2026, climbing 3–1 — Shakira's first-ever No. 1 on the format. It is No. 27 on Pop Airplay for the same week, one off the No. 26 peak it set on the chart dated 15 August.",
    href: "/dai-dai",
  },
  {
    date: "2026-09-03",
    category: "Streaming",
    text: "Four billion views on YouTube: his channel reads 4,029,086,804 across 344 videos, the first Nigerian artist past the mark. The next-highest Nigerian tally is Wizkid's 2.66 billion, so the milestone is his by more than a billion views.",
    href: "/records/by-the-numbers",
  },
  {
    date: "2026-09-02",
    category: "Charts",
    text: "A correction, twice over: “Dai Dai” was never No. 1 in the Dominican Republic or El Salvador; both entries came from a round-up rather than a chart and have been removed. That leaves 26 country No. 1s for the song and 47 chart-topping placements for the career.",
    href: "/records/charts",
  },
  {
    date: "2026-09-02",
    category: "Streaming",
    text: "A ninth song past 300 million: “WGFT”, Gunna’s single featuring Burna Boy, crossed the mark on Spotify on 1 September at 300,255,936. Five of the nine are past 400 million: “Location”, “Last Last”, “On the Low”, “Own It” and “Dai Dai”.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-09-02",
    category: "Charts",
    text: "A 10th week atop Mediatraffic's United World Chart: “Dai Dai” leads the global ranking again in the chart week dated 5 September, on 283,000 points. It remains the first Burna Boy record ever to top it.",
    href: "/dai-dai",
  },
  {
    date: "2026-08-31",
    category: "Certifications",
    text: "A French Diamond and a Polish Gold on the same day: SNEP upgrades “Dai Dai” from Platinum to Diamant at 50 million equivalent streams, and ZPAV enters it on Poland’s złote płyty list. The song now holds twelve plaques, and France is its first Diamond.",
    href: "/certifications",
  },
  {
    date: "2026-08-30",
    category: "Streaming",
    text: "Past 15 million: ChartMasters' all-time board now has Burna Boy on 15,011,000 equivalent album sales to Wizkid's 14,758,000, a gap of 253,000.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-08-30",
    category: "Streaming",
    text: "A 22nd song past 100 million Spotify streams: “Tested, Approved & Trusted” crossed on 28 August with 100,025,917, the second track from “I Told Them…” to get there after “City Boys”. Nine of the twenty-two are solo recordings.",
    href: "/records/firsts",
  },
  {
    date: "2026-08-30",
    category: "Certifications",
    text: "Nineteen New Zealand plaques: Recorded Music NZ's register carries seventeen singles and two albums, from Gold up to 3× Platinum for “Last Last” and for Dave's “Location”.",
    href: "/certifications",
  },
  {
    date: "2026-08-30",
    category: "Streaming",
    text: "Back inside the global top three: “Dai Dai” climbs to No. 3 on Spotify's Daily Top Songs Global for 28 August with 3,350,583 filtered streams — its 72nd day inside the Top 10, a 99th consecutive day on the chart and 37 days at No. 1.",
    href: "/dai-dai",
  },
  {
    date: "2026-08-29",
    category: "Streaming",
    text: "An 80th straight day as the world's most-viewed music video: the “Dai Dai” video has led YouTube's Global Daily Top Music Videos every day since 9 June, on the chart dated 27 August — No. 1 on 93 of its 97 days on that chart.",
    href: "/dai-dai",
  },
  {
    date: "2026-08-29",
    category: "Charts",
    text: "“Dai Dai” tops the official singles chart in Poland for the first time — No. 1 on ZPAV's week-34 list (14–20 August) after twelve weeks, up from No. 9. Poland is the 28th country to put the song at No. 1, taking his career tally of chart-topping placements to 49.",
    href: "/records/charts",
  },
  {
    date: "2026-08-28",
    category: "Streaming",
    text: "Seventy days inside the global Top 10: “Dai Dai” entered Spotify's Global Daily Top Songs chart at No. 114 on 15 May and is still there at No. 8 with 3,228,190 streams — 98 days on the chart in total, 37 of them at No. 1. No African song has spent longer in the global Top 10.",
    href: "/dai-dai",
  },
  {
    date: "2026-08-28",
    category: "Certifications",
    text: "A 232nd plaque, from the one Portuguese route nobody had read: “WGFT” with Gunna is certified Ouro by AFP/Audiogest, announced on the body's own award card in its March 2026 batch — his seventh Portuguese plaque.",
    href: "/certifications",
  },
  {
    date: "2026-08-27",
    category: "Certifications",
    text: "Four Portuguese Golds, confirmed at last: AFP/Audiogest's annual TOP reports mark “Gbona”, “Location” with Dave, “Own It” with Stormzy and Ed Sheeran, and “We Pray” with Coldplay all Ouro. “Own It” and “Location” were awarded during 2020, “Gbona” by the end of 2022.",
    href: "/certifications",
  },
  {
    date: "2026-08-27",
    category: "Certifications",
    text: "“On the Low” gains a plaque and corrects one: Sweden is added (IFPI Sverige, Platinum, certificate no. 10448, awarded 16 August 2023) and Nigeria is corrected from Silver to Gold, the tier TCSN gives. That is ten countries for the song; the catalogue stands at 231.",
    href: "/certifications",
  },
  {
    date: "2026-08-27",
    category: "Certifications",
    text: "“On the Low” is Platinum in Sweden, certificate no. 10448, awarded 16 August 2023, read at Grammotex alongside “Ye” Platinum (no. 10450), “African Giant” Gold (no. 10452) and “Gbona” Gold (no. 10453).",
    href: "/certifications",
  },
  {
    date: "2026-08-26",
    category: "Streaming",
    text: "The best-selling African artist of all time pulls further clear: Burna Boy is on 14,964,000 equivalent album sales to Wizkid's 14,726,000 (ChartMasters, CSPC methodology), the gap widening from about 164,000 to some 238,000 since the 10 August reading.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-08-25",
    category: "Charts",
    text: "A radio format that had never played him: “Dai Dai” debuts at No. 14 on Billboard's Adult Contemporary chart — Burna Boy's first entry there in his career.",
    href: "/records/firsts",
  },
  {
    date: "2026-08-22",
    category: "Streaming",
    text: "A 37th day as the most-streamed song on Earth — the most days at No. 1 by any song in 2026. “Dai Dai” holds No. 1 on Spotify's Global Daily Top Songs chart with 3,898,249 streams.",
    href: "/dai-dai",
  },
  {
    date: "2026-08-22",
    category: "Firsts & Records",
    text: "A fourth album past half a billion: “Outside” crosses 500 million Spotify streams, joining “Love, Damini” (1.71 billion), “African Giant” (1.35 billion) and “I Told Them…” (868 million). No other African artist has four — among Nigerian acts the next-best tally is three.",
    href: "/records/firsts",
  },
  {
    date: "2026-08-22",
    category: "Streaming",
    text: "A new board on Africa's Biggest, and one he does not top: biggest single day on Spotify, a whole catalogue's streams in 24 hours. Burna Boy's best is 14.3 million, fourth among Nigerian artists behind Wizkid (21.6M), Asake (18M) and Davido (17.3M).",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-08-22",
    category: "Streaming",
    text: "A 28th day at the top of Spotify's Global Music Video chart — a lead that has stopped being a contest. The next-longest run any song has managed there is three days.",
    href: "/dai-dai",
  },
  {
    date: "2026-08-22",
    category: "Streaming",
    text: "A 36th day as the most-streamed song on Earth: “Dai Dai” climbs two places back to No. 1 on Spotify's Global Daily Top Songs chart for 21 August with 3,768,805 filtered streams — 65 days inside the global Top 10 and 93 days on the chart.",
    href: "/dai-dai",
  },
  {
    date: "2026-08-22",
    category: "Streaming",
    text: "“Dai Dai” holds the summit of Spotify's Weekly Top Songs Global with 26,441,866 filtered streams — a 6th week atop the weekly list, in its 13th week on it.",
    href: "/dai-dai",
  },
  {
    date: "2026-08-22",
    category: "Charts",
    text: "Six national No. 1s in a single week, every run still lengthening: “Dai Dai” holds No. 1 in Austria for a 9th week, Belgium's Wallonia for a 9th, Germany for an 8th, the Netherlands for a 7th and Norway for a 4th, and climbs back to the top in Sweden for a 6th week there.",
    href: "/records/charts",
  },
  {
    date: "2026-08-21",
    category: "Streaming",
    text: "No. 1 on iTunes in 73 countries, and forty days atop the worldwide list: “Dai Dai” has led the iTunes songs chart in 73 territories, Belarus the newest, and by 21 August had reached a 40th on the worldwide iTunes songs chart, with a 15th day at the top of the European one.",
    href: "/dai-dai",
  },
  {
    date: "2026-08-21",
    category: "Charts",
    text: "An 8th straight week as the world's biggest song: “Dai Dai” holds No. 1 on Mediatraffic's United World Chart with 326,000 points in the week to 22 August — while Switzerland gives it a 10th week on top, Germany a 7th and France a 6th.",
    href: "/dai-dai",
  },
  {
    date: "2026-08-21",
    category: "Charts",
    text: "A new US airplay peak: “Dai Dai” reaches No. 3 on Billboard's Rhythmic Airplay chart and No. 26 on Pop Airplay — Burna Boy's fourth Rhythmic top 10, and Shakira's first in twenty years.",
    href: "/dai-dai",
  },
  {
    date: "2026-08-21",
    category: "Streaming",
    text: "Setting the record straight on the February drop: Spotify did not remove streams from Burna Boy for being artificial — it un-merged two remixes wrongly combined with the original recordings, moving about 309 million streams to the versions that earned them.",
    href: "/analysis/spotify-unmerge",
  },
  {
    date: "2026-08-19",
    category: "Streaming",
    text: "A 90th day on Spotify's Global Daily Top Songs chart: “Dai Dai” holds at No. 2 with 3,605,012 streams on the 18 August list — 62 of those days spent inside the global Top 10, and 35 of them at No. 1.",
    href: "/dai-dai",
  },
  {
    date: "2026-08-19",
    category: "Charts",
    text: "Fifty-seven days on top in Europe: Apple Music's European songs chart has now held “Dai Dai” at No. 1 for 57 days, closing on two full months at the summit of the continent's Apple ranking.",
    href: "/dai-dai",
  },
  {
    date: "2026-08-18",
    category: "Awards",
    text: "Two nominations at the 2026 MTV Video Music Awards: “Dai Dai” is up for Best Collaboration, and for Best Latin against Bad Bunny, Karol G and Rosalía. The ceremony is on 27 September at the Peacock Theater in Los Angeles.",
    href: "/records/awards",
  },
  {
    date: "2026-08-18",
    category: "Streaming",
    text: "A 25th day at the top of Spotify's Global Music Video chart — no other song has led it for anywhere near as long.",
    href: "/dai-dai",
  },
  {
    date: "2026-08-18",
    category: "Charts",
    text: "The iTunes sweep reaches 73 countries: Belarus becomes the newest territory to have put “Dai Dai” at the summit of its iTunes songs chart.",
    href: "/dai-dai",
  },
  {
    date: "2026-08-18",
    category: "Streaming",
    text: "352 days on Spotify's Global Daily Top Artists chart: Burna Boy extends his total, the most days of any African artist there, at No. 105 on the 17 August list against a career peak of No. 40 — and still the only African name on it.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-08-17",
    category: "Charts",
    text: "Both Billboard global charts, a month after the Final: “Dai Dai” retakes the Global 200 for a 5th week at No. 1 after a week at No. 3, and holds the Global 200 Excl. US for an 8th straight week, on the charts dated 22 August — 44.1 million streams worldwide in the 7–13 August tracking week.",
    href: "/records/charts",
  },
  {
    date: "2026-08-17",
    category: "Streaming",
    text: "A 35th day as the most-streamed song on Earth: “Dai Dai” extends the longest run at No. 1 on Spotify's Global Daily Top Songs chart of any song in 2026 — three days clear of Djo's “End of Beginning” (32) and four of Justin Bieber & Nicki Minaj's “Beauty And A Beat” (31).",
    href: "/dai-dai",
  },
  {
    date: "2026-08-17",
    category: "Charts",
    text: "Europe still will not let go: a 10th week at No. 1 in Switzerland and a 13th on its chart, an 8th week on top in Wallonia and a 7th in Flanders, a 6th on France's SNEP chart, a 4th in Italy, and a 2nd atop the UK's Big Top 40.",
    href: "/records/charts",
  },
  {
    date: "2026-08-17",
    category: "Streaming",
    text: "351 days on Spotify's Global Daily Top Artists chart, the most days of any African artist there — Burna Boy is the only one in its Top 100 on the 16 August list, at No. 98 against a career peak of No. 40.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-08-17",
    category: "Certifications",
    text: "Gold in Italy: FIMI certifies “Dai Dai” for 100,000 units in its week-33 list — only his second Italian plaque after “Jerusalema (Remix)” went 4× Platinum there.",
    href: "/certifications",
  },
  {
    date: "2026-08-16",
    category: "Streaming",
    text: "A 34th day at No. 1, and the lead widens: Spotify's Daily Top Songs Global for 15 August keeps “Dai Dai” on top with 4,219,512 streams — up on the day, two days clear of Djo's “End of Beginning” (32) as 2026's longest-running No. 1, with 59 days inside the global Top 10 and 87 days on the chart.",
    href: "/dai-dai",
  },
  {
    date: "2026-08-16",
    category: "Streaming",
    text: "The most days at No. 1 of any song in 2026: a 33rd day atop Spotify's Global Daily Top Songs chart takes “Dai Dai” past Djo's “End of Beginning” (32) and clear of “Beauty And A Beat” (31) — 4,179,912 streams on the 14 August chart, 58 days inside the global Top 10 and 86 days on the chart.",
    href: "/dai-dai",
  },
  {
    date: "2026-08-16",
    category: "Charts",
    text: "A 7th week at No. 1 in Germany: “Dai Dai” passes “Waka Waka” to become Shakira's second-longest-running No. 1 on the German singles chart, behind only “Whenever, Wherever” (11 weeks).",
    href: "/records/charts",
  },
  {
    date: "2026-08-15",
    category: "Streaming",
    text: "A 32nd day as the most-streamed song on Earth: Spotify's Daily Top Songs Global for 13 August keeps “Dai Dai” at No. 1 with 3,925,226 streams — passing “Beauty And A Beat” (31) and tying Djo's “End of Beginning” for the most days at No. 1 by any song in 2026.",
    href: "/dai-dai",
  },
  {
    date: "2026-08-15",
    category: "Streaming",
    text: "Back on the weekly summit too: “Dai Dai” returns to No. 1 on Spotify's Weekly Top Songs Global for the week ending 13 August with 28,999,319 streams — a 5th week atop the weekly list, in its 12th week on it.",
    href: "/dai-dai",
  },
  {
    date: "2026-08-15",
    category: "Streaming",
    text: "800 million views on YouTube: the “Dai Dai” video crosses the mark 83 days after release — the first music video released in 2026 to reach it.",
    href: "/dai-dai",
  },
  {
    date: "2026-08-15",
    category: "Streaming",
    text: "Two billion streams worldwide: the anthem's combined tally across Spotify, Apple Music, YouTube and the other major platforms passes the mark — Spotify's counter alone reads 338 million, YouTube Music is past a billion plays and the video sits at 800 million views.",
    href: "/dai-dai",
  },
  {
    date: "2026-08-15",
    category: "Charts",
    text: "Holding No. 1 across Europe: a 7th week atop Germany's Top 100 Single-Charts, a 6th on the Netherlands' Single Top 100 and a 3rd on Norway's Top 100 Singles — while the UK logs a 4th week at the song's No. 2 peak.",
    href: "/records/charts",
  },
  {
    date: "2026-08-15",
    category: "Tours",
    text: "An Ibiza pool-party headline: Burna Boy fronted the global launch of Luna Loca at O Beach Ibiza on 14 August — swapping arenas for the island's daytime stage.",
    href: "/records/tours/map",
  },
  {
    date: "2026-08-14",
    category: "Certifications",
    text: "Platinum in Hungary: MAHASZ upgrades “Dai Dai” from Gold — Burna Boy's 100th Platinum plaque worldwide, and his 51st international certification of 2026.",
    href: "/certifications",
  },
  {
    date: "2026-08-14",
    category: "Streaming",
    text: "A 31st day as the most-streamed song on Earth: Spotify's Daily Top Songs Global for 12 August keeps “Dai Dai” at No. 1 with 3,893,861 streams — tying Justin Bieber & Nicki Minaj's “Beauty And A Beat” for the second-most days at No. 1 by any song in 2026, one behind Djo's “End of Beginning” (32).",
    href: "/dai-dai",
  },
  {
    date: "2026-08-13",
    category: "Charts",
    text: "A 50th day atop Apple Music's European songs chart and a 34th on the worldwide iTunes chart — while the “Dai Dai” video logs a 66th day as YouTube's most-viewed and stands as the 8th-fastest music video in YouTube history to 700 million, reached in 74.8 days.",
    href: "/dai-dai",
  },
  {
    date: "2026-08-13",
    category: "Streaming",
    // Spotify's own half-year editorial list, not an official chart — logged
    // here as news; deliberately does not join charts.ts.
    text: "Top of Spotify's Global Impact List: the platform's H1 2026 ranking of Nigerian songs with the strongest international streaming performance puts “Dai Dai” at No. 1 — ahead of collaborations from Rema, Tems and Wizkid.",
    href: "/dai-dai",
  },
  {
    date: "2026-08-12",
    category: "Certifications",
    text: "Nigeria's register, read in full: four missed TCSN plaques — “TaTaTa” Platinum, “Update” Platinum, “Love” 3× Platinum, “Dem Dey” Gold — and four upgrades, “Location”, “Talibans II” and “Bundle by Bundle” to Platinum, “Giza” to 3×. Now 229 certifications worldwide, 58 in 2026.",
    href: "/certifications",
  },
  {
    date: "2026-08-12",
    category: "Streaming",
    text: "One billion plays on YouTube Music: “Dai Dai” crosses the mark in under three months — Burna Boy's first song to a billion there, and No. 1 on the platform's global chart this week.",
    href: "/dai-dai",
  },
  {
    date: "2026-08-12",
    category: "Streaming",
    text: "A 30th day as the most-streamed song on Earth: Spotify's Daily Top Songs Global for 11 August keeps “Dai Dai” at No. 1 with 3,949,565 streams — 55 days inside the global Top 10 and 83 on the chart, still the longest run by any 2026 release.",
    href: "/dai-dai",
  },
  {
    date: "2026-08-12",
    category: "Charts",
    text: "A 7th week atop Mediatraffic's United World Chart with 347,000 points — while Switzerland gives “Dai Dai” a 9th week at No. 1, the longest run of any song there this year, and Germany a 6th.",
    href: "/dai-dai",
  },
  {
    date: "2026-08-12",
    category: "Streaming",
    text: "Seven million YouTube subscribers — the most of any Nigerian artist, more than a million clear of Rema — as his YouTube Music monthly audience climbs again to 929 million.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-08-11",
    category: "Firsts & Records",
    text: "On the NBA 2K27 soundtrack: “TaTaTa”, his Travis Scott collaboration from No Sign of Weakness, is one of 28 tracks on 2K's official launch playlist — alongside A$AP Rocky, J. Cole, Tyler, The Creator, Bad Bunny and Snoop Dogg.",
    href: "/music/tatata",
  },
  {
    date: "2026-08-11",
    category: "Streaming",
    text: "Past 900 million on YouTube: Burna Boy's monthly audience climbs to 921 million — the first African artist ever to cross nine hundred million, with the next-highest African peak (Tyla's 654M) more than a quarter of a billion behind, and still the sixth-biggest audience any artist has recorded.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-08-11",
    category: "Streaming",
    text: "A 29th day as the most-streamed song on Earth: Spotify's own Daily Top Songs Global for 10 August keeps “Dai Dai” at No. 1 with 3,965,127 streams — 82 days on the chart now, and still the longest run at No. 1 of any 2026 release.",
    href: "/dai-dai",
  },
  {
    date: "2026-08-11",
    category: "Certifications",
    text: "50 certifications in a single year: the Czech gold for “Dai Dai” makes 2026 the first year Burna Boy has been awarded fifty plaques — past his own previous best of 39 in 2023, with four and a half months still to run.",
    href: "/certifications",
  },
  {
    date: "2026-08-10",
    category: "Certifications",
    text: "Gold in a 26th country: ČNS IFPI's own chart now carries the “Zlatý singl” badge for “Dai Dai” in Czechia, the 2.5-million-stream tier — the collaboration's 10th plaque, Burna Boy's 225th certification worldwide, and his first ever from the Czech body.",
    href: "/certifications",
  },
  {
    date: "2026-08-10",
    category: "Charts",
    text: "A 7th consecutive week as the world's biggest song outside America: “Dai Dai” leads the Billboard Global 200 Excl. US again on the chart dated 15 August — while its historic Global 200 run, the first ever fronted by an African artist, closes at four straight weeks with the song now at No. 3.",
    href: "/dai-dai",
  },
  {
    date: "2026-08-10",
    // Top 50 Oficial is a Spanish-language music portal's own countdown, not a
    // national industry-body chart — so this milestone lives here as news and
    // deliberately does NOT join charts.ts or any tally. See /methodology.
    category: "Charts",
    text: "A first on Top 50 Oficial: “Dai Dai” reached No. 1 on the Spanish-language music portal's own countdown — Burna Boy's first time at the top of it, and Shakira's ninth.",
    href: "/dai-dai",
  },
  {
    date: "2026-08-10",
    category: "Streaming",
    text: "A 28th day as the most-streamed song on Earth: “Dai Dai” holds No. 1 on Spotify's Global Daily chart with 4.034M streams — 53 days inside the global Top 10 and 81 days on the chart, still the longest run at No. 1 of any 2026 release, ahead of BTS' “Swim” (25 days).",
    href: "/dai-dai",
  },
  {
    date: "2026-08-10",
    category: "Streaming",
    text: "60,131,126 monthly listeners: a fresh all-time peak on Spotify, holding at No. 36 among all artists worldwide with 17.33 million followers — and “Dai Dai” passes 322 million streams of its own.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-08-10",
    category: "Charts",
    text: "No. 1 on British radio's biggest countdown: “Dai Dai” tops the UK's Big Top 40 across the Capital and Heart networks, and Burna Boy is presented with the No. 1 plaque.",
    href: "/dai-dai",
  },
  {
    date: "2026-08-10",
    category: "Charts",
    text: "A 27th day on top of the world: “Dai Dai” holds No. 1 on Spotify's Global Daily chart with 4.635M streams — 52 days inside the global Top 10 and 80 days on the chart, the longest run at No. 1 of any 2026 release.",
    href: "/dai-dai",
  },
  {
    date: "2026-08-10",
    category: "Charts",
    text: "Five straight weeks atop France: SNEP keeps “Dai Dai” at No. 1 for a 5th week — while its iTunes sweep reaches 72 countries, the Philippines the newest, and it logs a 17th day at No. 1 on Spotify's Global Music Video chart.",
    href: "/records/charts",
  },
  {
    date: "2026-08-10",
    category: "Streaming",
    text: "343 days on the global artist chart: Burna Boy climbs five places to No. 81 on Spotify's worldwide artist ranking — more days on that chart than any African artist has managed — with monthly listeners at 60,089,089 and followers at 17.33 million.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-08-09",
    category: "Charts",
    text: "Back on top of the world: “Dai Dai” returns to No. 1 on Spotify's Global Daily Top Songs chart for a 26th day in total — overtaking BTS' “Swim” (25) as the longest-running No. 1 by any 2026 release, with 79 days on the chart and counting.",
    href: "/dai-dai",
  },
  {
    date: "2026-08-09",
    category: "Streaming",
    text: "A new high at No. 36 in the world: Spotify monthly listeners climb to 60,082,675 — a fresh all-time peak barely a day after crossing sixty million — with Port Harcourt overtaking Abuja as his third-biggest listening city.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-08-09",
    category: "Charts",
    text: "The Nigerian record, filled in: 9 TurnTable entries — No. 1 albums I Told Them… and No Sign of Weakness, Love, Damini No. 3, Top 100: Giza and Big 7 No. 2, Cheat on Me No. 4, TaTaTa No. 5, Sittin' on Top of the World No. 8. Now 280 chart entries, 48 No. 1 placements worldwide.",
    href: "/records/charts",
  },
  {
    date: "2026-08-08",
    category: "Firsts & Records",
    text: "Sixty million: Spotify monthly listeners reach 60,012,272 — the first and only African artist ever to hit the mark, at No. 37 among all artists worldwide, with followers climbing to 17.3 million. No other African act has passed 47 million.",
    href: "/records/firsts",
  },
  {
    date: "2026-08-08",
    category: "Streaming",
    text: "Sixth-biggest YouTube audience ever recorded: Burna Boy's monthly audience surges to 898 million — past Lady Gaga's 862M peak and closing on Rosé's 959M — while Shakira, his “Dai Dai” partner, crosses the billion mark at 1.02B.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-08-08",
    category: "Certifications",
    text: "Silver in Britain: the BPI certifies “Dai Dai”, announced through the BRIT Awards' #BRITcertified series — the song's 9th certification and its 9th country, and Burna Boy's 224th plaque worldwide.",
    href: "/dai-dai",
  },
  {
    date: "2026-08-08",
    category: "Streaming",
    text: "Love, Damini crosses 1.7 billion Spotify streams — Burna Boy's first album to the mark, and only the second Nigerian album in the platform's history to reach it.",
    href: "/records/firsts",
  },
  {
    date: "2026-08-08",
    category: "Charts",
    text: "The No. 1 runs roll on for “Dai Dai”: a 6th week in Germany, a 7th in Austria, a 5th in both the Netherlands and Sweden, a 2nd in Norway and another week on top in Italy — while it holds No. 2 in the UK for a third week and No. 2 on Spotify's global chart, now 78 days on that board.",
    href: "/dai-dai",
  },
  {
    date: "2026-08-07",
    category: "Streaming",
    text: "“Dai Dai” (Spanish Version) is out on every platform worldwide — a second studio cut of the World Cup anthem, sung in Shakira's native tongue.",
    href: "/dai-dai",
  },
  {
    date: "2026-08-07",
    category: "Streaming",
    text: "Career Spotify streams tick up to 10.65B across every lead and featured credit.",
    href: "/records/by-the-numbers",
  },
  {
    date: "2026-08-06",
    category: "Streaming",
    text: "300 million Spotify streams for “Dai Dai” — Burna Boy's 8th song past the mark, counting lead and featured credits, the most of any African act. Tems is closest with five; the song reached it in under three months.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-08-06",
    category: "Certifications",
    text: "Platinum in Portugal: AFP upgrades “Dai Dai” from Gold as the song logs an 11th week at No. 1 on the Top 200 Singles — its fifth Platinum-or-higher market, and Burna Boy's 47th certification of 2026.",
    href: "/dai-dai",
  },
  {
    date: "2026-08-06",
    category: "Streaming",
    text: "Within 15,000 listeners of the 60-million mark: Spotify monthly listeners set another all-time peak at 59,985,587, holding No. 37 in the world, with followers climbing to 17,277,212.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-08-06",
    category: "Streaming",
    text: "One million from sixth in the world: Burna Boy's YouTube monthly audience hits a new peak of 861 million, leaving him a single million behind Lady Gaga's 862M — no African artist has ever ranked this high. Shakira, his “Dai Dai” partner, sets her own new peak of 987 million.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-08-05",
    category: "Charts",
    text: "Germany crowns it the song of the summer: GfK Entertainment, which compiles the Official German Charts, names “Dai Dai” the country's Sommerhit 2026 — five weeks at No. 1 on the singles chart and close to 60 million German streams.",
    href: "/dai-dai",
  },
  {
    date: "2026-08-05",
    category: "Charts",
    text: "American radio comes around: “Dai Dai” climbs 11–9 on Billboard's Rhythmic Airplay chart — Burna Boy's fourth top 10 on the format, and the first for Shakira in 20 years, since “Hips Don't Lie” peaked at No. 5 in 2006.",
    href: "/dai-dai",
  },
  {
    date: "2026-08-05",
    category: "Charts",
    text: "Two new European peaks for “Dai Dai”: No. 5 on Denmark's official Track Top-40, up two places, and No. 8 on Hungary's MAHASZ Single Top 40 — its best position yet in both countries, and its 46th top-5 placing worldwide.",
    href: "/records/charts",
  },
  {
    date: "2026-08-05",
    category: "Streaming",
    text: "A new YouTube Music high: the monthly audience reaches 844 million — still the seventh-biggest ever recorded worldwide and the only African artist on that board. Spotify monthly listeners also hit a fresh all-time peak of 59,691,049, lifting him to No. 37 among all artists worldwide.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-08-04",
    category: "Streaming",
    text: "The historic Spotify run closes: after 25 days in total as the most-streamed song on Earth — the first African-artist No. 1 in the Global Daily chart's history — “Dai Dai” hands the top spot to Ariana Grande, bowing out at No. 3 with 4.48M daily streams and 75 days on the chart.",
    href: "/dai-dai",
  },
  {
    date: "2026-08-04",
    category: "Charts",
    text: "The streaks keep stretching: “Dai Dai” logs an 8th week at No. 1 in Switzerland, a 4th on France's SNEP chart, a 4th on Spotify's Global Weekly Top Songs list and a 6th atop Mediatraffic's United World Chart — while still leading the Official MENA Chart's latest week.",
    href: "/dai-dai",
  },
  {
    date: "2026-08-04",
    category: "Charts",
    text: "The “Dai Dai” chart sweep lands 11 new territories: No. 1 in Estonia and, on IFPI Latin America's new chart, Ecuador, plus improved peaks in Uruguay (2), Malaysia (5) and Croatia (13). Now 70 official chart entries, 27 countries at No. 1, and a career No. 1 tally of 46.",
    href: "/dai-dai",
  },
  {
    date: "2026-08-04",
    category: "Awards",
    text: "A year-by-year audit of 2010–2026 surfaces two missing wins: Rookie of the Year at The Headies 2012 (shared with Dammy Krane) and 2025 International Artist of the Year at the African Entertainment Awards USA. That is 82 wins from 234 nominations across 46 award bodies.",
    href: "/records/awards",
  },
  {
    date: "2026-08-04",
    category: "Certifications",
    text: "Platinum in Slovakia: “Dai Dai” is certified Platinum by ČNS IFPI, upgrading the Gold it earned in July — the anthem's third Platinum country after Spain and France, alongside its 2× Platinum (Latin) in the US.",
    href: "/certifications",
  },
  {
    date: "2026-08-03",
    category: "Tours",
    text: "London Stadium, again: Burna Boy announces a 2027 return to the 80,000-capacity ground — his third headline show there, after the 2023 debut that made him the first African artist to headline a UK stadium and the 2024 night that set the African concert box-office record. No date announced yet.",
    href: "/records/tours",
  },
  {
    date: "2026-08-03",
    category: "Charts",
    text: "Still the biggest song in the world: “Dai Dai” takes a 4th consecutive week at No. 1 on the Billboard Global 200 and a 6th consecutive week atop the Global 200 Excl. US.",
    href: "/records/charts",
  },
  {
    date: "2026-08-03",
    category: "Certifications",
    text: "Platinum in Sweden: “Location”, the Dave collaboration, is certified Platinum by IFPI Sverige for 12 million on-demand streams — its 14th country, and certification No. 223 worldwide.",
    href: "/certifications",
  },
  {
    date: "2026-08-03",
    category: "Streaming",
    text: "New YouTube peak: the monthly audience climbs to 840 million — still the seventh-biggest ever recorded worldwide and the only African artist on that board, with Lady Gaga (862M) next in reach.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-08-03",
    category: "Certifications",
    text: "Platinum at home: “WGFT”, the Gunna collaboration, is certified Platinum in Nigeria by TurnTable (TCSN) for 100,000 units — its third country after New Zealand and the UK, and certification No. 222 worldwide.",
    href: "/certifications",
  },
  {
    date: "2026-08-03",
    category: "Certifications",
    text: "Platinum in France: “Dai Dai” is certified Single Platine by SNEP, France's official body — 30 million equivalent streams for the Shakira collaboration, doubling the Gold it earned three weeks ago.",
    href: "/certifications",
  },
  {
    date: "2026-08-03",
    category: "Charts",
    text: "“Dai Dai” tops Norway's official singles chart — Burna Boy's 25th country No. 1 with the song, and his 44th chart-topping placement across 60 countries. It also reaches new peaks of No. 3 in Ireland, No. 6 in Finland, No. 10 in Australia and No. 13 in New Zealand.",
    href: "/records/charts",
  },
  {
    date: "2026-08-03",
    category: "Streaming",
    text: "Burna Boy passes 10.6 billion Spotify streams and 17.2 million followers, and holds at No. 38 in the world by monthly listeners with 59,482,941 — a new career peak.",
    href: "/records/by-the-numbers",
  },
  {
    date: "2026-08-01",
    category: "Streaming",
    text: "“Last Last” passes 600 million Spotify streams — 600,032,476 — becoming Burna Boy's first solo song to reach the mark, and still his most-streamed record without a feature.",
    href: "/music/last-last",
  },
  {
    date: "2026-07-30",
    category: "Charts",
    text: "Another No. 1: “Dai Dai” tops Venezuela's national chart, Record Report — taking the song to 22 country No. 1s and Burna Boy's career to 41 chart-topping placements across 58 countries.",
    href: "/records/charts",
  },
  {
    date: "2026-07-30",
    category: "Firsts & Records",
    text: "The only African artist in the top 15: Burna Boy places 15th on Chart Update's cross-platform dominance ranking with 1,409 points, on a list led by Bad Bunny, Drake and BTS, and also featuring Michael Jackson, Shakira and Taylor Swift.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-07-30",
    category: "Streaming",
    text: "A 24th day on top: “Dai Dai” holds No. 1 on Spotify's Global Daily Top Songs chart with 5,351,416 streams — 42 days inside the global Top 10 and 69 straight days on the chart, still the most-streamed song on Earth.",
    href: "/dai-dai",
  },
  {
    date: "2026-07-30",
    category: "Streaming",
    text: "58.48 million monthly listeners: a new all-time Spotify peak at 58,478,950, holding at No. 40 in the world, with 17,178,248 followers. Lagos remains his biggest city at 1,574,633 listeners, ahead of London (1,060,343), Abuja (674,733), Port Harcourt (635,922) and São Paulo (608,432).",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-07-30",
    category: "Charts",
    text: "A Polish top 5: “Dai Dai” jumps 15 places to a new peak of No. 4 on ZPAV's Streaming Top 100 in week 30 — the only Polish chart Burna Boy has ever entered, and now one of his 15 top-5 placings for the song.",
    href: "/records/charts",
  },
  {
    date: "2026-07-30",
    category: "Charts",
    text: "Ten days on top in Britain: “Dai Dai” has now spent 10 consecutive days at No. 1 on Apple Music UK. That is the platform's own daily chart — on the Official Singles Chart the song peaked at No. 2.",
    href: "/live-charts",
  },
  {
    date: "2026-07-29",
    category: "Streaming",
    text: "A 23rd day on top: “Dai Dai” holds No. 1 on Spotify's Global Daily Top Songs chart with 5,380,338 streams — 41 days inside the global Top 10 and 68 straight days on the chart, still the most-streamed song on Earth.",
    href: "/dai-dai",
  },
  {
    date: "2026-07-29",
    category: "Charts",
    text: "No. 1 on YouTube in 62 countries: “Dai Dai” is on 121 YouTube country charts, topping them from Brazil, the US and the UK to Nigeria, Kenya, South Africa and Angola — the single biggest platform footprint of Burna Boy's career.",
    href: "/live-charts",
  },
  {
    date: "2026-07-29",
    category: "Charts",
    text: "Three more countries for “Dai Dai”: No. 3 in Bulgaria (PROPHON), No. 3 in Uruguay (Monitor Latino) and No. 14 in Croatia (Billboard Croatia Songs). That takes the song to 56 official chart entries, and Burna Boy's career footprint to 57 countries.",
    href: "/records/charts",
  },
  {
    date: "2026-07-29",
    category: "Charts",
    text: "Three “Dai Dai” peaks were higher than recorded here: No. 3 in Singapore (RIAS), No. 9 in Hungary (MAHASZ Single Top 40) and No. 20 in South Africa (TOSAC). Singapore is the only chart there Burna Boy has ever entered — and he entered it at No. 3.",
    href: "/records/charts",
  },
  {
    date: "2026-07-29",
    category: "Streaming",
    text: "One for the summer: “Dai Dai” is added to Songs of Summer 2026, Spotify's editors' pick of the season — the playlist's newest intake, alongside Yung Miami, Morgan Wallen, BabyChiefDoIt and Aitana.",
    href: "/dai-dai",
  },
  {
    date: "2026-07-29",
    category: "Streaming",
    text: "Past 800 million on YouTube: the monthly audience climbs another 21M to a new peak of 805 million — the first African artist ever to go that high, and still the seventh-biggest audience ever recorded worldwide.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-07-29",
    category: "Charts",
    text: "No. 1 in 12 countries on Deezer: “Dai Dai” is charting on 55 Deezer country charts — top of the pile in Colombia, France, Germany, Spain, Poland, Turkey, Croatia, Czechia, Israel, Slovakia, South Africa and the UAE.",
    href: "/live-charts",
  },
  {
    date: "2026-07-29",
    category: "Charts",
    text: "A huge Japanese climb: “Dai Dai” surges to No. 25 on the Billboard Japan Hot 100 in its 5th week, passing the No. 38 peak of Bruno Mars & Lady Gaga's “Die With A Smile”. It also debuts at No. 12 on Oricon's Digital Singles chart with 1,914 downloads.",
    href: "/records/charts",
  },
  {
    date: "2026-07-29",
    category: "Certifications",
    text: "Gold in Greece: “Dai Dai” is certified by IFPI Greece — the World Cup anthem's 8th certification, and the first Burna Boy record to be certified there.",
    href: "/certifications",
  },
  {
    date: "2026-07-29",
    category: "Firsts & Records",
    text: "A Hollywood soundtrack credit: Burna Boy is executive music consultant on the “Children of Blood and Bone” film, due in cinemas in January 2027 — his first credit shaping the music of a major studio release rather than appearing on one.",
    href: "/about",
  },
  {
    date: "2026-07-27",
    category: "Firsts & Records",
    text: "600 million views in 67 days: the “Dai Dai” video becomes the fastest of either Burna Boy's or Shakira's career to the mark, and the first and only 2026 music video to reach it.",
    href: "/dai-dai",
  },
  {
    date: "2026-07-27",
    category: "Charts",
    text: "A first US top five on a sales chart: “Dai Dai” climbs nine places to No. 2 on Billboard's Digital Song Sales chart, the second best-selling digital single in the country this week.",
    href: "/dai-dai",
  },
  {
    date: "2026-07-27",
    category: "Charts",
    text: "New peaks across three more countries: “Dai Dai” hits No. 5 in Latvia (+5), No. 6 in Israel (+7) and No. 7 in Denmark (+6) — and holds No. 1 on The Official MENA Chart for a third straight week.",
    href: "/records/charts",
  },
  {
    date: "2026-07-27",
    category: "Awards",
    text: "Two more nominations: “Dai Dai” is up for OMG Collaboration at the 2026 Premios Juventud, while Burna Boy takes three at this year's AFRIMMA — Artist of the Year, Album of the Year for “No Sign of Weakness”, and the Crossing Boundaries With Music Award.",
    href: "/records/awards",
  },
  {
    date: "2026-07-27",
    category: "Streaming",
    text: "58.27 million monthly listeners: another all-time Spotify peak at 58,269,694, holding at No. 40 in the world. “Dai Dai” passes 257 million streams and a 22nd day at No. 1 on the Global Daily chart with 5,331,621.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-07-27",
    category: "Charts",
    text: "Iceland makes 21: “Dai Dai” jumps nine places to No. 1 on Billboard's Iceland Songs chart — a 21st country at No. 1 and Burna Boy's 40th chart-topping placement worldwide.",
    href: "/records/charts",
  },
  {
    date: "2026-07-27",
    category: "Charts",
    text: "Four new countries and two big climbs on Billboard's international charts: “Dai Dai” debuts in Chile (No. 14), Croatia (No. 14), Peru (No. 23) and Bolivia (No. 25), while Romania surges 16 places to No. 5 and Brazil rises 32 to No. 27.",
    href: "/records/charts",
  },
  {
    date: "2026-07-27",
    category: "Charts",
    text: "A 20th country conquered: “Dai Dai” climbs four places to No. 1 on the Czech Republic's official singles chart in its 7th week — taking Burna Boy to 39 chart-topping placements worldwide.",
    href: "/records/charts",
  },
  {
    date: "2026-07-27",
    category: "Charts",
    text: "Five weeks atop the United World Chart: “Dai Dai” holds No. 1 on Mediatraffic's global ranking with 375,000 points for the week to 1 August — ahead of Ariana Grande and Tame Impala.",
    href: "/dai-dai",
  },
  {
    date: "2026-07-27",
    category: "Charts",
    text: "The numbers behind the Hot 100 jump: “Dai Dai” drew 8.6 million US streams (up 69%), 13.9 million in radio airplay audience (up 11%) and 7,000 sold (up 322%) in the 17–23 July tracking week, per Luminate — carrying it 42-17. It is Burna Boy's second Hot 100 top 40 hit and his first in a lead role.",
    href: "/dai-dai",
  },
  {
    date: "2026-07-27",
    category: "Charts",
    text: "A first Canadian top 10: “Dai Dai” rises to a new peak of No. 3 on the Billboard Canadian Hot 100 — Burna Boy's first top 10 there in his career, having never placed a song higher than No. 14. It is also Shakira's first Canadian top 10 since “She Wolf” in 2009.",
    href: "/records/charts",
  },
  {
    date: "2026-07-27",
    category: "Charts",
    text: "Five weeks on top of the world: “Dai Dai” holds No. 1 on Billboard's Global Excl. U.S. chart for a 5th week and the Global 200 for a 3rd, on the charts dated 1 August — ahead of BTS, Ariana Grande and Justin Bieber on both.",
    href: "/dai-dai",
  },
  {
    date: "2026-07-27",
    category: "Charts",
    text: "A No. 17 peak on the Billboard Hot 100: “Dai Dai” surges 25 places on the chart dated 1 August, becoming the highest-charting official World Cup song in Hot 100 history and Burna Boy's second-highest placing ever, behind only “WGFT” at No. 16.",
    href: "/records/charts",
  },
  {
    date: "2026-07-27",
    category: "Charts",
    text: "A new Spanish peak: “Dai Dai” climbs to No. 2 on PROMUSICAE's official chart, days after going Platinum there. In Switzerland it takes a 7th week at No. 1 — the longest run atop the Swiss chart by any song this year.",
    href: "/records/charts",
  },
  {
    date: "2026-07-27",
    category: "Streaming",
    // Corrected 24 Sep 2026. It said "holds a 21st day" — a day the 26 Jul entry
    // already logged, on the date a sibling entry logs the 22nd — and "the only
    // songs … this year", though Djo's "End of Beginning" (32) and "Beauty And A
    // Beat" (31) also passed 20 days in 2026. Neither is a 2026 release.
    text: "Over 20 days at the summit: “Dai Dai” joins BTS's “Swim” as the only 2026 releases to spend more than 20 days at No. 1 on Spotify's Global Daily chart.",
    href: "/dai-dai",
  },
  {
    date: "2026-07-27",
    category: "Firsts & Records",
    text: "A 33rd day as the world's most-viewed video: the “Dai Dai” clip stays No. 1 on YouTube worldwide and in 59 countries, now past 6.1 million likes. It also holds a 33rd day atop Apple Music's European chart, a 7th worldwide, and a 23rd day at No. 1 on worldwide iTunes.",
    href: "/dai-dai",
  },
  {
    date: "2026-07-27",
    category: "Streaming",
    text: "A new peak on the Global Digital Artist ranking: Burna Boy lifts two places to No. 13 with 1,721 points.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-07-26",
    category: "Streaming",
    text: "Past 250 million Spotify streams: “Dai Dai” reaches 252,165,445 — up more than five million in a day. “Last Last” closes on 600 million (598,991,932), still Burna Boy's most-streamed solo song.",
    href: "/dai-dai",
  },
  {
    date: "2026-07-26",
    category: "Streaming",
    text: "A 21st day on top: “Dai Dai” holds No. 1 on Spotify's Global Daily Top Songs chart with 5,383,879 streams — 21 days at the summit, 39 days inside the global Top 10 and 66 straight days on the chart.",
    href: "/dai-dai",
  },
  {
    date: "2026-07-26",
    category: "Charts",
    text: "A first No. 1 in India: “Dai Dai” climbs to the top of the IMI International Top 20 Singles Chart — the 19th country where the World Cup anthem has topped the official singles chart, and Burna Boy's first chart-topper in India.",
    href: "/records/charts",
  },
  {
    date: "2026-07-26",
    category: "Certifications",
    text: "Platinum in Spain: “Dai Dai” is certified Platinum by PROMUSICAE for 100,000 units — an upgrade from Gold, and the song's biggest certification outside the US.",
    href: "/certifications",
  },
  {
    date: "2026-07-26",
    category: "Charts",
    text: "No. 1 on iTunes in 70 countries: “Dai Dai” adds Latvia to a list running from Anguilla and Argentina to the UK and USA. It also hits a new Deezer Worldwide Top 100 peak of No. 13, charting in 57 countries.",
    href: "/dai-dai",
  },
  {
    date: "2026-07-26",
    category: "Streaming",
    text: "A new peak on YouTube Music's Weekly Top Artists chart: Burna Boy rises six places to No. 12 on 135,497,061 plays — the highest any African artist has placed, and the most plays an African artist has gained in a single week.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-07-26",
    category: "Charts",
    text: "A third week atop the French singles chart: “Dai Dai” holds No. 1 on SNEP's Official Singles Chart — his longest run at No. 1 on any national chart.",
    href: "/records/charts",
  },
  {
    date: "2026-07-26",
    category: "Streaming",
    text: "Past 58 million monthly listeners: Burna Boy sets another all-time Spotify peak at 58,066,513 and climbs to No. 40 in the world — a new career-best rank, with Lagos alone now past 1.54 million listeners.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-07-25",
    category: "Streaming",
    text: "A 20th day on top: “Dai Dai” holds No. 1 on Spotify's Global Daily Top Songs chart with 6,261,783 streams — 20 days at the summit, 38 days inside the global Top 10 and 65 straight days on the chart.",
    href: "/dai-dai",
  },
  {
    date: "2026-07-25",
    category: "Streaming",
    text: "57.29 million monthly listeners: a new all-time Spotify peak of 57,292,855 — Burna Boy holds at No. 41 in the world, with 17.1 million followers. Lagos alone accounts for 1.5 million of those listeners, ahead of London on 1.02 million.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-07-25",
    category: "Charts",
    text: "A new Malaysian peak for “Dai Dai”: the Shakira collaboration climbs five places to No. 12 on RIM's Top 20 most-streamed international singles in week 29, up from No. 17 — its second week on the chart.",
    href: "/dai-dai",
  },
  {
    date: "2026-07-25",
    category: "Charts",
    text: "A new career peak on Spotify's Global Top Artists chart: Burna Boy reaches No. 64 for the week of 17–23 July — behind only CKay (No. 56) and Asake (No. 63) among Nigerian artists.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-07-25",
    category: "Firsts & Records",
    text: "A month on top of YouTube: the “Dai Dai” video has now spent 30 straight days as the most-viewed music video in the world — an eight-week run at No. 1 globally, past 5.9 million likes, and still No. 1 in 55 countries.",
    href: "/dai-dai",
  },
  {
    date: "2026-07-25",
    category: "Charts",
    text: "Apple Music and iTunes milestones: “Dai Dai” reaches a 30th day at No. 1 on Apple Music's European chart, and has now spent 22 days atop the worldwide iTunes songs chart — and it is No. 1 on Apple Music in 26 countries.",
    href: "/dai-dai",
  },
  {
    date: "2026-07-24",
    category: "Charts",
    text: "A new UK peak: “Dai Dai” climbs to No. 2 (+3) on the Official Singles Chart — by far the highest-charting FIFA World Cup song in UK history.",
    href: "/dai-dai",
  },
  {
    date: "2026-07-24",
    category: "Charts",
    text: "Italy conquered: “Dai Dai” reaches No. 1 (+5) on Italy's FIMI Top 100 — Burna Boy's 18th country at No. 1 for the World Cup anthem.",
    href: "/dai-dai",
  },
  {
    date: "2026-07-24",
    category: "Streaming",
    text: "56.93 million monthly listeners: Burna Boy sets yet another all-time Spotify peak — 56,934,448, No. 42 in the world.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-07-24",
    category: "Charts",
    text: "New Zealand joins in: “Dai Dai” debuts at No. 20 on the official RMNZ Aotearoa Top 40 Singles Chart.",
    href: "/records/charts",
  },
  {
    date: "2026-07-24",
    category: "Charts",
    text: "Fresh peaks across Europe: “Dai Dai” hits new highs of No. 5 (+9) in Ireland and No. 12 (+23) in Finland.",
    href: "/dai-dai",
  },
  {
    date: "2026-07-24",
    category: "Streaming",
    text: "An 18th day on top: “Dai Dai” holds No. 1 on Spotify's Global Daily Top Songs chart (6.23M streams), and takes a 3rd week atop the Weekly chart with a new high of 40.28 million streams.",
    href: "/dai-dai",
  },
  {
    date: "2026-07-24",
    category: "Charts",
    text: "Europe keeps it locked: “Dai Dai” spends a 5th week at No. 1 in Austria, a 4th in Germany, and a 3rd in both the Netherlands and Sweden.",
    href: "/dai-dai",
  },
  {
    date: "2026-07-23",
    category: "Streaming",
    text: "533 million views: the official “Dai Dai” video keeps climbing — still Burna Boy's first video past 500M and the most-viewed music video of 2026.",
    href: "/dai-dai",
  },
  {
    date: "2026-07-23",
    category: "Streaming",
    text: "784 million on YouTube: Burna Boy's monthly-audience peak climbs another 37M to a new high — the highest of any African artist, and the seventh-biggest ever recorded worldwide.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-07-23",
    category: "Charts",
    text: "Australia rebounds: “Dai Dai” re-enters the ARIA Official Top 50 at a new peak of No. 12 — up from its earlier No. 32.",
    href: "/dai-dai",
  },
  {
    date: "2026-07-23",
    category: "Charts",
    text: "Sweden crowns it: “Dai Dai” hits No. 1 on Sverigetopplistan, Sweden's official singles chart — another country at the top for Shakira and Burna Boy's World Cup anthem.",
    href: "/records/charts",
  },
  {
    date: "2026-07-23",
    category: "Charts",
    text: "Hungary makes 69: “Dai Dai” is now No. 1 on the iTunes Top Songs chart in 69 countries.",
    href: "/dai-dai",
  },
  {
    date: "2026-07-23",
    category: "Streaming",
    text: "56.52 million monthly listeners: Burna Boy sets another all-time Spotify peak at 56,517,687 and climbs to No. 42 in the world — the first African artist ever past 56 million.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-07-23",
    category: "Charts",
    text: "A 17th day on top: “Dai Dai” returns to No. 1 on Spotify's Global Daily Top Songs chart with 6.40 million streams — 17 days at the summit for the World Cup anthem.",
    href: "/dai-dai",
  },
  {
    date: "2026-07-23",
    category: "Charts",
    text: "Austria makes 68: “Dai Dai” is now No. 1 on the iTunes Top Songs chart in 68 countries.",
    href: "/dai-dai",
  },
  {
    date: "2026-07-23",
    category: "Charts",
    text: "A second day on top: “Dai Dai” holds No. 1 on the Apple Music Global Top 100 — the only song by an African male artist ever to lead that chart.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-07-22",
    category: "Firsts & Records",
    text: "Past Michael Jackson: a monthly audience of 747 million on YouTube moves Burna Boy ahead of Jackson's 741M, to the seventh-biggest audience ever recorded worldwide — and the only one belonging to an African artist.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-07-22",
    category: "Streaming",
    text: "Two hundred days and counting: “Last Last” has now spent 200 consecutive days on Apple Music's Global Top 100, peaking at No. 12 — no other African song has managed even 120.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-07-22",
    category: "Firsts & Records",
    text: "The “Dai Dai” video passes 500 million YouTube views in under two months — now 507 million, Burna Boy's first music video to reach the mark, the 12th fastest ever to do it (59 days) and the world's most-viewed music video of 2026.",
    href: "/dai-dai",
  },
  {
    date: "2026-07-22",
    category: "Charts",
    text: "“Dai Dai” tops Panama's PRODUCE International Chart, and sets new peaks of No. 13 in Denmark, No. 21 in Romania and No. 36 in Brazil.",
    href: "/dai-dai",
  },
  {
    date: "2026-07-22",
    category: "Charts",
    text: "Europe keeps “Dai Dai” on top — a 3rd week at No. 1 on Germany's official singles chart and a 2nd week at No. 1 on France's SNEP chart, the two biggest music markets on the continent.",
    href: "/dai-dai",
  },
  {
    date: "2026-07-22",
    category: "Charts",
    text: "“Dai Dai” tops the daily Spotify, Apple Music, iTunes, YouTube, Deezer and Shazam charts across dozens of countries worldwide, and reaches a new No. 5 peak in Costa Rica.",
    href: "/dai-dai",
  },
  {
    date: "2026-07-22",
    category: "Streaming",
    text: "55.95 million monthly listeners: Burna Boy becomes the first African artist in Spotify history to reach 55 million — a new all-time peak of 55,954,318, now No. 44 in the world.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-07-22",
    category: "Streaming",
    text: "A single-day record: “Dai Dai” drew a new high of 6.72 million Spotify streams in one day — the first time an African artist's song has crossed 6 million daily streams — as the song ran to a 16th day at No. 1 on the global chart.",
    href: "/dai-dai",
  },
  {
    date: "2026-07-22",
    category: "Firsts & Records",
    text: "First on a new chart: Burna Boy becomes the first African artist to top Spotify's newly launched Global Music Video Chart, with “Dai Dai” No. 1 on the inaugural ranking.",
    href: "/records/firsts",
  },
  {
    date: "2026-07-22",
    category: "Charts",
    text: "Burna Boy is once again the No. 1 best-selling African artist of all time by equivalent album sales — 14.46 million (per ChartMasters), narrowly ahead of Wizkid.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-07-21",
    category: "Charts",
    text: "“Dai Dai” hits a new Billboard Hot 100 peak of No. 42 (up 13) in its 5th week — extending Burna Boy's record for the most Hot 100 entries by an African artist.",
    href: "/dai-dai",
  },
  {
    date: "2026-07-21",
    category: "Charts",
    text: "“Dai Dai” extends its global reign — a 2nd week at No. 1 on the Billboard Global 200 and a 4th week atop the Global 200 Excl. US (charts dated 25 July).",
    href: "/dai-dai",
  },
  {
    date: "2026-07-21",
    category: "Charts",
    text: "A first on Latin radio: “Dai Dai” rises to No. 1 on Billboard's Latin Airplay chart — Burna Boy's first No. 1 there, and Shakira's record-extending 25th, the most by any woman.",
    href: "/dai-dai",
  },
  {
    date: "2026-07-21",
    category: "Charts",
    text: "“Dai Dai” tops iTunes worldwide — No. 1 on the iTunes song chart in 67 countries, including the US, UK, Italy, New Zealand, Canada, France, India, Spain and Portugal.",
    href: "/dai-dai",
  },
  {
    date: "2026-07-20",
    category: "Charts",
    text: "“Dai Dai” conquers Portugal — No. 1 on the AFP Official Top 200 Singles chart, and now certified Gold there.",
    href: "/dai-dai",
  },
  {
    date: "2026-07-20",
    category: "Streaming",
    text: "747 million on YouTube Music: Burna Boy's monthly audience climbs to a new peak of 747M, and he rises to No. 18 on YouTube Music's Weekly Top Artists chart — the highest ever for an African artist.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-07-20",
    category: "Charts",
    text: "“Dai Dai” stays on top: a fourth straight week at No. 1 on Mediatraffic's United World Chart, back to No. 1 on the Global Shazam chart (over 400,000 Shazams in 24 hours), and a new No. 5 peak in the Czech Republic.",
    href: "/dai-dai",
  },
  {
    date: "2026-07-19",
    category: "Firsts & Records",
    text: "History made: Shakira & Burna Boy performed “Dai Dai” at the first-ever FIFA World Cup Final halftime show — Burna Boy the first African artist to perform at a World Cup Final halftime show, on a bill with Madonna, BTS & Justin Bieber.",
    href: "/dai-dai",
  },
  {
    date: "2026-07-19",
    category: "Streaming",
    text: "“Dai Dai” crosses 200 million Spotify streams in just 65 days — Burna Boy's 15th song past 200M, the most of any African artist.",
    href: "/dai-dai",
  },
  {
    date: "2026-07-19",
    category: "Charts",
    text: "More new charts for “Dai Dai”: No. 10 on the global Apple Music Top Songs chart — Burna Boy's second straight year in the global Apple Music Top 10, after Gunna's “WGFT” (No. 8, 2025) — and a No. 17 debut in Malaysia (RIM).",
    href: "/dai-dai",
  },
  {
    date: "2026-07-18",
    category: "Charts",
    text: "A UK first: “Dai Dai” becomes the first FIFA World Cup song ever to reach the Official Singles Top 10, peaking at No. 5 — the highest-charting World Cup song in UK history, surpassing Shakira's own “Waka Waka” (No. 21 in 2010).",
    href: "/dai-dai",
  },
  {
    date: "2026-07-17",
    category: "Charts",
    text: "More “Dai Dai” climbs: the World Cup anthem hits new peaks of No. 5 in the UK, No. 6 in Italy, No. 14 in Ireland and No. 35 in Finland on their official singles charts.",
    href: "/dai-dai",
  },
  {
    date: "2026-07-17",
    category: "Tours",
    text: "Uganda's Triplets Ghetto Kids will join Shakira and Burna Boy on stage for “Dai Dai” at the 2026 World Cup Final halftime show on 19 July — Shakira invited the viral Kampala dance group herself.",
    href: "/dai-dai",
  },
  {
    date: "2026-07-16",
    category: "Charts",
    text: "Fresh “Dai Dai” peaks confirmed: the World Cup anthem reaches No. 2 in Lithuania, No. 3 in Nigeria and Uruguay, No. 9 in Poland and No. 12 in South Africa, and debuts at No. 15 in New Zealand — now a No. 1 in 15 countries.",
    href: "/dai-dai",
  },
  {
    date: "2026-07-16",
    category: "Streaming",
    text: "714 million on YouTube: Burna Boy becomes the first African artist in history to pass 700 million monthly audience on YouTube Music — now at 714 million, the biggest of any African artist.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-07-16",
    category: "Charts",
    text: "No. 1 in the Middle East and Luxembourg: “Dai Dai” tops the Official MENA Chart's Top 20 and Luxembourg's Billboard chart, debuts at No. 14 in Egypt and climbs to new peaks of No. 26 in Hungary and No. 21 in Israel.",
    href: "/records/charts",
  },
  {
    date: "2026-07-16",
    category: "Certifications",
    text: "40 certifications in a year: fresh Gold plaques for “Dai Dai” in Hungary (MAHASZ) and Slovakia (ČNS IFPI) take Burna Boy past 40 international certifications in 2026 — the most any African artist has earned in a single calendar year.",
    href: "/certifications",
  },
  {
    date: "2026-07-14",
    category: "Streaming",
    text: "The biggest song in the world: “Dai Dai” is No. 1 on Spotify's Global chart — the most-streamed song on the planet, topping both the Weekly and Daily Top Songs Global charts.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-07-14",
    category: "Charts",
    text: "#55 on the Billboard Hot 100: “Dai Dai” climbs 12 places to a new peak in its fourth week — and the Shakira & Burna Boy World Cup anthem is still rising elsewhere, hitting new highs on the Canadian Hot 100 (No. 16), in the Czech Republic (No. 8) and Singapore (No. 20), plus a No. 10 debut in Latvia.",
    href: "/records/charts",
  },
  {
    date: "2026-07-13",
    category: "Firsts & Records",
    text: "No. 1 on the Billboard Global 200: “Dai Dai” becomes the first song by an African artist to top Billboard's flagship worldwide chart, per Billboard — Burna Boy's third week atop the Global 200 Excl. US too.",
    href: "/records/firsts",
  },
  {
    date: "2026-07-13",
    category: "Charts",
    text: "No. 1 in France: “Dai Dai” climbs to the top of France's official SNEP Singles Chart (+2 from No. 3) — a major-market chart-topper for the Shakira & Burna Boy anthem, which also just went Gold there.",
    href: "/records/charts",
  },
  {
    date: "2026-07-13",
    category: "Certifications",
    text: "Gold in France: “Dai Dai” is certified Single Or by SNEP, France's official body — the tier SNEP awards at 15 million equivalent streams.",
    href: "/certifications",
  },
  {
    date: "2026-07-13",
    category: "Charts",
    text: "iTunes domination: the World Cup anthem “Dai Dai” has topped Apple's Worldwide iTunes Song chart and reached No. 1 on national iTunes download charts in more than 55 countries, from Argentina and Canada to Nigeria and the UAE.",
    href: "/records/charts",
  },
  {
    date: "2026-07-12",
    category: "Streaming",
    text: "699 million on YouTube: Burna Boy's monthly-audience peak climbs to a new high — the biggest of any African artist, and one of only a handful of acts anywhere to have gone that high.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-07-11",
    category: "Tours",
    text: "On the bill in Rotterdam: Burna Boy plays the North Sea Jazz Festival's landmark 50th edition on Saturday 11 July, a marquee name alongside John Legend & The Roots, Diana Krall and Thundercat.",
    href: "/records/tours",
  },
  {
    date: "2026-07-11",
    category: "Firsts & Records",
    text: "Oceania records stack up: the No Sign of Weakness run grossed $3.12M from 30,946 tickets across its four shows — the highest-grossing tour and most tickets ever by an African act in the region.",
    href: "/records/firsts",
  },
  {
    date: "2026-07-11",
    category: "Charts",
    text: "Uruguay joins the map for “Dai Dai”: the Shakira collaboration debuts at No. 5 on the CUD Monthly Digital Chart for June.",
    href: "/records/charts",
  },
  {
    date: "2026-07-09",
    category: "Charts",
    text: "Fresh “Dai Dai” peaks: No. 8 in Italy, No. 13 in the UK, No. 16 in Ireland, No. 10 on Poland's streaming chart and No. 32 in Australia — plus a No. 44 debut in Finland.",
    href: "/records/charts",
  },
  {
    date: "2026-07-09",
    category: "Awards",
    text: "Now 80 career award wins: Burna Boy's Best Afrobeats Entertainer trophy from the 2023 IRAWMA is confirmed against the ceremony's own winners list, across 43 award bodies from 206 nominations.",
    href: "/records/awards",
  },
  {
    date: "2026-07-09",
    category: "Charts",
    text: "Argentina makes 13: “Dai Dai” hits No. 1 on the Billboard Argentina Hot 100 — a 13th country where the Shakira collaboration has topped the chart.",
    href: "/records/charts",
  },
  {
    date: "2026-07-09",
    category: "Streaming",
    text: "New No. 1 on YouTube Music: Burna Boy's 662 million monthly audience peak is now the highest of any African artist, overtaking Tyla.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-07-09",
    category: "Certifications",
    text: "“Dai Dai” with Shakira goes 2× Latin Platinum: the RIAA certifies it for over 120,000 units in the US Latin market.",
    href: "/certifications",
  },
  {
    date: "2026-07-05",
    category: "Tours",
    text: "The 2026 FIFA World Cup Final halftime show lineup was revealed — Burna Boy the first African artist ever on a World Cup halftime bill, alongside Madonna, Shakira, BTS, Justin Bieber and Coldplay (19 July).",
    href: "/records/tours",
  },
  {
    date: "2026-07-05",
    category: "Charts",
    text: "Another No. 1 for “Dai Dai”: it tops Greece's official IFPI singles chart — a 12th chart-topping country.",
    href: "/records/charts",
  },
  {
    date: "2026-07-05",
    category: "Charts",
    text: "More climbs for “Dai Dai”: up to No. 3 in Portugal, No. 15 in the Czech Republic and No. 26 in Israel, plus a debut at No. 22 in Denmark.",
    href: "/records/charts",
  },
  {
    date: "2026-07-05",
    category: "Charts",
    text: "A new market for “Dai Dai”: a debut at No. 25 on Singapore's official RIAS chart.",
    href: "/records/charts",
  },
  {
    date: "2026-07-05",
    category: "Charts",
    text: "More new peaks for “Dai Dai”: No. 6 in Portugal, No. 19 in Canada, No. 39 in Brazil and No. 67 on the US Billboard Hot 100.",
    href: "/records/charts",
  },
  {
    date: "2026-07-05",
    category: "Streaming",
    text: "50 million Spotify monthly listeners: Burna Boy becomes the first African artist in history to reach the mark.",
    href: "/records/firsts",
  },
  {
    date: "2026-07-05",
    category: "Charts",
    text: "A new peak of No. 3 on the Billboard Global 200 — “Dai Dai” jumps six places on the world's biggest chart.",
    href: "/records/charts",
  },
  {
    date: "2026-07-05",
    category: "Charts",
    text: "New peaks for “Dai Dai”: No. 1 in Lebanon and a new high of No. 2 in India.",
    href: "/records/charts",
  },
  {
    date: "2026-07-05",
    category: "Streaming",
    text: "644 million monthly audience on YouTube Music — the first Nigerian artist past 600 million, now second among African artists behind only Tyla.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-07-05",
    category: "Certifications",
    text: "Gold in Spain: “Dai Dai” is certified Gold by Promusicae, past 50,000 units sold.",
    href: "/certifications",
  },
  {
    date: "2026-07-05",
    category: "Charts",
    text: "Up to No. 3 in France: “Dai Dai” climbs to a new peak on the SNEP official singles chart.",
    href: "/records/charts",
  },
  {
    date: "2026-07-05",
    category: "Charts",
    text: "Now No. 1 on both of Belgium's regional charts at once: “Dai Dai” tops the Flanders Top 50 after already leading Wallonia.",
    href: "/records/charts",
  },
  {
    date: "2026-07-05",
    category: "Lifestyle",
    // These three garage entries all carry the same catch-up date, and each
    // used to close with a running collection total: 19 cars/$18M here, 15
    // cars/$16.46M below, 18 cars/$17M below that. Three sizes and three
    // valuations for one garage, all dated the same day. The two higher pairs
    // were the aggregator-era counts that data/cars.ts has since re-priced and
    // re-classified — five of those vehicles are now carried as sold or
    // unconfirmed and are out of the live totals by rule ("Live totals (count
    // + value) count CURRENT cars only"). So the total is stated once, on the
    // entry that reports the site's own verified position. It read from
    // cars.ts until 5 Oct 2026, which made a 5 Jul entry count the car of
    // 23 Sep; it now states that day's garage, typed, as every dated entry
    // states its own day's totals (owner ruling, 4 Oct 2026). The acquisitions
    // themselves are the news and are untouched.
    text: "A vintage Ferrari Testarossa joins the fleet — spotted in London before being moved into his Lagos penthouse.",
    href: "/records/cars",
  },
  {
    date: "2026-07-05",
    category: "Lifestyle",
    // As the entry first shipped (e28dd5ea): 15 cars, $16.46M — the total before
    // the 8 Sep correction re-converted the Chiron, which its own entry above
    // records. Interpolated, this read 16 cars / $17.54M (C-02).
    text: "Two Mercedes-Maybach GLS 600s: Burna Boy bought a pair — gifting one to his mother and keeping the other for his own garage — with his confirmed collection now at 15 cars worth a reported $16.46M.",
    href: "/records/cars",
  },
  {
    date: "2026-07-05",
    category: "Lifestyle",
    text: "A ₦9 billion one-of-one Bugatti Chiron — billed as the world's first widebody Chiron — now leads the garage, alongside a new Ferrari SF90 Spider.",
    href: "/records/cars",
  },
  {
    date: "2026-07-03",
    category: "Tours",
    text: "Five major European festivals headlined in one summer: We Love Green in Paris, SummerJam in Cologne, Gurtenfestival in Bern, Paléo in Nyon and Lollapalooza Berlin — all in 2024.",
    href: "/records/tours/festivals",
  },
  {
    date: "2026-07-03",
    category: "Charts",
    text: "A jump of nine in Italy: “Dai Dai” reaches a new peak of No. 10 on the FIMI Official Singles Chart.",
    href: "/records/charts",
  },
  {
    date: "2026-07-03",
    category: "Charts",
    text: "Up to No. 18 in the UK: “Dai Dai” climbs again on the Official Singles Chart, its 5th week there.",
    href: "/records/charts",
  },
  {
    date: "2026-07-03",
    category: "Charts",
    text: "No. 1 in Germany: “Dai Dai” tops the Top 100 Singles Chart there this week.",
    href: "/records/charts",
  },
  {
    date: "2026-07-03",
    category: "Charts",
    text: "Up five spots in Ireland: “Dai Dai” climbs to No. 27 on the Official Irish Singles Chart, its 5th week there.",
    href: "/records/charts",
  },
  {
    date: "2026-07-03",
    category: "Streaming",
    text: "47.87 million monthly listeners on Spotify — yet another all-time peak, still the highest ever recorded for an African artist.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-07-03",
    category: "Charts",
    text: "A leap from No. 60 to No. 5 in Lithuania: “Dai Dai” makes its biggest jump yet, now in its 5th week on the AGATA chart.",
    href: "/records/charts",
  },
  {
    date: "2026-07-03",
    category: "Charts",
    text: "Up to No. 2 in Norway: “Dai Dai” climbs again in its 6th week on the VG-lista chart.",
    href: "/records/charts",
  },
  {
    date: "2026-07-03",
    category: "Tours",
    text: "Seven headline sets and counting at Afro Nation: five in Portugal (2019, 2022, 2023, 2025, 2026), plus Miami and Detroit in 2023.",
    href: "/records/tours/festivals",
  },
  {
    date: "2026-07-03",
    category: "Charts",
    text: "A new high for “Dai Dai” in Australia: No. 47 on the ARIA Top 50.",
    href: "/records/charts",
  },
  {
    date: "2026-07-03",
    category: "Charts",
    text: "A new market for “Dai Dai”: a debut at No. 7 in Ecuador.",
    href: "/records/charts",
  },
  {
    date: "2026-07-03",
    category: "Streaming",
    text: "592 million monthly audience peak on YouTube Music — third among African artists, behind only Tyla and Moliy, and still climbing.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-07-03",
    category: "Awards",
    text: "Ghana Music Awards UK confirmed as its own ceremony, separate from the main Ghana Music Awards — the career tally now reads 79 wins from 206 nominations across 43 award bodies worldwide.",
    href: "/records/awards",
  },
  {
    date: "2026-07-01",
    category: "Streaming",
    text: "No other African artist has ever cracked the top 4 on Spotify's Global Daily chart — Burna Boy is the only one to ever reach No. 1.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-07-01",
    category: "Firsts & Records",
    text: "No. 1 on Spotify's Global Daily chart: “Dai Dai” just made Burna Boy the first African artist ever to top it — and the highest-peaking FIFA World Cup anthem in the chart's history.",
    href: "/records/firsts",
  },
  {
    date: "2026-07-01",
    category: "Streaming",
    text: "47.38 million monthly listeners on Spotify — a new all-time peak, and the highest ever recorded for an African artist.",
    href: "/records/africas-biggest",
  },
  {
    date: "2026-07-01",
    category: "Charts",
    text: "A brand-new market: “Dai Dai” debuted at No. 60 on the Billboard Japan Hot 100.",
    href: "/records/charts",
  },
  {
    date: "2026-07-01",
    category: "Charts",
    text: "Six new chart peaks in one week for “Dai Dai”: No. 3 in Spain, No. 14 in Hungary, No. 38 in Israel, No. 24 in Canada, No. 63 in Brazil and No. 74 in the US.",
    href: "/records/charts",
  },
  // 21 Nov 2026: the 1 Jul entry "Platinum in South Africa too — “Last Last”
  // pushed the worldwide certification count to 213." came out with the plaque,
  // on the owner's word, until he finds a source (app/data/certifications.ts,
  // the "Last Last" row). Its guid's slot is retired in app/lib/feedGuid.ts;
  // drop that slot if the entry is ever put back here.
  {
    date: "2026-07-01",
    category: "Firsts & Records",
    text: "No other African artist has held both a UK No. 1 album and a UK No. 1 single — until Burna Boy, now also the most certified African artist worldwide.",
    href: "/records/firsts",
  },
];

