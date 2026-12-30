// Award claims that were checked and NOT published, and why.
//
// This is the strongest evidence of rigour the site has, and until now it
// existed only as comments at the top of awards.ts, where no reader could see
// it. Anyone can publish a big number; publishing the numbers you refused, with
// the reason, is the part that is hard to fake.
//
// It also does a job on the page: an inflated total circulates for this artist
// every few months, and the honest answer to "why does your count differ" is
// this list rather than an assertion that the site is careful.
//
// EVERY ENTRY WAS RE-VERIFIED AGAINST THE LIVE DATA BEFORE BEING PUBLISHED, not
// copied from the comments. That matters: an earlier pass rejected a tenth
// Headies win for want of a source, and a later one FOUND it (the 2012 Rookie
// of the Year, shared with Dammy Krane) and added it. Publishing that rejection
// today would have been a stale claim of exactly the kind this list exists to
// prevent. If you add to this file, check the body is still absent from
// awards.ts first — tests/rejectedClaims.test.ts does that check for you.

export interface RejectedClaim {
  /** The body or the claim, as it circulates. */
  claim: string;
  /** Why it is not on the site. */
  reason: string;
}

/** The day these lists' own wording last changed: a claim added, renamed or
 *  re-answered. /methodology prints all three lists, and the sitemap dates the
 *  route by this as well as by the data the figures in them come from. The
 *  "Dai Dai" units row gained the "estimated 10 million" on 10 Oct 2026 while
 *  /methodology's lastmod said 7 Oct (review of data/leads-1010). Move it with
 *  every edit to the lists; tests/leads1010Stamps.test.tsx holds it to the
 *  newest dated note in this file. */
export const REJECTED_CLAIMS_EDITED_ON = "2026-12-30";

/** Bodies named in circulating tallies that no primary source ties to him. */
import { artistBySlug, priceRelease } from "../lib/certUnits";
import { awardLabel } from "../lib/awardName";
import { COUNTRIES } from "./certifications";

// The song's certified floor, derived so it moves with the plaques (three
// arrived in the month to 14 Sep 2026); a typed figure here would be stale
// within weeks. Nigeria is irrelevant — the song holds no NG plaque.
const daiDai = priceRelease(artistBySlug("burna-boy")!, "Dai Dai");
const fmt = (n: number) => n.toLocaleString("en-US");

/** The fan estimate's own lines for markets where a register DOES price the
 *  song — the figures the rebuttal answers. Typed: they are the circulating
 *  claim's numbers, not the site's. */
export const DAI_DAI_FAN_LINES: { c: string; units: number }[] = [
  { c: "US", units: 935_000 },
  { c: "UK", units: 370_000 },
];

/**
 * "the RIAA's only award is its Latin programme's 6× Platino, at least
 * 360,000 units, not 935,000" — one clause per fan line, each DERIVED from the
 * song's plaques in that market (priceRelease, the figures /compare prices),
 * and only where the register still says less than the fan figure.
 *
 * The paragraph typed them until 5 Oct 2026, and every one had gone stale:
 * it said 2× Platino and 120,000 (the data: 6×, 360,000), BPI Silver and
 * 200,000 "not 370,000" (the data: Gold, 400,000 — above the figure it
 * rebutted), and that BVMI and Music Canada "hold no award" (the data: German
 * Gold and Canadian 2× Platinum). Debug pass 4 Oct 2026, C-03.
 *
 * Since 7 Oct 2026 no clause is left: the RIAA's 19× Platino (1,140,000 units)
 * passed the fan line's 935,000 as the BPI's Gold had passed its 370,000, so
 * the paragraph's "Where a register does speak" sentence drops out by itself.
 */
export function daiDaiRegisterClauses(units = daiDai): string[] {
  if (!units) return [];
  return DAI_DAI_FAN_LINES.flatMap(({ c, units: fan }) => {
    const lines = units.byCountry.filter((l) => l.country === c && l.counted && l.top);
    const floor = lines.reduce((n, l) => n + l.units, 0);
    if (!lines.length || floor >= fan) return [];
    const body = COUNTRIES[c]?.body ?? c;
    const awards = lines.map((l) => {
      const label = awardLabel(l.top!);
      const programme = l.program ? `its ${l.program.replace(new RegExp(`^${body} `), "")} programme's ` : "";
      return `${programme}${label}`;
    });
    const plaques = lines.reduce((n, l) => n + l.releases, 0);
    return [`the ${body}'s ${plaques === 1 ? "only certification is " : "certifications are "}${awards.join(" and ")}, at least ${fmt(floor)} units, not ${fmt(fan)}`];
  });
}
const registerClauses = daiDaiRegisterClauses();

