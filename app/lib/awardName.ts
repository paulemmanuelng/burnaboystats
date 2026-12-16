// ============================================================================
//  WHAT THE AWARD IS CALLED — tier names belong to the programme that awards them
// ============================================================================
//
// The data stores a tier on one scale — Silver, Gold, Platinum, Diamond — so
// that everything on the site can sort, filter and count by it. That is the
// right shape for DATA and the wrong shape for a LABEL: the RIAA's Latin
// programme, Premios de Oro y Platino, does not award a Platinum. It awards a
// Platino, at 60,000 units where the standard programme's Platinum is
// 1,000,000, and "16× Platinum" printed under a Platino is the award's own
// name wrong (Paul, 23 Sep 2026).
//
// So the tier stays canonical in the data and this renames it at the point of
// DISPLAY, keyed on the cert's `body` — the same field that already decides
// how the plaque is priced (app/data/certThresholds.ts, CERT_PROGRAMS) and
// which line it counts on (app/lib/certUnits.ts, rule 5).
//
// A programme with no entry here keeps the canonical words, which is every
// body but one: this is a translation table, not a naming free-for-all, and a
// new entry needs the programme's own published wording behind it.
// ============================================================================

/** Tier names a programme publishes for itself, where they differ. */
export const PROGRAM_TIER_NAMES: Record<string, Record<string, string>> = {
  // riaa.com/gold-platinum — "Premios De Oro Y Platino": Oro, Platino,
  // Multi-Platino, Diamante. There is no Plata; the programme awards no
  // silver tier, so none is listed.
  "RIAA Latin": { Gold: "Oro", Platinum: "Platino", Diamond: "Diamante" },
};

/** The tier, as the awarding programme names it. */
export const tierWord = (level: string, body?: string): string =>
  (body && PROGRAM_TIER_NAMES[body]?.[level]) || level;

/** The half step on top, in the programme's words — " + Gold" — or "".
 *
 *  AMPROFON (Mexico) awards its plaques as COMBINATIONS: its register prints
 *  "Platino & Oro | 4 & 1" — four Platinos and an Oro, one award at one date.
 *  The data keeps the main tier and its multiplier (Platinum, 4) and carries
 *  the lower tier on top as `plus`, so the label reads the way the register
 *  does: "4× Platinum + Gold". One plaque, not two. */
export const plusWord = (cert: { plus?: string; body?: string }): string =>
  cert.plus ? ` + ${tierWord(cert.plus, cert.body)}` : "";

/** A US Diamond's own Platinum count, in the programme's words — " (11×
 *  Platinum)", " (16× Platino)" — or "".
 *
 *  Paul, 16 Dec 2026: a US award of 10× Platinum or more is a Diamond, and is
 *  printed with the count the RIAA prints: "Diamond (11× Platinum)". Both
 *  halves are the RIAA's. Its Diamond is 10,000,000 units, ten Platinums (the
 *  Latin programme's Diamante, ten Platinos), and its database files level 11
 *  and level 15 under Diamond while printing "11X PLATINUM". Only the RIAA's
 *  two programmes carry it: a body with no Diamond keeps its count as its
 *  multiple ("11× Platinum" in New Zealand, "19× Platinum" in South Africa).
 *  tests/usDiamond.test.ts holds the rows to it. */
export const platinumsWord = (cert: { platinums?: number; body?: string }): string =>
  cert.platinums ? ` (${cert.platinums}× ${tierWord("Platinum", cert.body)})` : "";

/** The whole award: "2× Platino", "Diamond", "5× Platinum",
 *  "4× Platinum + Gold", "Diamond (11× Platinum)". */
export const awardLabel = (cert: { level: string; x?: number; body?: string; plus?: string; platinums?: number }): string =>
  `${(cert.x ?? 1) > 1 ? `${cert.x}× ` : ""}${tierWord(cert.level, cert.body)}${platinumsWord(cert)}${plusWord(cert)}`;

const TIER_ORDER: Record<string, number> = { Silver: 1, Gold: 2, Platinum: 3, Diamond: 4 };

/** One number that orders two awards, biggest highest: the tier first, then
 *  the multiplier, then the half step on top — so "4× Platinum + Gold" sits
 *  above "4× Platinum" and below "5× Platinum". For ORDERING plaques only
 *  (the strip's best tier, a release's top plaque); what a plaque is worth is
 *  app/lib/certUnits.ts's call.
 *
 *  A US Diamond's multiple is the Diamonds in its Platinum count, the RIAA's
 *  own bands: its database titles Latin level 19 "1X Diamante" and level 24
 *  "2X Diamante". So 11× to 19× rank level with any other single Diamond, and
 *  the first met, or the units, settles it as for every tie. */
export const awardRank = (cert: { level: string; x?: number; plus?: string; platinums?: number }): number => {
  const multiple = cert.platinums ? Math.floor(cert.platinums / 10) : cert.x ?? 1;
  return (TIER_ORDER[cert.level] ?? 0) * 100_000 + multiple * 10 + (cert.plus ? TIER_ORDER[cert.plus] ?? 0 : 0);
};
