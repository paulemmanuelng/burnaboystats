import { describe, it, expect } from "vitest";

import {
  allItems,
  COUNTRIES as CERT_COUNTRIES,
  totalAwards,
  countryCount as certCountryCount,
} from "../app/data/certifications";
import {
  allChartItems,
  chartEntryCount,
  numberOnes,
  chartCountryCount,
} from "../app/data/charts";
import { allNoms, totalWins, totalNominations, ceremonyCount } from "../app/data/awards";
import { countryCount as performedCountryCount } from "../app/data/performedCountries";
import { firstsCount } from "../app/data/firsts";
import { cars, totalValueUsd } from "../app/data/cars";

/**
 * The handoff's VERIFICATION-CHECKLIST, as a test.
 *
 * The checklist's own instruction is to compute each figure from app/data and
 * compare — never to hardcode the expected value to make a check pass. So the
 * left side of every assertion is a fresh reduce over the real array, and the
 * right side is the number the design was drawn against. If the two ever part
 * company, one of them is wrong and this fails loudly rather than a page
 * quietly printing a stale figure.
 *
 * Three rounds of design review caught fabricated totals that were plausible
 * and summed correctly and were still wrong. This is the guard against that
 * happening in the build.
 */

describe("handoff checklist — data integrity", () => {
  it("counts 258 certifications across 27 countries", () => {
    const certs = allItems.reduce((n, item) => n + item.certs.length, 0);
    const countries = new Set(allItems.flatMap((i) => i.certs.map((c) => c.c))).size;

    // 239 -> 248 on 23 Sep 2026: nine Nigerian plaques in TCSN's own register,
    // read in its 21 Feb 2026 capture below the live page's 500-row cap — eight
    // new No Sign of Weakness-era singles and "4 Kampé II"'s NG Silver. "Ye" NG
    // Silver -> Gold the same day is an upgrade and moves no total.
    // 248 -> 249 on 30 Sep 2026: "Alone" Portugal Gold, AFP/Audiogest's own
    // award card (its Facebook post; read from the repost, confirmed by Paul).
    // 249 -> 250 on 4 Oct 2026: "Dai Dai" Denmark Gold, the GULD badge on
    // Hitlisten, IFPI Danmark's own chart (Track Top-40, Uge 38 - 2026). A new
    // country for the song; Denmark already held his plaques, so 26 holds.
    // 250 -> 251 and 26 -> 27 on 7 Oct 2026: "Dai Dai" Turkey Diamond, Sony
    // Music Türkiye's label plaque (Turkey has no register; owner's ruling).
    // Colombia Gold -> Platinum the same day is an upgrade.
    // 251 -> 252 on 13 Nov 2026: "Sekkle Down" UK Silver, the BPI register's
    // card read by Paul by hand; the UK was his already, so 27 holds.
    // 252 -> 253 on 18 Nov 2026: "Dai Dai" New Zealand Gold, RMNZ's register
    // (2026-10-22); New Zealand was his already, so 27 holds.
    // 253 -> 254 on 21 Nov 2026: "Last Last" Portugal Platinum, AFP/Audiogest's
    // card of October's Platinum awards (posted 21 Nov, read by Paul by hand);
    // Portugal was his already, so 27 holds.
    // 254 -> 253 the same day: "Last Last" South Africa Platinum taken off on the
    // owner's word until he finds a source (no register or source was ever
    // named; RiSA's register holds no row). South Africa keeps his four other
    // plaques, so 27 holds.
    // 253 -> 255 on 23 Nov 2026: "On the Low" Portugal Gold and "For My Hand"
    // Portugal Platinum, Audiogest's emailed reply to a fan (relayed by Paul,
    // counted on his ruling of 21 Nov 2026); Portugal was his already, so 27 holds.
    // 255 -> 256 on 9 Dec 2026: "Bank On It" New Zealand Gold (RMNZ,
    // 2026-12-03); New Zealand was his already, so 27 holds.
    // 256 -> 257 on 23 Dec 2026: "Dai Dai" South Africa 2× Platinum, Sony Music's own
    // plaque (owner's ruling); South Africa was his already, so 27 holds.
    // 257 -> 258 on 2 Jan 2027: "Play Play" New Zealand Gold (RMNZ, 2026-12-17); New
    // Zealand was his already, so 27 holds.
    expect(certs).toBe(258);
    expect(countries).toBe(27); // Czechia joined at 26; Turkey makes 27
    // The page-facing helpers must agree with the raw reduce.
    expect(totalAwards()).toBe(certs);
    expect(certCountryCount).toBe(Object.keys(CERT_COUNTRIES).length);
  });

  it("splits into 9 Diamond / 112 Platinum / 102 Gold / 35 Silver", () => {
    // 6 Aug 2026: “Dai Dai” Portugal upgraded Gold → Platinum (AFP week-31 PDF).
    const byLevel = (level: string) =>
      allItems.reduce((n, i) => n + i.certs.filter((c) => c.level === level).length, 0);

    // Diamond went 6 -> 7 on 31 Aug 2026 when SNEP upgraded "Dai Dai" from
    // Platinum to Diamond. The old guard here warned that a 7 meant the African
    // Giant FR entry had been corrupted to Diamond; that entry is still
    // Platinum and the 7th Diamond is Dai Dai's, so the warning stands for
    // anything BEYOND 7 — the design file that once showed 7 carried a typo,
    // and this is a different route to the same number.
    // 7 -> 8 on 7 Oct 2026: "Dai Dai" Turkey Diamond (Sony Music Türkiye,
    // label-issued) — his first Diamond outside France.
    // 8 -> 9 on 16 Dec 2026: "Dai Dai" US, the RIAA Latin programme's 19×
    // Platino, is a Diamond (Paul: a US award of 10× Platinum or more). African
    // Giant FR is still Platinum; the guard now stands for anything beyond 9.
    expect(byLevel("Diamond")).toBe(9);
    // 101 -> 100 and 96 -> 97 on 11 Sep 2026: "Ginger" in Switzerland was
    // carried as Platinum and IFPI Schweiz's register prints Gold, so one plaque
    // moved down a tier. The total is unchanged. Caught because the compare page
    // priced the same recording two ways on Burna's row and Wizkid's.
    // 100 -> 101 and 97 -> 96 on 16 Sep 2026: "Dai Dai" in Greece moved up a
    // tier — IFPI Greece's own week-36 chart reads P in its Award column where
    // it read G. An upgrade: the total is unchanged.
    // 96 -> 95 and 30 -> 31 on 16 Sep 2026: "My Oasis" in the UK was carried
    // as Gold; BPI's own register holds one Silver award (22 Aug 2025) and no
    // Gold — a downgrade back to the tier the snapshot originally held, before
    // a typed 2025 event list bumped it on 1 Jul 2026. Total unchanged.
    // 7 Oct 2026: "Dai Dai" Colombia Gold -> Platinum (Sony Music's plaque): Platinum 103 -> 104, Gold 106 -> 105.
    // 21 Oct 2026: "Dai Dai" Czechia Gold -> Platinum — ČNS IFPI's week-42 chart
    // prints "Platinový singl" where week 41 printed "Zlatý singl": Platinum
    // 104 -> 105, Gold 105 -> 104. An upgrade, so the total is unchanged.
    // 22 Oct 2026: "Dai Dai" Poland Gold -> Platinum — ZPAV's platynowe płyty
    // list of 21.10.2026 carries the row (the Gold, 26.08.2026, is the step
    // below): Platinum 105 -> 106, Gold 104 -> 103. An upgrade, so the total is unchanged.
    // 20 Nov 2026: "Ginger" (Wizkid ft. Burna Boy) Canada Gold -> Platinum —
    // Music Canada's register, "November 20, 2026 | Platinum Single | Wizkid,
    // Burna Boy | Ginger": Platinum 106 -> 107, Gold 104 -> 103. An upgrade, so
    // the total is unchanged.
    // 21 Nov 2026: "Last Last" Portugal Platinum, a new plaque (Audiogest's card
    // of October's Platinum awards): Platinum 107 -> 108. The same day "Last
    // Last" South Africa Platinum came off, on the owner's word until he finds a
    // source: Platinum 108 -> 107.
    // 23 Nov 2026: "For My Hand" Portugal Platinum, a new plaque (Audiogest's
    // emailed reply to a fan): Platinum 107 -> 108.
    // 25 Nov 2026: "Gbona" Portugal Gold -> Platinum and "Location" Portugal Gold
    // -> 2x Platinum (Audiogest's full list, both issued 12 Jul 2024): Platinum
    // 108 -> 110, Gold 104 -> 102. Upgrades, so the total is unchanged.
    // 9 Dec 2026: "Dai Dai" Belgium Gold -> Platinum (Ultratop, 24/11/2026):
    // Platinum 110 -> 111, Gold 102 -> 101; "Bank On It" New Zealand Gold
    // (RMNZ, 2026-12-03), a new plaque: Gold 101 -> 102. Later the same day,
    // "Dai Dai" Italy Gold -> Platinum (FIMI, week 49/2026): Platinum 111 ->
    // 112, Gold 102 -> 101. An upgrade, so the total is unchanged.
    // 16 Dec 2026: "Dai Dai" US leaves this tier for Diamond (above): 112 -> 111.
    // 23 Dec 2026: + "Dai Dai" South Africa 2× Platinum (Sony Music's plaque): 111 -> 112.
    expect(byLevel("Platinum")).toBe(112); // + Dai Dai CA, + Dai Dai SE, + Dai Dai AT, − Ginger CH, + Dai Dai GR, + Dai Dai CO, + Dai Dai CZ, + Dai Dai PL, + Ginger CA (Music Canada, 20 Nov 2026), + Last Last PT (Audiogest, 21 Nov 2026), − Last Last ZA (no source, 21 Nov 2026), + For My Hand PT (Audiogest, 23 Nov 2026), + Gbona PT, + Location PT (Audiogest's full list, 25 Nov 2026), + Dai Dai BE (Ultratop, 24 Nov 2026, read 9 Dec 2026), + Dai Dai IT (FIMI week 49/2026, read 9 Dec 2026), − Dai Dai US (a Diamond, 16 Dec 2026)
    // 23 Sep 2026 (TCSN, 21 Feb 2026 capture): Gold 98 -> 103 — No Panic, Buy
    // You Life, 28 Grams and Born Winner new, "Ye" NG up from Silver. Silver
    // 31 -> 35 — No Sign of Weakness (the song), Change Your Mind, Empty
    // Chairs, Sweet Love and 4 Kampé II new, less Ye's Silver.
    // 28 Sep 2026: "Dai Dai" in the UK moved up a tier, Silver -> Gold, on the
    // BPI register's award card (25.09.2026). Gold 103 -> 104, Silver 35 -> 34;
    // an upgrade, so the total is unchanged.
    // 30 Sep 2026: "Alone" Portugal Gold, a new plaque (AFP's award card): Gold 104 -> 105.
    // 4 Oct 2026: "Dai Dai" Denmark Gold, a new plaque (Hitlisten, Uge 38): Gold 105 -> 106.
    // 18 Nov 2026: "Dai Dai" New Zealand Gold, a new plaque (RMNZ, 2026-10-22): Gold 103 -> 104.
    // 20 Nov 2026: "Ginger" Canada Gold -> Platinum (Music Canada): Gold 104 -> 103.
    // 23 Nov 2026: "On the Low" Portugal Gold, a new plaque (Audiogest's emailed reply to a fan): Gold 103 -> 104.
    // 104 -> 102 on 25 Nov 2026: "Gbona" and "Location" in Portugal moved up to Platinum.
    // 102 -> 101 on 9 Dec 2026: "Dai Dai" in Italy moved up to Platinum (FIMI, week 49/2026).
    // 101 -> 102 on 2 Jan 2027: "Play Play" New Zealand Gold, a new plaque (RMNZ, 2026-12-17).
    expect(byLevel("Gold")).toBe(102); // + 4 NG Golds, + Ye NG, + Dai Dai DE, + Dai Dai BE, + City Boys PT, + "Dai Dai" in Poland (ZPAV), + Ginger CH, − Dai Dai GR, − My Oasis UK, + Dai Dai UK, + Alone PT, + Dai Dai DK, − Dai Dai CO, − Dai Dai CZ, − Dai Dai PL, + Dai Dai NZ, − Ginger CA, + On the Low PT, − Gbona PT, − Location PT, − Dai Dai BE, + Bank On It NZ, − Dai Dai IT, + Play Play NZ
    expect(byLevel("Silver")).toBe(35); // + 5 NG Silvers, − Ye NG; On the Low NG left this tier for Gold; My Oasis UK came back to it; Dai Dai UK left it for Gold; + Sekkle Down UK (13 Nov 2026)

    const sum = byLevel("Diamond") + byLevel("Platinum") + byLevel("Gold") + byLevel("Silver");
    expect(sum).toBe(258); // 257 -> 258 on 2 Jan 2027: + "Play Play" NZ; 256 -> 257 on 23 Dec 2026: + "Dai Dai" ZA 2× Platinum; 255 -> 256 on 9 Dec 2026: + "Bank On It" NZ Gold; "Dai Dai" BE changed tier, not count
  });

  // A test NAME is not an assertion, which is how this one came to read "280
  // chart entries across 71 territories, 48 of them at No. 1" over a body
  // asserting 278 / 69 / 47. Three published figures stated wrongly in the
  // suite's own output, green the whole time — the Dominican and Salvadoran
  // retractions (RETRACTIONS #7, #8) moved the assertions and left the title
  // where it was. The title is a const now, and the last check in this block
  // recomposes it from the data, so it cannot drift again on its own.
  const chartTitle = "counts 399 chart entries across 71 territories, 46 of them at No. 1";

  it(chartTitle, () => {
    const entries = allChartItems.reduce((n, r) => n + r.entries.length, 0);
    const territories = new Set(allChartItems.flatMap((r) => r.entries.map((e) => e.c))).size;
    // Placements, not releases: a release charting at No. 1 in six countries
    // contributes six.
    const ones = allChartItems.reduce(
      (n, r) => n + r.entries.filter((e) => e.peak === 1).length,
      0
    );

    // 4 Aug 2026 Dai Dai sweep — see tests/charts.test.ts for the breakdown.
    // 17 Sep 2026: 278 → 276 and 47 → 46 — "Alone" SE 33 and the Jerusalema remix's
    // ZA No. 1 retracted at the bodies (RETRACTIONS #9, #10). Sweden and South
    // Africa keep other entries, so territories hold at 69.
    // 18 Sep 2026: 276 → 283, eight album peaks (one out, Germany) read at the bodies (see tests/charts.test.ts).
    // 18 Sep 2026 (later): 284 → 351 — the Nigeria sweep (see tests/charts.test.ts). No. 1s hold at 46.
    // 2 Oct 2026: 351 → 384 and 69 → 71 territories — the charts sweep (see
    // tests/charts.test.ts); North Macedonia and Slovenia are the two new ones.
    // 23 Dec 2026: 384 → 399, the Board's research (see tests/charts.test.ts).
    expect(entries).toBe(399); // -2: unsupported Dominican and Salvadoran No. 1s removed
    expect(territories).toBe(71);
    expect(ones).toBe(46); // + Poland 29 Aug, - Dominican Republic and El Salvador 2 Sep

    expect(chartEntryCount).toBe(entries);
    expect(chartCountryCount).toBe(territories);
    expect(numberOnes).toBe(ones);

    // The name above, rebuilt from the same data it names.
    expect(
      `counts ${entries} chart entries across ${territories} territories, ${ones} of them at No. 1`,
      "this test's own name states figures its assertions contradict"
    ).toBe(chartTitle);
  });

  it("counts 101 award wins from 453 nominations across 66 bodies", () => {
    const wins = allNoms.filter((n) => n.won).length;

    // 4 Aug 2026 year-by-year pass: +2 wins (Headies 2012 Rookie of the
    // Year, shared with Dammy Krane; AEA USA 2025 International Artist of
    // the Year per AEAUSA's own winners PDF), +24 entries, +2 bodies
    // (Channel O MVA, SA Hip Hop Awards). Details in app/data/awards.ts.
    //
    // 234 -> 236 on 20 Aug 2026: the two 2026 MTV VMA nominations for
    // "Dai Dai" (Best Collaboration, Best Latin), announced 18 August. Wins
    // stay at 82 — the ceremony is 27 September, so both are pending.
    //
    // 236 -> 240 on 26 Aug 2026: four nominations at the 18th Headies,
    // announced that day, ceremony 25 October in Toronto. Wins stay at 82;
    // all four are pending. A fifth, Album of the Year for "No Sign of
    // Weakness", was added on 16 Sep 2026 after reading the body's own nominee
    // cards (theheadies.com/18th-headies-nominees/, ALBUM-OF-THE-YEAR-07): the
    // earlier "+4 not +5" reasoning excluded a Producer of the Year nomination
    // for "Bundle by Bundle" that the press lists carried and the body never
    // did — its Producer field is Magicsticks, P.Priime, Ragee, Sarz, Tempoe.
    // 83rd: Premios Juventud 2026, OMG Collaboration for "Dai Dai" — announced
    // by the ceremony's own account on 3 Sep 2026. It was carried as a pending
    // nomination (won: false) until the body itself named the winner.
    // 240 -> 241 and a 47th body on 16 Sep 2026: the NRJ Music Awards, "Collab'
    // Internationale" for "Dai Dai", read on NRJ's own nominee pages the day
    // the categories were revealed. Ceremony 23 October, Cannes — pending.
    // 83 → 82 on 17 Sep 2026: L.I.F.E's "2015 NEA Album of the Year" win had no
    // body — neaawards.com's own 2015 nominee page (Wayback 28 Sep 2015) does
    // not list it; the 2014 page lists it as a NOMINEE, so the row moved to
    // 2014, won: false. Same page: Best Collaboration, Burna Boy ft. D'banj —
    // a 2014 nomination the file never had, 241 → 242 (RETRACTIONS #11).
    // 82 → 83 and 242 → 243 on 23 Sep 2026: SESAC's top-songs honour for
    // "WGFT" (Gunna feat. Burna Boy), Malibu, 22 Sep (Billboard Pro).
    // 83 → 84, 250 → 251 and a 51st body on 23 Oct 2026: the Billboard Latin
    // Music Awards 2026, Crossover Artist of the Year, won in Miami on 22 Oct
    // — Billboard's own winners page (a screenshot of it shared on X, sent by Paul) and Telemundo's, the
    // broadcaster's. A body of its own, not the Billboard Music Awards
    // (tests/blmaAwards.test.ts).
    // 84 → 85 on 24 Oct 2026: NRJ Music Awards 2026, Collab' Internationale
    // for "Dai Dai", won in Cannes 23 Oct — NRJ's own palmarès. The row was
    // already counted as a nomination (16 Sep), so the total holds at 251
    // (tests/nrjAwards.test.ts).
    // 85 → 102, 252 → 446 and 51 → 69 bodies on 23 Dec 2026: every ceremony of his
    // career walked again (docs/sweeps/board-research-2026-12-23.md). 195 rows
    // joined, 18 of them wins; two wins were another artist's and two logged losses
    // were wins, so the corrections hold the count; one row split in two (The
    // Headies 2023 named two songs of his for Song of the Year) and two came off (Trace
    // 2025: the body's list has "Higher", which stays, and not "Active"; and the Urban
    // Music Awards 2020 win, which no page could be found for).
    // 102 -> 103 on 30 Dec 2026: the Urban Music Awards South Africa 2025 result read
    // in, Best International Collaboration for "Tshwala Bam (Remix)" won, on the
    // body's own winners list. No entry added or removed.
    // 103 -> 106 later on 30 Dec 2026: the awards sweep's ceremony rows. The HiPipo
    // 2022 Africa's Number One and the Urban Music Awards 2020 Artist of the Year
    // (Africa), each on the body's own page, and AFRIMMA 2021's Best Live Act, held as
    // a loss, on the body's own list of its winners
    // (docs/sweeps/awards-ceremonies-2026-12-30.md).
    // 106 -> 101 later still on 30 Dec 2026: the ruling on wins and honours. A win
    // counts only when he beat named nominees or took a top prize decided by numbers:
    // the four songwriter citations (BMI London 2023 for "Last Last"; SESAC 2021, 2024
    // and 2026, the last the top-songs honour above) and the TurnTable Music Awards'
    // 2025 Outstanding Achievement in Music in Film ("F1 The Album", a jury's pick)
    // come off. The SESAC citations and the TurnTable prize are honours on his Career page.
    // 101 -> 100 last of all on 30 Dec 2026: the Nigeria South South Music Awards’ 2013
    // Best African Act comes off. No source names him for it, and his Career page never
    // counted it, so the two now agree on 100.
    // 100 -> 101 on 31 Dec 2026: the Entertainment Arts Excellence Awards’ 2025
    // Overall Male Artist of the Year (NotJustOk and Trickle Media). Not the AAEA’s
    // Overall Male Artist in Africa of April 2025, a separate ceremony.
    expect(wins).toBe(101);
    // 242 -> 241 on 17 Sep 2026: the Headies' Music Video of the Year row for
    // "Bundle by Bundle" dropped — the body presents that award to the video's
    // director and its card names DK, the same rule that keeps producer
    // credits out. Four Headies rows for 2026 stand.
    // 243 -> 245 on 23 Sep 2026: two BreakTudo Awards 2026 nominations
    // (International Male Artist; International Hit of the Year, "Dai Dai"),
    // read in the body's own nominee post. Ceremony 24 Nov — pending.
    // 245 -> 248 and a 48th body on 25 Sep 2026: three HEAT Latin Music Awards
    // 2026 nominations for "Dai Dai" (Canción del Año, Mejor Video, Mejor
    // Canción Viral), read in the body's own nominee post of 24 Sep. Gala 5 Nov,
    // Puerto Vallarta — pending.
    // 248 -> 249 and a 49th body on 10 Oct 2026: the Nickelodeon Kids' Choice
    // Awards 2026, Favorite Music Collaboration for "Dai Dai", on Nickelodeon's
    // own KCA press site and the voting site's data (announced 8 Oct). Show
    // 14 Nov, Los Angeles — pending (tests/kcaAwards.test.ts).
    // 249 -> 250 and a 50th body on 22 Oct 2026: the LOS40 Music Awards
    // Santander 2026, Mejor Canción Latina for "Dai Dai", on LOS40's own
    // nominee list (announced 22 Oct). Gala 20 Nov, Barcelona — pending
    // (tests/los40Awards.test.ts).
    // 250 -> 251 and a 51st body on 23 Oct 2026: the Billboard Latin Music
    // Awards' Crossover Artist of the Year, a win (see the wins note above).
    // 251 -> 252 on 18 Nov 2026: the 69th Grammy Awards, Best Global Music
    // Performance for "Dai Dai" (with Shakira), on the Recording Academy's own
    // artist page (announced 16 Nov). Ceremony 7 Feb 2027, Crypto.com Arena —
    // pending. The Grammys are already a body, so the count of bodies holds.
    // 446 -> 456 on 30 Dec 2026: the awards sweep's ceremony rows. Ten rows joined:
    // the HiPipo 2022 and Urban Music Awards 2020 wins above, BET Hip Hop 2024, three
    // HiPipo 2023 nominations (no list of the winners found) and four more at the Urban
    // Music Awards (2013, 2014, 2020, 2026).
    // The Urban Music Awards 2025 row moved to Urban Music Awards South Africa, a body
    // already here, so the count of bodies holds.
    // 456 -> 451 and 69 -> 66 bodies later still on 30 Dec 2026: the five wins above
    // come off, and with them the BMI Awards, the SESAC Awards and the TurnTable Music
    // Awards, which held nothing else.
    // 451 -> 450 and 66 -> 65 bodies last of all on 30 Dec 2026: the South South win
    // above comes off, and its body held nothing else.
    // 450 -> 451 and 65 -> 66 bodies on 31 Dec 2026: the EAEA win above, a new body.
    // 451 -> 453 later on 31 Dec 2026: two That Grape Juice 2026 nominations, Best
    // Collaboration (Dai Dai, with Shakira) and Best International Act.
    expect(allNoms.length).toBe(236 + 4 + 1 + 1 - 1 + 1 + 1 + 2 + 3 + 1 + 1 + 1 + 1 + 195 + 1 - 1 - 1 + 10 - 5 - 1 + 1 + 2);
    expect(totalWins).toBe(wins);
    expect(totalNominations).toBe(allNoms.length);
    expect(ceremonyCount).toBe(66);
  });

  it("counts 58 countries performed in and 65 firsts", () => {
    // 57 -> 58 on 13 Dec 2026: India, Rolling Loud India of 12 Dec 2026 (his
    // first show there; data/tours.ts `festivals`).
    expect(performedCountryCount).toBe(58);
    // 52nd: first Nigerian artist past 4 billion YouTube views (4,029,086,804
    // across 344 videos, read at the channel on 3 Sep 2026 — Wizkid is next at
    // 2.66B). 51st was the first entry on Billboard's Adult Contemporary chart
    // ("Dai Dai" debuts at No. 14, chart dated 29 Aug 2026).
    // 52 -> 54 on 17 Sep 2026: five songs past 400M and fifty past 50M on
    // Spotify (kworb's 16 Sep pages, every African artist on its index
    // counted), under Paul's ruling that Akon is an American artist and the
    // French rap school French — nationality, not birthplace.
    // 55th on 14 Oct 2026: the first African artist past 2 billion Spotify
    // streams in a calendar year (ChartMasters' post that day, all credits).
    // 55 → 64 on 23 Dec 2026: four halls sold out first (State Farm Arena, Dublin's
    // 3Arena, the Accor Arena twice, the Apollo), two Grammy counts, Boomplay's
    // first 100 million, TurnTable's first No. 1 and the Metro FM Music Awards' first
    // One Africa Award, each on a page read that week.
    // 65th on 23 Dec 2026: the most-viewed music video by a Nigerian artist
    // ("Dai Dai", 1,566,736,555 views against "Calm Down" with Selena Gomez,
    // both read on YouTube's own pages that day).
    expect(firstsCount).toBe(65);
  });

  it("values the current car collection at $17.54M — current only", () => {
    // "Current only" is the operative rule, and it is stricter than the
    // checklist's shorthand "exclude sold": a car is in the headline total
    // only when it carries NO status at all. Excluding just `sold` leaves the
    // three unconfirmed cars in and gives $17.10M.
    const current = cars.filter((c) => !c.status);
    const value = current.reduce((sum, c) => sum + c.valueUsd, 0);

    expect(totalValueUsd).toBe(value);
    // $16.84M, up from $16.46M on 8 Sep 2026: the Bugatti's dollar figure is
    // DERIVED from its naira price, and it was being derived at the wrong rate.
    // ₦9bn at CBN's ₦1,370.19/$ — 3 July 2026, the last trading day before
    // the 4 July reveal — is $6.57M, not the $6.19M that was there, which implied
    // ₦1,454/$ and matches no date near the announcement.
    // $17.54M from 23 Sep 2026: the 2010 SLS AMG joins at its reported
    // $700,000 — the first car added since the July re-pricing.
    expect(`$${(value / 1e6).toFixed(2)}M`).toBe("$17.54M");

    // Both excluded pools are non-empty, so the filter is doing real work.
    expect(cars.filter((c) => c.status === "sold").length).toBeGreaterThan(0);
    expect(cars.filter((c) => c.status === "unconfirmed").length).toBeGreaterThan(0);
  });
});