/** The fan estimate's lines for markets where it claims units, named as it
 *  names them, with the plaque codes a body there would file the song under.
 *  "MENA" covers the region's markets, any of which pricing the song breaks
 *  "no register prices the song at all" there. */
export const DAI_DAI_FAN_MARKETS: { name: string; codes: string[] }[] = [
  { name: "India", codes: ["IN"] },
  { name: "MENA", codes: ["MENA", "AE", "SA", "EG", "LB", "MA", "QA", "KW", "BH", "OM", "JO"] },
  { name: "Brazil", codes: ["BR"] },
  { name: "Mexico", codes: ["MX"] },
];

/** The fan markets where the song holds no plaque — the ones the paragraph may
 *  say "no register prices the song at all" of. Derived from its plaques, so a
 *  market drops out of the sentence the day a body there certifies the song
 *  (the sentence was typed until 5 Oct 2026; review of the 4 Oct debug PR). */
export function daiDaiUnpricedMarkets(certs: { c: string }[] = daiDai?.release.certs ?? []): string[] {
  const held = new Set(certs.map((x) => x.c));
  return DAI_DAI_FAN_MARKETS.filter((m) => !m.codes.some((c) => held.has(c))).map((m) => m.name);
}
const unpricedMarkets = daiDaiUnpricedMarkets();
const listJoin = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs.at(-1)}`);

export const unsourcedBodies: RejectedClaim[] = [
  { claim: "ASCAP Awards", reason: "No primary source names him for a specific song or year." },
  { claim: "The FABYs", reason: "No primary source names him at all." },
  { claim: "That Grape Juice Awards", reason: "No primary source names him at all." },
  { claim: "Africa Golden Awards", reason: "No primary source names him at all." },
  { claim: "Odudu PH City Awards", reason: "No primary source names him — four claimed wins, none traceable." },
  // 30 Dec 2026: counted as a win until that day, with no source behind it.
  {
    claim: "Nigeria South South Music Awards",
    reason: "No primary source names him — one claimed win, Best African Act in 2013, not traceable. This site counted it until 30 December 2026.",
  },
  // 30 Dec 2026: NMPA's own database lists his Gold and Platinum songwriter plaques. A plaque has
  // no nominees, so they are honours on his Career page, not award wins.
  {
    claim: "The Nation Newspaper Awards",
    reason: "Editorial praise, not a competitive award. Recognition is not a trophy.",
  },
];

/** Counts that circulate higher than the site's, where the site's is sourced. */
export const disputedCounts: RejectedClaim[] = [
  // 30 Dec 2026: eight became nine, AFRIMMA's own list of its 2021 winners giving him Best Live Act.
  {
    claim: "AFRIMMA — 10 wins",
    reason: "Nine. The 2019 and 2020 winners lists match this site exactly, and AFRIMMA's own list of its 2021 winners gives him Best Live Act.",
  },
  // 30 Dec 2026: one became none, under the ruling on wins and honours (a songwriter's
  // citation has no nominees, so it is not a win).
  { claim: "BMI Awards — 2 wins", reason: "None. A songwriter's citation has no nominees, so this site counts none as a win." },
  { claim: "Galaxy Music Awards — 5 wins", reason: "One. No breakdown of the other four exists anywhere." },
  {
    claim: "African Giant — “the first ever certified Nigerian album” (Silver, UK, 22 September 2020)",
    reason:
      "The certification is real but the rest is not. BPI's own register dates the Silver 18 September 2020 — the 22nd is when the press ran it — and the album has been Gold since 22 July 2022. It was Burna Boy's first UK-certified album, not the first certified Nigerian one: Sade, born in Ibadan, had Diamond Life at 4× Platinum with the BPI by 1987, and Lagos-born Keziah Jones's Blufunk was Double Gold with SNEP in June 2000. This site carries the certification and its dates, and no superlative.",
  },
  {
    // Since 10 Oct 2026 the row carries the newer circulating figure too, "an
    // estimated 10 million" units (a fan post on X, a lead only): the same kind
    // of figure, so the same row, not a second one. The reason's first sentence
    // already rejects any worldwide-units total; tests/leads1010DisputedUnits.test.ts
    // holds that no other page prints it as a figure.
    claim: "“Dai Dai” — 6,050,000 units sold worldwide (and, since October 2026, “an estimated 10 million”)",
    reason:
      `A fan estimate, not a figure any body or platform publishes. No certifying body states worldwide units for a single, and pure sales run in the low thousands a week, so a total that size can only be streams converted to units at a ratio of the poster's choosing${
        unpricedMarkets.length ? ` — its lines for ${listJoin(unpricedMarkets)} sit where no register prices the song at all` : ""
      }.${
        registerClauses.length ? ` Where a register does speak, it says less: ${registerClauses.join("; ")}.` : ""
      } The later “estimated 10 million”, from October 2026, is by its own label the same kind of figure. This site prices the song's ${daiDai?.release.certs.length ?? 0} certifications at their own bodies' thresholds — at least ${fmt(daiDai?.total ?? 0)} certified units across the ${daiDai?.pricedPlaques ?? 0} that can be priced — and publishes no worldwide total.`,
  },
];

/** Checks that changed the site's own figures — the list cuts both ways. */
export const correctionsMade: RejectedClaim[] = [
  // 23 Dec 2026, from the research of every ceremony of his career
  // (docs/sweeps/board-research-2026-12-23.md). The first four stood in the two
  // lists above as claims this site refused.
  {
    claim: "Metro FM Music Awards — 4 wins",
    reason:
      "Right, and refused here until 23 December 2026. Beside the three of 2016 he shares 2015's Best Collaboration, for AKA's “All Eyes on Me”. Music In Africa and The Citizen's Roodepoort Record both print that night's winners.",
  },
  {
    claim: "Nigeria Music Video Awards — a win nobody could source",
    reason:
      "Found: Best Afro Beat Video, 2013, for “Run My Race”. tooXclusive and Information Nigeria both printed the winners that week.",
  },
  {
    claim: "tooXclusive Awards — no win on record",
    reason: "Found: four in 2018, for Artiste, Male Artiste, Album and Song of the Year, on tooXclusive's own list of the winners.",
  },
  {
    claim: "Ghana Music Awards USA — thought not to exist",
    reason:
      "It does, and it is not the Ghana Entertainment Awards USA. Music In Africa's list of its 2020 winners gives him Best African Act.",
  },
  {
    claim: "NEA 2015 Best Pop Artist and AFRIMMA 2022 Artist of the Year — logged as wins",
    reason:
      "Not his. Davido won the first and Asake the second, on the full lists of the winners. Both count as nominations since 23 December 2026.",
  },
  {
    claim: "NET Honours 2023 and IRAWMA 2023 Best Crossover Song — logged as losses",
    reason: "Both were wins: TheNET's own list of its winners, and The Gleaner's report of 12 May 2023.",
  },
  {
    claim: "BET Hip Hop Awards — seven nominations under 2024",
    reason: "They belong to the show recorded on 3 October 2023. The year is corrected, and the count doesn't move.",
  },
  {
    claim: "“Ginger” — Swiss Platinum",
    reason:
      "Gold. IFPI Schweiz's register prints one row for the record, Gold in 2023, and no Platinum in any year; the tier had been carried a rung too high since 2023. Caught because Wizkid's board row read Gold and the compare page priced the same recording two ways.",
  },
  {
    claim: "IRAWMA 2023 — logged as a loss",
    reason:
      "He won Best Afrobeats Entertainer at the 40th IRAWMA. Confirmed on the ceremony's own winners list and flipped to a win.",
  },
  {
    claim: "The Headies — a tenth win nobody could source",
    reason:
      "Found: Rookie of the Year, 2012, shared with Dammy Krane — his first award. The ceremony page omits the special category, so it took the Headies' own category history and a 2014 winners archive to confirm.",
  },
  {
    claim: "AEA USA 2025 — press said Best Male Artist",
    reason:
      "Press misread the list order; that one went to Wizkid. He won International Artist of the Year, which the awarding body's own winners PDF gold-marks.",
  },
];
