import { COUNTRIES as BURNA_COUNTRIES } from "./certifications";
import { CHART_COUNTRIES } from "./charts";
import { awardLabel } from "../lib/awardName";
import { headlineAward } from "../lib/headlineAward";
import { certsInView, homeCodeFor, isFeaturedKind, type CertView } from "../lib/certScope";
import { enGbDate } from "../lib/dates";
import { plaqueMarker } from "../lib/issuerMarker";
import { hasNoRegister } from "./certThresholds";
import { cardinalWord, count, plural } from "../lib/plural";

// ─────────────────────────────────────────────────────────────────────────────
//  THE AFROBEATS BOARD — /afrobeats
//
//  Burna Boy's peers, counted by the SAME rules this site applies to him, so
//  the numbers are directly comparable rather than borrowed from fan tallies:
//  one plaque per title per country at its CURRENT tier (a 5x Platinum is one
//  plaque, not five); lead AND featured artist credits both count; writer or
//  producer credits do not. Chart peaks follow charts.ts: one entry per country
//  on its principal national chart, no platform or genre charts, airplay only
//  where a country publishes nothing else.
//
//  Every figure was read in an issuing body's own register: 15-17 Aug 2026 for
//  the first six artists, 19 Aug for Asake, Omah Lay and Seyi Vibez. `chartPublished` carries the sweep's verified headline and the
//  `charts` rows are the extracted detail; since the 17 Aug repair the two agree
//  EXACTLY for every artist on the board, and a test enforces that.
//
//  THE SWEEP DOCUMENTS ARE IN docs/sweeps/ — one certifications file and one
//  chart-peaks file per artist, and every figure below traces to a row in one
//  of them. Read those before changing a number here.
//
//  NIGERIA WILL NOT MATCH TURNTABLE'S LIVE DASHBOARD, AND IS NOT MEANT TO.
//  "Read in the issuing body's own register" is true of every NG plaque bar
//  ten — the ones TurnTable's own news articles carry, nine records ("With You"
//  is on two boards), counted as the body's announcement on Paul's ruling of
//  14 Nov 2026, each marked `source: "announcement"`
//  (docs/sweeps/targeted-sweep-2026-11-14.md) —
//  though for many of them the register was read in its OWN ARCHIVED CAPTURES
//  rather than live, and the live page is the one a reader checks. Verified
//  against both sources on 21 Aug 2026:
//
//    * turntablecharts.com/certification serves a hard cap of exactly 500 rows
//      — 456 Platinum, 44 Gold, ZERO Silver. It truncates mid-Gold, so it
//      serves none of the Silver tier for ANY artist.
//    * The Wayback captures of that same URL hold the rest. The richest,
//      20260221224010 (39 MB, 2,477 rows), covers every artist on this board.
//    * Seyi Vibez is the extreme case: the live page shows 51 of his 103
//      plaques. The other 52 — 32 Gold and all 20 Silver — exist only in the
//      captures. Anyone spot-checking him against the live dashboard will find
//      the Silvers missing and conclude this file is wrong. It is not.
//
//  Silver IS a real TCSN tier (the application form listed it, and since its
//  rewrite between 30 Sep and 27 Oct 2026 the page's Application tab publishes
//  the Silver threshold); see the fuller note above the NG entry in
//  certifications.ts. Do NOT "correct" NG rows against the live register.
//
//  THE LIVE PAGE CANNOT SHOW A ROW ADDED UNDER ITS CURRENT STAMP (14 Nov 2026).
//  Its 500 rows are exactly the first 500 of the uncapped 21 Feb 2026 list,
//  which sorts by batch stamp and then by id, not by tier, so a row added under
//  the current stamp lands past row 1,274 and is never shown, at any tier. Only
//  a batch with a later stamp could reach the window, on top; none has since
//  Feb 2026. Nor has it shown an album row since its two-row launch state of
//  Feb 2023 (Wizkid's "Made in Lagos" Gold, gone by 6 Mar 2023): the live rows
//  are all singles.
//
//  RE-DERIVING A NIGERIAN COUNT — two traps, both of which cost a wrong answer
//  the first time:
//    1. Key on (title, artiste), never title alone. "On God" is two different
//       records — Vibez Inc/Seyi Vibez/ODUMODUBLVCK/Tml Vibez (Gold) and Kashy
//       ft. Seyi Vibez (Silver). Collapsing them loses a plaque: 19, not 20.
//    2. Then fold artist-string variants of the SAME record, or you overcount.
//       "Gwagwalada" is filed as both "BNXN, Seyi Vibez & Kizz Daniel" and
//       "BNXN, Seyi Vibez, Kizz Daniel"; "Bad Vibes" appears twice. Take the
//       highest tier per record. That is what turns the capture's raw 46
//       Platinum into this file's correct 44.
//
//  THE TWO BILLBOARD WORLDWIDE CHARTS (GLB = Global 200, GLBX = Global Excl.
//  U.S.) are the one pair no reader can eyeball. The sweep documents do not
//  share a convention — Wizkid's file uses 🌐 for the Global 200, Tems's uses
//  🌍 for it — and the first extraction applied one file's convention to all of
//  them: Tems's eleven worldwide peaks were swapped chart-for-chart, and Rema
//  and Ayra Starr lost five entries to collapsed pairs. Both are repaired and
//  pinned in tests/afrobeats.test.ts. Read the glyph legend before trusting any
//  future extraction.
//
//  COVER ART: the release's own artwork, looked up by title on Deezer's open
//  API (iTunes rate-limited out mid-sweep). Decoration, not a published figure
//  — two titles carry none, and the row draws a placeholder rather than
//  borrowing another release's art.
//
//  TITLES: stored as the release is named. The sweeps' working annotations
//  ("(new)", "(2021)", "(register-only find)") are stripped; a test keeps them out.
//
//  ONE RECORD, TWO SWEEPS: where a release sits on two boards, the register
//  wins over a file's own text-mined rows. "Bad Girl" was Nigeria #4 in
//  Wizkid's file (text-mined, and flagged unverifiable there) against #2 read
//  in the register by Asake's later sweep — #2 stands. "Dynamite" carried a
//  South African #45 in Wizkid's file and none in Tyla's, which removed it as
//  below TOSAC's published depth in that release window; Wizkid's own file
//  deletes "Money & Love" ZA #98 for exactly that reason, so the same rule is
//  applied to #45: the row is not carried here. That deduction is worth exactly
//  one entry and is independent of the running total, which moves whenever a
//  sweep lands — so his board count is permanently one BELOW the total his
//  sweep document prints, and tests/sweepDocs.test.ts records the pair rather
//  than either number. A test holds every co-credited record to one answer per
//  chart.
//
//  CADENCE: reviewed WEEKLY. Burna Boy's own pages stay daily.
// ─────────────────────────────────────────────────────────────────────────────

export type Tier = "Diamond" | "Platinum" | "Gold" | "Silver";

/** A plaque. `body` names the AWARD PROGRAMME when it is not the country's
 *  default one — "RIAA Latin" is the live case, and its tiers are 1/16th the
 *  standard programme's, so a Spanish-language US award priced without it
 *  overstates by a factor of sixteen. See app/data/certThresholds.ts.
 *
 *  TWO BOARD PLAQUES CARRY IT, both confirmed at riaa.com on 10 Sep 2026 under
 *  the Premios de Oro y Platino tab (tab_active=platinum-latin) and absent from
 *  the standard tab:
 *    • Ayra Starr "Santa"  — award 439753, badge la_16_big.png "badge LA level
 *      16", panel reads Genre LATIN / 16X PLATINO / 9 Jun 2025. 960,000 units,
 *      not 16,000,000. A search for "Ayra Starr" on the STANDARD tab returns
 *      RIAA's own "No matching results" — she holds no standard-programme award.
 *    • Rema "Bubalu"       — RIAA credits it FEID, REMA (2 Feb 2024), badge
 *      "LA level 2". 120,000 units, not 2,000,000. Note there is a SECOND,
 *      unrelated "Bubalu" on RIAA at LA level 24 (DJ Luian x Mambo Kingz ft.
 *      Anuel AA, Prince Royce, Becky G) — do not merge them.
 *
 *  THE ROSTER IS AUDITED AND COMPLETE. On 10 Sep 2026 all sixteen artists were
 *  searched on RIAA's Latin tab, including under legal names, alternate
 *  spellings and collaborator credit strings (RIAA files an award under the
 *  credit on the release, so a featured act can sit inside someone else's
 *  string). EXACTLY THREE Latin awards exist across the whole board and all
 *  three are tagged: Burna Boy "Dai Dai" (2x Platino 9 Jul 2026; 6x per RIAA's
 *  own Instagram, 23 Sep 2026; 19x in the database, award 454813, 6 Oct 2026 —
 *  in certifications.ts), Rema "Bubalu", Ayra Starr "Santa". The other thirteen
 *  artists returned RIAA's literal "No matching results" — each with a negative
 *  control proving the query works, since the same search on the STANDARD tab
 *  returns their rows. Nothing is missing; do not re-run this speculatively.
 *  Kizz Daniel, Ruger, Oxlade and Tiwa Savage, who joined on 25 Sep 2026, were
 *  each searched on the Latin tab by their own verifier on 24 Sep 2026, with a
 *  working control: nothing for any of them, so the count of three stands.
 *
 *  TRAP, and it is what a scraper would fall into: RIAA's share attribute on
 *  both rows reads "earned RIAA 16x Platinum Award" — its generic English
 *  template, which says "Platinum" for BOTH programmes. The badge asset, the
 *  tab and the detail panel are what designate the programme. */
/**
 * A US AWARD OF 10× PLATINUM OR MORE IS A DIAMOND, PRINTED WITH RIAA'S COUNT (Paul, 16 Dec 2026).
 *
 * "Diamond (11× Platinum)". Four rows: "One Dance" 15×, "Wait For U" 11×, and
 * on RIAA's Latin programme, in its own words, "Santa" Diamante (16× Platino)
 * and Burna Boy's "Dai Dai" Diamante (19× Platino), in certifications.ts. Each
 * is { level: "Diamond", platinums: N }. Both halves are RIAA's:
 * Diamond IS 10,000,000 units, ten Platinums (Latin: 600,000, ten Platinos), and
 * its database files level 11 and level 15 under Diamond while printing the count.
 * The plaque counts as a Diamond and is priced at the count, so no units moved
 * when the words did. US only: a body with no Diamond of its own keeps its
 * multiple ("11× Platinum" in New Zealand for the same "One Dance").
 *
 * History, in three lines: on 10 Sep 2026 both standard rows were raised to 11x
 * Platinum from RIAA's own reading and reverted the same hour, held at a plain
 * Diamond. On 21 Oct 2026 Paul reversed that ("it should be x11 plat"), because
 * a plain Diamond prices at 10,000,000 and loses what RIAA prints. On 16 Dec
 * 2026 he took both: the Diamond, and the count in brackets after it.
 *
 * On 21 Oct 2026 RIAA printed 11X PLATINUM for both (One Dance rose to 15X on
 * 23 Oct 2026, below). Each is priced at its count × 1,000,000 units. Read at
 * riaa.com (tab_active=default-award) on 21 Oct 2026:
 *
 *   se=one+dance  row default_424119  DRAKE | ONE DANCE (FEAT. WIZKID & KYLA)
 *                 | YOUNG MONEY / CASH MONEY / REPUBLIC RECORDS | SINGLE |
 *                 October 30, 2023 | badge 11_big.png, alt "badge DI level 11",
 *                 title "11X Platinum"
 *   se=tems       row default_451587  FUTURE | WAIT FOR U (FEAT. DRAKE & TEMS)
 *                 | EPIC/FREEBANDZ | SINGLE | July 16, 2026 | badge 11_big.png,
 *                 alt "badge DI level 11", title "11X Platinum"
 *
 * Two hooks read these rows: Wizkid's counts "One Dance"'s Diamonds (five: US,
 * CA, DE, FR, BR, separate bodies with their own Diamond thresholds), and Tems'
 * prints her US level. tests/usDiamond.test.ts guards both.
 *
 * 23 Oct 2026: RIAA certified "One Dance" 15X PLATINUM — row default_455530
 * (it replaces default_424119), certification date October 23, 2026, badge
 * 15_big.png, alt "badge DI level 15" — so it is priced 15 × 1,000,000 =
 * 15,000,000 units; "Wait For U" re-read the same day, still default_451587 at
 * level 11.
 */
/**
 * "ESSENCE" IN SOUTH AFRICA IS 3x PLATINUM ON BOTH ARTISTS' ROWS (10 Sep 2026).
 *
 * It was 7x on Wizkid's and 1x on Tems' — the same recording priced two ways,
 * which the compare page surfaced by printing a winner between a record and
 * itself. Neither was right. RiSA's own register, read at its origin host
 * (risa-prod.trafficmanager.net/website/certification/certifications/), files
 * the row "Wizkid feat. Tems | Essence | 31 Aug, 2023 | Single" with the badge
 * RISA-MULTI-PLATINUM.jpg. RiSA's ladder has exactly four rungs — Gold,
 * Platinum, Double-Platinum, Multi-Platinum — so Multi means ABOVE Double: at
 * least 3x. The 7x was an unconfirmed upgrade the 26 Aug refresh explicitly
 * declined to publish; the 1x was the pre-upgrade reading never revisited.
 * 3x is the floor the badge establishes, and it is what both rows now carry.
 * If RiSA ever prints a multiple, raise both together.
 */
export interface AfroCert {
  c: string;
  level: Tier;
  x?: number;
  /** A lower tier awarded ON TOP of the main one, in the same award. AMPROFON
   *  (Mexico) prints combinations — "Platino & Oro | 4 & 1" is four Platinos
   *  and an Oro — so One Dance 🇲🇽 is { level: "Platinum", x: 4, plus: "Gold" }
   *  and reads "4× Platinum + Gold" (app/lib/awardName.ts awardLabel). ONE
   *  plaque, not two: it counts once, in the main tier's class (Platinum), and
   *  the multiplier stays on the main tier. /compare prices the half step too
   *  (certUnits.unitsForCert adds one Gold at the country's own level).
   *  AMPROFON rows only, until another body's notation needs it —
   *  tests/plusTier.test.tsx holds that. */
  plus?: Tier;
  /** A US Diamond's Platinum count, as the RIAA prints it: Wait For U is
   *  { c: "US", level: "Diamond", platinums: 11 } and reads "Diamond (11×
   *  Platinum)" (app/lib/awardName.ts awardLabel). Paul, 16 Dec 2026: every US
   *  award of 10× Platinum or more. The plaque counts as a Diamond, and is
   *  priced at the count, 11 × 1,000,000, never as one 10,000,000 Diamond
   *  (certUnits.unitsForCert). Never beside `x`, which would multiply the
   *  Diamond. US rows only, the RIAA's two programmes; 9× and under stay
   *  { level: "Platinum", x: 9 } — tests/usDiamond.test.ts holds that. */
  platinums?: number;
  body?: string;
  /** "label" when the evidence is a LABEL-ISSUED plaque the artist shared, not
   *  a row in the certifying body's register — counted on the owner's ruling of
   *  3 Oct 2026 (Tyla's South African plaques, Sony Music Africa's framed award;
   *  the precedent is AKA's "All Eyes on Me" 19× in certifications.ts). Such a
   *  cert also names its issuer in `body`, the convention Burna Boy's Colombian
   *  "Dai Dai" Gold set ("Sony Music Colombia"), so the pill, the API and the
   *  CSV say who issued it. Every page that says a figure was "read in the
   *  issuing body's own register" must qualify it when an artist holds one —
   *  offRegisterPhrase() below, and tests/labelPlaques.test.ts holds the copy
   *  to it. Absent means a register row, which is every other plaque.
   *
   *  A label plaque may instead be the LABEL'S OWN published announcement — a
   *  post on its verified account naming the title, the country and the tier —
   *  rather than a photo of the award; then it also carries `announced`. Same
   *  ruling, same issuer, same marker; only the evidence differs, and the copy
   *  says which. First use: Tyla's "Chanel" 🇿🇦 Gold, announced by Sony Music
   *  Africa on its X account (@SonyMusicAfrica) on 8 Jan 2026. It is 2×
   *  Platinum since the label's Instagram video of 8 Dec 2026, which names four
   *  more of hers.
   *
   *  "announcement" when the evidence is the CERTIFYING BODY'S OWN published
   *  announcement — a post on its verified account — and its searchable
   *  register does not list the row. The body is the right one (no `body`
   *  override), but "read in the issuing body's own register" is still not
   *  true of it, so the same copy qualifies it, and `announced` says where and
   *  when. First use: Tyla's album "Tyla" 🇫🇷 Or, announced by SNEP on its X
   *  account (@snep) on 6 Apr 2026 and absent from snepmusique.com's database
   *  when read on 3 Oct 2026. Since 14 Nov 2026 (Paul's ruling), TurnTable's own
   *  news articles count the same way for a TCSN tier its register shows no row
   *  for, or a lower one: nine records, ten plaques on six boards, each dated by its
   *  article (`announced.via` "its own news site"); where two articles disagree,
   *  the lower tier stands. Since 9 Dec 2026 (Paul's ruling), a body's own post
   *  also counts where its register lists the same batch at a lower tier: Ninho
   *  feat. Ayra Starr's "No Love" 🇫🇷 Diamant, announced by SNEP on its X account
   *  (@snep) on 23 Sep 2024, where snepmusique.com's database lists that week's
   *  row (date de constat 19/09/2024) at Or. Since 31 Dec 2026 (the owner's own
   *  reading of the post), it also counts where the register lists the row under
   *  a credit that leaves the artist out: Dadju feat. KeBlack & Fally Ipupa's
   *  "Trouvez-la moi" 🇫🇷 Platine, announced by SNEP on its X account (@snep) on
   *  27 Jan 2025 on a card printed with all three names, where snepmusique.com's
   *  database lists the Platine (date de constat 23/01/2025) under DADJU alone.
   *
   *  A body's own CERTIFICATE counts the same way where its register does not
   *  reach the award (21 Dec 2026): Wizkid's "One Dance" 🇫🇮 2× Platinum, on
   *  IFPI Finland's certificate of that day, since its online archive ends with
   *  2015. `announced.via` is then "its own certificate", and every sentence
   *  calls it a certificate, not an announcement (isCertificate). */
  source?: "label" | "announcement";
  /** Where the plaque was announced ("its own X account") and the ISO date of
   *  the post — by the body itself (`source: "announcement"`) or by the label
   *  (`source: "label"`, a label's own announcement rather than its award).
   *  The pill's hover text is built from it — "France — SNEP, announced on its
   *  own X account, 6 Apr 2026"; "South Africa — Sony Music Africa, announced
   *  on its own Instagram account, 8 Dec 2026". */
  announced?: { via: string; on: string };
}
export interface AfroPeak {
  c: string;
  peak: number;
  /** Optional footnote, mirroring ChartEntry in charts.ts. Belgium is the case
   *  that needed it: Ultratop runs SEPARATE Flanders and Wallonia lists, so one
   *  "BE" row stands for two charts and has to say which peak came from which. */
  note?: string;
  /** The list this one peak was read from, on the rare row where that isn't the
   *  chart its country has below: the record body's own streaming list, in
   *  Colombia and Peru, from before Billboard had a chart there (owner's ruling,
   *  23 Dec 2026). Every surface that names a row's chart asks `peakBody`. */
  body?: string;
  /** Weeks at the peak position — same field and same rule as charts.ts
   *  ChartEntry, so the board and his own record describe longevity the same
   *  way. Optional, and absent unless the chart body publishes it. */
  weeksAtPeak?: number;
  /** Total weeks on that country's chart. */
  weeks?: number;
}

export interface AfroRelease {
  title: string;
  /** Lead or featured by Rule C (Paul, 7 Oct 2026: the way ChartMasters files
   *  it): a lead single when the song is on one of the artist's own Spotify
   *  releases (matched by title) or the artist is first-listed on it; a
   *  featured appearance otherwise; three overrides to featured; the billing
   *  only where Spotify has no track for the artist ("X ft. ARTIST" =
   *  featured). One record can be a lead single for one artist and a featured
   *  appearance for another ("Like": in Davido's discography, not Kizz
   *  Daniel's). Generated roles in app/data/songRoles.ts;
   *  tests/songRoles.test.ts holds every `kind` to them. See
   *  app/lib/certScope.ts. */
  kind: "Albums" | "Lead singles" | "Featured appearances";
  cover?: string;
  certs: AfroCert[];
}
export interface AfroChartRelease {
  title: string;
  kind: "Albums" | "Singles";
  cover?: string;
  entries: AfroPeak[];
}

export interface AfroArtist {
  slug: string;
  name: string;
  fullName: string;
  country: string;
  flag: string;
  hook: string;
  spotifyId: string;
  /** English Wikipedia article. An authority link so a search engine can resolve
   *  the MusicGroup to the right human — each one opened and confirmed to be the
   *  musician, not a namesake, on 17 Aug 2026. */
  wikipedia: string;
  image: string;
  /** Optional art-direction token for an artist whose current campaign has its
   *  own palette. Only the headings change, and only on that artist's own
   *  pages — the board and every shared surface keep the site's gold. Empty
   *  for everyone else, which is the default. */
  brand?: string;
  verifiedOn: string;
  /** false while the register sweep is still scheduled — the page says so. */
  swept: boolean;
  releases: AfroRelease[];
  charts: AfroChartRelease[];
  chartPublished?: { entries: number; territories: number; no1s: number };
}

export const AFROBEATS_VERIFIED_ON = "2026-08-17";
/** Asake, Omah Lay and Seyi Vibez were swept two days after the other six, and
 *  their pages print this date as "last verified", so it has to be their own. */
export const AFROBEATS_VERIFIED_ON_2 = "2026-08-19";
/** Victony and Fireboy DML joined the board on 21 Aug 2026 and were swept that
 *  day, so their pages print their own date rather than either earlier one. */
export const AFROBEATS_VERIFIED_ON_3 = "2026-08-21";

/** CKay, swept 26 Aug 2026 — the twelfth artist on the board. */
export const AFROBEATS_VERIFIED_ON_4 = "2026-08-26";

/** Tems, Omah Lay and Victony, re-swept 28 Aug 2026 against AFP/Audiogest's
 *  MONTHLY award cards. Every earlier Portuguese pass read the weekly TOP,
 *  which badges only titles charting that week, so it could not see an award
 *  granted off-chart — each of the three gained a plaque, and Victony's
 *  Portugal had been recorded as a proven zero. */
export const AFROBEATS_VERIFIED_ON_5 = "2026-08-28";

/** Olamide, Black Sherif and BNXN — swept 28 Aug 2026 as artists 13, 14 and 15.
 *  Nigeria was read deterministically from all 303 weekly issues TurnTable has
 *  ever published; the international certifications were read at each issuing
 *  body by hand. */
export const AFROBEATS_VERIFIED_ON_6 = "2026-08-28";

/** Every board artist, re-read at every issuing body on 6 Sep 2026
 *  (docs/sweeps/RESUME-2026-09-06.md: "16/16 swept") and applied on 8 Sep in
 *  #216/#218 — without moving a single verifiedOn, so the board printed
 *  "17–28 August" for eleven days after the re-read. This is the date of the
 *  last FULL register sweep; the 17 Sep 2026 freshness audit (docs/audits/
 *  freshness-2026-09/, batch 3) re-read TurnTable's own chart payloads for
 *  all fifteen and the registers named per artist in its verdicts, and each
 *  row it changed carries its own read date. tests/afrobeats.test.ts holds
 *  the newest verifiedOn to the newest sweep record on disk. */
export const AFROBEATS_VERIFIED_ON_7 = "2026-09-06";

/** Tems and CKay, re-read 18 Sep 2026 against AFP/Audiogest's April and May
 *  2026 monthly award cards (Audiogest's Facebook posts of 11 May and 8 Jun
 *  2026, read from Paul's screenshots — logged out, the page serves only its
 *  newest ~10 photos, so both batches were out of reach on 28 Aug). Each
 *  gained one Portuguese Gold: "Emiliana" (April) and "Love Me JeJe" (May).
 *  docs/sweeps/portugal-afp-verification-2026-08-27.md, "Read 18 Sep 2026". */
export const AFROBEATS_VERIFIED_ON_8 = "2026-09-18";

/** Tyla, re-read 19 Sep 2026 at Ultratop's 2026 singles award list (BRMA's
 *  only publisher): "Tyla / Chanel / 10/08/2026: Goud". The page is behind a
 *  Cloudflare bot check, so it was read from Paul's own browser. Superseded
 *  for Tyla by ON_10 on 23 Sep 2026. */
export const AFROBEATS_VERIFIED_ON_9 = "2026-09-19";

/** Tems, Rema, Tyla, Ayra Starr and Wizkid — the five artists whose plaques
 *  moved in the 23 Sep 2026 register sweep (docs/sweeps/sweep-2026-09-23.md):
 *  ČNS IFPI's chart-row badges (CZ/SK), RiSA's live table via Wayback, Ifpi
 *  Sverige's record pages, IFPI Danmark in full and TCSN's 21 Feb 2026 capture.
 *  Certifications only. The sweep re-read every body for all fifteen artists;
 *  the other ten came back unchanged and keep the dates they had. Superseded
 *  for Rema by ON_13 on 25 Sep 2026, for Tyla and Tems by ON_18 on
 *  3 Oct 2026, and for Ayra Starr by ON_24 on 4 Nov 2026. */
export const AFROBEATS_VERIFIED_ON_10 = "2026-09-23";

/** Kizz Daniel and Ruger, who joined the board on 25 Sep 2026 with Oxlade and
 *  Tiwa Savage. Their find pass and the verifier's re-read of every row, at
 *  every certification register and chart body, both finished on 24 Sep 2026.
 *  Nigeria's chart was re-walked end to end: every issue TurnTable has published.
 *  Superseded for Ruger by ON_13 on 25 Sep 2026. */
export const AFROBEATS_VERIFIED_ON_11 = "2026-09-24";

/** Oxlade and Tiwa Savage, the other two who joined on 25 Sep 2026. Their
 *  certifications were re-read on 24 Sep and their chart peaks on 24–25 Sep,
 *  so the page prints the later date. Rows whose only evidence was TOSAC (South
 *  Africa's chart) were left off under the owner's ruling of 25 Sep 2026: that
 *  chart is checked by hand, never by an agent, archives included. Superseded
 *  for Oxlade by ON_14 on 26 Sep 2026. */
export const AFROBEATS_VERIFIED_ON_12 = "2026-09-25";

/** Rema and Ruger, each re-read at one register on 25 Sep 2026, and each
 *  gaining the plaque that read found — the rule ON_8 and ON_9 set: a page
 *  that shows a plaque cannot say it was last verified before it was read.
 *  Rema: Music Canada's row of 25 Sep 2026 prints "Secondhand (feat. Rema)"
 *  at Platinum (PR #337); until this moved, his page, the CSV's verified_on
 *  and the Dataset's dateModified all said 23 Sep, two days before the award.
 *  Ruger: the owner read "Asiwaju" Silver on the BPI register on 25 Sep 2026
 *  (PR #338; docs/sweeps/ruger-certifications-v1.md, Gaps), a plaque of
 *  08.11.2024 that the 24 Sep find pass could not request.
 *  tests/afrobeats.test.ts holds every verifiedOn to the reads its sweep doc
 *  records. */
export const AFROBEATS_VERIFIED_ON_13 = "2026-09-25";

/** Oxlade, re-read at AFP/Audiogest (Portugal) on 26 Sep 2026 and gaining the
 *  plaque that read found — the same rule as ON_13. The register is the annual
 *  "TOP AFP/AUDIOGEST · Semanas 01 a 52 de 2022" (31/12/2021–29/12/2022), read
 *  from the copy the owner downloaded himself: it sits under audiogest.pt/uploads,
 *  which robots.txt bars to agents. "Ku Lo Sa" carries Gal. `OU` (Ouro) in both
 *  of its Top 10000 lists, Streaming #544 and Singles + EPs Digitais #527. The
 *  column freezes at the period end, so this is Gold by 29 Dec 2022; the award
 *  day is not printed. docs/sweeps/oxlade-certifications-v1.md, Portugal. */
export const AFROBEATS_VERIFIED_ON_14 = "2026-09-26";

/** Kizz Daniel and Wizkid, each re-read at the BPI on 28 Sep 2026 and each
 *  gaining the plaque that read found — the same rule as ON_13. The owner
 *  searched the register in his own browser and the cards on his screen read
 *  "KIZZ DANIEL & TEKNO | BUGA | Single | FLYBOY INC/EMPIRE | Silver | Latest
 *  Certification 18.09.2026" and "SKEPTA FT LAY-Z & WIZKID | GLOW IN THE DARK |
 *  Single | BOY BETTER KNOW | Silver | Latest Certification 04.09.2026 |
 *  Released 31.05.2019". Both were the leads BuzzJack's copies of the BPI lists
 *  printed and the register did not yet show on 26 Sep. The same evening the
 *  owner's own search found Wizkid's "System" (Dave ft. Wizkid) Gold, 04.10.2024,
 *  filed under "DAVE" alone.
 *  docs/sweeps/{kizz-daniel,wizkid}-certifications-v1.md. */
export const AFROBEATS_VERIFIED_ON_15 = "2026-09-28";

/** Wizkid, Black Sherif and Omah Lay — the three artists whose plaques moved
 *  in the 2 Oct 2026 register sweep (docs/sweeps/sweep-2026-10-02.md), the
 *  same rule as ON_10 and ON_13. Wizkid: "One Dance" NZ Plat x11 (RMNZ via
 *  RadioScope table 2052, dated 2026-10-01) and DK 6xPlatin (IFPI Danmark,
 *  22.09.2026). Black Sherif: "Road Runners" NG Silver, and Omah Lay: "Bad
 *  Influence" NG 2x Platinum — two TCSN rows filed under the wrong artiste
 *  ("Blaqbonez ft. Seyi Vibez", "Asake"), credited to the artists on the
 *  recordings on the owner's ruling of 2 Oct 2026, the precedent of Rema's
 *  "Smooth Criminal" and Ayra Starr's "Many Roads". The sweep re-read every
 *  body for all twenty artists; the other seventeen came back unchanged and
 *  keep the dates they had. Superseded for Wizkid by ON_20 on 4 Oct 2026. */
export const AFROBEATS_VERIFIED_ON_16 = "2026-10-02";

/** Davido — "Unavailable" (ft. Musa Keys) went UK Silver → Gold. Read on the
 *  BPI register in the owner's own browser, 2 Oct 2026: "DAVIDO FT MUSA KEYS |
 *  UNAVAILABLE | Single | COLUMBIA | Latest Certification 02.10.2026 | Released
 *  31.03.2023 | Award Gold". An upgrade, so his total stays 91 (one plaque per
 *  title per country, at its current tier). docs/sweeps/davido-certifications-v1.md. */
export const AFROBEATS_VERIFIED_ON_17 = "2026-10-02";

/** Tyla — her South African plaques, counted on the owner's ruling of 3 Oct
 *  2026 ("but that is same way we added the AKA certs, check their archives"
 *  … "cant you see the plaque"), and on the owner's instruction to "only use
 *  what you read in that plaque image". The evidence is a label-issued award,
 *  not a register row: the photo of Sony Music Africa's framed award, whose
 *  nameplate reads "PLATINUM AWARD presented to 'TYLA' … for sales in excess
 *  of [units] of the album 'TYLA'", with discs for eight singles (fourteen
 *  discs in all), each labelled PLATINUM SINGLE or GOLD SINGLE — Water five
 *  stacked Platinum discs (5×),
 *  Truth or Dare three (3×), Jump and Art one Platinum each, Safer, No.1,
 *  Water (Remix) and Push 2 Start one Gold each. The photo was posted on
 *  Tyla's own Instagram (it carries the mark "@tyla #tyga").
 *  RiSA's register held no Tyla rows when read in Aug 2026 (the sweep removed
 *  the ZA claims then) and its robots.txt has barred our reader since. The
 *  precedent is AKA's "All Eyes on Me" 19× (certifications.ts): a Sony Music
 *  Entertainment Africa plaque the artist shared, with no RiSA row behind it.
 *  Nine plaques, 64 → 73; South Africa is her 24th country.
 *  docs/sweeps/tyla-certifications-v1.md, "3 Oct 2026".
 *
 *  And France: SNEP announced the album "Tyla" Or on its own verified X
 *  account (@snep) on 6 Apr 2026, a row its searchable database does not
 *  list. `source: "announcement"`, 73 → 74, no new country (France was
 *  already hers). The note sits on the album row.
 *
 *  Tems too: the plaque's "No.1" disc is Tyla feat. Tems, and the board counts
 *  featured credits, so it is one Tems plaque as well (75 → 76, no new
 *  country) — docs/sweeps/tems-certifications-v1.md, "3 Oct 2026". Both
 *  artists' ZA label plaques carry `source: "label"` and name Sony Music
 *  Africa as the issuer.
 *
 *  Not a full re-read: Tyla's and Tems's verifiedOn move to this date by the
 *  ON_13 bump rule, but on 3 Oct only SNEP's database was read (for Tyla's
 *  album) and the plaque photo; no other register was re-read for either.
 *  Superseded for Tyla by ON_19 the same day ("Chanel" 🇿🇦 Gold), and for
 *  Tems by ON_22 (RIAA's "Wait For U" 11× Platinum, 21 Oct 2026). */
export const AFROBEATS_VERIFIED_ON_18 = "2026-10-03";

/** Tyla — "Chanel" 🇿🇦 Gold, counted on the label's own announcement under the
 *  same rulings of 3 Oct 2026 (label-issued South African plaques count; a
 *  post on the issuer's own verified account counts where the register misses
 *  it). Sony Music Africa, on its verified X account @SonyMusicAfrica, 8 Jan
 *  2026: "Another milestone. Another WIN! CHANEL goes Gold in South Africa
 *  🥇🇿🇦🎉 @Tyllaaaaaaa  S/O to the Tygers! 🐅📈Chanel Out Now! #Tyla #Chanel
 *  #tygers". Read from the owner's screenshot of his X bookmarks (3 Oct 2026);
 *  X is barred to our reader, so the screenshot is the read. The attached
 *  video's "ALL TIME STREAMS 3,500,000+" is a streaming figure, not a
 *  certification, and is not used. `source: "label"` with `announced`;
 *  74 → 75, no new country (South Africa is already hers).
 *  docs/sweeps/tyla-certifications-v1.md, "3 Oct 2026 — South Africa: Chanel".
 *
 *  Not a re-read: only the post was read; Tyla's verifiedOn moves to this
 *  constant by the ON_13 bump rule. Tems is not on "Chanel" and stays ON_18.
 *  Superseded by ON_21 ("Water" 🇹🇷 3× Diamond); the plaque itself is 2×
 *  Platinum since the label's post of 8 Dec 2026 (ON_38). */
export const AFROBEATS_VERIFIED_ON_19 = "2026-10-03";

/** Wizkid — "One Dance" 🇲🇽 re-read at AMPROFON's register
 *  (amprofon.com.mx/es/pages/certificaciones.php) on 4 Oct 2026 after a fan's
 *  correction on X: "ONE DANCE | DRAKE | PLATINO & ORO | 4 & 1 (SINGLE TRACK,
 *  UNIVERSAL MUSIC) | 2017-01-18", the row the 12 Aug 2026 sweep read. The
 *  plaque now reads 4× Platinum + Gold, as the register prints it (`plus`,
 *  AfroCert) — the same award, so his total stays where it was, but a read
 *  that changes a plaque moves verifiedOn (the ON_13 bump rule). Only that
 *  register was read; Ayra Starr's "Santa" and Tyla's "Water" rows came back
 *  unchanged in the same read and keep their dates.
 *  docs/sweeps/wizkid-certifications-v1.md, "4 Oct 2026". Superseded by ON_22
 *  (RIAA's "One Dance" 11× Platinum, 21 Oct 2026). */
export const AFROBEATS_VERIFIED_ON_20 = "2026-10-04";

/** Tyla — "Water" 🇹🇷 3× Diamond, counted on the owner's ruling of 7 Oct 2026:
 *  Turkey has no certification register for singles or streaming (Mü-Yap
 *  runs yearly awards only), Turkish single plaques are label-issued, and
 *  label-issued Turkey plaques count — Burna Boy's "Dai Dai" Diamond (Sony
 *  Music Türkiye) and, "for fairness", Tyla's. The evidence is Epic Records'
 *  TYLA plaque, Getty Images 2206148592 (Natasha Campos, Los Angeles, 30 Jan
 *  2025), whose Water line opens "3X DIAMOND TURKEY". `source: "label"`, issuer
 *  "Epic Records"; 75 → 76, and Turkey is her 25th country. Priced on /compare
 *  at Sony Music Türkiye's own 75,000 units a Diamond single (225,000).
 *  The same plaque's Jump "PLATINUM TURKEY" went in on the owner's ruling of
 *  18 Dec 2026 (ON_40): listed, but not priced, because no Turkish Platinum
 *  level is published, as Colombia's single plaques are listed.
 *  docs/sweeps/tyla-certifications-v1.md, "7 Oct 2026" and "18 Dec 2026".
 *
 *  Not a re-read: only the plaque photo was read; Tyla's verifiedOn moves to
 *  this constant by the ON_13 bump rule. Superseded by ON_38 (Sony Music
 *  Africa's five South African certifications, 8 Dec 2026). */
export const AFROBEATS_VERIFIED_ON_21 = "2026-10-07";

/** Wizkid and Tems — RIAA's database re-read on 21 Oct 2026 (se=one+dance,
 *  se=tems): "One Dance" (row default_424119) and "Wait For U" (row
 *  default_451587) are both 11X PLATINUM, and on Paul's ruling that day both
 *  plaques now read 11× Platinum rather than Diamond (the block above
 *  `AfroCert`). Neither plaque count moves (159, 76); each unit total on
 *  /compare rises 1,000,000. A read that changes a plaque moves verifiedOn (the ON_13 bump rule). Only RIAA was
 *  read. docs/sweeps/wizkid-certifications-v1.md and tems-certifications-v1.md.
 *  Superseded for Wizkid by ON_23 (RIAA's "One Dance" 15× Platinum, 23 Oct 2026),
 *  and for Tems by ON_24 ("Raindance" 🇪🇸 Oro and 🇩🇪 Gold, 4 Nov 2026). */
export const AFROBEATS_VERIFIED_ON_22 = "2026-10-21";

/** Wizkid — RIAA's database re-read on 23 Oct 2026 (se=one+dance, se=tems) on
 *  the owner's report that "One Dance" is 15× Platinum in the US: row
 *  default_455530, "DRAKE | ONE DANCE (FEAT. WIZKID & KYLA) | YOUNG MONEY /
 *  CASH MONEY / REPUBLIC RECORDS | SINGLE | October 23, 2026", badge alt
 *  "badge DI level 15", title "15X Platinum" (the 11× row default_424119 is no
 *  longer listed). An upgrade in place: his plaque count stays 159, and his
 *  unit total on /compare rises 4,000,000 (15 less 11 × 1,000,000). A read that
 *  changes a plaque moves verifiedOn (the ON_13 bump rule). Tems' "Wait For U"
 *  came back unchanged in the same read (default_451587, level 11, July 16,
 *  2026) and keeps ON_22. Only RIAA was read, two searches, not a register
 *  sweep, so TARGETED_REGISTER_READS and CERTS_VERIFIED_ON do not move (as with
 *  the 21 Oct RIAA read). docs/sweeps/wizkid-certifications-v1.md. */
export const AFROBEATS_VERIFIED_ON_23 = "2026-10-23";

/** Ayra Starr and Tems — the two artists whose plaques moved in the targeted
 *  register sweep of 4 Nov 2026 (docs/sweeps/targeted-sweep-2026-11-04.md),
 *  which read SNEP, FIMI, Promusicae, RMNZ, IFPI Sverige, ČNS IFPI (CZ, SK),
 *  IFPI Greece, RIAA, Music Canada, Pro-Música Brasil, IFPI Austria, IFPI
 *  Danmark, IFPI Switzerland's awards, MAHASZ, IFPI Norway, NVPI and BVMI for
 *  every board artist; a read that changes a plaque moves verifiedOn (the ON_13
 *  bump rule), and the other seventeen keep the dates they had.
 *  Ayra Starr: "Commas" 🇫🇷 Or, SNEP's list "Singles | COMMAS | AYRA STARR |
 *  Or | constat 30/10/2026"; 42 → 43, no new country (France was already hers).
 *  Tems: "Raindance" 🇪🇸 Oro, Promusicae's 2026 week-44 awards ("RAINDANCE |
 *  DAVE / TEMS | 1 × Discos de Oro"), and 🇩🇪 Gold, BVMI's database ("Dave &
 *  Tems | Raindance | 2026 | Single | 1x Gold"); 76 → 78, and Germany is her
 *  22nd country (Spain was hers through "Wait For U").
 *  docs/sweeps/ayra-starr-certifications-v1.md and tems-certifications-v1.md. */
export const AFROBEATS_VERIFIED_ON_24 = "2026-11-04";

/** Ayra Starr — the one artist whose plaques moved in the targeted register
 *  sweep of 11 Nov 2026 (docs/sweeps/targeted-sweep-2026-11-11.md), which read
 *  SNEP, FIMI, Promusicae, ČNS IFPI (CZ, SK), RMNZ, IFPI Sverige, IFPI Greece,
 *  ZPAV, RIAA, Music Canada, Pro-Música Brasil, IFPI Austria, IFPI Danmark,
 *  IFPI Switzerland's awards, MAHASZ, IFPI Norway, NVPI and BVMI for every board
 *  artist; a read that changes a plaque moves verifiedOn (the ON_13 bump rule),
 *  and the other eighteen keep the dates they had.
 *  Ayra Starr: "Rush" 🇺🇸 Platinum, RIAA's row default_455979, "AYRA STARR |
 *  RUSH | MAVIN GLOBAL HOLDINGS LIMITED | SINGLE | November 5, 2026", badge
 *  "1X Platinum"; 43 → 44, no new country (the US was hers through "Santa").
 *  docs/sweeps/ayra-starr-certifications-v1.md. Superseded for Ayra Starr by
 *  ON_26 the same day (RiSA, "Last Heartbreak Song" 🇿🇦 Gold). */
export const AFROBEATS_VERIFIED_ON_25 = "2026-11-11";

/** Rema and Ayra Starr — RiSA's register (South Africa), read by the owner by
 *  hand on 11 Nov 2026: his screenshot of the certifications list on
 *  risa.org.za, which bars our reader (robots.txt names Claude-User), the way
 *  the BPI is read from his screen. The evidence is that screenshot, kept in
 *  the sweep's working folder (refresh-1111/risa-hand-read/
 *  risa-register-paul-2026-11-11.jpeg); rows below its bottom edge were not
 *  seen. docs/sweeps/targeted-sweep-2026-11-11.md, "South Africa".
 *  Rema: "Rema | Baby (Is It A Crime) | Mavin Records / Interscope Records |
 *  Single | 2026-10-06", a Gold disc; 85 → 86, South Africa his 24th country.
 *  Ayra Starr: "Ayra Starr | Last Heartbreak Song | Mavin Records / Republic
 *  Records | Single | 2026-10-06", a Gold disc; 44 → 45, South Africa her 13th
 *  country. docs/sweeps/rema-certifications-v1.md and
 *  ayra-starr-certifications-v1.md. Superseded for Rema by ON_29 (ARIA,
 *  "Secondhand" 🇦🇺 Gold, read 15 Nov 2026). */
export const AFROBEATS_VERIFIED_ON_26 = "2026-11-11";

/** Wizkid — IFPI Norway's trophy list (ifpi.no/trofe/trofeoversikt), read on
 *  13 Nov 2026 after a fan post claimed "Boom" was 2x Platinum in Norway, with
 *  IFPI Danmark and SNEP read the same day for the post's other two claims
 *  (both already on the board). docs/sweeps/targeted-sweep-2026-11-13.md.
 *  Wizkid: "04/11/2026 | Major Lazer, MOTi, Ty Dolla $ign, Wizkid & Kranium |
 *  Boom | Mad Decent under exclusive license to Because Music | Singel |
 *  Platina | 2x"; a new plaque, and Norway is a new country for him.
 *  docs/sweeps/wizkid-certifications-v1.md. Superseded for Wizkid by ON_31
 *  (Music Canada, "Fever" 🇨🇦 Gold and two upgrades, read 20 Nov 2026). */
export const AFROBEATS_VERIFIED_ON_27 = "2026-11-13";

/** Tems, Davido, Omah Lay, BNXN, Ayra Starr and Asake — TurnTable's own news
 *  articles (turntablecharts.com/news), counted as TCSN's own announcement on
 *  Paul's ruling of 14 Nov 2026 wherever TurnTable's register shows no row for
 *  the record or a lower tier; each such plaque is `source: "announcement"`,
 *  dated by its article. The register was re-read the same day: unchanged since
 *  Feb 2026, its 500 rows the first 500 of the 21 Feb 2026 list, which sorts by
 *  batch stamp and id, not tier, so a row added under its current stamp cannot
 *  show.
 *  docs/sweeps/targeted-sweep-2026-11-14.md.
 *  Tems: "Raindance" 🇳🇬 Gold → 2× Platinum (article 2297, 15 Oct 2026); an
 *  upgrade, 78 stays 78.
 *  Davido: "With You" 🇳🇬 4× → 5× Platinum (2242, 23 Aug 2026); "Fem" Gold →
 *  Platinum (2242; 2186 of 25 Jun 2026 says 2×, so the cautious reading, the
 *  lower tier, stands); "B4 B4" 🇳🇬 Silver, new (2241, 23 Aug 2026); 91 → 92.
 *  Omah Lay: "With You", the same record, 4× → 5×; 63 stays 63.
 *  BNXN: "Back Outside" 🇳🇬 Platinum and the EP "The Game Needs Us" 🇳🇬 Silver
 *  (album levels), both new (2170, 14 Jun 2026); 65 → 67.
 *  Ayra Starr: "treat u right" 🇳🇬 Gold, new (2241); 45 → 46.
 *  Asake: "Work of Art" 🇳🇬 9× Platinum (2178, 17 Jun 2026; the article's 9×,
 *  though TurnTable's published album rule gives its 752 million streams 10×)
 *  and "Mr. Money With The Vibe" 🇳🇬 9× Platinum (2260, 8 Sep 2026), both new;
 *  80 → 82. Nigeria was already every one of these artists' country, so no
 *  country count moves. The six artists' certifications documents carry the
 *  rows. Superseded for Tems and Ayra Starr by ON_32 (Audiogest's emails,
 *  "Essence" 🇵🇹 Gold and "Rush" 🇵🇹 Platinum, relayed 21 Nov 2026). */
export const AFROBEATS_VERIFIED_ON_28 = "2026-11-14";

/** Rema — ARIA's year-to-date singles list, "ARIA TITLE ACCREDITATIONS REPORT —
 *  For Single Titles Reaching a New Accreditation Level between 1-01-2026 and
 *  31-10-2026", read 15 Nov 2026 from the copy the owner downloaded himself
 *  (ARIA's accreditation Dropbox is read by his hand, never by an agent), with
 *  the albums list for the same months; every row matched on artist and on
 *  title for all twenty artists. docs/sweeps/targeted-sweep-2026-11-15.md.
 *  Rema: "Don Toliver | Secondhand | WAR | GOLD" — ARIA files the record under
 *  the lead act alone; counted on Paul's ruling of 28 Sep 2026 (one recording,
 *  and he is on it), as Wizkid's "System" is; 86 → 87, no new country
 *  (Australia was his through "Calm Down"). Tems's "Raindance" Platinum and
 *  Tyla's "Chanel" Gold came back unchanged in the same read and keep their
 *  dates. docs/sweeps/rema-certifications-v1.md. Superseded for Rema by ON_30
 *  (RMNZ, "Calm Down" 🇳🇿 5× Platinum, read 18 Nov 2026). */
export const AFROBEATS_VERIFIED_ON_29 = "2026-11-15";

/** Rema — RMNZ's register, RadioScope's single certification search
 *  (TablePress table 2052), read 18 Nov 2026 for "Dai Dai"'s New Zealand Gold,
 *  with the newest rows of tables 2052 and 2051 down to the 8 Oct batch the
 *  11 Nov sweep ended on, every row matched on artist and on title for all
 *  twenty artists. docs/sweeps/targeted-sweep-2026-11-18.md.
 *  Rema: "Rema | Calm Down | Plat x5 | 2026-10-29", the newest of the record's
 *  rows (Plat x4 2025-02-27 and Plat x3 2024-03-07 before it). The rows are
 *  cumulative, so the newest is the current tier: 4× → 5×, an upgrade, so 87
 *  stays 87 and no country moves. Found in that read and applied on Paul's go
 *  of 18 Nov 2026 ("yes add it and merge when ready").
 *  docs/sweeps/rema-certifications-v1.md. Superseded for Rema by ON_33
 *  (Audiogest's email, "Soundgasm" 🇵🇹 Gold, relayed 23 Nov 2026). */
export const AFROBEATS_VERIFIED_ON_30 = "2026-11-18";

/** Wizkid — Music Canada's register, read 20 Nov 2026 with the Thursday set:
 *  its WP REST award list modified since 10 Nov, newest first (24 rows), and
 *  its public search for "wizkid" for each level at the body, every row matched
 *  on artist and on title for all twenty artists.
 *  docs/sweeps/targeted-sweep-2026-11-20.md.
 *  Wizkid: "November 20, 2026 | Gold Single | Wizkid | Fever" (award 90133), a
 *  new plaque; "November 20, 2026 | Platinum Single | Wizkid, Burna Boy |
 *  Ginger" (90134) and "November 20, 2026 | Platinum Single | Chris Brown,
 *  Wizkid | Call Me Every Day" (90135), each up from Gold, so upgrades. 160 →
 *  161, no new country (Canada was his). The other ten registers read that day
 *  hold nothing new for him. docs/sweeps/wizkid-certifications-v1.md.
 *  Superseded for Wizkid by ON_32 (Audiogest's email, "Essence" 🇵🇹 Gold,
 *  relayed 21 Nov 2026). */
export const AFROBEATS_VERIFIED_ON_31 = "2026-11-20";

/** Wizkid, Tems and Ayra Starr — AFP/Audiogest (Portugal), which keeps no
 *  searchable register: its emailed replies to a fan's enquiry, signed by its
 *  Operations Specialist and relayed by Paul on 20–21 Nov 2026 (his screenshots
 *  and screen recording, refresh-1111/certs-1121/). Counted on his ruling of
 *  21 Nov 2026 that the body's own written answer confirms them; not a register
 *  row and not a published announcement. docs/sweeps/targeted-sweep-2026-11-21.md.
 *  Wizkid and Tems: "Essence" 🇵🇹 Gold — "Only the recording Essence has a Gold
 *  Certification. None of the other recordings are certified."
 *  (pt-essence-audiogest-email-1.jpg), then "Essence was certified Gold in
 *  Portugal on 25 July 2025, with 12,013 units sold."
 *  (pt-essence-audiogest-email-2-frame.png, from the recording
 *  pt-essence-audiogest-email-2-video.mp4); AFP's single Gold is 12,000 units.
 *  One record on two boards: Wizkid 161 → 162, Tems 78 → 79.
 *  Ayra Starr: "Rush" 🇵🇹 Platinum — "The track Rush by Ayra Starr was awarded
 *  Platinum certification on 11 August 2025." (pt-rush-audiogest-email.jpg;
 *  the fan's post, pt-rush-fan-post.png, was the lead); 46 → 47.
 *  Portugal was already each artist's country ("One Dance", "Me & U",
 *  "Santa"), so no country count moves. The three artists' certifications
 *  documents carry the rows. Superseded for Wizkid by ON_33 (Music Canada,
 *  "Joro" and "Brown Skin Girl" 🇨🇦 Gold → Platinum, read 23 Nov 2026) and
 *  for Tems by ON_37 (IFPI Danmark, "Essence" 🇩🇰 Gold, read 16 Dec 2026). */
export const AFROBEATS_VERIFIED_ON_32 = "2026-11-21";

/** Wizkid and Rema, 23 Nov 2026. docs/sweeps/targeted-sweep-2026-11-23.md.
 *  Wizkid — Music Canada's register, read 23 Nov 2026 (its public search for
 *  "wizkid", and its WP REST award list: every award posted since 19 Nov, 7
 *  rows, and a search by each title), every row matched on artist and on
 *  title for all twenty artists; Paul's screenshot of the register
 *  (ca-music-canada-2026-11-23-wizkid.jpg, refresh-1111/certs-1123/) was the
 *  lead. "November 23, 2026 | Platinum Single | Wizkid | Joro" (award 90141)
 *  and "November 23, 2026 | Platinum Single | Blue Ivy, Saint Jhn, Beyoncé,
 *  Wizkid | Brown Skin Girl" (90140), each up from a Gold the register still
 *  lists (4 Feb 2022 and 1 Dec 2020), so upgrades: 162 stays 162, no new
 *  country.
 *  Rema — AFP/Audiogest (Portugal), which keeps no searchable register: its
 *  emailed reply to a fan's enquiry, relayed by Paul on 23 Nov 2026
 *  (pt-rema-audiogest-email.jpg, refresh-1111/certs-1123/) and
 *  counted on his ruling of 21 Nov 2026 that Audiogest's written answers
 *  confirm (as for ON_32): "The following certifications have been awarded to
 *  Rema: "Secondhand" – Gold (January 30, 2026); "Calm Down" – 9× Platinum
 *  (February 10, 2022); "Soundgasm" – Gold (June 20, 2021)". "Soundgasm" 🇵🇹
 *  Gold is new: 87 → 88, no new country (Portugal was his through "Calm
 *  Down"). "Calm Down" 9× Platinum and "Secondhand" Gold were here at those
 *  tiers already and stand. The reply's dates are quoted as printed and not
 *  taken as award days: "Calm Down"'s 9× is on AFP's weekly charts from week
 *  24 of 2025, and AFP's own card put "Secondhand"'s Gold in July 2026. The
 *  two artists' certifications documents carry the rows. Superseded for Rema
 *  by ON_34 (IFPI Danmark, "Calm Down" 🇩🇰 2× Platinum, read 25 Nov 2026) and
 *  for Wizkid by ON_37 (IFPI Danmark, "Essence" 🇩🇰 Gold, read 16 Dec 2026). */
export const AFROBEATS_VERIFIED_ON_33 = "2026-11-23";

/** Rema, 25 Nov 2026. docs/sweeps/targeted-sweep-2026-11-25.md.
 *  IFPI Danmark's register (ifpi.dk/certificeringer-0, over http as the
 *  site's own link is), read 25 Nov 2026 on Paul's word ("Update rema calm
 *  down Denmark cert"): pages 0 to 2, 150 rows newest first. One batch has
 *  been posted since the 20 Nov read, dated 19.11.2026 (28 rows), and every
 *  row was matched on artist and on title for all twenty artists and the lead
 *  acts of their featured records. Its one board row: "19.11.2026. | Rema |
 *  Calm Down | Universal Music | Track | 2xPlatin". The board held Platin
 *  (Guld 28.02.2023, Platin 08.08.2023), so it is an upgrade: 88 stays 88, no
 *  new country. docs/sweeps/rema-certifications-v1.md carries the row.
 *  Superseded by ON_39 (CFC, "Bubalu" in Central America, 17 Dec 2026). */
export const AFROBEATS_VERIFIED_ON_34 = "2026-11-25";

/** Ayra Starr, 9 Dec 2026. docs/sweeps/targeted-sweep-2026-12-09.md.
 *  Ninho feat. Ayra Starr's "No Love" 🇫🇷 Gold → Diamond on Paul's ruling of
 *  that day ("Show Diamond now"): SNEP's own X post of 23 Sep 2024 announces
 *  it as Single Diamant (50 000 000 équivalents streams), while SNEP's
 *  register lists the same batch (date de constat 19/09/2024) at Or, read
 *  9 Dec 2026. Marked `source: "announcement"`. An upgrade: her plaque count
 *  holds and no country is new. A fan post on X (29 Nov 2026) was the lead.
 *  Superseded by ON_39 (CFC, "Santa" in Central America, 17 Dec 2026). */
export const AFROBEATS_VERIFIED_ON_35 = "2026-12-09";

/** Fireboy DML, 13 Dec 2026. The BPI's register, read by Paul by hand: his
 *  screenshot of bpi.co.uk's Certified Awards, searched for Fireboy DML and
 *  sorted Certified (Newest). Its first card is new to the board: "FIREBOY DML |
 *  PLAYBOY | Single | YBNL NATION | Latest Certification 27.11.2026 | Released
 *  25.03.2022 | Silver", the 2022 single, which TurnTable files as a single too
 *  ("Playboy", Fireboy DML, 2× Platinum). 36 -> 37, no new country. The second,
 *  "FIREBOY DML & ED SHEERAN | PERU | 3x Platinum | 17.10.2025", is here already;
 *  a third, "FIREBOY DML & ASAKE", ran off the screen, older than both by the
 *  sort. His hook names "Playboy" from this day, so it stays true.
 *  docs/sweeps/fireboy-dml-certifications-v1.md. */
export const AFROBEATS_VERIFIED_ON_36 = "2026-12-13";

/** Wizkid and Tems, 16 Dec 2026. docs/sweeps/targeted-sweep-2026-12-16.md.
 *  IFPI Danmark's register (ifpi.dk/certificeringer-0, over http as the
 *  site's own link is), read 16 Dec 2026. One batch has been posted since the
 *  12 Dec read, dated 08.12.2026 (42 rows), and every row was matched on
 *  artist and on title for all twenty artists. Its one board row:
 *  "08.12.2026. | Wizkid (feat. Tems, Justin Bieber) | Essence | Sony Music |
 *  Track | Guld". The register credits the Justin Bieber remix; the board
 *  files both versions under "Essence", as its chart rows do. One record on
 *  two boards, a new plaque on each: Wizkid 162 → 163, Tems 79 → 80. Denmark
 *  was already his ("One Dance", "Boom") and hers ("Wait For U",
 *  "Raindance"), so no country count moves. Applied on Paul's word that day.
 *  The two artists' certifications documents carry the row. Superseded for
 *  Wizkid by ON_41 ("One Dance" 🇫🇮 2× Platinum, 21 Dec 2026). */
export const AFROBEATS_VERIFIED_ON_37 = "2026-12-16";

/** Tyla, 16 Dec 2026. docs/sweeps/tyla-certifications-v1.md, "16 Dec 2026".
 *  Sony Music Africa, on its verified Instagram account @sonymusicafrica,
 *  posted a video on 8 Dec 2026 naming five of her South African
 *  certifications: "Chanel" Double Platinum (Gold here until now, from the
 *  label's X post of 8 Jan 2026), "Is It" Platinum, and "She Did It Again",
 *  "That Girl" and "Is It Love" Gold. Read from the owner's copy of the video
 *  and his screenshot of the post. `source: "label"` with `announced`, on the
 *  rulings of 3 Oct 2026 (ON_18, ON_19); one plaque upgraded and four new,
 *  76 → 80; South Africa was already hers, so the countries stay 25. The
 *  figure the video prints under each title is not a certification level and
 *  is not used.
 *
 *  Not a re-read: only the post was read. RiSA's register bars our reader, and
 *  no other register was read for her; her verifiedOn moves to this constant
 *  by the ON_13 bump rule. None of the five is on another artist's board. Superseded by ON_40
 *  ("Jump" 🇹🇷 Platinum, 18 Dec 2026). */
export const AFROBEATS_VERIFIED_ON_38 = "2026-12-16";

/** Rema and Ayra Starr, 17 Dec 2026. docs/sweeps/targeted-sweep-2026-12-17.md.
 *  CFC (Certificación Fonográfica Centroamericana) certifies Central America
 *  as ONE territory: Costa Rica, El Salvador, Guatemala, Panama, Honduras,
 *  Nicaragua and Belize, on streams reported there, in a programme run by
 *  Costa Rica's FONOTICA. Its own list, "CFC a mayo 2026.pdf" on
 *  cfc-musica.com/certificaciones-1 (25 pages, newest award 26 Mar 2026), was
 *  the owner's lead and was read whole for all twenty artists, on artist and
 *  on title. Two board records are on it: "Feid & Rema | Bubalu | UNIVERSAL
 *  MUSIC GROUP | SINGLE TRACK | PLATINO | 14/08/2024", and "Rvssian, Rauw
 *  Alejandro & Ayra Starr. | Santa | SONY MUSIC | SINGLE TRACK | DIAMANTE |
 *  2/5/2025", listed again at DIAMANTE on 18/3/2026, the same level and so
 *  the same plaque. A new plaque in a new market for each: Rema 88 → 89 and
 *  24 → 25 countries, Ayra Starr 47 → 48 and 13 → 14. The two artists'
 *  certifications documents carry the rows; Rema's had struck "Central
 *  America" as a territory with no certifying body, which was wrong. CFC is
 *  none of Burna Boy's registers, so CERTS_VERIFIED_ON does not move. */
export const AFROBEATS_VERIFIED_ON_39 = "2026-12-17";

/** Tyla — "Jump" 🇹🇷 Platinum, added on the owner's ruling of 18 Dec 2026. It
 *  is read off the same Epic Records TYLA plaque as "Water" 🇹🇷 3× Diamond
 *  (ON_21; Getty Images 2206148592, Natasha Campos, Los Angeles, 30 Jan 2025),
 *  whose Jump line opens "PLATINUM TURKEY". `source: "label"`, issuer "Epic
 *  Records". No Turkish Platinum level is published anywhere, so the plaque is
 *  listed but NOT priced on /compare, as Colombia's single plaques are: the
 *  unpriced pin is now ["CO/single", "TR/single"], its Turkish half exactly
 *  this one plaque (tests/compareReconciliation.test.ts). 80 → 81; Turkey was
 *  already hers, so the countries stay 25.
 *
 *  Not a re-read: only the plaque photo was read again, in the owner's
 *  screenshot of 18 Dec 2026; no register was read for her. Her verifiedOn
 *  moves to this constant by the ON_13 bump rule. */
export const AFROBEATS_VERIFIED_ON_40 = "2026-12-18";

/** Wizkid — "One Dance" 🇫🇮 2× Platinum, 21 Dec 2026, on IFPI Finland's own
 *  certificate: "We hereby confirm that ONE DANCE single by DRAKE, WIZKID, KYLA
 *  has reached the double platinum single status of 8 000 000 streams", Espoo,
 *  21 December 2026, signed by Tommi Kyyrä, Deputy Director. The owner sent its
 *  picture that day, to be counted. No register can hold the row: the body's
 *  online archive ends with 2015. What the body does publish, read the same
 *  day, matches it: the contact page names the signatory (Apulaisjohtaja) and
 *  the address, and the rules set Platinum at 4,000,000 streams for a single
 *  released from 2014 to June 2026, so 8,000,000 is 2×. No public post of the
 *  certificate was found that day. `source: "announcement"`, with `announced.via`
 *  "its own certificate". A new plaque in a country new to the whole board:
 *  163 → 164, 22 → 23 countries. docs/sweeps/wizkid-certifications-v1.md.
 *
 *  Twelve registers were read the same evening for his 2026 awards: RIAA,
 *  Music Canada, SNEP, BVMI, FIMI, Promusicae, NVPI, Pro-Música Brasil, IFPI
 *  Norge, Sverigetopplistan, RMNZ, and IFPI Danmark by title (its date order
 *  repeats some tied rows and hides others). None held a 2026 award of his that
 *  the board lacked. Not a full re-read: BPI, ARIA, Ultratop, IFPI Schweiz and
 *  the rest were not read. His verifiedOn moves to this constant by the ON_13
 *  bump rule. The picture is not committed. */
export const AFROBEATS_VERIFIED_ON_41 = "2026-12-21";

/** 23 Dec 2026: the board grows from twenty artists to twenty-five (Paul, 22 Dec
 *  2026: "we will go with this five you have picked already"). Mr Eazi, MOLIY,
 *  Amaarae, ODUMODUBLVCK and Adekunle Gold, every certificate read that morning
 *  at the register that issued it — TCSN, RIAA, Music Canada, SNEP, RMNZ, IFPI
 *  Danmark, Promusicae, IFPI Greece — or from the owner's own copies of ARIA's
 *  lists and of the BPI's card, and every peak at its chart's own page. What was
 *  read, and what still waits on a person's eyes, is in each artist's two
 *  documents under docs/sweeps.
 *
 *  The same day six Nigerian plaques joined five other artists: BNXN's and Ruger's
 *  *RnB*, Kizz Daniel's *TZA - EP*, Seyi Vibez's *Vibez Incorporation Mixtape, Vol.
 *  1* and Victony's *Outlaw*, each from TurnTable's own news article of 2024, and
 *  BNXN's *Bling*, a register row whose credit is misprinted. */
export const AFROBEATS_VERIFIED_ON_42 = "2026-12-23";

/** Rema, re-read 29 Dec 2026 against AFP/Audiogest's November 2026 monthly award
 *  card (Audiogest's own Instagram post of 29 Dec 2026, "Galardões de Ouro de
 *  Novembro", slide 7 of 14, read from Paul's screenshot): "Charm / Rema /
 *  Universal" at Gold, one new Portuguese plaque (89 -> 90). Paul read the other
 *  thirteen slides the same day: no other Board artist is on them. docs/sweeps/rema-certifications-v1.md, "29 Dec 2026". */
export const AFROBEATS_VERIFIED_ON_43 = "2026-12-29";

/** 31 Dec 2026: the board grows from twenty-five artists to twenty-nine (Paul, 31 Dec
 *  2026: "Board only today"; Fuse ODG counted as Ghanaian, Libianca as Cameroonian).
 *  Fuse ODG, Libianca, Fally Ipupa and Master KG: every certificate read that
 *  day at the register that issued it, or from the owner's own copies of ARIA's
 *  lists, and every peak at its chart's own page, each reopened by a second
 *  reader before it was written here. What was read, and what still waits on
 *  a person's eyes, is in each artist's two documents under docs/sweeps. */
export const AFROBEATS_VERIFIED_ON_44 = "2026-12-31";

/** The last day EVERY register behind the board was re-read: the 2 Oct 2026
 *  register sweep (docs/sweeps/sweep-2026-10-02.md — "Certifications only,
 *  Burna Boy and all nineteen board artists, every issuing body the site
 *  cites", RiSA and Ultratop by the owner's hand). `verifiedOn` moves on any
 *  read that changes a plaque (the ON_13 bump rule), including a partial one —
 *  Tyla's and Tems's 3 Oct, when only SNEP's database, a plaque photo and a
 *  label's post were read (ON_18, ON_19) — so it says "last verified", and
 *  this says "re-read at every register" (debug pass, 3 Oct 2026). */
export const AFROBEATS_LAST_FULL_SWEEP = "2026-10-02";

/** The artists who joined after that sweep, and the day every register was read
 *  for them. The sweep's date is true of everyone else only, so each line that
 *  says when the registers were read asks `registersReadOn` or names these apart
 *  (lib/boardCadence's boardRereadClause). The next full sweep reads them too,
 *  and empties this. */
export const AFROBEATS_JOINED_SINCE_SWEEP: Readonly<Record<string, string>> = {
  "mr-eazi": "2026-12-23",
  moliy: "2026-12-23",
  amaarae: "2026-12-23",
  odumodublvck: "2026-12-23",
  "adekunle-gold": "2026-12-23",
  "fuse-odg": "2026-12-31",
  libianca: "2026-12-31",
  "fally-ipupa": "2026-12-31",
  "master-kg": "2026-12-31",
};

/** The last day every register was read for this artist. */
export const registersReadOn = (slug: string): string => AFROBEATS_JOINED_SINCE_SWEEP[slug] ?? AFROBEATS_LAST_FULL_SWEEP;

/** The last chart sweep across the whole board: docs/sweeps/charts-sweep-2026-10-02.md
 *  (twelve lanes, every lead double-verified, applied in #397). The charts
 *  pages date their re-read from this, not from `verifiedOn`, which moves on
 *  certification reads that read no chart. */
export const AFROBEATS_LAST_CHART_SWEEP = "2026-10-02";

/** The day a board artist's page was last EDITED without a register read —
 *  a release's credit, title or sleeve corrected — for the sitemap's lastmod
 *  only (app/sitemap.ts). `verifiedOn` is not moved for these: the page prints
 *  it under "last verified", and no register was read. An artist with no entry
 *  here is dated by verifiedOn alone.
 *
 *  3 Oct 2026 (#404, ac1e9bf6): CKay's "Trumpet" became a co-lead ("Lead
 *  singles", titled "Trumpet (Olamide & CKay)"), and Olamide's "Trumpet"
 *  sleeve was replaced, on both artists' plaque and chart lists. The sitemap
 *  still said 18 Sep and 6 Sep (debug pass 3 Oct 2026, sw-5).
 *
 *  Move an artist's day whenever a plaque of theirs is added, moved up, taken
 *  off or retitled with no register read (a read moves `verifiedOn`).
 *  tests/boardPageDates.test.ts fails when the plaques changed and neither day
 *  did, and names the line below to move. */
export const AFROBEATS_EDITED_ON: Readonly<Record<string, string>> = {
  // 7 Oct 2026: lead/featured filed by Rule C (app/data/songRoles.ts) — every
  // artist with a certified release that changed group (113 in all), so all
  // but Tyla, CKay and Oxlade. No plaque changed.
  // 18 Dec 2026: Portugal's two "love nwantiti" remix awards took rows of their
  // own (#600), from registers read before, so CKay's verifiedOn stays put.
  ckay: "2026-12-23",
  // 5 Oct 2026 (debug pass, board titles and chart notes): titles corrected
  // without a register read — TCSN's owner tags dropped ("Everyday (Fireboy
  // Dml)", "Julie (Olamide)", "Outside (Buju)", "Stubborn (Victony)"), the
  // register's Title Case undone ("January 9th", "What's Poppin'", "IQ",
  // "CKay"), one spelling per record across an artist's plaques and chart rows,
  // Tyla's "A*POP" and "Dynamite (Tyla & Wizkid)", Davido's "Ke Star (Remix)"
  // and BNXN's "Loose Emotions"; and the maintainer's "Re-read in a later
  // capture." taken off 31 open-run chart notes.
  olamide: "2026-12-18",
  // 5 Oct 2026: "Isaka" retitled "Isaka (6AM)", as TCSN prints it (C-01); and
  // an open-run chart note (above).
  // 6 Oct 2026: "Isaka (6AM)" refiled as a featured appearance (afrobeatsB-02),
  // then a lead single again by Rule C on 7 Oct (note above).
  // 16 Dec 2026, here and on Wizkid, Ayra Starr and Rema below: US awards of 10×
  // Platinum or more print as Diamond with the RIAA's count ("Diamond (11×
  // Platinum)"; the note above the board), and the four artists' Russian chart
  // rows name TopHit's radio chart (CHART_BODY_OVERRIDES). No plaque or peak
  // changed, so verifiedOn stays put.
  tems: "2026-12-23",
  tyla: "2026-12-23",
  "fireboy-dml": "2026-12-23",
  bnxn: "2026-12-18",
  victony: "2026-12-23",
  "black-sherif": "2026-10-07",
  "seyi-vibez": "2026-12-23",
  davido: "2026-12-23",
  // 7 Oct 2026: "Best" (Tiakola, Rema) FR 30 added from SNEP's week-40 Top
  // Singles — a chart read, not a register read, so verifiedOn stays put. This
  // dates the two pages that print his chart rows (chartPageStamp). Until
  // 22 Dec 2026 an entry here dated his /compare pair pages and the country
  // boards that list his plaques as well, though those print plaques only;
  // they now go by their own figures (lib/pageDates).
  rema: "2026-12-23",
  wizkid: "2026-12-23",
  "ayra-starr": "2026-12-23",
  "omah-lay": "2026-12-23",
  "kizz-daniel": "2026-12-18",
  ruger: "2026-12-18",
  "tiwa-savage": "2026-12-18",
  asake: "2026-12-23",
  oxlade: "2026-12-23",
};

/** The date a board artist's pages are stamped with — the later of the sweep
 *  the page prints (`verifiedOn`) and an edit made without a register read
 *  (AFROBEATS_EDITED_ON). One helper for the sitemap's lastmod and the pages'
 *  own Dataset dateModified, which had disagreed: /afrobeats/ckay declared
 *  18 Sep while the sitemap said 3 Oct (debug pass 4 Oct 2026, D-05). */
export const pageStamp = (a: { slug: string; verifiedOn: string }): string =>
  [a.verifiedOn, AFROBEATS_EDITED_ON[a.slug]].filter((d): d is string => Boolean(d)).sort().at(-1)!;

/** The date an artist page prints after "last verified": the later of the
 *  artist's own `verifiedOn` and the last full sweep. `verifiedOn` is the day
 *  a read last CHANGED a plaque, and the 2 Oct 2026 sweep re-read every body
 *  for all twenty artists while seventeen of them kept older dates — so
 *  Olamide's page said "last verified 6 September 2026" two lines above "this
 *  board was last re-read at every register on 2 October 2026" (debug pass,
 *  5 Oct 2026). A page cannot say it was last verified before it was last read
 *  (the ON_13 rule). The stamps that mean the last change build on
 *  `verifiedOn`, not on this: pageStamp and chartPageStamp (the sitemap and
 *  the Datasets' dateModified) and the CSV's verified_on. */
export const lastVerifiedOn = (a: { verifiedOn: string }): string =>
  a.verifiedOn > AFROBEATS_LAST_FULL_SWEEP ? a.verifiedOn : AFROBEATS_LAST_FULL_SWEEP;

/** The date an artist's two pages that PRINT CHART ROWS are stamped with —
 *  the artist page (its chart-entry totals) and its charts page ("Last re-read
 *  in the board's chart sweep of …"): pageStamp, or the last chart sweep where
 *  that is later. pageStamp reads no chart date, so /afrobeats/seyi-vibez/charts
 *  declared 6 Sep beside 2 Oct's sweep rows (129 entries, up from 115; debug
 *  pass 5 Oct 2026). The sitemap and both pages' Dataset read this one helper.
 *  The hub prints plaques only and stays on pageStamp; the pair pages have
 *  days of their own (lib/pageDates). Not the "last verified" date the pages
 *  print: that is lastVerifiedOn (above). */
export const chartPageStamp = (a: { slug: string; verifiedOn: string }): string =>
  [pageStamp(a), AFROBEATS_LAST_CHART_SWEEP].sort().at(-1)!;

export const afrobeatsArtists: AfroArtist[] = [
  {
    slug: "olamide",
    name: "Olamide",
    fullName: "Olamide Gbenga Adedeji",
    country: "Nigeria",
    flag: "🇳🇬",
    hook: "A hundred and eleven charted records in Nigeria — third on this board behind Seyi Vibez and Davido, and all but three of his chart entries came at home.",
    spotifyId: "4ovtyvs7j1jSmwhkBGHqSr",
    wikipedia: "https://en.wikipedia.org/wiki/Olamide",
    image: "https://i.scdn.co/image/ab6761610000e5eb690d9ec39523c7159ada0426",
    verifiedOn: AFROBEATS_VERIFIED_ON_7,
    swept: true,
    chartPublished: { entries: 114, territories: 3, no1s: 8 },
    releases: [
      { title: "Amapiano", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/ca53dc32e25c8249389aa28d80ad8fe7/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 4 }, { c: "UK", level: "Silver" }] },
      { title: "99", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/3e2739afe89b70d123d223f12e6f5d92/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 3 }] },
      { title: "Infinity", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/2f5c91242bfb5ed7be4ccb2b435b6f7f/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 3 }, { c: "UK", level: "Silver" }] },
      { title: "Omo Ope", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/636b24b8b52148a55ce3bf9c263ba19e/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 3 }] },
      { title: "Sometimes", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/0481331853437da241959e0584bb9152/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 3 }] },
      { title: "Metaverse", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/fe/9e/cc/fe9ecc76-31bc-3187-8ce8-68f01d951d75/197342670760_cover.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "Rock", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/fe507c621f9c8d35a93398415c261b2a/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "Triumphant", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/2f5c91242bfb5ed7be4ccb2b435b6f7f/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "Billionaires Club", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/3e2739afe89b70d123d223f12e6f5d92/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Free", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/3e2739afe89b70d123d223f12e6f5d92/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Gaza", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/498d4ae81da58e1fcf5e2704a99e0ed8/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Hello Habibi", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/1818156200c04696e798cc7b87c5f502/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Jinja", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/07/c6/76/07c6765f-432b-5fe3-fbaf-d6cc5548c3c1/197342301527_cover.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Kai!", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/6e7abbf5e01a1098d4c87eb7f5876232/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Loading", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/2f5c91242bfb5ed7be4ccb2b435b6f7f/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "New Religion", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/01b08635a150d3221c128ea77d024b91/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Uptown Disco", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/1d54453224f17a5f5271d50f793fca7b/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Celebrate", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/07/c6/76/07c6765f-432b-5fe3-fbaf-d6cc5548c3c1/197342301527_cover.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Currency", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/c9006c2668704b85282523c794badce5/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Jailer", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/bdfe7c01a5c1aff44cfd2345a67fa4b4/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Kpe Paso", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/9cadedf9aa0c0d521ec766d596d4a196/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Luvaluvah", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ba/6d/fb/ba6dfb0f-3eb5-d02a-79f6-6a4483231e13/199316074352_cover.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Morowore", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/fe/9e/cc/fe9ecc76-31bc-3187-8ce8-68f01d951d75/197342670760_cover.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Need For Speed", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/bdfe7c01a5c1aff44cfd2345a67fa4b4/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Order", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/9f0faf6a58839ae3377de37c25be2605/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Synchro System", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/1d54453224f17a5f5271d50f793fca7b/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Trumpet (Olamide & CKay)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/c4230c9e47469a112e9f05745c603c44/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Vision 2020", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/91bd55df947d6091381992f5d90241a2/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Way Back", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/a650ff7ae72f6df3476ce7ddfefa4200/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Zazoo Zehh", kind: "Featured appearances", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/c4/87/b4/c487b423-1399-93ab-6a62-81970786cc60/8720623969516_cover.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Another Level", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/2f5c91242bfb5ed7be4ccb2b435b6f7f/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Arizona", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/3cd8b90db9e881f5dc6d5de08893749d/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Come Alive", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/498d4ae81da58e1fcf5e2704a99e0ed8/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Currently", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/f73b9ad944371cc665ad7ed3aa054192/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Doom", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/498d4ae81da58e1fcf5e2704a99e0ed8/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Fuji Party", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/9b55814d80a5c5ed1ee99d1630fc76d7/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Green Light", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/86879e468db8f534635643b3ab9e2e11/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Hasibunallah", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ba/6d/fb/ba6dfb0f-3eb5-d02a-79f6-6a4483231e13/199316074352_cover.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Hate Me", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/9730046d9d02853ef4e3c606dee32e1d/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Julie", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/bdfe7c01a5c1aff44cfd2345a67fa4b4/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Knockout", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/fe/9e/cc/fe9ecc76-31bc-3187-8ce8-68f01d951d75/197342670760_cover.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Loml", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/6dc0a8dd13e69c6b5af9c4198e926a3e/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Makaveli", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/fe/9e/cc/fe9ecc76-31bc-3187-8ce8-68f01d951d75/197342670760_cover.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Modupe", kind: "Featured appearances", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/17/f4/22/17f422f2-c38f-d23e-a107-a98dea869980/198025166457.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Mukulu (Olamide & Rema)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/498d4ae81da58e1fcf5e2704a99e0ed8/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Ojemba", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/f667ded5a40cf0e5a1851216d4fad53d/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Pon Pon", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/bdfe7c01a5c1aff44cfd2345a67fa4b4/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Problem", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/498d4ae81da58e1fcf5e2704a99e0ed8/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Shibebe", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/498d4ae81da58e1fcf5e2704a99e0ed8/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Somebody", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/bdfe7c01a5c1aff44cfd2345a67fa4b4/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Street Jam", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/498d4ae81da58e1fcf5e2704a99e0ed8/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "We Outside", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/727c219c28a6421561fe22557cd5202e/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
    ],
    charts: [
      { title: "99", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/3e2739afe89b70d123d223f12e6f5d92/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Amapiano", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ca53dc32e25c8249389aa28d80ad8fe7/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }, { c: "UK", peak: 86 }] },
      { title: "Omo Ope", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/636b24b8b52148a55ce3bf9c263ba19e/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Rock", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/fe507c621f9c8d35a93398415c261b2a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Billionaires Club", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/3e2739afe89b70d123d223f12e6f5d92/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "Infinity", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/2f5c91242bfb5ed7be4ccb2b435b6f7f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "New Religion", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/01b08635a150d3221c128ea77d024b91/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "Kai!", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6e7abbf5e01a1098d4c87eb7f5876232/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 3 }] },
      { title: "Metaverse", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/fe/9e/cc/fe9ecc76-31bc-3187-8ce8-68f01d951d75/197342670760_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 3 }] },
      { title: "Triumphant", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/2f5c91242bfb5ed7be4ccb2b435b6f7f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 3 }] },
      { title: "Hate Me", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9730046d9d02853ef4e3c606dee32e1d/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 4 }] },
      { title: "Jinja", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/07/c6/76/07c6765f-432b-5fe3-fbaf-d6cc5548c3c1/197342301527_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 5 }, { c: "SR", peak: 10 }] },
      { title: "Loading", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/2f5c91242bfb5ed7be4ccb2b435b6f7f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 5 }] },
      { title: "Zion", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/4183e7168bf3cccfd336e9822624ce7c/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 5 }] },
      { title: "Gimme Your Love", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/2d279672a554cc2fb857c292bebc5cf0/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 6 }] },
      { title: "Need For Speed", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/bdfe7c01a5c1aff44cfd2345a67fa4b4/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 6 }] },
      { title: "Sometimes", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/0481331853437da241959e0584bb9152/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 6 }] },
      { title: "Uptown Disco", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/1d54453224f17a5f5271d50f793fca7b/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 6 }] },
      { title: "ZaZoo Zehh", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/c4/87/b4/c487b423-1399-93ab-6a62-81970786cc60/8720623969516_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 6 }] },
      { title: "Formation", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/3ee06d9cf953f4249eb86f403754372d/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 7 }] },
      { title: "Hello Habibi", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/1818156200c04696e798cc7b87c5f502/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 7 }] },
      { title: "Order", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9f0faf6a58839ae3377de37c25be2605/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 8 }] },
      { title: "5am in OJO Freestyle", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/af5038f0e622a4cb86ed98bfe7784bef/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 9 }] },
      { title: "Ara (600M)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9808bb2906baf49aa291875c150713b7/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 9 }] },
      { title: "Gaza", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/498d4ae81da58e1fcf5e2704a99e0ed8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 10 }] },
      { title: "Currency", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c9006c2668704b85282523c794badce5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 11 }] },
      { title: "Ojemba", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/f667ded5a40cf0e5a1851216d4fad53d/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 11 }] },
      { title: "Morowore", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/fe/9e/cc/fe9ecc76-31bc-3187-8ce8-68f01d951d75/197342670760_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 12 }] },
      { title: "Free", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/3e2739afe89b70d123d223f12e6f5d92/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 13 }] },
      { title: "Jailer", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/bdfe7c01a5c1aff44cfd2345a67fa4b4/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 13 }] },
      { title: "Kpe Paso", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9cadedf9aa0c0d521ec766d596d4a196/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 13 }] },
      { title: "Currently", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/f73b9ad944371cc665ad7ed3aa054192/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 14 }] },
      { title: "Synchro System", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/1d54453224f17a5f5271d50f793fca7b/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 14 }] },
      { title: "LOML", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6dc0a8dd13e69c6b5af9c4198e926a3e/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 15 }] },
      { title: "Trumpet (Olamide & CKay)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c4230c9e47469a112e9f05745c603c44/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 15 }] },
      { title: "Way Back", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a650ff7ae72f6df3476ce7ddfefa4200/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 15 }] },
      { title: "FUJI PARTY", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9b55814d80a5c5ed1ee99d1630fc76d7/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 16 }] },
      { title: "Julie", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/bdfe7c01a5c1aff44cfd2345a67fa4b4/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 16 }] },
      { title: "Skido", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ebd3e7b46a4d85fb7a46e4cfc3dcbf14/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 16 }] },
      { title: "Arizona", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/3cd8b90db9e881f5dc6d5de08893749d/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 17 }] },
      { title: "Celebrate", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/07/c6/76/07c6765f-432b-5fe3-fbaf-d6cc5548c3c1/197342301527_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 18 }] },
      { title: "Makaveli", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/fe/9e/cc/fe9ecc76-31bc-3187-8ce8-68f01d951d75/197342670760_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 18 }] },
      { title: "Rock Me Gentle", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a4f9eecebc96e009e93e7f35d5c75ed1/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 18 }] },
      { title: "Come Kulosa", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/37/d5/cc/37d5cc38-b56d-68f6-f835-6c4bff1945b6/766214706878.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 20 }] },
      { title: "Free Of Charge", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b7c73afa85856628f2b0f79623513224/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 20 }] },
      { title: "Luvaluvah", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ba/6d/fb/ba6dfb0f-3eb5-d02a-79f6-6a4483231e13/199316074352_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 20 }] },
      { title: "Pon Pon", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/bdfe7c01a5c1aff44cfd2345a67fa4b4/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 20 }] },
      { title: "Wahala", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/505d283890dd9d15b39cacf3ec8d5d4d/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 20 }, { c: "SR", peak: 29 }] },
      { title: "We Outside", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/727c219c28a6421561fe22557cd5202e/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 20 }] },
      { title: "Ok", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/384b1a6e3b5e8b12244faadbcdc8e696/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 21 }] },
      { title: "Somebody", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/bdfe7c01a5c1aff44cfd2345a67fa4b4/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 21 }] },
      { title: "Green Light", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/86879e468db8f534635643b3ab9e2e11/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 22 }] },
      { title: "Come Alive", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/498d4ae81da58e1fcf5e2704a99e0ed8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 23 }] },
      { title: "Want", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/bdfe7c01a5c1aff44cfd2345a67fa4b4/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 23 }] },
      { title: "Jah Love", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/facc90818698efaeea1773b2999f69e0/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 25 }] },
      { title: "Rough Up", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/bdfe7c01a5c1aff44cfd2345a67fa4b4/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 25 }] },
      { title: "Knockout", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/fe/9e/cc/fe9ecc76-31bc-3187-8ce8-68f01d951d75/197342670760_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 27 }] },
      { title: "Doom", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/498d4ae81da58e1fcf5e2704a99e0ed8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 28 }] },
      { title: "Omo X 100", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/23cd5665f21ccc5c172f5c038ff76847/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 28 }] },
      { title: "Survive", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/927b8d39c73918f5cdd4ee6ffb66f874/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 28 }] },
      { title: "Cup of Tea", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/bdfe7c01a5c1aff44cfd2345a67fa4b4/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 30 }] },
      { title: "Hasibunallah", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ba/6d/fb/ba6dfb0f-3eb5-d02a-79f6-6a4483231e13/199316074352_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 32 }] },
      { title: "Mukulu (Olamide & Rema)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/498d4ae81da58e1fcf5e2704a99e0ed8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 32 }] },
      { title: "So Much More", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/bdfe7c01a5c1aff44cfd2345a67fa4b4/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 34 }] },
      { title: "Bigger", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/1c8ad18ce500b89296d833be31d3f1c9/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 35 }] },
      { title: "Problem", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/498d4ae81da58e1fcf5e2704a99e0ed8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 37 }] },
      { title: "She Knows", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/84ed93e3da66852cb75322632282c7d5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 38 }] },
      { title: "Skelele", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a6c09f30aee27b24b640ec1963e3ef8c/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 38 }] },
      { title: "Hybrid", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ba/6d/fb/ba6dfb0f-3eb5-d02a-79f6-6a4483231e13/199316074352_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 39 }] },
      { title: "Bunda", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/fe6dd252d215154732beebea7ce5adcf/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 40 }] },
      { title: "Modupe", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/17/f4/22/17f422f2-c38f-d23e-a107-a98dea869980/198025166457.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 40 }] },
      { title: "Street Jam", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/498d4ae81da58e1fcf5e2704a99e0ed8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 43 }] },
      { title: "W", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/4524f32f6a2ff35ae31c3ed72e3abcc0/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 43 }] },
      { title: "Duro", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ba/6d/fb/ba6dfb0f-3eb5-d02a-79f6-6a4483231e13/199316074352_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 45 }] },
      { title: "Require", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/1aa1d041d0c3b5f71b72b395f6c98e9a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 46 }] },
      { title: "Nati", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/fee4e4bd8085ea251a1c5da41268c00d/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 48 }] },
      { title: "Shibebe", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/498d4ae81da58e1fcf5e2704a99e0ed8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 48 }] },
      { title: "Eru", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/289691c31b9b339ed15a7a24eba48adb/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 49 }] },
      { title: "One By One", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/621e60480cd8a9d96e784cdd66a9d268/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 51 }] },
      { title: "Girl On Fya", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/f027c275c3c557f1fd5d15e2500e8e34/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 55 }] },
      { title: "Joy", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/384e8126b5541043e96785012c6ce16f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 57 }] },
      { title: "Lalakipo", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ba/6d/fb/ba6dfb0f-3eb5-d02a-79f6-6a4483231e13/199316074352_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 58 }] },
      { title: "Indika", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ba/6d/fb/ba6dfb0f-3eb5-d02a-79f6-6a4483231e13/199316074352_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 59 }] },
      { title: "Commona", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/13bdca0e12011753a0c1912e8c8a63c1/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 60 }] },
      { title: "No Worries", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/498d4ae81da58e1fcf5e2704a99e0ed8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 60 }] },
      { title: "Special", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ba/6d/fb/ba6dfb0f-3eb5-d02a-79f6-6a4483231e13/199316074352_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 61 }] },
      { title: "Supplier", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/498d4ae81da58e1fcf5e2704a99e0ed8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 62 }] },
      { title: "Hardcore", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/498d4ae81da58e1fcf5e2704a99e0ed8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 64 }] },
      { title: "Life Goes On", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/498d4ae81da58e1fcf5e2704a99e0ed8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 65 }] },
      { title: "Ruba", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ba/6d/fb/ba6dfb0f-3eb5-d02a-79f6-6a4483231e13/199316074352_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 66 }] },
      { title: "1 Shot", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ba/6d/fb/ba6dfb0f-3eb5-d02a-79f6-6a4483231e13/199316074352_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 68 }] },
      { title: "Orin", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/15f06df9c96ce24f40750c7f2d28c47d/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 69 }] },
      { title: "Level Up", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/e4/fb/6c/e4fb6c75-8266-67c1-057f-029749c4c6fa/5026854240657.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 72 }] },
      { title: "Idan Buruku (Freestyle)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9845edd8e1ec43db85c278dde9e3737d/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 74 }] },
      { title: "Rain", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ba/6d/fb/ba6dfb0f-3eb5-d02a-79f6-6a4483231e13/199316074352_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 79 }] },
      { title: "Prelude", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ba/6d/fb/ba6dfb0f-3eb5-d02a-79f6-6a4483231e13/199316074352_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 80 }] },
      { title: "Come On", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/5fc094517f4efadde4ade406baac48ba/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 87 }] },
      { title: "Stronger", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ba/6d/fb/ba6dfb0f-3eb5-d02a-79f6-6a4483231e13/199316074352_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 94 }] },
      // NIGERIAN ALBUMS, added 7 Sep 2026. The 28 Aug board-expansion sweep read
      // TurnTable's SINGLES category only and published zero albums for this
      // artist, so a chart he has topped three times was missing entirely. Read
      // across all 200 published issues of the Official Top 100 Albums, from its
      // 2 Nov 2022 launch to 2026-08-27, and each peak re-verified at the body.
      { title: "Olamide", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/3e2739afe89b70d123d223f12e6f5d92/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Unruly", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/498d4ae81da58e1fcf5e2704a99e0ed8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Ikigai, Vol. 1", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/1d54453224f17a5f5271d50f793fca7b/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Carpe Diem", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/2f5c91242bfb5ed7be4ccb2b435b6f7f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 33 }] },
      { title: "UY Scuti", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/bdfe7c01a5c1aff44cfd2345a67fa4b4/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 84 }] },
      { title: "Burukutu", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/774e6c5fc4fcec999410dd085c6678bb/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 9 }] },
      { title: "Alujon", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/eb2f848858956a094d5ce6d4f7296970/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 14 }] },
      { title: "Elohim", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/eb2f848858956a094d5ce6d4f7296970/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 86 }] },
      { title: "Jaiye", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/eb2f848858956a094d5ce6d4f7296970/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Jogor", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/eb2f848858956a094d5ce6d4f7296970/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 55 }] },
      { title: "Skoskola", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/eb2f848858956a094d5ce6d4f7296970/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 52 }] },
      { title: "My Dear (FirstKlaz ft. Olamide)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/80c158c2e038a8e6ded612f6ae1bfefa/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 47 }] },
      { title: "Time And Space", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/eb2f848858956a094d5ce6d4f7296970/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 4 }] },
    ],
  },
  {
    slug: "black-sherif",
    name: "Black Sherif",
    fullName: "Mohammed Ismail Sherif",
    country: "Ghana",
    flag: "🇬🇭",
    hook: "“Kwaku the Traveller” took Ghana's Black Sherif to No. 1 in Nigeria — a foreign act topping someone else's national chart.",
    spotifyId: "2LiqbH7OhqP0yuaG8VL1wJ",
    wikipedia: "https://en.wikipedia.org/wiki/Black_Sherif",
    image: "https://i.scdn.co/image/ab6761610000e5eb317c2d84e6d0155cdb1ecd49",
    verifiedOn: AFROBEATS_VERIFIED_ON_16,
    swept: true,
    chartPublished: { entries: 27, territories: 1, no1s: 1 },
    releases: [
      { title: "Wotowoto Seasoning", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/8cbdf2202137ed965826a417dd88e821/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 3 }] },
      { title: "Kwaku The Traveller", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/642d3e07cef3e477a6fddeecc821ff6e/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "Sacrifice", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/cf0264a44cc4848e4e538d52a0b6fc83/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Second Sermon (Remix)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/6d35385e5b10cc9daea1e7c8dfdf5cff/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "So It Goes", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/3fe94d046b5097983f35fcc47037c799/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Soja", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/6c62324aa93ed6be667929a5ab922f65/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "45", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/6c62324aa93ed6be667929a5ab922f65/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Always", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/e684ec3ab88601806c4bdf36fdde7d78/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Come & Go", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/ee361b795313efc9efd17678432dd834/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Konongo Zongo", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/6c62324aa93ed6be667929a5ab922f65/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Oh Paradise", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/6c62324aa93ed6be667929a5ab922f65/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Oil In My Head", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/73/16/88/73168899-de60-6429-b70b-6de58aefe55e/194690942938_cover.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Soma Obi", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/cf0264a44cc4848e4e538d52a0b6fc83/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Body", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/c98671159d2fdba497f51ba29f0d610d/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Dreamer", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/cf0264a44cc4848e4e538d52a0b6fc83/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "First Sermon", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/34ee6e50ac8f41496639c6cfec16fa8e/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "January 9th", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/87118306c311ac9408e937346f922f56/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "One", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/02/ad/43/02ad437c-67b2-bd74-3ef0-3ae8e47e397c/840054905889.png/300x300bb.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Rebel Music", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/6e/17/19/6e1719b2-a766-e5fd-ea06-bb470a3a0e58/197342791595_cover.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "The Homeless Song", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/6c62324aa93ed6be667929a5ab922f65/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "The Victory Song", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/cf0264a44cc4848e4e538d52a0b6fc83/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Top Of The Morning", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/cf0264a44cc4848e4e538d52a0b6fc83/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Wasteman", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/6c62324aa93ed6be667929a5ab922f65/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Yard", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/a5e28212b1b084457ac9955df581e390/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      // 2 Oct 2026 — TCSN ids 1214 and 2493 (Silver), read in the register's
      // 21 Feb 2026 capture; credit printed "Blaqbonez ft. Seyi Vibez". The
      // recording is Blaqbonez ft. Black Sherif (Emeka Must Shine, 2023); Seyi
      // Vibez has none of that title, and the row came off his board on 27 Aug.
      // Applied on Paul's ruling, as Rema's "Smooth Criminal" and Ayra Starr's
      // "Many Roads". Sleeve: his own chart row's (ROAD RUNNERS, below).
      { title: "Road Runners", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/65d37fc3fcc95d0e9a5558f498da9e4a/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
    ],
    charts: [
      { title: "Kwaku The Traveller", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/642d3e07cef3e477a6fddeecc821ff6e/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Always", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/e684ec3ab88601806c4bdf36fdde7d78/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 8 }] },
      { title: "Second Sermon (Remix)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6d35385e5b10cc9daea1e7c8dfdf5cff/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 9 }] },
      { title: "So It Goes", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/3fe94d046b5097983f35fcc47037c799/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 10 }] },
      { title: "Come & Go", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ee361b795313efc9efd17678432dd834/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 15 }] },
      { title: "Soja", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6c62324aa93ed6be667929a5ab922f65/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 17 }] },
      { title: "Amazing Grace", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c1eb4ca22f60cab34fec32e24d805b0f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 20 }] },
      { title: "WOTOWOTO SEASONING", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/94/25/ae/9425ae38-e96e-502d-c6a5-3f7313eb658e/23UM1IM57758.rgb.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 21 }] },
      { title: "PopStar", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b1f8e6b73886f3f5e0cad7ced249281d/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 26 }] },
      { title: "Sacrifice", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/cf0264a44cc4848e4e538d52a0b6fc83/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 28 }] },
      { title: "Oh Paradise", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6c62324aa93ed6be667929a5ab922f65/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 44 }] },
      { title: "YARD", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a5e28212b1b084457ac9955df581e390/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 45 }] },
      { title: "OH NO", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/f95c4c828bd7fd26e4b5983aad598aca/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 57 }] },
      { title: "45", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6c62324aa93ed6be667929a5ab922f65/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 69 }] },
      { title: "Eye Open", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/cf0264a44cc4848e4e538d52a0b6fc83/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 69 }] },
      { title: "ROAD RUNNERS", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/65d37fc3fcc95d0e9a5558f498da9e4a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 70 }] },
      { title: "Konongo Zongo", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6c62324aa93ed6be667929a5ab922f65/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 79 }] },
      { title: "Lomo Lomo", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b2293fec5dd0786bef0c480cde3222bc/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 83 }] },
      { title: "Letter From Overseas", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/764cdb8fb8fe73e0483e557df8111d86/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 85 }] },
      { title: "SWAGGA", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/8652533854fa49e3c364a77c4e2ae9b5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 88 }] },
      { title: "The Homeless Song", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6c62324aa93ed6be667929a5ab922f65/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 88 }] },
      { title: "Oil In My Head", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/73/16/88/73168899-de60-6429-b70b-6de58aefe55e/194690942938_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 95 }] },
      // ── Charts sweep, 2 Oct 2026 (docs/sweeps/charts-sweep-2026-10-02.md) ──
      { title: "Jolie", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/24d45a5e1b5b9aad5a7bb7271ac61540/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 73, note: "Peak still open — still on the Top 100 when read 2 Oct 2026, 2 weeks in (17 to 24 Sep 2026), after reaching No. 73 on 17 Sep." }] },
      { title: "Love Again", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/24d45a5e1b5b9aad5a7bb7271ac61540/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 78 }] },
      { title: "IRON BOY", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/cf0264a44cc4848e4e538d52a0b6fc83/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 3 }] },
      { title: "The Villain I Never Was", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/6c62324aa93ed6be667929a5ab922f65/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 6 }] },
      // ── Charts sweep, 2 Oct 2026 (docs/sweeps/charts-sweep-2026-10-02.md) ──
      { title: "SUN SHERIF - EP", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/24d45a5e1b5b9aad5a7bb7271ac61540/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 77 }] },
    ],
  },
  {
    slug: "bnxn",
    name: "BNXN",
    fullName: "Daniel Benson",
    country: "Nigeria",
    flag: "🇳🇬",
    hook: "Seven Nigerian No. 1s — and Britain, Canada and New Zealand still file Wizkid's “Mood” under Buju, the name on his records until early 2022.",
    spotifyId: "3zaDigUwjHvjOkSn0NDf9x",
    wikipedia: "https://en.wikipedia.org/wiki/Bnxn",
    image: "https://i.scdn.co/image/ab6761610000e5eb54047830689ea245d14a390f",
    verifiedOn: AFROBEATS_VERIFIED_ON_42,
    swept: true,
    chartPublished: { entries: 111, territories: 7, no1s: 7 },
    releases: [
      // 23 Dec 2026 — NG Silver, at TCSN's album levels: the joint EP with Ruger, certified in TurnTable's
      // own article 1294 (25 May 2024, https://turntablecharts.com/news/1294). No readable
      // state of the register holds a row for it. TurnTable's own articles count as the body's announcement (Paul's ruling, 14 Nov 2026).
      { title: "RnB", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/589173416a36ce1395e49b85c4e6a9f8/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver", source: "announcement", announced: { via: "its own news site", on: "2024-05-25" } }] },
      // 14 Nov 2026 — NG Silver, new, at TCSN's album levels (12,500 units; an EP is
      // an album by TurnTable's own definition, more than three singles or over 15
      // minutes). TurnTable's own article 2170 (14 Jun 2026,
      // https://turntablecharts.com/news/2170): the joint EP with Sarz spent three
      // weeks on the albums chart, about 25 million on-demand streams (about 18,000
      // units), and is now certified Silver. No readable state of the register holds
      // a row for it (its only album row ever was Wizkid's "Made in Lagos", Feb
      // 2023). Titled and sleeved as his chart row. Paul's ruling, 14 Nov 2026:
      // TurnTable's own articles count as the body's announcement
      // (docs/sweeps/targeted-sweep-2026-11-14.md).
      { title: "The Game Needs Us - EP", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/aaf7372a5d512f3beb4dbebfcc391936/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver", source: "announcement", announced: { via: "its own news site", on: "2026-06-14" } }] },
      { title: "Gwagwalada", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/7f89da381e2508e30a82f7dc2d18287f/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 5 }] },
      { title: "Alone", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/1fe91c5c64c50b4f4a901d248114d99d/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 4 }] },
      { title: "Fi Kan We Kan", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/e4c2c39678f951dd57f09d2e98cd4062/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 3 }] },
      { title: "Pidgin & English", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/a8c088ce8f133901305e47938b4f981a/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 3 }] },
      { title: "Poe", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/45/ab/00/45ab0092-4f5b-af75-68a2-7892edbb775d/197342544658_cover.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Platinum", x: 3 }] },
      { title: "Pray", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/0ce9ce5b82ac7a394e54078a804577ac/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 3 }] },
      { title: "Very Soon", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/19/5f/70/195f709f-ada5-2cfd-14a0-925b548c1a84/199316032659_cover.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Platinum", x: 3 }] },
      { title: "Bae Bae", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/45/ab/00/45ab0092-4f5b-af75-68a2-7892edbb775d/197342544658_cover.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "Cold Outside", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/60603c888769eed295f9807da2fc964b/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "Feeling", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/d91495fa367186de1d1e217b5b1bdaaf/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "Finesse", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/3cd08785ca6d2a471c70f774fc3e9b8c/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }, { c: "US", level: "Gold" }, { c: "UK", level: "Gold" }, { c: "CA", level: "Platinum" }, { c: "NZ", level: "Gold" }, { c: "FR", level: "Platinum" }] },
      { title: "Outside", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/50ec0e90f94913bcde8443b952cc1162/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      // 14 Nov 2026 — NG Platinum, new: TurnTable's own article 2170 (14 Jun 2026,
      // https://turntablecharts.com/news/2170) has BNXN & Sarz's "Back Outside" at
      // No. 4 seven weeks in, with 21 million on-demand streams, Platinum-certified
      // (article 2134, 28 Apr 2026, has it debuting at No. 27). Not in the register:
      // its "Outside | BNXN | Platinum_2" is a different record (the row above), and
      // the 21 Feb 2026 list's "Back Outside" rows are Phyno & Cheque's. A lead
      // single by Rule C (on his own "The Game Needs Us" and "Back Outside");
      // titled and sleeved as his chart row. Paul's ruling, 14 Nov 2026:
      // TurnTable's own articles count as the body's announcement
      // (docs/sweeps/targeted-sweep-2026-11-14.md).
      { title: "Back Outside", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/8b184fef895cad0601c7d3d8fedc215b/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", source: "announcement", announced: { via: "its own news site", on: "2026-06-14" } }] },
      { title: "For Days", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/99ab461acf3040d231c824f66893a811/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "I Alone", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/47b72924cef36764e12e24f894bb0bd9/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Ilashe", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/589173416a36ce1395e49b85c4e6a9f8/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Kenkele", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/e4/af/42/e4af42d2-e65c-109d-967b-a3dd316e9ea4/194690859014_cover.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Kilometer", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/75c97bac9bb9c479dd3680a865037629/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Laye Mi", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/19/5f/70/195f709f-ada5-2cfd-14a0-925b548c1a84/199316032659_cover.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Mood (Wizkid ft. BNXN)", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/ad33274548de3455303618bb650b6d86/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }, { c: "US", level: "Gold" }, { c: "UK", level: "Silver" }, { c: "CA", level: "Gold" }, { c: "NZ", level: "Gold" }] },
      { title: "Ole", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/82813fcf300b4a32405e93fdaa89a5dd/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Phenomena", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/46e288e8e53f80f89164b0a15d57f9c1/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Romeo Must Die (RMD)", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/b4/89/ea/b489eaf0-b41c-cfc7-d1eb-0f1ea87f7318/197342522229_cover.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Set Up", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/47b72924cef36764e12e24f894bb0bd9/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "5hrs Till Nairobi", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/47b72924cef36764e12e24f894bb0bd9/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Best Of Me", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/29/55/b7/2955b7f3-0b1a-2909-b062-24282b2611b6/197342321792_cover.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Confident", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/198288ca213776de9e6fb90ee7bd2f1b/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Hustle", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/d2761ab6aeb64ad59ed87448869e8531/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "In My Mind", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/f1/97/89/f1978922-c417-9e0c-f562-ecf481be5b31/840054902963.png/300x300bb.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Italy", kind: "Lead singles", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Jies", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/47b72924cef36764e12e24f894bb0bd9/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Many Ways", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/7d/df/a8/7ddfa8d5-74b2-1457-e415-f040d6468adf/cover.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Never Stopped", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/01e3a69fce9ce6cb0acf2e44f1be8280/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Normally", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/3106e51648512e69a00d2943b6ae4b22/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Propeller", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/a43316e87ca17a887777733d890061ae/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }, { c: "UK", level: "Silver" }] },
      { title: "Sweet Tea (Aduke)", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/29/55/b7/2955b7f3-0b1a-2909-b062-24282b2611b6/197342321792_cover.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Totori", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/19/5f/70/195f709f-ada5-2cfd-14a0-925b548c1a84/199316032659_cover.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Traboski", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/ed19be301de0091b7598d2919f8453e8/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Bad Man Wicked", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/332d8b3586d040e4d5ef670f3987dcfc/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Bad Since '97", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/332d8b3586d040e4d5ef670f3987dcfc/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Captain", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/47b72924cef36764e12e24f894bb0bd9/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Close To Me", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/8c885973dcd5c94020744878bc28b79e/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Come Alive", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/498d4ae81da58e1fcf5e2704a99e0ed8/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Cough Syrup", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/47b72924cef36764e12e24f894bb0bd9/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Cutesy", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/47b72924cef36764e12e24f894bb0bd9/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Eleyi", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/47b72924cef36764e12e24f894bb0bd9/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "In Jesus Name", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/19/5f/70/195f709f-ada5-2cfd-14a0-925b548c1a84/199316032659_cover.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Lenu (Remix)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/aef7ccf16f0481793eea256ab167aa88/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Maximum Damage", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/a8c088ce8f133901305e47938b4f981a/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Modupe", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/332d8b3586d040e4d5ef670f3987dcfc/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Omo Elewa", kind: "Lead singles", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Oshimiri", kind: "Featured appearances", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/18/5f/45/185f4543-0986-25e3-9c40-bc9bd540b951/197342986700_cover.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Regret", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/29/55/b7/2955b7f3-0b1a-2909-b062-24282b2611b6/197342321792_cover.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "What's Poppin'", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/0d9187f4ee220b37b30cb49c56350fe7/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Wo Wo (Remix)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/cdc44c70f1bf956b3330a9ad3d059d82/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Yes Sir", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/19/5f/70/195f709f-ada5-2cfd-14a0-925b548c1a84/199316032659_cover.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Silver" }] },
      // 23 Dec 2026 — NG Gold: Blaqbonez ft. Amaarae & Buju. TCSN prints the credit as
      // "Blaqbonez ft. Amaarae & Bling", the title where the third name belongs, so a
      // search on either of BNXN's names never found it (docs/sweeps/bnxn-certifications-v1.md).
      { title: "Bling", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/63f256a1ff7b04288344dfc834070211/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
    ],
    charts: [
      { title: "Pray 2 The East", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/8ca0fee2caecb6c5e2f72b5f06fe6611/500x500-000000-80-0-0.jpg", entries: [{ c: "UK", peak: 77 }] },
      { title: "Back Outside", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/8b184fef895cad0601c7d3d8fedc215b/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Feeling", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/d91495fa367186de1d1e217b5b1bdaaf/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Fi Kan We Kan", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/e4c2c39678f951dd57f09d2e98cd4062/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Finesse", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/3cd08785ca6d2a471c70f774fc3e9b8c/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }, { c: "UK", peak: 52 }, { c: "IE", peak: 61 }, { c: "FR", peak: 85 }, { c: "NL", peak: 84 }, { c: "GLB", peak: 131 }, { c: "GLBX", peak: 106 }] },
      { title: "Gwagwalada", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/7f89da381e2508e30a82f7dc2d18287f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "POE", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/45/ab/00/45ab0092-4f5b-af75-68a2-7892edbb775d/197342544658_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Pray", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/0ce9ce5b82ac7a394e54078a804577ac/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "Bling", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/63f256a1ff7b04288344dfc834070211/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 3 }] },
      { title: "Alone (Remix)", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/86/e6/38/86e638b0-64cd-2882-bec7-6114eb62fcfd/197342816304_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 4 }] },
      { title: "Cold Outside", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/60603c888769eed295f9807da2fc964b/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 4 }] },
      { title: "Eja Meja", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/065baff6ae2b9caecf19bb6aa423644a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 4 }] },
      { title: "Romeo Must Die (RMD)", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/b4/89/ea/b489eaf0-b41c-cfc7-d1eb-0f1ea87f7318/197342522229_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 4 }] },
      { title: "Very Soon", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/19/5f/70/195f709f-ada5-2cfd-14a0-925b548c1a84/199316032659_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 4 }] },
      { title: "Pidgin & English", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a8c088ce8f133901305e47938b4f981a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 5 }] },
      { title: "Kilometer", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/75c97bac9bb9c479dd3680a865037629/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 6 }] },
      { title: "Outside", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/50ec0e90f94913bcde8443b952cc1162/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 6 }] },
      { title: "Italy", kind: "Singles", entries: [{ c: "NG", peak: 7 }] },
      { title: "Laye Mi", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/19/5f/70/195f709f-ada5-2cfd-14a0-925b548c1a84/199316032659_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 7 }] },
      { title: "Traboski", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ed19be301de0091b7598d2919f8453e8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 7 }] },
      { title: "Ilashe", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/589173416a36ce1395e49b85c4e6a9f8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 9 }] },
      { title: "Best Of Me", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/29/55/b7/2955b7f3-0b1a-2909-b062-24282b2611b6/197342321792_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 10 }] },
      { title: "Normally", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/3106e51648512e69a00d2943b6ae4b22/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 10 }] },
      { title: "Sweet Tea (Aduke)", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/29/55/b7/2955b7f3-0b1a-2909-b062-24282b2611b6/197342321792_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 10 }] },
      { title: "Alubarika", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/8274e50c7cdb8d722797111683aecc80/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 12 }] },
      { title: "Close To Me", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/8c885973dcd5c94020744878bc28b79e/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 12 }] },
      { title: "Mood (Wizkid ft. BNXN)", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/52/bf/2a/52bf2ad2-877b-de71-9078-a103230956c4/886449403936.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 13 }] },
      { title: "Ole", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/82813fcf300b4a32405e93fdaa89a5dd/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 12 }] },
      { title: "Omo Elewa", kind: "Singles", entries: [{ c: "NG", peak: 12 }] },
      { title: "Kenkele", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/e4/af/42/e4af42d2-e65c-109d-967b-a3dd316e9ea4/194690859014_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 14 }] },
      { title: "Testimony", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/91e72f85191dcadf7899517054206291/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 14 }] },
      { title: "Wo Wo (Remix)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/cdc44c70f1bf956b3330a9ad3d059d82/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 15 }] },
      { title: "Already", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/aaf7372a5d512f3beb4dbebfcc391936/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 17 }] },
      { title: "Confident", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/198288ca213776de9e6fb90ee7bd2f1b/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 17 }] },
      { title: "Many Ways", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/7d/df/a8/7ddfa8d5-74b2-1457-e415-f040d6468adf/cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 18 }] },
      { title: "Phenomena", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/46e288e8e53f80f89164b0a15d57f9c1/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 18 }] },
      { title: "Propeller", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a43316e87ca17a887777733d890061ae/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 18 }, { c: "UK", peak: 38 }, { c: "IE", peak: 59 }] },
      { title: "I Alone", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/47b72924cef36764e12e24f894bb0bd9/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 20 }] },
      { title: "For Days", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/99ab461acf3040d231c824f66893a811/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 21 }] },
      { title: "Come Alive", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/498d4ae81da58e1fcf5e2704a99e0ed8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 23 }] },
      { title: "Hustle", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/d2761ab6aeb64ad59ed87448869e8531/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 25 }] },
      { title: "Never Stopped", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/01e3a69fce9ce6cb0acf2e44f1be8280/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 26 }] },
      { title: "Set Up", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/47b72924cef36764e12e24f894bb0bd9/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 26 }] },
      { title: "Your Body", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c611330a78495b2a94a39a328717780c/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 26 }] },
      { title: "In My Mind", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/f1/97/89/f1978922-c417-9e0c-f562-ecf481be5b31/840054902963.png/300x300bb.jpg", entries: [{ c: "NG", peak: 29 }] },
      { title: "Sinner", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/dd2ceb8d726affc98ce872e7898cc2e0/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 31 }] },
      { title: "Daniel Benson", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/01e3a69fce9ce6cb0acf2e44f1be8280/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 33 }] },
      { title: "GBESUNMO", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/4ca7c1764ea3bb93d61509a611b4a08c/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 34 }] },
      { title: "Rum & Soda", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/0e/9c/9f/0e9c9fb4-fa0a-9fef-3d31-a366eaa61400/199316594614_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 34 }] },
      { title: "Jies", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/47b72924cef36764e12e24f894bb0bd9/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 35 }] },
      { title: "Bad Since '97", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/332d8b3586d040e4d5ef670f3987dcfc/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 37 }] },
      { title: "Bae Bae", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/45/ab/00/45ab0092-4f5b-af75-68a2-7892edbb775d/197342544658_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 40 }] },
      { title: "Modupe", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/332d8b3586d040e4d5ef670f3987dcfc/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 40 }] },
      { title: "Ebere", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/7a29c4b4facf4d875a2ded01b5319fc1/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 44 }] },
      { title: "5hrs Till Nairobi", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/47b72924cef36764e12e24f894bb0bd9/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 46 }] },
      { title: "So Lovely", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/77/17/76/77177671-3ba3-c6b7-b71c-b0736baa9c69/194690383229_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 47 }] },
      { title: "Totori", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/19/5f/70/195f709f-ada5-2cfd-14a0-925b548c1a84/199316032659_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 48 }] },
      { title: "My Life", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a8c088ce8f133901305e47938b4f981a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 49 }] },
      { title: "Frank Sinatra", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/aaf7372a5d512f3beb4dbebfcc391936/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 51 }] },
      { title: "Maximum Damage", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a8c088ce8f133901305e47938b4f981a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 52 }] },
      { title: "Captain", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/47b72924cef36764e12e24f894bb0bd9/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 53 }] },
      { title: "Emotional High", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/0e/9c/9f/0e9c9fb4-fa0a-9fef-3d31-a366eaa61400/199316594614_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 56 }] },
      { title: "Bad Man Wicked", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/332d8b3586d040e4d5ef670f3987dcfc/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 60 }] },
      { title: "Cough Syrup", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/47b72924cef36764e12e24f894bb0bd9/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 62 }] },
      { title: "In Jesus Name", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/19/5f/70/195f709f-ada5-2cfd-14a0-925b548c1a84/199316032659_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 63 }] },
      { title: "Cutesy", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/47b72924cef36764e12e24f894bb0bd9/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 65 }] },
      { title: "In My Mind - A COLORS SHOW", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/cb7a603e54e53b2fe960de2b46786a81/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 65 }] },
      { title: "Mukulu", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/29/55/b7/2955b7f3-0b1a-2909-b062-24282b2611b6/197342321792_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 66 }] },
      { title: "Loose Emotions", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/332d8b3586d040e4d5ef670f3987dcfc/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 67 }] },
      { title: "Oshimiri", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/18/5f/45/185f4543-0986-25e3-9c40-bc9bd540b951/197342986700_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 68 }] },
      { title: "Regret", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/29/55/b7/2955b7f3-0b1a-2909-b062-24282b2611b6/197342321792_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 70 }] },
      { title: "What's Poppin'", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/0d9187f4ee220b37b30cb49c56350fe7/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 70 }] },
      { title: "Yes Sir", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/19/5f/70/195f709f-ada5-2cfd-14a0-925b548c1a84/199316032659_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 70 }] },
      { title: "Your Type", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/89a6a2cd6142e548d8230c0b77887db7/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 70 }] },
      { title: "Eleyi", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/47b72924cef36764e12e24f894bb0bd9/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 73 }] },
      { title: "Waka Jeje", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/8940223fdefbd3e9aacb7de0e6e0d44d/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 73 }] },
      { title: "Calculate Love", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/45/ab/00/45ab0092-4f5b-af75-68a2-7892edbb775d/197342544658_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 74 }] },
      { title: "Ashimolowo", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/19/5f/70/195f709f-ada5-2cfd-14a0-925b548c1a84/199316032659_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 77 }] },
      { title: "Right Energy", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/29/55/b7/2955b7f3-0b1a-2909-b062-24282b2611b6/197342321792_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 77 }] },
      { title: "Oil", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/1c8ad18ce500b89296d833be31d3f1c9/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 81 }] },
      { title: "Realize (BNXN ft. taves)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a8c088ce8f133901305e47938b4f981a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 81 }] },
      { title: "Love Made Me Do It", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a90418f56a19473b7fc577f9eeb2821a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 83 }] },
      { title: "Party Monster", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/45/ab/00/45ab0092-4f5b-af75-68a2-7892edbb775d/197342544658_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 86 }] },
      { title: "Sweet Daddy", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/890c2a32f1941c8c7dd926b55e042603/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 89 }] },
      { title: "Not Done", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/589173416a36ce1395e49b85c4e6a9f8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 90 }] },
      { title: "CWT", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/edc6db79ee2146973e5bb0005754af8b/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 93 }] },
      { title: "Party Don't Stop", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/29/55/b7/2955b7f3-0b1a-2909-b062-24282b2611b6/197342321792_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 93 }] },
      { title: "Toxic", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/1732de52d38b7e0d8cd01c52c1057ccd/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 95 }] },
      { title: "Say My Name", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/29/55/b7/2955b7f3-0b1a-2909-b062-24282b2611b6/197342321792_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 97 }] },
      // NIGERIAN ALBUMS, added 7 Sep 2026 — same gap as Olamide's, from the same
      // 28 Aug batch, which swept singles and not albums. Read across all 200
      // issues of the Official Top 100 Albums and verified at the body. "RnB" is
      // co-billed to Ruger & BNXN, which counts under this file's own credit rule.
      //
      // HELD BACK: the "Bad Since '97" EP reads 14 on this chart, but the EP
      // predates the chart's launch by about ten weeks, so 14 is its peak on the
      // chart's own history rather than necessarily its commercial peak — and a
      // single of that name is ALREADY on this artist at NG 37. Adding it would
      // make the board's first same-title-different-kind pair, and cover lookups
      // here key on title alone (Object.fromEntries(releases.map(r => [r.title,
      // r.cover]))), so the two rows would collide. Needs a decision, not a guess.
      { title: "WHO THIS", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/eae1950cf642fef40ae06c76d29dc1b8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 24, note: "Peak still open — still on the Top 100 when read 2 Oct 2026, 5 weeks in (27 Aug to 24 Sep 2026), after reaching No. 24 on 10 Sep." }] }, // TurnTable week 37: rank 24, highestPosition 24, 3 weeks (read 17 Sep 2026)
      // ── Charts sweep, 2 Oct 2026 (docs/sweeps/charts-sweep-2026-10-02.md) ──
      { title: "Online", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/d15ec9ac4c6efc3b30a9b12f86283099/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 10, note: "Peak still open — still on the Top 100 when read 2 Oct 2026, 1 week in (24 Sep 2026)." }] },
      { title: "CAPTAIN", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/47b72924cef36764e12e24f894bb0bd9/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Sincerely, Benson", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/a8c088ce8f133901305e47938b4f981a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "RnB", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/589173416a36ce1395e49b85c4e6a9f8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "The Game Needs Us - EP", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/aaf7372a5d512f3beb4dbebfcc391936/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "Bad Since '97", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/332d8b3586d040e4d5ef670f3987dcfc/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 14 }] },
      { title: "16", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/dc76fde2737eec1c7bc8e4fb2e29e1b7/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 20 }] },
      { title: "Deliberate Work", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/dc76fde2737eec1c7bc8e4fb2e29e1b7/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 43 }] },
      { title: "If You Like", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/dc76fde2737eec1c7bc8e4fb2e29e1b7/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 3 }] },
      { title: "Shamaya", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/dc76fde2737eec1c7bc8e4fb2e29e1b7/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 21 }] },
      { title: "my type (FOLA & BNXN)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b01bb981eeeb15122cf7021aabbf2de4/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 28 }] },
      { title: "Oh My (Kidd Carder ft. BNXN)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/2b9cd0310d60d21210c786f587269c39/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 5 }] },
      { title: "Still In Charge", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/dc76fde2737eec1c7bc8e4fb2e29e1b7/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
    ],
  },
  {
    slug: "wizkid",
    name: "Wizkid",
    fullName: "Ayodeji Ibrahim Balogun",
    country: "Nigeria",
    flag: "🇳🇬",
    // Counted from the "One Dance" row, not typed: "four" while the US award was
    // stored as 11x, then 15x Platinum (21 Oct 2026), and five since it is
    // Diamond (15× Platinum) (16 Dec 2026).
    get hook() {
      return `“One Dance” is Diamond in ${diamondCountriesOf(this, "One Dance")} — the deepest certification count on this board after Burna Boy.`;
    },
    spotifyId: "3tVQdUvClmAT7URs9V3rsp",
    wikipedia: "https://en.wikipedia.org/wiki/Wizkid",
    image: "https://i.scdn.co/image/ab6761610000e5ebe6ef803356b45ee5a9fa7a8a",
    verifiedOn: AFROBEATS_VERIFIED_ON_41,
    swept: true,
    chartPublished: { entries: 242, territories: 33, no1s: 26 },
    releases: [
      // NG Gold rests on TCSN's launch-state placeholder row (id 2, "Made in Lagos |
      // Wizkid | Album | Gold | 2022-11-21", one of the two rows in the register's
      // first capture, 14 Feb 2023, gone by 6 Mar 2023). Its sibling row, Burna Boy's
      // "Love, Damini" Silver, was refuted in the 2 Oct 2026 sweep; this one is
      // KEPT — TurnTable's earlier programme gave the album 5x Platinum (Wikipedia-
      // cited), the same footing as Burna Boy's Love, Damini album (13 Aug ruling).
      // docs/sweeps/sweep-2026-10-02.md, "Flagged and kept".
      { title: "Made in Lagos", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/ee712ec0084d50159ae6564de833ce12/500x500-000000-80-0-0.jpg", certs: [{ c: "US", level: "Gold" }, { c: "UK", level: "Gold" }, { c: "CA", level: "Gold" }, { c: "NZ", level: "Gold" }, { c: "CH", level: "Gold" }, { c: "NL", level: "Gold" }, { c: "NG", level: "Gold" }] },
      // PT Gold, certified 25 Jul 2025 — AFP/Audiogest's emailed replies to a
      // fan's enquiry, signed by its Operations Specialist and relayed by Paul
      // on 20–21 Nov 2026: "Only the recording Essence has a Gold Certification.
      // None of the other recordings are certified." and "Essence was certified
      // Gold in Portugal on 25 July 2025, with 12,013 units sold." The body's
      // own written answer, not a register row (Portugal keeps none) and not a
      // published post; counted on Paul's ruling of 21 Nov 2026 that it is
      // confirmed (AFROBEATS_VERIFIED_ON_32; docs/sweeps/targeted-sweep-2026-11-21.md).
      // A new plaque; Portugal was his already. The same plaque is on Tems's row.
      // DK Gold, 16 Dec 2026 — IFPI Danmark's own register
      // (ifpi.dk/certificeringer-0), its 08.12.2026 batch: "Wizkid (feat. Tems,
      // Justin Bieber) | Essence | Sony Music | Track | Guld"
      // (AFROBEATS_VERIFIED_ON_37; docs/sweeps/targeted-sweep-2026-12-16.md). A
      // new plaque; Denmark was his already. The same plaque is on Tems's row.
      { title: "Essence", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/b0/09/8e/b0098ed0-ef53-f2b5-386a-c8e6181f3c8a/886448775256.jpg/300x300bb.jpg", certs: [{ c: "ZA", level: "Platinum", x: 3 }, { c: "US", level: "Platinum", x: 5 }, { c: "CA", level: "Platinum", x: 3 }, { c: "NZ", level: "Platinum", x: 3 }, { c: "NG", level: "Platinum", x: 2 }, { c: "UK", level: "Platinum" }, { c: "CH", level: "Platinum" }, { c: "FR", level: "Gold" }, { c: "PT", level: "Gold" }, { c: "DK", level: "Gold" }] },
      { title: "Come Closer", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/e2/dc/1c/e2dc1cb5-d0cf-04e0-0864-98b8f3e7affd/886446561912.jpg/300x300bb.jpg", certs: [{ c: "ZA", level: "Platinum", x: 3 }, { c: "CA", level: "Platinum", x: 2 }, { c: "UK", level: "Platinum" }, { c: "US", level: "Platinum" }, { c: "FR", level: "Gold" }, { c: "CH", level: "Gold" }, { c: "NG", level: "Silver" }] },
      // CA Gold → Platinum, 20 Nov 2026 — Music Canada's own register
      // (musiccanada.com/gold-platinum/?_gp_search=wizkid): "November 20, 2026 |
      // Platinum Single | Wizkid, Burna Boy | Ginger | RCA Records / Sony Music
      // Entertainment Canada Inc.", award 90134; the Gold of 13 Dec 2022 is still
      // listed (docs/sweeps/targeted-sweep-2026-11-20.md). An upgrade: the count
      // holds, and Music Canada's single Platinum adds 40,000 units on /compare.
      { title: "Ginger", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/70/8b/e1/708be1f6-4054-ff1a-e946-887ecfbdea81/859712433503_cover.jpg/300x300bb.jpg", certs: [{ c: "ZA", level: "Platinum", x: 2 }, { c: "NG", level: "Platinum" }, { c: "US", level: "Gold" }, { c: "CA", level: "Platinum" }, { c: "CH", level: "Gold" }, { c: "UK", level: "Silver" }] },
      // CA Gold → Platinum, 23 Nov 2026 — Music Canada's own register
      // (musiccanada.com/gold-platinum/?_gp_search=wizkid): "November 23, 2026 |
      // Platinum Single | Wizkid | Joro | RCA Records / Sony Music Entertainment
      // Canada Inc.", award 90141 (122,519 units); the Gold of 4 Feb 2022 is
      // still listed (docs/sweeps/targeted-sweep-2026-11-23.md). An upgrade: the
      // count holds, and Music Canada's single Platinum adds 40,000 units on /compare.
      { title: "Joro", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/20/05/17/200517ab-c3a3-b833-74b3-9bb3399c780c/886447834886.jpg/300x300bb.jpg", certs: [{ c: "FR", level: "Platinum" }, { c: "CH", level: "Platinum" }, { c: "US", level: "Gold" }, { c: "CA", level: "Platinum" },{ c: "UK", level: "Silver" }] },
      { title: "Mood", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/ad33274548de3455303618bb650b6d86/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }, { c: "US", level: "Gold" }, { c: "CA", level: "Gold" }, { c: "NZ", level: "Gold" }, { c: "UK", level: "Silver" }] },
      // Two records called Energy, split 13 Dec 2026. The UK Platinum (BPI:
      // "SKEPTA & WIZKID | ENERGY (STAY FAR AWAY) | Platinum | 31.03.2023",
      // released 19.06.2018) and the NZ Gold (RMNZ, 19 Sep 2024: "Skepta And
      // WizKid | Energy (Stay Far Away)") are the 2018 Boy Better Know single,
      // with that single's cover (Apple Music album 1400760994). The Nigerian
      // Silver is TCSN's "Energy (Wizkid) | Wizkid": Wizkid's own Energy on S2
      // (2023), no Skepta, so it has its own row with the Nigerian Silvers below.
      { title: "Energy (Stay Far Away) (w/ Skepta)", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/a3/81/bf/a381bfbd-fd5d-6649-c215-b4882a65ff49/192562702512.jpg/300x300bb.jpg", certs: [{ c: "UK", level: "Platinum" }, { c: "NZ", level: "Gold" }] },
      { title: "Smile", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/ee712ec0084d50159ae6564de833ce12/500x500-000000-80-0-0.jpg", certs: [{ c: "ZA", level: "Platinum" }, { c: "NG", level: "Silver" }] },
      { title: "2 Sugar", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/a9/3f/f5/a93ff5e8-5c00-607a-4851-3aae9b356a64/196589495877.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Platinum" }, { c: "CA", level: "Gold" }] },
      { title: "Longtime", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/ee712ec0084d50159ae6564de833ce12/500x500-000000-80-0-0.jpg", certs: [{ c: "ZA", level: "Platinum" }, { c: "NG", level: "Silver" }] },
      { title: "True Love", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/ee712ec0084d50159ae6564de833ce12/500x500-000000-80-0-0.jpg", certs: [{ c: "ZA", level: "Platinum" }, { c: "NG", level: "Silver" }] },
      { title: "No Stress", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/ee712ec0084d50159ae6564de833ce12/500x500-000000-80-0-0.jpg", certs: [{ c: "ZA", level: "Platinum" }, { c: "NG", level: "Gold" }] },
      { title: "Ojuelegba", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/9be0538ebbb9c6fd3dcb74844e7e2e2a/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }, { c: "UK", level: "Silver" }] },
      { title: "Reckless", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/ee712ec0084d50159ae6564de833ce12/500x500-000000-80-0-0.jpg", certs: [{ c: "ZA", level: "Gold" }, { c: "NG", level: "Gold" }] },
      { title: "Mighty Wine", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/b0/09/8e/b0098ed0-ef53-f2b5-386a-c8e6181f3c8a/886448775256.jpg/300x300bb.jpg", certs: [{ c: "ZA", level: "Gold" }, { c: "NG", level: "Silver" }] },
      { title: "Roma", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/ee712ec0084d50159ae6564de833ce12/500x500-000000-80-0-0.jpg", certs: [{ c: "ZA", level: "Gold" }, { c: "NG", level: "Silver" }] },
      { title: "Sweet One", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/ee712ec0084d50159ae6564de833ce12/500x500-000000-80-0-0.jpg", certs: [{ c: "ZA", level: "Gold" }, { c: "NG", level: "Silver" }] },
      { title: "Kese", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/82/60/3b/82603b3c-1aad-6e37-3b81-d5451046accf/196872637434.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Platinum", x: 3 }] },
      { title: "Bad Girl", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/ad/12/b9/ad12b9d8-e896-5e36-6ef9-cec448a586e0/196872578911.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "IDK", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/6f/e8/33/6fe83312-989e-c6ef-2cf0-e79f1c573f64/196871664691.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      // CA Gold, 20 Nov 2026 — Music Canada's own register: "November 20, 2026 |
      // Gold Single | Wizkid | Fever | RCA Records / Sony Music Entertainment
      // Canada Inc.", award 90133 (docs/sweeps/targeted-sweep-2026-11-20.md). A
      // new plaque; Canada was his already.
      { title: "Fever", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/19/df/4d/19df4d68-c369-f263-1485-de2e955f7293/886447346778.jpg/300x300bb.jpg", certs: [{ c: "ZA", level: "Platinum" }, { c: "CA", level: "Gold" }] },
      { title: "Piece of My Heart", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/23dec0c82a7bb91327d048b0019004bd/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Bad To Me", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/92/b6/d2/92b6d228-245b-8525-4801-bdb630c2be67/196589446022.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Jogodo", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f0/d9/fb/f0d9fbd9-4fb2-0b9f-4178-97c2b865f22d/199316437584_cover.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Money & Love", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/e4286ac8a38829b6cf5d225c311bccf7/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Slow", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/2538836fe7ba780c5a3a4c04aef4fac5/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Troubled Mind", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/2538836fe7ba780c5a3a4c04aef4fac5/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "A Million Blessings", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/ad/12/b9/ad12b9d8-e896-5e36-6ef9-cec448a586e0/196872578911.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Gyrate", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/ee712ec0084d50159ae6564de833ce12/500x500-000000-80-0-0.jpg", certs: [{ c: "ZA", level: "Gold" }] },
      { title: "Diamonds", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/6f/e8/33/6fe83312-989e-c6ef-2cf0-e79f1c573f64/196871664691.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Alaye (w/ Asake)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/a4c216574fd4d381c73a4df2f512f599/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Anoti", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/0cf7716afce193c03eae344eaaa41ca7/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Après Minuit (ft. Tiakola)", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/ad/12/b9/ad12b9d8-e896-5e36-6ef9-cec448a586e0/196872578911.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Bad For You (ft. Jazmine Sullivan)", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/ad/12/b9/ad12b9d8-e896-5e36-6ef9-cec448a586e0/196872578911.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Bend", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/a9/3f/f5/a93ff5e8-5c00-607a-4851-3aae9b356a64/196589495877.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Blessed (ft. Damian Marley)", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/b0/09/8e/b0098ed0-ef53-f2b5-386a-c8e6181f3c8a/886448775256.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Break Me Down", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/ad/12/b9/ad12b9d8-e896-5e36-6ef9-cec448a586e0/196872578911.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Karamo", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/2538836fe7ba780c5a3a4c04aef4fac5/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Ololufé (ft. Wande Coal)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/24a4bbe1d6d25c216426e42587156a04/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Pray", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/35938478edf094a061570298f1765f0f/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Time", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/a0d63d53ced610d71414e99616a4c47c/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Turbulence (w/ Asake)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/a4c216574fd4d381c73a4df2f512f599/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Wow (ft. Skepta & Naira Marley)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/7d77b7f20e02f5d0d362f3c737d2ae50/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Balance", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/e4286ac8a38829b6cf5d225c311bccf7/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Don't Care", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/ad/12/b9/ad12b9d8-e896-5e36-6ef9-cec448a586e0/196872578911.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Energy", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/6f/e8/33/6fe83312-989e-c6ef-2cf0-e79f1c573f64/196871664691.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Everyday", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/e4286ac8a38829b6cf5d225c311bccf7/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Flower Pads", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/a9/3f/f5/a93ff5e8-5c00-607a-4851-3aae9b356a64/196589495877.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Frames (Who's Gonna Know)", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/a9/3f/f5/a93ff5e8-5c00-607a-4851-3aae9b356a64/196589495877.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Iskolodo (w/ Asake)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/a4c216574fd4d381c73a4df2f512f599/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Lose", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/2538836fe7ba780c5a3a4c04aef4fac5/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Love My Baby", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/ee5775a4038904759fa2911ca20e4913/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Piece of Me (ft. Ella Mai)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/ee712ec0084d50159ae6564de833ce12/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Soji", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/2538836fe7ba780c5a3a4c04aef4fac5/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      // POLAND IS 3x PLATINUM, confirmed at the body (23 Sep 2026). ZPAV's register
      // (POST olis.pl/api/search, category 3, Platynowe Płyty, contractor "Drake")
      // holds one One Dance row — and ONE ROW CAN BE A MULTIPLE: the row carries
      // date_1…date_7, one per step, and olis.pl prints the step it fills. One
      // Dance's is date_3 = 2021-08-11, shown on the site as Platinum "3" (so are
      // God's Plan and Work in the same batch). Reading one row as 1x is the trap.
      // 2 Oct 2026 sweep: NEW ZEALAND 10x -> 11x, RMNZ's register (RadioScope
      // TablePress 2052): "Drake feat. Wizkid And Kyla | One Dance | Plat x11 |
      // 2026-10-01". DENMARK 5x -> 6x, IFPI Danmark: "22.09.2026. | Drake, Wizkid,
      // Kyla | One Dance | Universal Music | Track | 6xPlatin". Upgrades: one
      // plaque each, as before. docs/sweeps/sweep-2026-10-02.md.
      // MEXICO IS 4x PLATINUM + GOLD, as AMPROFON prints it. Its register
      // (https://amprofon.com.mx/es/pages/certificaciones.php) files the row
      // under "DRAKE" alone: "ONE DANCE | PLATINO & ORO | 4 & 1 (SINGLE TRACK,
      // UNIVERSAL MUSIC) | 2017-01-18" — read in the 12 Aug 2026 sweep and
      // re-read 4 Oct 2026 after a fan's correction on X. One award in
      // AMPROFON's combined notation, so the Oro rides as `plus` (one plaque,
      // Platinum class); it was stored as plain 4x Platinum until then.
      // US IS DIAMOND (15× PLATINUM): RIAA prints 15X PLATINUM (row
      // default_455530, certified October 23, 2026, read 23 Oct 2026; 11x from
      // 21 Oct 2026, row default_424119), and 10× and over is a Diamond (Paul,
      // 16 Dec 2026). See the block at the top.
      // FINLAND IS 2x PLATINUM on the body's own certificate of 21 Dec 2026
      // (8,000,000 streams), not a register row: IFPI Finland's online archive
      // ends with 2015. See AFROBEATS_VERIFIED_ON_41.
      { title: "One Dance", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/56bdb7a86a27fadb96332c0c8f1b8e81/500x500-000000-80-0-0.jpg", certs: [{ c: "US", level: "Diamond", platinums: 15 }, { c: "CA", level: "Diamond" }, { c: "DE", level: "Diamond" }, { c: "FR", level: "Diamond" }, { c: "BR", level: "Diamond" }, { c: "AU", level: "Platinum", x: 17 }, { c: "NZ", level: "Platinum", x: 11 }, { c: "UK", level: "Platinum", x: 8 }, { c: "PT", level: "Platinum", x: 8 }, { c: "SE", level: "Platinum", x: 7 }, { c: "IT", level: "Platinum", x: 6 }, { c: "ES", level: "Platinum", x: 5 }, { c: "DK", level: "Platinum", x: 6 }, { c: "MX", level: "Platinum", x: 4, plus: "Gold" }, { c: "BE", level: "Platinum", x: 3 }, { c: "PL", level: "Platinum", x: 3 }, { c: "GR", level: "Platinum", x: 3 }, { c: "FI", level: "Platinum", x: 2, source: "announcement", announced: { via: "its own certificate", on: "2026-12-21" } }] },
      // CA Gold → Platinum, 20 Nov 2026 — Music Canada's own register: "November
      // 20, 2026 | Platinum Single | Chris Brown, Wizkid | Call Me Every Day | RCA
      // Records / Sony Music Entertainment Canada Inc.", award 90135; the Gold of
      // 14 Dec 2022 is still listed (docs/sweeps/targeted-sweep-2026-11-20.md). An
      // upgrade: the count holds, and 40,000 more units on /compare.
      { title: "Call Me Every Day", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/45/79/f4/4579f47a-007d-eb5e-2227-00d0c1d5cf02/196589253460.jpg/300x300bb.jpg", certs: [{ c: "US", level: "Platinum" }, { c: "NZ", level: "Platinum" }, { c: "NG", level: "Gold" }, { c: "CA", level: "Platinum" }, { c: "CH", level: "Gold" }, { c: "UK", level: "Silver" }] },
      // CA Gold → Platinum, 23 Nov 2026 — Music Canada's own register: "November
      // 23, 2026 | Platinum Single | Blue Ivy, Saint Jhn, Beyoncé, Wizkid | Brown
      // Skin Girl | RCA Records / Sony Music Entertainment Canada Inc.", award
      // 90140 (88,907 units); the Gold of 1 Dec 2020 ("Beyonce, SAINt JHN &
      // WizKiD | Brown Skin Girl (ft. Blue Ivy Carter)") is still listed
      // (docs/sweeps/targeted-sweep-2026-11-23.md). An upgrade: the count holds,
      // and 40,000 more units on /compare.
      { title: "Brown Skin Girl", kind: "Featured appearances", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/aa/20/73/aa207387-444f-b04d-9b7e-7ea6c687c15e/886447863329.jpg/300x300bb.jpg", certs: [{ c: "US", level: "Gold" }, { c: "AU", level: "Gold" }, { c: "CA", level: "Platinum" },{ c: "NZ", level: "Gold" }, { c: "UK", level: "Silver" }] },
      { title: "Soco", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/38518ed00d7ec413b318419d7b0fbec1/500x500-000000-80-0-0.jpg", certs: [{ c: "US", level: "Gold" }, { c: "CA", level: "Gold" }, { c: "UK", level: "Silver" }] },
      { title: "Bella", kind: "Featured appearances", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music128/v4/62/56/a9/6256a949-210c-a69d-cdc6-9328622fc068/00602567919032.rgb.jpg/300x300bb.jpg", certs: [{ c: "FR", level: "Diamond" }] },
      { title: "G Love", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/9e/a9/4e/9ea94e1e-4660-1d37-6296-389df09e4085/888915614945_cover.jpg/300x300bb.jpg", certs: [{ c: "UK", level: "Gold" }] },
      { title: "Mamacita", kind: "Featured appearances", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/d7/33/bb/d733bb70-e88f-cd73-2466-f8867f1e522b/0235.jpg/300x300bb.jpg", certs: [{ c: "UK", level: "Silver" }] },
      { title: "I Like", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/e0/b5/1f/e0b51fd9-77ff-5696-26c7-f2a47cd7d9d0/190295392284.jpg/300x300bb.jpg", certs: [{ c: "UK", level: "Silver" }] },
      // BPI, read by the owner on the register 28 Sep 2026: "SKEPTA FT LAY-Z & WIZKID |
      // GLOW IN THE DARK | Single | BOY BETTER KNOW | Silver | 04.09.2026" (see ON_15).
      { title: "Glow in the Dark", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/530508c276aecdb7baff7cd03f6f0904/500x500-000000-80-0-0.jpg", certs: [{ c: "UK", level: "Silver" }] },
      // BPI, read by the owner on the register 28 Sep 2026 (his own browser): "DAVE |
      // SYSTEM | Single | DAVE NEIGHBOURHOOD | Gold | Latest Certification 04.10.2024 |
      // Released 23.07.2021". The BPI files it under the lead act alone, which is
      // why the 12 Aug BPI sweep (searched by "Wizkid") never saw it. Counted on
      // Paul's ruling of 28 Sep 2026, as with "Boom": one recording — Dave's
      // "System (feat. WizKid)", the only release of the title — and Wizkid is on
      // it; his charts row below carries the same record.
      { title: "System", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/1fd7b84d2d94066e9bdaddea1057e5c1/500x500-000000-80-0-0.jpg", certs: [{ c: "UK", level: "Gold" }] },
      // DK Platinum, 23 Sep 2026 — carries the ⚠ that Rema's "Secondhand" CA Gold
      // carried until Music Canada's 25 Sep 2026 Platinum row printed "Secondhand
      // (feat. Rema)" (docs/sweeps/wizkid-certifications-v1.md): IFPI Danmark's own row
      // cuts the credit off at "Major Lazer Feat. Moti Ty Dolla $ign...", so
      // Wizkid is not printed. Counted on Paul's ruling — one recording, and he
      // is on it (Ifpi Sverige's record of the single prints the full credit, and
      // Paul checked Wizkid's credit on the Spotify track page, 23 Sep 2026).
      // Sleeve: it carried "Joro"'s (Apple's "Joro - Single"). The original 2014
      // single is no longer listed; Deezer carries the track only on the Major
      // Lazer Essentials compilation (75816422), whose sleeve it now uses.
      // NO 2x Platinum, 13 Nov 2026 — IFPI Norway's own trophy list prints the full
      // credit: "04/11/2026 | Major Lazer, MOTi, Ty Dolla $ign, Wizkid & Kranium |
      // Boom | Mad Decent under exclusive license to Because Music | Singel |
      // Platina | 2x" (its only row for the title). A fan post was the lead; the
      // same day IFPI Danmark (Platin, 01.08.2017) and SNEP (Or, 22/06/2018) still
      // list the two plaques already here (docs/sweeps/targeted-sweep-2026-11-13.md).
      { title: "Boom", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/fd04cc1cae7d8b60fd07035aedd4aedf/500x500-000000-80-0-0.jpg", certs: [{ c: "FR", level: "Gold" }, { c: "DK", level: "Platinum" }, { c: "NO", level: "Platinum", x: 2 }] },
      { title: "Can't Believe", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/85/55/bc/8555bcd7-ed37-030e-2d8d-96d5c04a5514/886449132409.jpg/300x300bb.jpg", certs: [{ c: "CA", level: "Gold" }] },
      { title: "Borrowed Love", kind: "Featured appearances", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/b1/e3/27/b1e3271b-b8cb-7d80-99e5-0ddd9d6e632e/00602577303210.rgb.jpg/300x300bb.jpg", certs: [{ c: "CA", level: "Gold" }] },
      { title: "Checklist", kind: "Featured appearances", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music128/v4/e3/6a/7f/e36a7feb-468a-d7d0-4431-97bc75f6455e/886447381151.jpg/300x300bb.jpg", certs: [{ c: "BR", level: "Gold" }] },
      { title: "MMS", kind: "Featured appearances", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/38/34/59/383459da-ba6a-4bee-67df-7de269764383/197342707992_cover.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Platinum", x: 6 }] },
      { title: "One Condition", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/e53dccb976a98d09db9a195ce84162f2/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "Billionaires Club", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/3e2739afe89b70d123d223f12e6f5d92/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Money Constant", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/5b290018c14b243dc3cd77ef4166ee0f/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Abracadabra", kind: "Featured appearances", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/c7/5a/b2/c75ab2fb-785b-2ff3-34b3-24e81208a35f/13ULAIM49443.rgb.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Getting Paid", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/77fc9f281aabc0cfb5c17649afe08c8c/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Kai!", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/6e7abbf5e01a1098d4c87eb7f5876232/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Pami", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/bd76a1b1daca04cea85edf1c9b022a27/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Big Time", kind: "Featured appearances", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/ad/12/b9/ad12b9d8-e896-5e36-6ef9-cec448a586e0/196872578911.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Forever Be Mine", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/41/21/63/4121634b-1efc-95d4-7902-ff7b7a763e8f/075679606365.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Gimme Dat", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/78/38/13/7838132f-837b-7c2c-d4ca-a69a608f6185/25UMGIM58084.rgb.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Apala Disco", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/f6/0b/09/f60b0918-01fa-0c70-0af2-6e9b93a92fb0/8720766902814.png/300x300bb.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Cash Flow", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/c7/96/76/c796763e-3db5-4208-27bd-b1683a74fdde/00602517933187.rgb.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "B. D'Or", kind: "Featured appearances", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/91/12/99/91129929-cedb-efee-06c3-0bb82d682a72/075679760951.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Many Ways", kind: "Featured appearances", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/7d/df/a8/7ddfa8d5-74b2-1457-e415-f040d6468adf/cover.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Dynamite (Tyla & Wizkid)", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/8e/dc/d6/8edcd6ad-068b-b33f-0f13-44e20e07bdbe/196873431987.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Easy With Me (DJ Tunez, Wizkid & ODUMODUBLVCK)", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/4c/21/24/4c212476-f091-3358-7d86-1d7d7a2f1d3d/8721416633294.png/300x300bb.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Ebelebe (Wande Coal ft. Wizkid)", kind: "Featured appearances", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/ca/fa/c4/cafac458-a388-1d36-e5b2-d4a94e677c9c/197342071253_cover.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "IDG (Asa ft. Wizkid)", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/5b12d64d8d1d710d3bf0abe0b3ac0fa5/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Like That (Bomboclatt) (Shallipopi ft. Wizkid)", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/904cf12b649b141254ed4bde749910c1/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
    ],
    charts: [
      { title: "One Dance", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/56bdb7a86a27fadb96332c0c8f1b8e81/500x500-000000-80-0-0.jpg", entries: [{ c: "US", peak: 1 }, { c: "UK", peak: 1 }, { c: "IE", peak: 1 }, { c: "FR", peak: 1 }, { c: "BE", peak: 1 }, { c: "CH", peak: 1 }, { c: "DE", peak: 1 }, { c: "NL", peak: 1 }, { c: "SE", peak: 1 }, { c: "NO", peak: 1 }, { c: "PT", peak: 1 }, { c: "AU", peak: 1 }, { c: "NZ", peak: 1 }, { c: "CA", peak: 1 }, { c: "LB", peak: 1 }, { c: "DK", peak: 2 }, { c: "ES", peak: 2 }, { c: "FI", peak: 2 }, { c: "AT", peak: 3 }, { c: "CZ", peak: 3 }, { c: "IT", peak: 6 }, { c: "GR", peak: 8 }, { c: "PY", peak: 12 }, { c: "HU", peak: 18 }, { c: "SK", peak: 29 }, { c: "LT", peak: 52 }] },
      { title: "Essence", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/b0/09/8e/b0098ed0-ef53-f2b5-386a-c8e6181f3c8a/886448775256.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 2 }, { c: "US", peak: 9 }, { c: "ZA", peak: 15 }, { c: "NZ", peak: 15 }, { c: "UK", peak: 16 }, { c: "GLB", peak: 28 }, { c: "CA", peak: 30 }, { c: "IE", peak: 41 }, { c: "GLBX", peak: 60 }, { c: "NL", peak: 76 }, { c: "CH", peak: 95 }, { c: "PT", peak: 108 }] },
      { title: "Boom", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/fd04cc1cae7d8b60fd07035aedd4aedf/500x500-000000-80-0-0.jpg", entries: [{ c: "NO", peak: 10 }, { c: "DK", peak: 17 }, { c: "NL", peak: 33 }, { c: "DE", peak: 38 }, { c: "BE", peak: 48 }, { c: "FR", peak: 53 }, { c: "AT", peak: 57 }, { c: "SE", peak: 70 }] },
      { title: "Brown Skin Girl", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/aa/20/73/aa207387-444f-b04d-9b7e-7ea6c687c15e/886447863329.jpg/300x300bb.jpg", entries: [{ c: "LT", peak: 67 }, { c: "UK", peak: 42 }, { c: "IE", peak: 50 }, { c: "CA", peak: 60 }, { c: "US", peak: 76 }, { c: "NL", peak: 82 }, { c: "NG", peak: 46 }] },
      { title: "Forever Be Mine", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/41/21/63/4121634b-1efc-95d4-7902-ff7b7a763e8f/075679606365.jpg/300x300bb.jpg", entries: [{ c: "ZA", peak: 13 }, { c: "UK", peak: 46 }, { c: "US", peak: 68 }, { c: "GLB", peak: 111 }, { c: "NG", peak: 2 }] },
      { title: "Call Me Every Day", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/45/79/f4/4579f47a-007d-eb5e-2227-00d0c1d5cf02/196589253460.jpg/300x300bb.jpg", entries: [{ c: "ZA", peak: 16 }, { c: "UK", peak: 53 }, { c: "US", peak: 76 }, { c: "GLB", peak: 103 }, { c: "NG", peak: 12 }] },
      { title: "Jogodo", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f0/d9/fb/f0d9fbd9-4fb2-0b9f-4178-97c2b865f22d/199316437584_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 1 }, { c: "UK", peak: 73 }, { c: "GLBX", peak: 75 }, { c: "GLB", peak: 120 }] },
      { title: "Turbulence", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a4c216574fd4d381c73a4df2f512f599/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }, { c: "UK", peak: 76 }, { c: "GLBX", peak: 131 }, { c: "GLB", peak: 178 }] },
      { title: "Pongo", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a3c375742fde996cc7328543e51b42f4/500x500-000000-80-0-0.jpg", entries: [{ c: "SR", peak: 4 }, { c: "MD", peak: 15 }, { c: "RU", peak: 29 }, { c: "ES", peak: 75 }, { c: "NG", peak: 81 }] },
      { title: "Come Closer", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/e2/dc/1c/e2dc1cb5-d0cf-04e0-0864-98b8f3e7affd/886446561912.jpg/300x300bb.jpg", entries: [{ c: "CA", peak: 54 }, { c: "UK", peak: 58 }, { c: "CH", peak: 98 }, { c: "FR", peak: 107 }] },
      { title: "Bella", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music128/v4/62/56/a9/6256a949-210c-a69d-cdc6-9328622fc068/00602567919032.rgb.jpg/300x300bb.jpg", entries: [{ c: "FR", peak: 4 }, { c: "BE", peak: 38 }, { c: "CH", peak: 57 }] },
      { title: "Piece of My Heart", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/23dec0c82a7bb91327d048b0019004bd/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }, { c: "SR", peak: 8 }, { c: "UK", peak: 61 }] },
      { title: "2 Sugar", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/a9/3f/f5/a93ff5e8-5c00-607a-4851-3aae9b356a64/196589495877.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 5 }, { c: "UK", peak: 70 }, { c: "ZA", peak: 70 }] },
      { title: "Coca Body", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/94/b6/fe/94b6fed3-960d-e756-b620-b103adec2dc0/26UMGIM77382.rgb.jpg/300x300bb.jpg", entries: [{ c: "SR", peak: 19 }, { c: "NG", peak: 22 }, { c: "NL", peak: 80 }] },
      { title: "Gimme Dat", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/78/38/13/7838132f-837b-7c2c-d4ca-a69a608f6185/25UMGIM58084.rgb.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 3 }, { c: "SR", peak: 6 }] },
      { title: "Link Up", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/c9/ca/6b/c9ca6b51-87a9-4a13-d37f-24535687023d/23UMGIM63882.rgb.jpg/300x300bb.jpg", entries: [{ c: "CA", peak: 69 }, { c: "GLB", peak: 167 }, { c: "NG", peak: 82 }] },
      { title: "Mamacita", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/d7/33/bb/d733bb70-e88f-cd73-2466-f8867f1e522b/0235.jpg/300x300bb.jpg", entries: [{ c: "UK", peak: 45 }, { c: "IE", peak: 71 }] },
      { title: "Ginger", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/70/8b/e1/708be1f6-4054-ff1a-e946-887ecfbdea81/859712433503_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 1 }, { c: "UK", peak: 67 }] },
      { title: "Kese", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/82/60/3b/82603b3c-1aad-6e37-3b81-d5451046accf/196872637434.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 1 }, { c: "UK", peak: 78 }] },
      { title: "Bad to Me", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/92/b6/d2/92b6d228-245b-8525-4801-bdb630c2be67/196589446022.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 3 }, { c: "UK", peak: 98 }] },
      // GR 77: IFPI Greece Digital Singles Chart (International), best week 43/2018, https://web.archive.org/web/20181105181711/https://www.ifpi.gr/digital_ien.html, read 22 Dec 2026.
      { title: "Checklist", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music128/v4/e3/6a/7f/e36a7feb-468a-d7d0-4431-97bc75f6455e/886447381151.jpg/300x300bb.jpg", entries: [{ c: "LT", peak: 46 }, { c: "IE", peak: 76 }, { c: "GR", peak: 77 }, { c: "SK", peak: 86 }, { c: "UK", peak: 98 }] },
      { title: "Dynamite", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/8e/dc/d6/8edcd6ad-068b-b33f-0f13-44e20e07bdbe/196873431987.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 13 }] },
      { title: "G Love", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/9e/a9/4e/9ea94e1e-4660-1d37-6296-389df09e4085/888915614945_cover.jpg/300x300bb.jpg", entries: [{ c: "UK", peak: 28 }] },
      // Energy (Stay Far Away), Skepta & Wizkid (2018): UK #59. The Nigerian 15
      // that sat on this row until 13 Dec 2026 is TurnTable's "Energy — Wizkid",
      // the S2 song (TurnTable's chart starts 5 Nov 2020): its own row below.
      { title: "Energy (Stay Far Away)", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/a3/81/bf/a381bfbd-fd5d-6649-c215-b4882a65ff49/192562702512.jpg/300x300bb.jpg", entries: [{ c: "UK", peak: 59 }] },
      { title: "I Like", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/e0/b5/1f/e0b51fd9-77ff-5696-26c7-f2a47cd7d9d0/190295392284.jpg/300x300bb.jpg", entries: [{ c: "UK", peak: 74 }] },
      { title: "System", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/1fd7b84d2d94066e9bdaddea1057e5c1/500x500-000000-80-0-0.jpg", entries: [{ c: "GLBX", peak: 179 }, { c: "NG", peak: 36 }] },
      { title: "Sundown", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/68ef927599933cc3f45fcf8af23c5ac5/500x500-000000-80-0-0.jpg", entries: [{ c: "SE", peak: 51 }] },
      { title: "Borrowed Love", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/b1/e3/27/b1e3271b-b8cb-7d80-99e5-0ddd9d6e632e/00602577303210.rgb.jpg/300x300bb.jpg", entries: [{ c: "CA", peak: 93 }] },
      { title: "MMS", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/38/34/59/383459da-ba6a-4bee-67df-7de269764383/197342707992_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Cash Flow", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/c7/96/76/c796763e-3db5-4208-27bd-b1683a74fdde/00602517933187.rgb.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "B. D'OR", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/91/12/99/91129929-cedb-efee-06c3-0bb82d682a72/075679760951.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "MONEY CONSTANT", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/5b290018c14b243dc3cd77ef4166ee0f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 3 }] },
      { title: "One Condition", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/e53dccb976a98d09db9a195ce84162f2/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 4 }] },
      { title: "Bad Girl", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/ad/12/b9/ad12b9d8-e896-5e36-6ef9-cec448a586e0/196872578911.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "Alive", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/d3/1f/29/d31f2992-e357-c555-2dd9-29badd615242/820233484725.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 14 }] },
      { title: "Oshe", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/4736c99bdff7bc1dd1e332ce815c569c/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 14 }] },
      { title: "Man on a Mission", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b75fdeb32e6f3fb0760933cda2de95c8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 30 }] },
      // Nigeria, read from TurnTable's own archive route on 17 Sep 2026 — all 306 singles issues (5 Nov 2020 → 10 Sep 2026) and 201 album issues, matched on the artiste line (75 distinct Wizkid credit strings, every one genuine); peak = the best rank or highestPosition in any issue. Seventy-three closed runs the board never had, plus Nigerian entries on seven rows it did. "Mood" is titled as BNXN's board titles the same record; "Essence (Remix)" folds into Essence.
      { title: "IDK", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/24a4bbe1d6d25c216426e42587156a04/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "Billionaires Club", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/3e2739afe89b70d123d223f12e6f5d92/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "Getting Paid", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/77fc9f281aabc0cfb5c17649afe08c8c/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "Reckless", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ee712ec0084d50159ae6564de833ce12/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 3 }] },
      { title: "Kai!", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6e7abbf5e01a1098d4c87eb7f5876232/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 3 }] },
      { title: "BIG TIME", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/0af8d1b7ecebd4fec1dbb6c048f2105f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 3 }] },
      { title: "Alaye", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a4c216574fd4d381c73a4df2f512f599/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 3 }] },
      { title: "No Stress", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ee712ec0084d50159ae6564de833ce12/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 4 }] },
      { title: "Money & Love", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/e4286ac8a38829b6cf5d225c311bccf7/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 4 }] },
      { title: "Ololufé", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/24a4bbe1d6d25c216426e42587156a04/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 4 }] },
      { title: "Iskolodo", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a4c216574fd4d381c73a4df2f512f599/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 5 }] },
      { title: "Troubled Mind", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/2538836fe7ba780c5a3a4c04aef4fac5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 5 }] },
      { title: "Abracadabra (Remix)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/291718c2c29f3636a50fcdf9a1cc29b1/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 7 }] },
      { title: "Bend", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/2538836fe7ba780c5a3a4c04aef4fac5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 7 }] },
      { title: "IDG", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/5b12d64d8d1d710d3bf0abe0b3ac0fa5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 8 }] },
      { title: "STATE OF MIND", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/75dc9da91f469baa06a74cb6966396b6/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 8 }] },
      { title: "Diamonds", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/24a4bbe1d6d25c216426e42587156a04/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 9 }] },
      { title: "EASY WITH ME", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/2e5bc56dd547bcc84a47089b865230cb/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 9 }] },
      { title: "Karamo", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/2538836fe7ba780c5a3a4c04aef4fac5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 9 }] },
      { title: "Blessed", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ee712ec0084d50159ae6564de833ce12/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 10 }] },
      { title: "Pray", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/2538836fe7ba780c5a3a4c04aef4fac5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 10 }] },
      { title: "Time", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/2538836fe7ba780c5a3a4c04aef4fac5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 11 }] },
      { title: "Mood (Wizkid ft. BNXN)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ad33274548de3455303618bb650b6d86/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 13 }] },
      { title: "PAMI", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/bd76a1b1daca04cea85edf1c9b022a27/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 12 }] },
      { title: "Longtime", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ee712ec0084d50159ae6564de833ce12/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 12 }] },
      { title: "One Love (Bob Marley: One Love)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ec91c9f741208370ed9ab6b9029e90cc/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 12 }] },
      { title: "A Million Blessings", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/2538836fe7ba780c5a3a4c04aef4fac5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 12 }] },
      { title: "Like That (bomboclatt)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/904cf12b649b141254ed4bde749910c1/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 12 }] },
      { title: "Smile", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ee712ec0084d50159ae6564de833ce12/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 13 }] },
      { title: "Après Minuit", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/2538836fe7ba780c5a3a4c04aef4fac5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 13 }] },
      { title: "Wow", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/e4286ac8a38829b6cf5d225c311bccf7/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 15 }] },
      { title: "Apala Disco (Remix)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/4e44b886a595181a9bc06efabd864b89/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 15 }] },
      { title: "Break Me Down", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/2538836fe7ba780c5a3a4c04aef4fac5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 15 }] },
      { title: "Energy", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/6f/e8/33/6fe83312-989e-c6ef-2cf0-e79f1c573f64/196871664691.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 15 }] },
      { title: "Loju", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/313938ed0142dc72cae297965232511a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 17 }] },
      { title: "Soji", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/2538836fe7ba780c5a3a4c04aef4fac5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 17 }] },
      { title: "Anoti", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ad33274548de3455303618bb650b6d86/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 18 }] },
      { title: "Many Ways", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/332d8b3586d040e4d5ef670f3987dcfc/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 18 }] },
      { title: "True Love", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ee712ec0084d50159ae6564de833ce12/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 19 }] },
      { title: "Balance", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/e4286ac8a38829b6cf5d225c311bccf7/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 19 }] },
      { title: "Bad For You", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/2538836fe7ba780c5a3a4c04aef4fac5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 19 }] },
      { title: "Situation", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/cee6b36e7828e7ac6364376ef1290141/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 19 }] },
      { title: "Ebelebe", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/afea1bda5fb6b9c56301ea949d4516bf/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 20 }] },
      { title: "Mighty Wine", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ee712ec0084d50159ae6564de833ce12/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 20 }] },
      { title: "Slow", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/2538836fe7ba780c5a3a4c04aef4fac5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 20 }] },
      { title: "Piece of Me", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ee712ec0084d50159ae6564de833ce12/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 21 }] },
      { title: "Don't Care", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/2538836fe7ba780c5a3a4c04aef4fac5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 21 }] },
      { title: "Everyday", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/e4286ac8a38829b6cf5d225c311bccf7/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 22 }] },
      { title: "Roma", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ee712ec0084d50159ae6564de833ce12/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 23 }] },
      { title: "Lose", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/2538836fe7ba780c5a3a4c04aef4fac5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 25 }] },
      { title: "Nights In The Sun", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a3e5df13a8fa9f76a2125b8c27dc164f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 25 }] },
      { title: "Sweet One", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ee712ec0084d50159ae6564de833ce12/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 27 }] },
      { title: "Flower Pads", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/e4286ac8a38829b6cf5d225c311bccf7/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 28 }] },
      { title: "Grace", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ee712ec0084d50159ae6564de833ce12/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 30 }] },
      { title: "Slip N Slide", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/e4286ac8a38829b6cf5d225c311bccf7/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 31 }] },
      { title: "LV N ATTN", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ec12de56424217200c3f75433b68e96e/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 32 }] },
      { title: "Frames (Who's Gonna Know)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/e4286ac8a38829b6cf5d225c311bccf7/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 32 }] },
      { title: "Gyrate", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ee712ec0084d50159ae6564de833ce12/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 34 }] },
      { title: "Pressure", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/e4286ac8a38829b6cf5d225c311bccf7/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 39 }] },
      { title: "ABANGANI", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/5b290018c14b243dc3cd77ef4166ee0f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 39 }] },
      { title: "Deep", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/e4286ac8a38829b6cf5d225c311bccf7/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 40 }] },
      { title: "Jam", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/09422f55197ec57417a5742ce5801f13/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 40 }] },
      { title: "Blessings", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b1ef902b943efe1e70424ecf9c65aeb7/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 42 }] },
      { title: "Plenty Loving", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/e4286ac8a38829b6cf5d225c311bccf7/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 42 }] },
      { title: "Special", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/e4286ac8a38829b6cf5d225c311bccf7/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 44 }] },
      { title: "Work Me Out", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b57f5c66223ecac8a03b90f8996c38ad/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 46 }] },
      { title: "Majo", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/1dff483c8a8f7d91a1d65e5fa702ff83/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 47 }] },
      { title: "Awolowo", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6663c76ba9421f4da00f268c4b7fb9b2/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 48 }] },
      { title: "Stay For The Night", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/26df7d9096b19210b3bccce5eca135dc/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 56 }] },
      { title: "Slow Motion", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/faef1bc1eccb096f308f3ed15e571eb1/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 61 }] },
      { title: "FIESTA", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/5b290018c14b243dc3cd77ef4166ee0f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 71 }] },
      { title: "Lighter", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/5af7edab0f073e0fe72e657ce4db9a8d/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 72 }] },
      { title: "Anxious", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/bc2fb454695d80d8c78f43478549c26f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 86 }] },
      { title: "Ojuelegba", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9be0538ebbb9c6fd3dcb74844e7e2e2a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 92 }] },
      // Feel Alright, NG 1: TurnTable's Official Nigeria Top 100, on it since the issue of 26 Nov 2026, credited to Rema & Wizkid; every issue to 10 Dec 2026 read on 18 Dec 2026 (docs/sweeps/turntable-refresh-2026-12-18.md).
      { title: "Feel Alright", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/4c0bef97144f51d9a3e1a188deadb4e8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      // Albums, same read: TurnTable Official Top 100 Albums. S2 – EP entered at No. 1 on the 28 Dec 2023 issue — a tenth Nigerian No. 1 for the board.
      { title: "S2 – EP", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/24a4bbe1d6d25c216426e42587156a04/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "SoundMan, Vol. 1", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/b6c9342dc0ab40a9e837ebb16a8b24dd/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 82 }] },
      { title: "Superstar", kind: "Albums", cover: "https://i.scdn.co/image/ab67616d0000b273475dd4740dc71dbd4a7101e5", entries: [{ c: "NG", peak: 81 }] },
      { title: "Morayo", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/2538836fe7ba780c5a3a4c04aef4fac5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }, { c: "UK", peak: 14 }, { c: "CH", peak: 35 }, { c: "CA", peak: 48 }, { c: "IE", peak: 50 }, { c: "FR", peak: 84 }, { c: "NL", peak: 87 }, { c: "US", peak: 98 }, { c: "BE", peak: 148 }, { c: "PT", peak: 181 }] },
      { title: "Made in Lagos", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/ee712ec0084d50159ae6564de833ce12/500x500-000000-80-0-0.jpg", entries: [{ c: "UK", peak: 15 }, { c: "NG", peak: 17 }, { c: "US", peak: 28 }, { c: "NL", peak: 33 }, { c: "IE", peak: 42 }, { c: "CA", peak: 45 }, { c: "FR", peak: 60 }, { c: "BE", peak: 69 }, { c: "CH", peak: 73 }] },
      { title: "More Love, Less Ego", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/e4286ac8a38829b6cf5d225c311bccf7/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }, { c: "UK", peak: 16 }, { c: "NL", peak: 30 }, { c: "CA", peak: 45 }, { c: "CH", peak: 54 }, { c: "US", peak: 59 }, { c: "BE", peak: 91 }, { c: "IE", peak: 100 }, { c: "FR", peak: 135 }] },
      { title: "Sounds from the Other Side", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/a8dc47ce1fd807b1814e8171a91c1fc9/500x500-000000-80-0-0.jpg", entries: [{ c: "CA", peak: 58 }, { c: "NG", peak: 76 }, { c: "UK", peak: 91 }, { c: "NL", peak: 99 }, { c: "US", peak: 107 }, { c: "FR", peak: 140 }, { c: "BE", peak: 152 }] },
      { title: "REAL, Vol. 1 – EP", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/a4c216574fd4d381c73a4df2f512f599/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Ayo", kind: "Albums", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/42/df/1a/42df1a9b-dd10-9e40-4513-420ac0cc1e1e/0.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 54 }] },
    ],
  },
  {
    slug: "davido",
    name: "Davido",
    fullName: "David Adedeji Adeleke",
    country: "Nigeria",
    flag: "🇳🇬",
    hook: "Ninety-two certifications across nine countries, and sixteen Nigerian No. 1s — second only to Asake at home.",
    spotifyId: "0Y3agQaa6g2r0YmHPOO9rh",
    wikipedia: "https://en.wikipedia.org/wiki/Davido",
    image: "https://i.scdn.co/image/ab6761610000e5eb2bf250c3e92f9e7542efd95c",
    verifiedOn: AFROBEATS_VERIFIED_ON_28,
    swept: true,
    chartPublished: { entries: 151, territories: 13, no1s: 17 },
    releases: [
      { title: "A Good Time", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/b9fd1fc1b331838b6b0ba9b2eacbf31e/500x500-000000-80-0-0.jpg", certs: [{ c: "ZA", level: "Platinum", x: 2 }, { c: "UK", level: "Silver" }] },
      { title: "Timeless", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/58fc25c84a0a2596d4ba450e836785ca/500x500-000000-80-0-0.jpg", certs: [{ c: "UK", level: "Silver" }] },
      // BPI, read by the owner on the register 2 Oct 2026: "DAVIDO FT MUSA KEYS | UNAVAILABLE |
      // Single | COLUMBIA | Gold | Latest Certification 02.10.2026" — up from Silver (see ON_17).
      { title: "Unavailable", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/89d5885fe38a406504224ed98c1ab605/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 3 }, { c: "CH", level: "Platinum", x: 2 }, { c: "CA", level: "Platinum" }, { c: "US", level: "Gold" }, { c: "FR", level: "Gold" }, { c: "NZ", level: "Gold" }, { c: "UK", level: "Gold" }] },
      { title: "Fall", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/6f5e2eeac47abb6bf1bcc293125e0016/500x500-000000-80-0-0.jpg", certs: [{ c: "US", level: "Platinum" }, { c: "CA", level: "Platinum" }, { c: "FR", level: "Gold" }, { c: "NZ", level: "Gold" }, { c: "UK", level: "Silver" }] },
      { title: "If", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/7de07d81ce22dcf5be4caa2b2b9faace/500x500-000000-80-0-0.jpg", certs: [{ c: "CA", level: "Platinum" }, { c: "US", level: "Gold" }, { c: "UK", level: "Silver" }] },
      { title: "Blow My Mind", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/9b38babe761ad3914bfd843b8c199555/500x500-000000-80-0-0.jpg", certs: [{ c: "ZA", level: "Platinum", x: 3 } /* RiSA files it as RISA-MULTI-PLATINUM; rendered 3× under the Essence rule (10 Sep 2026) */, { c: "US", level: "Gold" }, { c: "CA", level: "Gold" }] },
      { title: "Risky / Risk", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/da0c3e984d1fa2b9c54158ee1a02fbd1/500x500-000000-80-0-0.jpg", certs: [{ c: "ZA", level: "Platinum", x: 3 } /* RiSA files it as RISA-MULTI-PLATINUM; rendered 3× under the Essence rule (10 Sep 2026) */, { c: "CA", level: "Gold" }, { c: "NG", level: "Gold" }] },
      { title: "Feel", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/89d5885fe38a406504224ed98c1ab605/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 4 }, { c: "CA", level: "Gold" }] },
      { title: "Jowo", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/95ecb7f95449cc2d447857e552353218/500x500-000000-80-0-0.jpg", certs: [{ c: "ZA", level: "Platinum", x: 2 }, { c: "NG", level: "Platinum" }] },
      // 14 Nov 2026 — NG 4× → 5× Platinum: TurnTable's own article 2242 (23 Aug 2026,
      // https://turntablecharts.com/news/2242) gives "With You" (with Omah Lay) 80
      // million streams and a 5× Platinum certification. The register's row still
      // reads "With You (Davido) | Davido ft. Omah Lay | Platinum_4" (live position
      // 25, unchanged since Feb 2026). The same record is Omah Lay's. Paul's
      // ruling, 14 Nov 2026: TurnTable's own articles count as the body's
      // announcement (docs/sweeps/targeted-sweep-2026-11-14.md).
      { title: "With You", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/08304eb172098540c635de98530d4929/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 5, source: "announcement", announced: { via: "its own news site", on: "2026-08-23" } }] },
      { title: "Funds", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/28cbbe0064bd5b7494523e75b6ebeb95/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 3 }] },
      { title: "Kante", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/89d5885fe38a406504224ed98c1ab605/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 3 }] },
      { title: "No Competition", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/89d5885fe38a406504224ed98c1ab605/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "Away", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/89d5885fe38a406504224ed98c1ab605/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "Assurance", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/a880bf2aaa27d39c446bd9b19effd22e/500x500-000000-80-0-0.jpg", certs: [{ c: "ZA", level: "Platinum" }] },
      { title: "D&G", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/b9fd1fc1b331838b6b0ba9b2eacbf31e/500x500-000000-80-0-0.jpg", certs: [{ c: "ZA", level: "Platinum" }] },
      { title: "Awuke", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/a087ecbb3b04710409cd98ae120c6550/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Over Dem", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/89d5885fe38a406504224ed98c1ab605/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "The Best", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/95ecb7f95449cc2d447857e552353218/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Champion Sound", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/594be4990d2be6af325a4a0825960a9a/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Holy Ground", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/95ecb7f95449cc2d447857e552353218/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Na Money", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/89d5885fe38a406504224ed98c1ab605/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "For the Road", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/89d5885fe38a406504224ed98c1ab605/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Stand Strong", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/b19dde3eb91732404d09c18e8bb07d13/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Be There Still", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/08304eb172098540c635de98530d4929/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      // 14 Nov 2026 — NG Gold → Platinum, moved up from the Gold rows below.
      // TurnTable's own articles disagree: 2242 (23 Aug 2026,
      // https://turntablecharts.com/news/2242) gives "FEM" 30.4 million streams,
      // certified Platinum; 2186 (25 Jun 2026, https://turntablecharts.com/news/2186)
      // gives it 30.3 million on-demand streams and a 2× Platinum certification.
      // The cautious reading stands: Platinum, dated by 2242. The register's row,
      // "Fem | Davido | Gold", sits at position 555 of the 21 Feb 2026 list, past the
      // live page's 500-row cap. Paul's ruling, 14 Nov 2026: TurnTable's own
      // articles count as the body's announcement
      // (docs/sweeps/targeted-sweep-2026-11-14.md).
      { title: "Fem", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/a82c3814060993eae5776d87f7fd1b0f/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", source: "announcement", announced: { via: "its own news site", on: "2026-08-23" } }] },
      { title: "E Pain Me", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/89d5885fe38a406504224ed98c1ab605/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "10 Kilo", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/08304eb172098540c635de98530d4929/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Godfather", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/89d5885fe38a406504224ed98c1ab605/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "In the Garden (ft. Morravey)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/89d5885fe38a406504224ed98c1ab605/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "La La (ft. CKay)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/798485d74c5c9cd451070cd502092ea6/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Anything", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/08304eb172098540c635de98530d4929/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      // 14 Nov 2026 — NG Silver, new: TurnTable's own article 2241 (23 Aug 2026,
      // https://turntablecharts.com/news/2241) has "B4 B4" debuting at No. 1 with
      // 6.12 million first-week streams, earning a Silver certification. Not in the
      // register (its live page serves no Silver, and no readable state lists the
      // record). The credit is article 2224's (11 Aug 2026): Davido's "B4 B4" with
      // Mayorkun & FOLA, a track of his album Oriadé, so a lead single by Rule C.
      // Titled and sleeved as his chart row. Paul's ruling, 14 Nov 2026:
      // TurnTable's own articles count as the body's announcement
      // (docs/sweeps/targeted-sweep-2026-11-14.md).
      { title: "B4 B4", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/c1eb4ca22f60cab34fec32e24d805b0f/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver", source: "announcement", announced: { via: "its own news site", on: "2026-08-23" } }] },
      { title: "Bop (ft. Dexta Daps)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/185788b45fcee7cf8ce90104d12f90b5/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Dodo", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/ad799330e6b536a01e1c30f5d2d98971/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Fade (ft. Bella Shmurda)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/95ecb7f95449cc2d447857e552353218/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Holy Water (ft. Victony & Musa Keys)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/08304eb172098540c635de98530d4929/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "LCND", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/f46fc5a9e5b5ef541ebd55db2e9c3e4a/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Offa Me (ft. Victoria Monét)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/08304eb172098540c635de98530d4929/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Picasso (ft. Logos Olori)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/89d5885fe38a406504224ed98c1ab605/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Precision", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/89d5885fe38a406504224ed98c1ab605/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Shopping Spree (ft. Chris Brown & Young Thug)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/95ecb7f95449cc2d447857e552353218/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "So Crazy (ft. Lil Baby)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/95ecb7f95449cc2d447857e552353218/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Something Fishy", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/95ecb7f95449cc2d447857e552353218/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "U (Juju) (ft. Skepta)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/89d5885fe38a406504224ed98c1ab605/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Sensational", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/e8b1b523f139f23bac60bc70528f386a/500x500-000000-80-0-0.jpg", certs: [{ c: "NZ", level: "Gold" }, { c: "UK", level: "Silver" }, { c: "NG", level: "Silver" }] },
      { title: "Twe Twe", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/f0a8912bba25b958294948c435c99a8a/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 5 }] },
      { title: "Ogechi", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/d1cb8dda2d94d5ce2aa912b162eedfe0/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 4 }] },
      { title: "Eva Longoria", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/7e1e2f156ee027d200a2424fd3dbf776/500x500-000000-80-0-0.jpg", certs: [{ c: "ES", level: "Platinum", x: 2 }] },
      { title: "Electricity", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/dd374a6d185e39c6c4f847704afc827e/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "High", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/05ba3ed47b0af042f38e49cb3789ec7c/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "Baddest Boy", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/0c0d1ba509c2a896097f11edcc957edf/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "Shakabulizzy", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/acd552a8f2ba4e9f448a876eacb65d4d/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "For You", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/ed05b8ce0b7f23d98282ed515664c286/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Dada", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/6f3cbf0c6e006c8e49ff6cf036d85c87/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Hmmm", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/d40b73f50ac9badee18d53685c838aba/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Ke Star (Remix)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/5a54ff0e04934271e7acec9af3dd55d8/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Yebo Lapho", kind: "Lead singles", cover: "https://i.scdn.co/image/ab67616d0000b27362b7a257155d4e37127fa701", certs: [{ c: "ZA", level: "Platinum" }] },
      { title: "Gang", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/41fc3e7a3430f3a5e1c1780b57c3147f/500x500-000000-80-0-0.jpg", certs: [{ c: "FR", level: "Gold" }] },
      { title: "Galorizzy (Ecool, Davido, Mavo & Morravey ft. Scotts Maphuma & Iphxne DJ)", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/434231b43c8376a6a54dadff7316cc36/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Grooving (ODUMODUBLVCK, Davido & Seun Kuti)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/0af8d1b7ecebd4fec1dbb6c048f2105f/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Like (Iyanya ft. Davido & Kizz Daniel)", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/2e/ab/c3/2eabc3ee-2870-6ff3-b39d-65ee6f1b1f74/190296200144.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Money (Zlatan ft. Davido)", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/f149b5967161d9f1b44aa62145a2efe1/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Nakupenda (TxC, Davido, Scotts Maphuma & Shoday ft. Al Xapo & Zlatan)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/86051e2caa464c95b96cef12d3ae570a/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2, source: "announcement", announced: { via: "its own news site", on: "2026-11-23" } }] },
      { title: "Somebody Baby (Peruzzi ft. Davido)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/aca3c337c528c1f3c6d7eee96b29d339/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Activate (Stonebwoy & Davido)", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/1d5dfc880396e953e316456a394d7353/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "All (Rexxie ft. Davido)", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/798485d74c5c9cd451070cd502092ea6/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Cho Cho (Zlatan ft. Mayorkun & Davido)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/a660b5ee0e40f869a94208274a7602a1/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Drift (Remix) (Teejay & Davido)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/dcdf829927c65c7f7025440ea10503d6/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Maserati (Remix) (Olakira ft. Davido)", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/1713aad5a0a697ac1db7ce7b8a167c27/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Watawi (CKay ft. Davido, Focalistic & Abidoza)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/d35686d80a19646ea2d5c3584eb1e33f/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
    ],
    charts: [
      { title: "With You", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/08304eb172098540c635de98530d4929/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }, { c: "SR", peak: 7 }, { c: "UK", peak: 85 }] },
      { title: "FEM", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/fa0e3368a8a8e80b32fe88a276b9e759/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Holy Ground", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/95ecb7f95449cc2d447857e552353218/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "The Best", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/95ecb7f95449cc2d447857e552353218/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "For You", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ed05b8ce0b7f23d98282ed515664c286/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Baddest Boy", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/0c0d1ba509c2a896097f11edcc957edf/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "No Competition", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/89d5885fe38a406504224ed98c1ab605/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Twe Twe", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/f0a8912bba25b958294948c435c99a8a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Ogechi", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/d1cb8dda2d94d5ce2aa912b162eedfe0/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Awuke", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a087ecbb3b04710409cd98ae120c6550/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Funds", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/28cbbe0064bd5b7494523e75b6ebeb95/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "I Know Who I Be", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9eb91a56d2af511c4024d6eb0ee97f60/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "B4 B4", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c1eb4ca22f60cab34fec32e24d805b0f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Hayya Hayya", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/75c22492ee6fd139fd5230fea70134e1/500x500-000000-80-0-0.jpg", entries: [{ c: "SR", peak: 1 }, { c: "AR", peak: 47 }, { c: "NG", peak: 36 }] },
      { title: "Unavailable", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/89d5885fe38a406504224ed98c1ab605/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }, { c: "SR", peak: 4 }, { c: "CH", peak: 48 }, { c: "UK", peak: 52 }, { c: "NL", peak: 57 }, { c: "FR", peak: 134 }] },
      { title: "Over Dem", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/89d5885fe38a406504224ed98c1ab605/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "Feel", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/89d5885fe38a406504224ed98c1ab605/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 3 }, { c: "UK", peak: 96 }] },
      { title: "Nakupenda", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/86051e2caa464c95b96cef12d3ae570a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 3 }] },
      { title: "Gimme Dat Ting", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c1eb4ca22f60cab34fec32e24d805b0f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 5 }] },
      { title: "If It's Okay", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/d18376c3bedbdcd7323453974cb46d03/500x500-000000-80-0-0.jpg", entries: [{ c: "SR", peak: 6 }, { c: "NG", peak: 51 }] },
      { title: "Already Falling", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c1eb4ca22f60cab34fec32e24d805b0f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 4 }] },
      { title: "Eva Longoria", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/7e1e2f156ee027d200a2424fd3dbf776/500x500-000000-80-0-0.jpg", entries: [{ c: "ES", peak: 10 }] },
      { title: "In the Garden", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/89d5885fe38a406504224ed98c1ab605/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 10 }] },
      // SR 4: Nationale Top 40 (Suriname), 7 to 14 December 2023, https://nationaletop40.sr/top40-7-dec-t-m-14-dec-2023/, read 22 Dec 2026.
      { title: "Sensational", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/e8b1b523f139f23bac60bc70528f386a/500x500-000000-80-0-0.jpg", entries: [{ c: "SR", peak: 4 }, { c: "NG", peak: 12 }, { c: "UK", peak: 45 }, { c: "US", peak: 71 }] },
      { title: "Tell Everybody", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c1eb4ca22f60cab34fec32e24d805b0f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 16 }] },
      { title: "Alaska", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/95244a84767b46a0b4f0c8961cb69690/500x500-000000-80-0-0.jpg", entries: [{ c: "IT", peak: 17 }] },
      { title: "On the Road", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c1eb4ca22f60cab34fec32e24d805b0f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 19 }] },
      { title: "Amazing Grace", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c1eb4ca22f60cab34fec32e24d805b0f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 20 }] },
      { title: "Money", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/fbd27ba3a7f60e17a3a1f8b628ac3888/500x500-000000-80-0-0.jpg", entries: [{ c: "BE", peak: 22 }] },
      { title: "Money (Zlatan ft. Davido)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/f149b5967161d9f1b44aa62145a2efe1/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 27 }] },
      { title: "Yaya", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c1eb4ca22f60cab34fec32e24d805b0f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 23 }] },
      { title: "My Light", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c1eb4ca22f60cab34fec32e24d805b0f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 24 }] },
      { title: "Constantly", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c1eb4ca22f60cab34fec32e24d805b0f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 25 }] },
      { title: "Julie", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c1eb4ca22f60cab34fec32e24d805b0f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 28 }] },
      { title: "Guide", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c1eb4ca22f60cab34fec32e24d805b0f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 30 }] },
      { title: "Gang", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/41fc3e7a3430f3a5e1c1780b57c3147f/500x500-000000-80-0-0.jpg", entries: [{ c: "FR", peak: 35 }] },
      { title: "Zanzibar", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c1eb4ca22f60cab34fec32e24d805b0f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 35 }] },
      { title: "Who's True", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/cf18ec9d4ecd208695b09605a2fe5a10/500x500-000000-80-0-0.jpg", entries: [{ c: "UK", peak: 50 }] },
      { title: "More Pretty Girls", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/14fd76b71af1029c272d6c0cbc520b4c/500x500-000000-80-0-0.jpg", entries: [{ c: "NL", peak: 78 }] },
      // Nigeria, read from TurnTable's own archive route on 17 Sep 2026 — all 306 issues, 5 Nov 2020 → 10 Sep 2026 (TurnTable Top 50 to 30 Jun 2022, Top 100 since), matched on artiste AND title; peak = the best rank or highestPosition in ANY issue, because the register resets highestPosition on the 7 Jul 2022 relaunch and on every re-entry. Fifty closed runs the board never had, plus Nigerian entries on Money, Hayya Hayya and If It's Okay. "Holy Water" is ft. Victony & Musa Keys — the row Victony's board already carries.
      { title: "Somebody Baby (Peruzzi ft. Davido)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/aca3c337c528c1f3c6d7eee96b29d339/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "High (Adekunle Gold ft. Davido)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/05ba3ed47b0af042f38e49cb3789ec7c/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "Jowo", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/95ecb7f95449cc2d447857e552353218/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 3 }] },
      { title: "Stand Strong (ft. Sunday Service Choir)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b19dde3eb91732404d09c18e8bb07d13/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 6 }] },
      { title: "So Crazy (ft. Lil Baby)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/95ecb7f95449cc2d447857e552353218/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 7 }] },
      { title: "Dada (Remix) (Young Jonn ft. Davido)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6f3cbf0c6e006c8e49ff6cf036d85c87/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 7 }] },
      { title: "Shopping Spree (ft. Chris Brown & Young Thug)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/95ecb7f95449cc2d447857e552353218/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 8 }] },
      { title: "Champion Sound (Davido & Focalistic)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/594be4990d2be6af325a4a0825960a9a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 8 }] },
      { title: "Something Fishy", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/95ecb7f95449cc2d447857e552353218/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 9 }] },
      { title: "La La (ft. CKay)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/95ecb7f95449cc2d447857e552353218/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 10 }] },
      { title: "Watawi (CKay ft. Davido, Focalistic & Abidoza)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/d35686d80a19646ea2d5c3584eb1e33f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 10 }] },
      { title: "All (Rexxie ft. Davido)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a437c8111ad1dd9b40fbb09a6ff3cf71/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 11 }] },
      { title: "Heaven", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/95ecb7f95449cc2d447857e552353218/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 12 }] },
      { title: "Cho Cho (Zlatan ft. Mayorkun & Davido)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a660b5ee0e40f869a94208274a7602a1/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 12 }] },
      { title: "Maserati (Remix) (Olakira ft. Davido)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/1713aad5a0a697ac1db7ce7b8a167c27/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 17 }] },
      { title: "Ke Star (Remix) (Focalistic & Davido ft. Vigro Deep)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/5a54ff0e04934271e7acec9af3dd55d8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 15 }] },
      { title: "Tanana (ft. Tiwa Savage)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/95ecb7f95449cc2d447857e552353218/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 16 }] },
      { title: "Very Special", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/95ecb7f95449cc2d447857e552353218/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 18 }] },
      { title: "Fade (ft. Bella Shmurda)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/95ecb7f95449cc2d447857e552353218/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 19 }] },
      { title: "Holy Water", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/08304eb172098540c635de98530d4929/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 19 }] },
      { title: "Sunlight", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/95ecb7f95449cc2d447857e552353218/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 21 }] },
      { title: "Showing Off Her Body (DaBaby & Davido)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/4240b46892e848a0712fd8c186fa5e16/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 21 }] },
      { title: "Bop (ft. Dexta Daps)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/89d5885fe38a406504224ed98c1ab605/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 21 }] },
      { title: "Mebe (ft. Mugeez)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/95ecb7f95449cc2d447857e552353218/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 23 }] },
      { title: "Precision", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/89d5885fe38a406504224ed98c1ab605/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 23 }] },
      { title: "U (Juju) (ft. Skepta)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/89d5885fe38a406504224ed98c1ab605/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 24 }] },
      { title: "CFMF", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/08304eb172098540c635de98530d4929/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 24 }] },
      { title: "Picasso (ft. Logos Olori)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/89d5885fe38a406504224ed98c1ab605/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 26 }] },
      { title: "Birthday Cake (ft. Nas & Hit-Boy)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/95ecb7f95449cc2d447857e552353218/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 27 }] },
      { title: "Pepe (L.A.X ft. Davido)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/3a22acc64757b503b58be046d140d5c8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 27 }] },
      { title: "LCND", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/89d5885fe38a406504224ed98c1ab605/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 27 }] },
      { title: "I Got a Friend (ft. Mayorkun & Sho Majodzi)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/95ecb7f95449cc2d447857e552353218/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 28 }] },
      { title: "Activate (Stonebwoy ft. Davido)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/1d5dfc880396e953e316456a394d7353/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 28 }] },
      { title: "R&B (ft. Shenseea & 450)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/08304eb172098540c635de98530d4929/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 28 }] },
      { title: "Titanium (ft. Chris Brown)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/08304eb172098540c635de98530d4929/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 30 }] },
      { title: "Hip Hop Messiah (Zlatan ft. Davido)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/1703840ac7d78835bcd229f68c6a56cd/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 31 }] },
      { title: "On My Way (ft. Sauti Sol)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/95ecb7f95449cc2d447857e552353218/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 32 }] },
      { title: "Don't Know", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/08304eb172098540c635de98530d4929/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 33 }] },
      { title: "Betty Butter (Mayorkun ft. Davido)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c8175ee2f251a137466715a09d8399a8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 34 }] },
      { title: "Mandeman (Remix) (Small Doctor ft. Davido)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a460ecde55365c1701ec2b8a6d9d7787/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 37 }] },
      { title: "Five By Alhanislam", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/08304eb172098540c635de98530d4929/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 37 }] },
      { title: "Nuttin Dey", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/08304eb172098540c635de98530d4929/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 38 }] },
      { title: "Lately", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/08304eb172098540c635de98530d4929/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 40 }] },
      { title: "This Your Body (Skales ft. Davido)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c8d205910c1b8645f06892a138f05806/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 43 }] },
      { title: "Drift (Remix) (Teejay & Davido)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/dcdf829927c65c7f7025440ea10503d6/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 46 }] },
      { title: "Lover Boy (ft. Tayc & Dadju)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/08304eb172098540c635de98530d4929/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 49 }] },
      { title: "Tek (ft. Becky G)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/08304eb172098540c635de98530d4929/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 50 }] },
      { title: "Bad Habits (King Promise & Davido)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/f24feeb3169dac38674a0b9e8760c0ff/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 73 }] },
      { title: "Bum Bum (PaBrymo ft. Davido)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/40df9e584ee9772e237099eb66366cd1/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 85 }] },
      { title: "Easy On Me (Logos Olori & Davido)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/51bb564f56c44c0e9f848946f8ff41d7/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 86 }] },
      { title: "Timeless", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/58fc25c84a0a2596d4ba450e836785ca/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }, { c: "UK", peak: 10 }, { c: "CA", peak: 32 }, { c: "US", peak: 37 }, { c: "IE", peak: 40 }, { c: "NL", peak: 76 }] },
      { title: "5ive", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/08304eb172098540c635de98530d4929/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }, { c: "UK", peak: 7 }, { c: "CH", peak: 83 }, { c: "FR", peak: 173 }] },
      { title: "A Better Time", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/95ecb7f95449cc2d447857e552353218/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 29 }, { c: "IE", peak: 78 }, { c: "UK", peak: 88 }, { c: "US", peak: 170 }] },
      { title: "Oriade", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/c1eb4ca22f60cab34fec32e24d805b0f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }, { c: "UK", peak: 98 }] },
      { title: "A Good Time", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/b9fd1fc1b331838b6b0ba9b2eacbf31e/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 36 }] },
          // TurnTable Top 100 peaks recovered from the register's own archived
      // captures, 27 Aug 2026. Each is the register's `highestPosition`, taken
      // from a week where it differs from that week's `rank` — in a week-one
      // payload the two are equal by construction, which is a debut and not a
      // peak. Eleven candidate rows were rejected on exactly that test.
      { title: "Kante", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/89d5885fe38a406504224ed98c1ab605/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 7 }] },
      { title: "Galorizzy (Ecool, Davido, Mavo & Morravey ft. Scotts Maphuma & Iphxne DJ)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/434231b43c8376a6a54dadff7316cc36/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 6 }] },
      { title: "Be There Still", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/08304eb172098540c635de98530d4929/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "Electricity", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/dd374a6d185e39c6c4f847704afc827e/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 3 }] },
      { title: "Offa Me (ft. Victoria Monét)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/08304eb172098540c635de98530d4929/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 3 }] },
      { title: "Shakabulizzy (Remix)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/acd552a8f2ba4e9f448a876eacb65d4d/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 3 }] },
      { title: "Anything", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/08304eb172098540c635de98530d4929/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 6 }] },
      { title: "Grooving (ODUMODUBLVCK, Davido & Seun Kuti)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/0af8d1b7ecebd4fec1dbb6c048f2105f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 6 }] },
      { title: "Only God Can Save Me (Adekunle Gold & Davido)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9dc2387618201c87ade90d29b6749fe6/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 7 }] },
      { title: "Away", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/89d5885fe38a406504224ed98c1ab605/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 8 }] },
      { title: "Na Money", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/89d5885fe38a406504224ed98c1ab605/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 9 }] },
      { title: "10 Kilo", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/08304eb172098540c635de98530d4929/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 11 }] },
      { title: "Hmmm", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/d40b73f50ac9badee18d53685c838aba/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 14 }] },
      { title: "Like (Iyanya ft. Davido & Kizz Daniel)", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/2e/ab/c3/2eabc3ee-2870-6ff3-b39d-65ee6f1b1f74/190296200144.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 15 }] },
      { title: "E Pain Me", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/89d5885fe38a406504224ed98c1ab605/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 16 }] },
      { title: "Godfather", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/89d5885fe38a406504224ed98c1ab605/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 17 }] },
      { title: "Joy (Angelique Kidjo & Davido)", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ac/28/ec/ac28ecf8-2ea8-bc2f-85e1-72abe488770b/5026854794860.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 17 }] },
      { title: "For the Road", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/89d5885fe38a406504224ed98c1ab605/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 19 }] },
      { title: "Yebo Lapho", kind: "Singles", cover: "https://i.scdn.co/image/ab67616d0000b27362b7a257155d4e37127fa701", entries: [{ c: "NG", peak: 21 }] },
      { title: "Right Now (Darkoo, Davido & Rvssian)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/f523c474c38a8f2e153b2c81d390ca1f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 23 }] },
      { title: "wap (Minz & Davido)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c44739fab3e3aa3cabf966240121a508/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 32 }] },
      { title: "Nobody Has to Know (Chris Brown ft. Davido)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/82e2e44b14cea994bedf4e6e56b2e4e2/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 55 }] },
      // Re-read at TurnTable's own archive on 17 Sep 2026: every one of these runs has closed (Magician peaked at 28 between Nov 2023 and Jan 2024, Wallah Wallah at 82), so the open-run notes came off.
      { title: "Blessings on Blessings (Mayorkun ft. Davido)", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/30/19/e5/3019e554-4b90-4e17-e9b5-eb3cbe8f8470/196872962963.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 22 }] },
      { title: "Magician (Morravey & Davido)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/873875519db3872128dde438bde322b1/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 28 }] },
      { title: "Sober (Yung Alpha & Davido)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/f46ca9a6ec6f7f9593949fa9a8afd4a6/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 83 }] },
      { title: "Wallah Wallah (Badshah & Davido)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/e58c5871c2ec0d0d867610877614453d/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 82 }] },
      { title: "Dodo", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ad799330e6b536a01e1c30f5d2d98971/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 93 }] },
      // 2am in toronto, NG 7: TurnTable's Official Nigeria Top 100, on it since the issue of 15 Oct 2026, credited to FOLA & Davido; every issue to 10 Dec 2026 read on 18 Dec 2026 (docs/sweeps/turntable-refresh-2026-12-18.md).
      { title: "2am in toronto", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/3772d04a24caee42fd8a775d36258848/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 7 }] },
      // Spend Dat (International Remix), NG 86: TurnTable's Official Nigeria Top 100, on it since the issue of 29 Oct 2026, credited to Yung Miami, Shenseea & Vybz Kartel ft. Davido; every issue to 10 Dec 2026 read on 18 Dec 2026 (docs/sweeps/turntable-refresh-2026-12-18.md).
      { title: "Spend Dat (International Remix)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/eeedaecd7be328ebce48a16701042891/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 86 }] },
      // Hope In You, NG 42: TurnTable's Official Nigeria Top 100, on it since the issue of 12 Nov 2026, credited to Kirk Franklin & Davido; every issue to 10 Dec 2026 read on 18 Dec 2026 (docs/sweeps/turntable-refresh-2026-12-18.md).
      { title: "Hope In You", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/5fe158cfee002ea68dd734127252fada/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 42 }] },
      // PARTY, NG 61: TurnTable's Official Nigeria Top 100, on it since the issue of 10 Dec 2026, credited to Didi B & Davido; every issue to 10 Dec 2026 read on 18 Dec 2026 (docs/sweeps/turntable-refresh-2026-12-18.md).
      { title: "PARTY", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/4285de11c037b6bce20faa82338358ed/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 61 }] },
],
  },
  {
    slug: "rema",
    name: "Rema",
    fullName: "Divine Ikubor",
    country: "Nigeria",
    flag: "🇳🇬",
    hook: "“Calm Down” is certified in twenty-two countries — a French Diamond, 9× Platinum in Portugal.",
    spotifyId: "46pWGuE3dSwY3bMMXGBvVS",
    wikipedia: "https://en.wikipedia.org/wiki/Rema_(musician)",
    image: "https://i.scdn.co/image/ab6761610000e5ebe3b85a0f16eaab80965c6ef3",
    verifiedOn: AFROBEATS_VERIFIED_ON_43,
    swept: true,
    // 160 → 161 on 7 Oct 2026: "Best" (Tiakola, Rema) FR 30, SNEP week 40.
    // France was already his, and it is not a No. 1, so only entries moves.
    chartPublished: { entries: 169, territories: 56, no1s: 19 },
    releases: [
      { title: "Rave & Roses", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/1d4942d3e1817e9b723eceb6dae28636/500x500-000000-80-0-0.jpg", certs: [{ c: "CA", level: "Platinum" }, { c: "CH", level: "Platinum" }, { c: "FR", level: "Platinum" }, { c: "PL", level: "Platinum" }, { c: "UK", level: "Silver" }] },
      { title: "Rave & Roses Ultra", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/1d4942d3e1817e9b723eceb6dae28636/500x500-000000-80-0-0.jpg", certs: [{ c: "BR", level: "Platinum", x: 2 }, { c: "US", level: "Gold" }] },
      // NZ 4× → 5× Platinum, 18 Nov 2026 — RMNZ's own register, RadioScope's
      // single certification search (TablePress table 2052): "Rema | Calm Down |
      // Plat x5 | 2026-10-29", the newest of the record's rows (Plat x4
      // 2025-02-27 and Plat x3 2024-03-07 before it; the solo and "Rema And
      // Selena Gomez" rows are one plaque). Found in the read for "Dai Dai"'s
      // Gold and applied on Paul's go of 18 Nov 2026
      // (docs/sweeps/targeted-sweep-2026-11-18.md). An upgrade: the count holds,
      // and RMNZ's single Platinum adds 30,000 units on /compare.
      // DK Platinum → 2× Platinum, 25 Nov 2026 — IFPI Danmark's own register
      // (ifpi.dk/certificeringer-0), its 19.11.2026 batch: "Rema | Calm Down |
      // Universal Music | Track | 2xPlatin". The earlier steps are Guld
      // 28.02.2023 and Platin 08.08.2023. Read and applied on Paul's word of 25
      // Nov 2026 (docs/sweeps/targeted-sweep-2026-11-25.md). An upgrade: the
      // count holds, and IFPI Danmark's track Platinum adds 90,000 units on
      // /compare.
      { title: "Calm Down", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/ee/f1/dc/eef1dc82-f516-fd0f-581c-3f952a0e2243/22UMGIM92113.rgb.jpg/300x300bb.jpg", certs: [{ c: "FR", level: "Diamond" }, { c: "CA", level: "Diamond" }, { c: "BR", level: "Diamond" }, { c: "PL", level: "Diamond" }, { c: "PT", level: "Platinum", x: 9 }, { c: "AU", level: "Platinum", x: 8 }, { c: "US", level: "Platinum", x: 5 }, { c: "CH", level: "Platinum", x: 4 }, { c: "ES", level: "Platinum", x: 4 }, { c: "NZ", level: "Platinum", x: 5 }, { c: "IT", level: "Platinum", x: 3 }, { c: "UK", level: "Platinum", x: 3 }, { c: "BE", level: "Platinum", x: 2 }, { c: "NG", level: "Platinum", x: 2 }, { c: "DE", level: "Platinum" }, { c: "DK", level: "Platinum", x: 2 }, { c: "GR", level: "Platinum" }, { c: "NO", level: "Platinum" }, { c: "SK", level: "Platinum" }, { c: "AT", level: "Gold" }, { c: "NL", level: "Gold" }, { c: "CZ", level: "Gold" }] },
      // PT Gold — AFP/Audiogest's emailed reply to a fan's enquiry, relayed by
      // Paul on 23 Nov 2026: "The following certifications have been awarded to
      // Rema: ... "Soundgasm" – Gold (June 20, 2021)". The date as printed, not
      // taken as the day of the award: the same reply dates "Calm Down"'s 9×
      // Platinum February 10, 2022 (AFP's weekly charts carry the 9× from week
      // 24 of 2025) and "Secondhand"'s Gold January 30, 2026 (AFP's own card put
      // it in July 2026's Gold batch). The body's own written answer, not a
      // register row (Portugal keeps none) and not a published post; counted on
      // Paul's ruling of 21 Nov 2026 that Audiogest's written answers confirm
      // (AFROBEATS_VERIFIED_ON_33; docs/sweeps/targeted-sweep-2026-11-23.md). A
      // new plaque; Portugal was his already. Priced at AFP's current single
      // Gold, 12,000 units.
      { title: "Soundgasm", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/813c9474be279f125aba17ccd6e2cea0/500x500-000000-80-0-0.jpg", certs: [{ c: "FR", level: "Platinum" }, { c: "CH", level: "Gold" }, { c: "NL", level: "Gold" }, { c: "NG", level: "Gold" }, { c: "UK", level: "Silver" }, { c: "PT", level: "Gold" }] },
      { title: "Charm", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/1d4942d3e1817e9b723eceb6dae28636/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 3 }, { c: "FR", level: "Platinum" }, { c: "UK", level: "Silver" }, { c: "PT", level: "Gold" }] }, // PT: AFP's November 2026 monthly card (Audiogest's Instagram post of 29 Dec 2026, slide 7 of 14, read from Paul's screenshot) prints "Charm / Rema / Universal" at Ouro
      { title: "Dumebi", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/e01c854fc22ac6a5c685a89bd686d36d/500x500-000000-80-0-0.jpg", certs: [{ c: "FR", level: "Platinum" }, { c: "CH", level: "Gold" }, { c: "UK", level: "Silver" }] },
      { title: "Soweto", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/a21fb655cf3e2fc8b05db68fc6eb34b1/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 3 }, { c: "UK", level: "Gold" }] },
      // Central America Platinum, 14 Aug 2024 — CFC's own list ("CFC a mayo
      // 2026.pdf", cfc-musica.com/certificaciones-1): "Feid & Rema | Bubalu |
      // SINGLE TRACK | PLATINO | 14/08/2024", read 17 Dec 2026
      // (docs/sweeps/targeted-sweep-2026-12-17.md).
      { title: "Bubalu", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/56f2de197c8f55917c66611779ff876c/500x500-000000-80-0-0.jpg", certs: [{ c: "CO", level: "Diamond" }, { c: "US", level: "Platinum", x: 2, body: "RIAA Latin" }, { c: "ES", level: "Platinum" }, { c: "CAM", level: "Platinum" }] },
      { title: "Ozeba", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/4891a944de9418f059cabda0c7699160/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 3 }] },
      { title: "Fun", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/c8e5156cfb208f46ca97fd26072becce/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 3 }] },
      { title: "Benin Boys", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/5e376f766f35708db51b9c3295fef2ce/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "HeHeHe", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/4891a944de9418f059cabda0c7699160/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      // 11 Nov 2026 — ZA Gold, RiSA's register on risa.org.za, read by the owner by
      // hand (his screenshot): "Rema | Baby (Is It A Crime) | Mavin Records /
      // Interscope Records | Single | 2026-10-06", a Gold disc
      // (docs/sweeps/targeted-sweep-2026-11-11.md).
      { title: "Baby", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/3208072ca7af2913cacf001dbb11bbec/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }, { c: "ZA", level: "Gold" }] },
      { title: "DND", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/9f343b559a9382c0d35ba0c9eca79159/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "Holiday", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/d4f61945703f34bba42311d1ec703f94/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "44", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/951ff73f5aa148d399a8ba428a125fe6/500x500-000000-80-0-0.jpg", certs: [{ c: "ES", level: "Platinum" }] },
      { title: "Bout U", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/6d2d72d718d4ad08f355e40b0ec94a33/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Azaman", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/4891a944de9418f059cabda0c7699160/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Yayo", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/4891a944de9418f059cabda0c7699160/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Trouble Maker", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/9f343b559a9382c0d35ba0c9eca79159/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Corny", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/e01c854fc22ac6a5c685a89bd686d36d/500x500-000000-80-0-0.jpg", certs: [{ c: "FR", level: "Gold" }] },
      { title: "Fame – A COLORS ENCORE", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/a2721518ec013b2e6c36a4bd9fa08383/500x500-000000-80-0-0.jpg", certs: [{ c: "BR", level: "Gold" }] },
      { title: "Ginger Me", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/1232dc64734f222e05a866a61860169c/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "HEIS", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/4891a944de9418f059cabda0c7699160/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "War Machine (ft. ODUMODUBLVCK)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/4891a944de9418f059cabda0c7699160/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Kelebu", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/9762353430bf3c5816735dca5d916a96/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "March Am", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/4891a944de9418f059cabda0c7699160/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Reason You", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/d4f61945703f34bba42311d1ec703f94/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Red Potion", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/9f343b559a9382c0d35ba0c9eca79159/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      // 23 Sep 2026 — TCSN id 2178 (Gold, after Silver id 964), read in the
      // register's 21 Feb 2026 capture. Its `artiste` field repeats the title;
      // the "(Rema)" owner tag and TurnTable's own chart ("Smooth Criminal —
      // Rema", issue 44/2023) name him. Applied on Paul's ruling. RAVAGE sleeve.
      { title: "Smooth Criminal", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/9f343b559a9382c0d35ba0c9eca79159/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Bounce", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/e26def467fccdcadca010b8c0f00fd0f/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Don't Leave", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/9f343b559a9382c0d35ba0c9eca79159/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Egungun", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/4891a944de9418f059cabda0c7699160/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Hov", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/ae4a39ae2d54495e119257e315477b0b/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Now I Know", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/4891a944de9418f059cabda0c7699160/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Time N Affection (w/ Chris Brown)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/e43cc1d22a556fa87272c55c933bb4d7/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Fi Kan We Kan", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/e4c2c39678f951dd57f09d2e98cd4062/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 3 }] },
      { title: "Favourite Girl", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/6f7959be27296229ca33841aa07d5c79/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 3 }] },
      { title: "Who's Dat Girl", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/fe3deba215d998d74542663a84621852/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Won Da Mo", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/342ebddd40c9c6b60b9d432d7e609f20/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      // AU Gold, 15 Nov 2026 — ARIA's own year-to-date singles list ("For Single
      // Titles Reaching a New Accreditation Level between 1-01-2026 and
      // 31-10-2026"), downloaded by the owner: "Don Toliver | Secondhand | WAR |
      // GOLD". ARIA files the record under the lead act alone, so the row does
      // not print Rema. A plain note, no ⚠, as Paul ruled for Music Canada's
      // lead-act rows on 2 Oct 2026 ("only one be honest and one raindance
      // exist"; docs/sweeps/sweep-2026-10-02.md). Counted on
      // Paul's ruling of 28 Sep 2026, as Wizkid's "System" is: one recording —
      // Don Toliver's "Secondhand", which Music Canada's Platinum row prints as
      // "Secondhand (feat. Rema)" and AFP's card as "Secondhand — Don Toliver
      // feat. Rema — Warner Music" — and Rema is on it
      // (docs/sweeps/targeted-sweep-2026-11-15.md). Australia was already his.
      { title: "Secondhand", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/123eb0268dfea84370a28c4a2114dc28/500x500-000000-80-0-0.jpg", certs: [{ c: "CA", level: "Platinum" }, { c: "PT", level: "Gold" }, { c: "AU", level: "Gold" }] },
      { title: "Toxic", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/1732de52d38b7e0d8cd01c52c1057ccd/500x500-000000-80-0-0.jpg", certs: [{ c: "FR", level: "Gold" }] },
      { title: "Compromise (Fireboy DML ft. Rema)", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/48963b4c8969105192017e3dbe543fc9/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Lalala (Young Jonn & Rema)", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/0dd0b79a37a28f75ab7f61b38d0dccda/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Dimension (JAE5 ft. Skepta & Rema)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/1a396a54bf82fb0a7cc1eb27daaf3eea/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Mukulu (Olamide & Rema)", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/498d4ae81da58e1fcf5e2704a99e0ed8/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Too Correct (Crayon & Rema)", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/b49bdecec26f2e3007f2b2c947cd6efe/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
    ],
    charts: [
      // BG 2 (2 Oct 2026): PROPHON's Svetovniyat (World) TOP 10, the combined list
      // Burna Boy's "Dai Dai" BG row is read from — it carries Bulgarian-repertoire
      // rows (DARA "Bangaranga" No. 1 on 10 Jul 2026), so it is not a repertoire
      // component. This reverses the earlier "repertoire component of a PROPHON Top
      // 40" exclusion, for consistency with Dai Dai's row. IL 35: Mako counts from
      // its first LIVE issue (07–13 Mar 2023, published 20 Mar 2023); the No. 12 is a
      // backfilled pre-launch issue and does not count. IS 24: the solo "Rema"
      // printing (6 Jan 2024), better than the "Rema, Selena Gomez" row's 31.
      // NO 27: Topplista, the official Norwegian chart's own site (topplista.no, search on the title): best place 27, 10 weeks, 2023; read again 23 Dec 2026. Left out until then as below the Top 20 of the time; counted by the owner's ruling of 23 Dec 2026.
      { title: "Calm Down", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/ee/f1/dc/eef1dc82-f516-fd0f-581c-3f952a0e2243/22UMGIM92113.rgb.jpg/300x300bb.jpg", entries: [{ c: "BE", peak: 1 }, { c: "CA", peak: 1 }, { c: "CH", peak: 1 }, { c: "IN", peak: 1 }, { c: "LU", peak: 1 }, { c: "NL", peak: 1 }, { c: "PT", peak: 1 }, { c: "GLBX", peak: 1 }, { c: "FR", peak: 2 }, { c: "KZ", peak: 2 }, { c: "LB", peak: 2 }, { c: "MD", peak: 2 }, { c: "NG", peak: 2 }, { c: "BG", peak: 2 }, { c: "AE", peak: 3 }, { c: "UK", peak: 3 }, { c: "US", peak: 3 }, { c: "ZA", peak: 3 }, { c: "GLB", peak: 3 }, { c: "GR", peak: 4 }, { c: "IE", peak: 5 }, { c: "HU", peak: 6 }, { c: "NI", peak: 6 }, { c: "AT", peak: 7 }, { c: "NZ", peak: 7 }, { c: "BY", peak: 8 }, { c: "MY", peak: 8 }, { c: "PA", peak: 9 }, { c: "PY", peak: 9 }, { c: "SK", peak: 10 }, { c: "AU", peak: 11 }, { c: "RO", peak: 11 }, { c: "SG", peak: 11 }, { c: "PL", peak: 14 }, { c: "DE", peak: 15 }, { c: "UY", peak: 15 }, { c: "RU", peak: 16 }, { c: "MX", peak: 16 }, { c: "LV", peak: 18 }, { c: "EE", peak: 19 }, { c: "ES", peak: 23 }, { c: "HR", peak: 23 }, { c: "LT", peak: 23 }, { c: "PE", peak: 23 }, { c: "DK", peak: 25 }, { c: "IT", peak: 26 }, { c: "IS", peak: 24 }, { c: "NO", peak: 27, note: "The printed chart was a Top 20 in 2023; the chart's own site gives 27 as the song's best place." }, { c: "IL", peak: 35 }, { c: "CZ", peak: 36 }, { c: "SE", peak: 48 }, { c: "AR", peak: 62 }, { c: "VE", peak: 65 }] },
      { title: "Secondhand", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/123eb0268dfea84370a28c4a2114dc28/500x500-000000-80-0-0.jpg", entries: [{ c: "GR", peak: 18 }, { c: "NG", peak: 26 }, { c: "US", peak: 29 }, { c: "CA", peak: 32 }, { c: "CH", peak: 33 }, { c: "GLB", peak: 39 }, { c: "PT", peak: 40 }, { c: "UK", peak: 51 }, { c: "IE", peak: 65 }, { c: "AT", peak: 68 }, { c: "DE", peak: 80 }, { c: "SK", peak: 80 }, { c: "GLBX", peak: 94 }] },
      { title: "Bubalu", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/56f2de197c8f55917c66611779ff876c/500x500-000000-80-0-0.jpg", entries: [{ c: "CO", peak: 7 }, { c: "PE", peak: 14 }, { c: "EC", peak: 21 }, { c: "ES", peak: 23 }, { c: "PA", peak: 41 }, { c: "AR", peak: 61 }] },
      { title: "Baby", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/3208072ca7af2913cacf001dbb11bbec/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }, { c: "UK", peak: 53 }, { c: "CA", peak: 98 }, { c: "GLBX", peak: 148 }, { c: "GLB", peak: 192 }, { c: "FR", peak: 196 }] },
      { title: "Soweto", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a21fb655cf3e2fc8b05db68fc6eb34b1/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 5 }, { c: "LU", peak: 17 }, { c: "UK", peak: 65 }, { c: "CA", peak: 76 }, { c: "GLBX", peak: 175 }] },
      { title: "Charm", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/1d4942d3e1817e9b723eceb6dae28636/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }, { c: "SR", peak: 10 }, { c: "FR", peak: 77 }, { c: "CH", peak: 80 }] },
      { title: "Soundgasm", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/813c9474be279f125aba17ccd6e2cea0/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 3 }, { c: "NL", peak: 60 }, { c: "FR", peak: 179 }] },
      { title: "Toxic", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/1732de52d38b7e0d8cd01c52c1057ccd/500x500-000000-80-0-0.jpg", entries: [{ c: "FR", peak: 14 }, { c: "BE", peak: 25 }, { c: "CH", peak: 43 }] },
      { title: "Benin Boys", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/5e376f766f35708db51b9c3295fef2ce/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Fi Kan We Kan", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/e4c2c39678f951dd57f09d2e98cd4062/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "FUN", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c8e5156cfb208f46ca97fd26072becce/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Lalala", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/0dd0b79a37a28f75ab7f61b38d0dccda/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Won Da Mo", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/342ebddd40c9c6b60b9d432d7e609f20/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Bout U", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6d2d72d718d4ad08f355e40b0ec94a33/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "Who's Dat Girl", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/fe3deba215d998d74542663a84621852/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "HEHEHE", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/4891a944de9418f059cabda0c7699160/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 3 }] },
      { title: "OZEBA", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/4891a944de9418f059cabda0c7699160/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 3 }] },
      { title: "Favourite Girl", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6f7959be27296229ca33841aa07d5c79/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 3 }] },
      { title: "TEA", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6ad6ca24531d374241de87ca5e3211ca/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 3, note: "Peak still open — still on the Top 100 when read 2 Oct 2026, 7 weeks in (13 Aug to 24 Sep 2026), after reaching No. 3 on 13 and 20 Aug." }] },
      { title: "Kelebu", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9762353430bf3c5816735dca5d916a96/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 5 }] },
      { title: "YAYO", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/4891a944de9418f059cabda0c7699160/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 6 }] },
      { title: "Goals", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/8d26b51a325ab59c594708d1c8c71bf2/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 62 }] },
      { title: "44", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/951ff73f5aa148d399a8ba428a125fe6/500x500-000000-80-0-0.jpg", entries: [{ c: "ES", peak: 17 }] },
      { title: "Dimension", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/1a396a54bf82fb0a7cc1eb27daaf3eea/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 5 }, { c: "UK", peak: 58 }] },
      { title: "One Time", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ba08c9e25ee1fcea15893d5e09706fcb/500x500-000000-80-0-0.jpg", entries: [{ c: "FR", peak: 171 }] },
      // ── Charts sweep, 2 Oct 2026 (docs/sweeps/charts-sweep-2026-10-02.md) ──
      // SR 2: Nationale Top 40 (Suriname), 9 to 16 October 2026, https://nationaletop40.sr/top-40-09-tot-en-met-16-oktober-2026/, read 22 Dec 2026.
      { title: "Oh No", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/8821e6038847169d736c739d8616cb2c/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2, note: "Peak still open — still on the Top 100 when read 2 Oct 2026, 2 weeks in (17 to 24 Sep 2026), after reaching No. 2 on 17 Sep." }, { c: "SR", peak: 2, note: "Peak still open — still on the Nationale Top 40 (No. 32) on the 17–24 Dec 2026 list, the newest when read 22 Dec 2026." }] },
      { title: "Smooth Criminal", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9f343b559a9382c0d35ba0c9eca79159/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "Holiday", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/d4f61945703f34bba42311d1ec703f94/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 3 }] },
      { title: "Bounce", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/e26def467fccdcadca010b8c0f00fd0f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 4 }] },
      { title: "DND", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9f343b559a9382c0d35ba0c9eca79159/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 5 }] },
      { title: "Peace of Mind", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/dcc05a9f00c838cb5af3784bb6932102/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 7 }] },
      { title: "Reason You", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/d4f61945703f34bba42311d1ec703f94/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 16 }] },
      { title: "Trouble Maker", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9f343b559a9382c0d35ba0c9eca79159/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 17 }] },
      { title: "MARCH AM", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/4891a944de9418f059cabda0c7699160/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 18 }] },
      { title: "Pretty Girl", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/d73e6f7c4a3d9b05686f6631b756aeb2/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 18 }] },
      { title: "Don't Leave", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9f343b559a9382c0d35ba0c9eca79159/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 21 }] },
      { title: "Compromise", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/48963b4c8969105192017e3dbe543fc9/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 23 }] },
      { title: "Woman", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/33838b61be4afa6bb1c3f9cf3076865d/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 25 }] },
      { title: "Time N Affection", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/e43cc1d22a556fa87272c55c933bb4d7/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 25 }] },
      { title: "Red Potion", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9f343b559a9382c0d35ba0c9eca79159/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 25 }] },
      { title: "WAR MACHINE", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/4891a944de9418f059cabda0c7699160/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 25 }] },
      { title: "One Shirt", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/de5c2bebff0304adf3c490d78693f4ac/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 27 }] },
      { title: "AZAMAN", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/4891a944de9418f059cabda0c7699160/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 27 }] },
      { title: "HEIS (single)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/4891a944de9418f059cabda0c7699160/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 28 }] },
      { title: "Too Correct", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b49bdecec26f2e3007f2b2c947cd6efe/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 28 }] },
      { title: "Alle", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ee5b8bb977ed14449b1a4cdde235ba53/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 29 }] },
      { title: "Hide & Seek (Rema Remix)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/1229272f6b7961ffc39664b99a89dc0e/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 29 }] },
      { title: "FYN", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/858f9f6f39ec7f99c1d487817530f145/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 31 }] },
      { title: "Mukulu", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/498d4ae81da58e1fcf5e2704a99e0ed8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 32 }] },
      { title: "Are You There?", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/1d4942d3e1817e9b723eceb6dae28636/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 33 }] },
      { title: "Ginger Me", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/1232dc64734f222e05a866a61860169c/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 34 }] },
      { title: "Afro Jigga", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ea7c00c6478e9ed0c141e739277c5f02/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 38 }] },
      { title: "NOW I KNOW", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/4891a944de9418f059cabda0c7699160/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 40 }] },
      { title: "Hov", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ae4a39ae2d54495e119257e315477b0b/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 44 }] },
      { title: "Amina", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ee5b8bb977ed14449b1a4cdde235ba53/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 45 }] },
      { title: "VILLAIN", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/4891a944de9418f059cabda0c7699160/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 47 }] },
      { title: "EGUNGUN", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/4891a944de9418f059cabda0c7699160/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 49 }] },
      { title: "Can't Let You Go", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/e2aa9fa574a845158961c94fa7f3243b/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 50 }] },
      { title: "Only You", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b8e2659cffdd87f60cc27dd9d4a204d7/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 53 }] },
      { title: "Moviestar", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/5007c15e941d3dc5b5d60e8d6a247411/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 80 }] },
      { title: "Jollof On The Jet", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b9acd18bebe2771aa888d49d1bbcccdb/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 97 }] },
      // ── SNEP re-read, 7 Oct 2026 (docs/sweeps/rema-chart-peaks-v1.md, "Re-read 7 Oct 2026") ──
      // FR 30: SNEP's Top Singles, week 40 of 2026 ("Semaine du 2 octobre 2026",
      // tracking 25/09–02/10/2026), snepmusique.com/les-tops/le-top-de-la-semaine/
      // top-albums/?semaine=40&annee=2026&categorie=Top%20Singles — row 30 reads
      // "BEST" / "TIAKOLA, REMA" / "WARNER / M3LO WORLD / ATLANTIC RECORDS" with
      // the last-week box empty; SNEP's own PDF of the week prints the same row.
      // Weeks 37–39 carry no "BEST" row and no Rema credit (a debut, not a
      // re-entry), and week 40 is the newest chart SNEP lists. Co-billed, Tiakola
      // first, so filed under the plain title like "Toxic" and "Lalala". Chart
      // only: no certification, so no `releases` row.
      { title: "Best", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/20e710fb1b502101b9ec74833e66a310/500x500-000000-80-0-0.jpg", entries: [{ c: "FR", peak: 30, note: "Peak still open — a new entry at No. 30 on SNEP's Top Singles for the week of 2 Oct 2026 (week 40, tracking 25 Sep–2 Oct), credited \"Tiakola, Rema\"; the newest chart when read 7 Oct 2026." }, { c: "NG", peak: 80 }] },
      // Feel Alright, NG 1: TurnTable's Official Nigeria Top 100, on it since the issue of 26 Nov 2026, credited to Rema & Wizkid; every issue to 10 Dec 2026 read on 18 Dec 2026 (docs/sweeps/turntable-refresh-2026-12-18.md).
      { title: "Feel Alright", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/4c0bef97144f51d9a3e1a188deadb4e8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      // Velvet, NG 21: TurnTable's Official Nigeria Top 100, on it since the issue of 26 Nov 2026; every issue to 10 Dec 2026 read on 18 Dec 2026 (docs/sweeps/turntable-refresh-2026-12-18.md).
      { title: "Velvet", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/4c0bef97144f51d9a3e1a188deadb4e8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 21 }] },
      // TANZANIA, NG 30: TurnTable's Official Nigeria Top 100, on it since the issue of 26 Nov 2026, credited to Rema & BNYX; every issue to 10 Dec 2026 read on 18 Dec 2026 (docs/sweeps/turntable-refresh-2026-12-18.md).
      { title: "TANZANIA", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/4c0bef97144f51d9a3e1a188deadb4e8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 30 }] },
      // SUGA, NG 43: TurnTable's Official Nigeria Top 100, on it since the issue of 26 Nov 2026; every issue to 10 Dec 2026 read on 18 Dec 2026 (docs/sweeps/turntable-refresh-2026-12-18.md).
      { title: "SUGA", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/4c0bef97144f51d9a3e1a188deadb4e8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 43 }] },
      // Bang Bang, NG 99: TurnTable's Official Nigeria Top 100, on it since the issue of 26 Nov 2026, credited to Rema, Thisizlondon & Kah-Lo; every issue to 10 Dec 2026 read on 18 Dec 2026 (docs/sweeps/turntable-refresh-2026-12-18.md).
      { title: "Bang Bang", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/4c0bef97144f51d9a3e1a188deadb4e8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 99 }] },
      { title: "Rave & Roses / Rave & Roses Ultra", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/1d4942d3e1817e9b723eceb6dae28636/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }, { c: "NL", peak: 13 }, { c: "CA", peak: 15 }, { c: "FR", peak: 31 }, { c: "US", peak: 81 }, { c: "BE", peak: 189 }] },
      { title: "HEIS", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/4891a944de9418f059cabda0c7699160/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }, { c: "UK", peak: 90 }, { c: "CH", peak: 99 }, { c: "BE", peak: 131 }, { c: "FR", peak: 136 }] },
      { title: "Ravage", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/9f343b559a9382c0d35ba0c9eca79159/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Rema", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/a8333ffad3f9910430485cdb9ae8f55e/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 54 }] },
      // E-Mortal Boy, NG 1: TurnTable's Official Nigeria Top 100 Albums, on it since the issue of 26 Nov 2026; every issue to 3 Dec 2026 read on 18 Dec 2026 (docs/sweeps/turntable-refresh-2026-12-18.md).
      { title: "E-Mortal Boy", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/4c0bef97144f51d9a3e1a188deadb4e8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
    ],
  },
  {
    slug: "tems",
    name: "Tems",
    fullName: "Temilade Openiyi",
    country: "Nigeria",
    flag: "🇳🇬",
    // The level is read from the "Wait For U" row, not typed. "Only two" (with
    // Wizkid's "One Dance") counts certifications past 10,000,000 units, not US
    // Diamonds: "Santa" and "Dai Dai" are the RIAA Latin programme's Diamantes,
    // at 600,000 units and up. Guarded in tests/usDiamond.test.ts.
    get hook() {
      return `Holds a US ${usLevelOf(this, "Wait For U")} for “Wait For U” — one of only two US certifications on this board past 10,000,000 units.`;
    },
    spotifyId: "687cZJR45JO7jhk1LHIbgq",
    wikipedia: "https://en.wikipedia.org/wiki/Tems",
    image: "https://i.scdn.co/image/ab6761610000e5eb22d7d6f8981c7a27bf68a382",
    verifiedOn: AFROBEATS_VERIFIED_ON_37,
    swept: true,
    chartPublished: { entries: 140, territories: 45, no1s: 7 },
    releases: [
      { title: "Born in the Wild", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/66c0e3ff739ce671cee90fea6eb1047c/500x500-000000-80-0-0.jpg", certs: [{ c: "NZ", level: "Gold" }, { c: "UK", level: "Silver" }] },
      { title: "Me & U", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/21ffdcad2bde4b25ba9a5a3a53193b05/500x500-000000-80-0-0.jpg", certs: [{ c: "UK", level: "Platinum" }, { c: "NG", level: "Platinum" }, { c: "NZ", level: "Platinum" }, { c: "PT", level: "Platinum" }, { c: "US", level: "Gold" }, { c: "FR", level: "Gold" }, { c: "CA", level: "Gold" }, { c: "CH", level: "Gold" }] },
      { title: "Free Mind", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/53e9db9663c87b34723c17bcf9c2a8e8/500x500-000000-80-0-0.jpg", certs: [{ c: "US", level: "Platinum", x: 2 }, { c: "CA", level: "Platinum" }, { c: "NZ", level: "Platinum" }, { c: "UK", level: "Gold" }] },
      { title: "Higher", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/53e9db9663c87b34723c17bcf9c2a8e8/500x500-000000-80-0-0.jpg", certs: [{ c: "US", level: "Platinum" }, { c: "NZ", level: "Platinum" }, { c: "CA", level: "Gold" }, { c: "UK", level: "Silver" }] },
      { title: "Damages", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/3d1528266cd1263f06d630c1c73376d5/500x500-000000-80-0-0.jpg", certs: [{ c: "CA", level: "Gold" }, { c: "NG", level: "Gold" }, { c: "UK", level: "Silver" }] },
      { title: "Love Me JeJe", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/4bfd7acfa6aaa14c1497f19aeb5a0536/500x500-000000-80-0-0.jpg", certs: [{ c: "NZ", level: "Platinum" }, { c: "UK", level: "Gold" }, { c: "NG", level: "Gold" }, { c: "PT", level: "Gold" }] }, // PT: AFP "Galardões de Ouro de Maio de 2026" card (Audiogest post, 8 Jun 2026), read 18 Sep 2026
      { title: "Found", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/b3aea8ba7c55e2eafd6672ff29668bdb/500x500-000000-80-0-0.jpg", certs: [{ c: "US", level: "Gold" }, { c: "CA", level: "Gold" }, { c: "NZ", level: "Gold" }] },
      { title: "Replay", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/b3aea8ba7c55e2eafd6672ff29668bdb/500x500-000000-80-0-0.jpg", certs: [{ c: "NZ", level: "Gold" }] },
      { title: "Get It Right (ft. Asake)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/66c0e3ff739ce671cee90fea6eb1047c/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      // CA Platinum (2 Oct 2026): Music Canada's row prints "DAVE | Raindance"
      // (Platinum, 22.04.2026), without Tems's name. Counted on Paul's ruling: it
      // is the only recording of "Raindance", and she is on it. A plain note, no ⚠
      // (Paul: "only one be honest and one raindance exist"); see
      // docs/sweeps/tems-certifications-v1.md.
      // 4 Nov 2026 — ES Oro and DE Gold, each read at its body
      // (docs/sweeps/targeted-sweep-2026-11-04.md): Promusicae's 2026 week-44
      // awards, "CANCIONES | RAINDANCE | DAVE / TEMS | 1 × Discos de Oro"; BVMI's
      // Gold-/Platin-Datenbank, "Dave & Tems | Raindance | 2026 | Single | 1x
      // Gold | Universal Music Entertainment GmbH | Neighbourhood".
      // 14 Nov 2026 — NG Gold → 2× Platinum, moved up among the Platinums:
      // TurnTable's own article 2297 (15 Oct 2026,
      // https://turntablecharts.com/news/2297) calls the song 2× Platinum-certified,
      // with 34 million on-demand streams in Nigeria. The register's row still reads
      // "Raindance | Dave & Tems | Gold_1" (live position 457, unchanged since Feb
      // 2026). Paul's ruling, 14 Nov 2026: TurnTable's own articles count as the
      // body's announcement (docs/sweeps/targeted-sweep-2026-11-14.md).
      { title: "Raindance", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/02552930a9bbf685ec4f683ff0ca2029/500x500-000000-80-0-0.jpg", certs: [{ c: "UK", level: "Platinum", x: 2 }, { c: "PT", level: "Platinum", x: 3 }, { c: "BR", level: "Platinum", x: 2 }, { c: "GR", level: "Platinum", x: 2 }, { c: "FR", level: "Platinum" }, { c: "CA", level: "Platinum" }, { c: "BE", level: "Platinum" }, { c: "NL", level: "Platinum" }, { c: "NZ", level: "Platinum", x: 2 }, { c: "AU", level: "Platinum" }, { c: "DK", level: "Platinum" }, { c: "SK", level: "Platinum" }, { c: "ZA", level: "Platinum" }, { c: "NG", level: "Platinum", x: 2, source: "announcement", announced: { via: "its own news site", on: "2026-10-15" } }, { c: "IT", level: "Gold" }, { c: "PL", level: "Gold" }, { c: "CZ", level: "Gold" }, { c: "ES", level: "Gold" }, { c: "DE", level: "Gold" }] },
      // US IS 11x PLATINUM, as RIAA prints it (row default_451587, certified
      // 16 Jul 2026, read 21 Oct 2026; Diamond until Paul's ruling that day).
      { title: "Wait For U", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/d1bd3da6698dd5eafc5b4514317039c4/500x500-000000-80-0-0.jpg", certs: [{ c: "US", level: "Diamond", platinums: 11 }, { c: "NZ", level: "Platinum", x: 4 }, { c: "UK", level: "Platinum", x: 2 }, { c: "CA", level: "Platinum", x: 2 }, { c: "NG", level: "Platinum", x: 2 }, { c: "AU", level: "Platinum", x: 2 }, { c: "PT", level: "Platinum", x: 2 }, { c: "DK", level: "Platinum" }, { c: "FR", level: "Gold" }, { c: "AT", level: "Gold" }, { c: "IT", level: "Gold" }, { c: "ES", level: "Gold" }, { c: "PL", level: "Gold" }] },
      // PT Gold, certified 25 Jul 2025 — AFP/Audiogest's emailed replies to a
      // fan's enquiry, signed by its Operations Specialist and relayed by Paul
      // on 20–21 Nov 2026: "Essence was certified Gold in Portugal on 25 July
      // 2025, with 12,013 units sold." The body's own written answer, not a
      // register row (Portugal keeps none) and not a published post; counted on
      // Paul's ruling of 21 Nov 2026 that it is confirmed
      // (AFROBEATS_VERIFIED_ON_32; docs/sweeps/targeted-sweep-2026-11-21.md). A
      // new plaque; Portugal was hers already. The same plaque is on Wizkid's row.
      // DK Gold, 16 Dec 2026 — IFPI Danmark's own register
      // (ifpi.dk/certificeringer-0), its 08.12.2026 batch: "Wizkid (feat. Tems,
      // Justin Bieber) | Essence | Sony Music | Track | Guld"
      // (AFROBEATS_VERIFIED_ON_37; docs/sweeps/targeted-sweep-2026-12-16.md). A
      // new plaque; Denmark was hers already. The same plaque is on Wizkid's row.
      { title: "Essence", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/ee712ec0084d50159ae6564de833ce12/500x500-000000-80-0-0.jpg", certs: [{ c: "US", level: "Platinum", x: 5 }, { c: "CA", level: "Platinum", x: 3 }, { c: "NZ", level: "Platinum", x: 3 }, { c: "NG", level: "Platinum", x: 2 }, { c: "ZA", level: "Platinum", x: 3 }, { c: "UK", level: "Platinum" }, { c: "CH", level: "Platinum" }, { c: "FR", level: "Gold" }, { c: "PT", level: "Gold" }, { c: "DK", level: "Gold" }] },
      { title: "Fountains", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/ea8f80f2edb20885ac8aed8751716794/500x500-000000-80-0-0.jpg", certs: [{ c: "NZ", level: "Gold" }, { c: "AU", level: "Gold" }, { c: "PT", level: "Gold" }, { c: "UK", level: "Silver" }] },
      { title: "Move", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/c3e2a951678a28a3f541a69c866583d4/500x500-000000-80-0-0.jpg", certs: [{ c: "BR", level: "Platinum" }, { c: "US", level: "Gold" }] },
      // Titled as TCSN prints it, "Isaka (6Am) | Ciza, Tems & Omah Lay"
      // (docs/sourcing/results/board-raw.json), and as Omah Lay's line files the
      // same award. It read plain "Isaka" until 5 Oct 2026, and the Nigerian
      // board counted the one record twice (debug pass 4 Oct, C-01).
      // A lead single, on Tems's line and Omah Lay's alike: "Isaka II (6am)
      // [with Tems, Omah Lay, …]" is a release in each one's own Spotify
      // discography (Rule C, 7 Oct 2026). It was a featured appearance for one
      // day (6 Oct 2026, afrobeatsB-02, by billing order), and a lead single
      // here before that.
      { title: "Isaka (6AM)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/d015c74bed325b8928343913858fb3c2/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      // ZA Gold ▣ (3 Oct 2026): Tyla's "No.1" (feat. Tems), a Gold disc on Sony
      // Music Africa's framed award to Tyla — a LABEL plaque, not a RiSA row,
      // counted on the owner's ruling of 3 Oct 2026 ("cant you see the plaque")
      // and, because the board counts featured credits, on Tems's board as well
      // as Tyla's, as "Dynamite" is on Tyla's and Wizkid's. Her country count
      // does not move: South Africa is already hers (Essence, Raindance).
      // docs/sweeps/tems-certifications-v1.md, "3 Oct 2026".
      { title: "No.1", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/373ba020e129cca1360301be7dc5701a/500x500-000000-80-0-0.jpg", certs: [{ c: "ZA", level: "Gold", body: "Sony Music Africa", source: "label" }] },
    ],
    charts: [
      { title: "Raindance", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/02552930a9bbf685ec4f683ff0ca2029/500x500-000000-80-0-0.jpg", entries: [{ c: "UK", peak: 1 }, { c: "LU", peak: 1 }, { c: "GR", peak: 1 }, { c: "AE", peak: 1 }, { c: "SA", peak: 1 }, { c: "CH", peak: 2 }, { c: "LT", peak: 2, weeksAtPeak: 3, weeks: 42, note: "Peak still open — still on AGATA's Top 100 when read 2 Oct 2026 (2026-W40, No. 51), 42 weeks in since 2025-W51; No. 2 in 2026-W3, W4 and W9." }, { c: "IN", peak: 2 }, { c: "LB", peak: 3 }, { c: "ZA", peak: 4 }, { c: "PT", peak: 4 }, { c: "SE", peak: 4 }, { c: "NL", peak: 5 }, { c: "DK", peak: 5 }, { c: "LV", peak: 5 }, { c: "NZ", peak: 5 }, { c: "IE", peak: 6 }, { c: "SK", peak: 6 }, { c: "NG", peak: 7 }, { c: "DE", peak: 7 }, { c: "AT", peak: 7 }, { c: "CZ", peak: 8 }, { c: "RU", peak: 8 }, { c: "AU", peak: 8 }, { c: "GLBX", peak: 8 }, { c: "NO", peak: 12 }, { c: "MY", peak: 12 }, { c: "KZ", peak: 12 }, { c: "GLB", peak: 12 }, { c: "RO", peak: 14 }, { c: "IS", peak: 15 }, { c: "SG", peak: 17 }, { c: "BE", peak: 19 }, { c: "FR", peak: 19 }, { c: "HU", peak: 25 }, { c: "CA", peak: 25 }, { c: "IL", peak: 27 }, { c: "SR", peak: 29 }, { c: "FI", peak: 30 }, { c: "IT", peak: 40 }, { c: "US", peak: 42 }, { c: "PH", peak: 53 }, { c: "PL", peak: 65 }, { c: "MD", peak: 69 }, { c: "EE", peak: 80 }] },
      { title: "Wait For U", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/d1bd3da6698dd5eafc5b4514317039c4/500x500-000000-80-0-0.jpg", entries: [{ c: "US", peak: 1 }, { c: "ZA", peak: 1 }, { c: "GLB", peak: 2 }, { c: "CA", peak: 3 }, { c: "NZ", peak: 7 }, { c: "UK", peak: 8 }, { c: "IS", peak: 11 }, { c: "AU", peak: 12 }, { c: "LU", peak: 17 }, { c: "NG", peak: 18 }, { c: "IE", peak: 21 }, { c: "GR", peak: 21 }, { c: "LT", peak: 28 }, { c: "GLBX", peak: 29 }, { c: "CH", peak: 34 }, { c: "NL", peak: 59 }, { c: "AT", peak: 65 }, { c: "PT", peak: 68 }, { c: "DE", peak: 77 }, { c: "SK", peak: 78 }, { c: "FR", peak: 135 }] },
      { title: "Essence", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ee712ec0084d50159ae6564de833ce12/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }, { c: "US", peak: 9 }, { c: "ZA", peak: 15 }, { c: "NZ", peak: 15 }, { c: "UK", peak: 16 }, { c: "GLB", peak: 28 }, { c: "CA", peak: 30 }, { c: "IE", peak: 41 }, { c: "GLBX", peak: 60 }, { c: "NL", peak: 76 }, { c: "CH", peak: 95 }, { c: "PT", peak: 108 }] },
      { title: "Fountains", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ea8f80f2edb20885ac8aed8751716794/500x500-000000-80-0-0.jpg", entries: [{ c: "ZA", peak: 14 }, { c: "NG", peak: 21 }, { c: "US", peak: 26 }, { c: "GLB", peak: 26 }, { c: "AU", peak: 36 }, { c: "CA", peak: 36 }, { c: "LT", peak: 79 }, { c: "PT", peak: 43 }, { c: "GLBX", peak: 45 }, { c: "GR", peak: 57 }, { c: "FR", peak: 70 }] },
      { title: "Bunce Road Blues", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ba58221a878715b6d99912ce63ea63d5/500x500-000000-80-0-0.jpg", entries: [{ c: "ZA", peak: 10 }, { c: "US", peak: 34 }, { c: "CA", peak: 55 }, { c: "UK", peak: 59 }, { c: "NG", peak: 69 }, { c: "GLB", peak: 75 }, { c: "PT", peak: 164 }] },
      // PT 113: AFP Top 200 Singles, chart of 5 Aug 2022, https://portuguesecharts.com/song/beyonce-feat-grace-jones-and-tems/move-2292841, read 22 Dec 2026.
      { title: "Move", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c3e2a951678a28a3f541a69c866583d4/500x500-000000-80-0-0.jpg", entries: [{ c: "ZA", peak: 32 }, { c: "GLB", peak: 53 }, { c: "US", peak: 55 }, { c: "CA", peak: 72 }, { c: "PT", peak: 113 }, { c: "GLBX", peak: 179 }] },
      { title: "Love Me JeJe", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/4bfd7acfa6aaa14c1497f19aeb5a0536/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 8 }, { c: "UK", peak: 36 }, { c: "NL", peak: 92 }, { c: "IE", peak: 94 }] },
      { title: "Me & U", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/21ffdcad2bde4b25ba9a5a3a53193b05/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 8 }, { c: "UK", peak: 34 }, { c: "PT", peak: 102 }] },
      { title: "What You Need", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/584f40f4d2b62b611a7ab8561b656ff3/500x500-000000-80-0-0.jpg", entries: [{ c: "US", peak: 29 }, { c: "NG", peak: 79 }] },
      { title: "Free Mind", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/53e9db9663c87b34723c17bcf9c2a8e8/500x500-000000-80-0-0.jpg", entries: [{ c: "US", peak: 46 }, { c: "ZA", peak: 60 }] },
      { title: "Isaka II", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/d015c74bed325b8928343913858fb3c2/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 10 }] },
      { title: "Big Daddy", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/584f40f4d2b62b611a7ab8561b656ff3/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 63 }] },
      { title: "Burning", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/66c0e3ff739ce671cee90fea6eb1047c/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 72 }] },
      { title: "I Think You're Special", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/67541e55a567744d91f140a7d5bc1727/500x500-000000-80-0-0.jpg", entries: [{ c: "CA", peak: 80 }] },
      // ── Charts sweep, 2 Oct 2026 (docs/sweeps/charts-sweep-2026-10-02.md) ──
      { title: "Damages", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/3d1528266cd1263f06d630c1c73376d5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 6 }] },
      { title: "Get It Right", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/66c0e3ff739ce671cee90fea6eb1047c/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 12 }] },
      { title: "Crazy Tings", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/3e59ce9bff06c58a3016b13aa83baac0/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 16 }] },
      { title: "Not An Angel", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/46d65c76ccfc45d818d212b1f192eec2/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 33 }] },
      { title: "The Key", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/53e9db9663c87b34723c17bcf9c2a8e8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 38 }] },
      { title: "Wickedest", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/aeeee8ad4c59f8b6440d19006f0f06e7/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 43 }] },
      { title: "No.1", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/373ba020e129cca1360301be7dc5701a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 79 }] },
      { title: "No Woman No Cry", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ac5e51ab9f518d5e6e4073b93ddfcb49/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 81 }] },
      { title: "Free Fall", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/aeeee8ad4c59f8b6440d19006f0f06e7/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 81 }] },
      { title: "Live Life", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/0971ad6a3336214c0c05c92448b2af65/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 96 }] },
      // African Love Story, NG 61: TurnTable's Official Nigeria Top 100, on it since the issue of 26 Nov 2026; every issue to 10 Dec 2026 read on 18 Dec 2026 (docs/sweeps/turntable-refresh-2026-12-18.md).
      { title: "African Love Story", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ce05cbc4b96c6856fa0954980a9ea9e5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 61 }] },
      { title: "Born In The Wild", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/66c0e3ff739ce671cee90fea6eb1047c/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 3 }, { c: "CH", peak: 22 }, { c: "UK", peak: 25 }, { c: "NL", peak: 29 }, { c: "CA", peak: 52 }, { c: "US", peak: 56 }, { c: "PT", peak: 68 }, { c: "FR", peak: 74 }, { c: "BE", peak: 86 }] },
      { title: "Love Is a Kingdom", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/584f40f4d2b62b611a7ab8561b656ff3/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 30 }, { c: "PT", peak: 108 }] },
      // ── Charts sweep, 2 Oct 2026 (docs/sweeps/charts-sweep-2026-10-02.md) ──
      { title: "For Broken Ears", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/53e9db9663c87b34723c17bcf9c2a8e8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 99 }] },
    ],
  },
  {
    slug: "tyla",
    name: "Tyla",
    fullName: "Tyla Laura Seethal",
    country: "South Africa",
    flag: "🇿🇦",
    hook: "“Water” took amapiano worldwide and won the first Best African Music Performance Grammy.",
    spotifyId: "3SozjO3Lat463tQICI9LcE",
    wikipedia: "https://en.wikipedia.org/wiki/Tyla",
    image: "https://i.scdn.co/image/ab6761610000e5eb69719e4164b893213a525d25",
    verifiedOn: AFROBEATS_VERIFIED_ON_40,
    swept: true,
    chartPublished: { entries: 188, territories: 52, no1s: 3 },
    releases: [
      // Sleeves corrected 23 Sep 2026: all three Tyla album rows carried the
      // sleeve of WizTheMc's "Show Me Love (with Tyla)". TYLA is Deezer 561878142,
      // TYLA + (the deluxe) 653495621, each with its own sleeve.
      //
      // ZA (▣), added 3 Oct 2026 — a LABEL plaque, not a register row, counted
      // on the owner's ruling of 3 Oct 2026 ("cant you see the plaque"), the
      // precedent of AKA's "All Eyes on Me" 19× (certifications.ts), and read
      // from the plaque photo alone (owner: "only use what you read in that
      // plaque image"). Sony Music Africa's framed award, nameplate "PLATINUM
      // AWARD presented to 'TYLA' … for sales in excess of [units] of the album
      // 'TYLA'"; the photo was posted on Tyla's own Instagram ("@tyla #tyga").
      // Its discs, by label and count: Water five PLATINUM SINGLE (5×), Truth
      // or Dare three (3×); Jump and Art one Platinum each; Safer, No.1, Water
      // (Remix) and Push 2 Start one GOLD SINGLE each; the album Platinum (the
      // nameplate). RiSA's register held no Tyla rows when read in Aug 2026 and
      // is barred to our reader since.
      // docs/sweeps/tyla-certifications-v1.md, "3 Oct 2026".
      //
      // FR (✓ᴾ), added 3 Oct 2026 — the CERTIFYING BODY'S OWN ANNOUNCEMENT, not
      // a register row. SNEP, on its verified X account @snep, 6 Apr 2026:
      // "L'album « Tyla » de Tyla est certifié Or ! 50 000 équivalents ventes 📈
      // Bravo ! 👏", with SNEP's certification card (CERTIFICATION 2026, ARTISTE
      // TYLA, ALBUM TYLA, ALBUM OR, 50 000 EQ. VENTES). SNEP's searchable
      // database (snepmusique.com/les-certifications) does NOT list the row:
      // read 3 Oct 2026 by artist (only CHANEL Or 05/03/2026, PUSH 2 START Or
      // 18/12/2025 and WATER Diamant 20/03/2025, all singles), by title, and
      // across every 2026 Albums row to 24/09/2026. The body's own announcement
      // counts; the database omission is why it carries source "announcement".
      // The Aug 2026 sweep removed a claimed French album Gold because the
      // database held none — true of the database, not of the body.
      { title: "Tyla", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/373ba020e129cca1360301be7dc5701a/500x500-000000-80-0-0.jpg", certs: [{ c: "CA", level: "Platinum" }, { c: "BR", level: "Platinum" }, { c: "NL", level: "Platinum" }, { c: "NZ", level: "Platinum" }, { c: "ZA", level: "Platinum", body: "Sony Music Africa", source: "label" }, { c: "US", level: "Gold" }, { c: "UK", level: "Gold" }, { c: "CH", level: "Gold" }, { c: "DK", level: "Gold" }, { c: "SE", level: "Gold" }, { c: "FR", level: "Gold", source: "announcement", announced: { via: "its own X account", on: "2026-04-06" } }] }, // ZA ▣ and FR ✓ᴾ: see the notes above
      { title: "Tyla +", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/65d6063121e97ede49869ceedc250875/500x500-000000-80-0-0.jpg", certs: [{ c: "NO", level: "Gold" }] },
      // TR (▣), added 7 Oct 2026 — a LABEL plaque, not a register row, counted
      // on the owner's ruling of 7 Oct 2026: Turkey has no certification
      // register for singles or streaming (Turkish single plaques are label-
      // issued — COUNTRIES.TR in certifications.ts), label-issued Turkey plaques
      // count, and "for fairness" Tyla's go in with Burna Boy's "Dai Dai"
      // Diamond. Read off Epic Records' TYLA plaque (Getty Images 2206148592,
      // Natasha Campos, Los Angeles, 30 Jan 2025; logos Epic and FAX): the
      // Water line opens "3X DIAMOND TURKEY". Issuer Epic Records, as the plaque
      // names it. Priced on /compare at the one Turkish level published, Sony
      // Music Türkiye's 75,000 units a Diamond single: 3 × 75,000 = 225,000.
      // Jump's "PLATINUM TURKEY", from the same plaque, went in on the owner's
      // ruling of 18 Dec 2026 (see Jump below; ON_40): listed, NOT priced, as no
      // Turkish Platinum level is published. The TYLA album line names no
      // Turkey. The photo is not committed.
      { title: "Water", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/b246276eba02e22c9e08605924395480/500x500-000000-80-0-0.jpg", certs: [{ c: "BR", level: "Diamond", x: 2 }, { c: "FR", level: "Diamond" }, { c: "TR", level: "Diamond", x: 3, body: "Epic Records", source: "label" }, { c: "ZA", level: "Platinum", x: 5, body: "Sony Music Africa", source: "label" }, { c: "US", level: "Platinum", x: 4 }, { c: "CA", level: "Platinum", x: 4 }, { c: "PT", level: "Platinum", x: 4 }, { c: "AU", level: "Platinum", x: 4 }, { c: "NZ", level: "Platinum", x: 4 }, { c: "UK", level: "Platinum", x: 2 }, { c: "CH", level: "Platinum", x: 2 }, { c: "HU", level: "Platinum", x: 2 }, { c: "GR", level: "Platinum", x: 2 }, { c: "AT", level: "Platinum" }, { c: "DK", level: "Platinum" }, { c: "ES", level: "Platinum" }, { c: "BE", level: "Platinum" }, { c: "NL", level: "Platinum" }, { c: "NO", level: "Platinum" }, { c: "PL", level: "Platinum" }, { c: "SE", level: "Platinum" }, { c: "DE", level: "Gold" }, { c: "IT", level: "Gold" }, { c: "MX", level: "Gold" }, { c: "NG", level: "Gold" }] }, // ZA ▣: Sony Music Africa plaque, five discs (owner's ruling, 3 Oct 2026); TR ▣: Epic Records' TYLA plaque, "3X DIAMOND TURKEY" (owner's ruling, 7 Oct 2026; see the note above)
      { title: "Push 2 Start", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/65d6063121e97ede49869ceedc250875/500x500-000000-80-0-0.jpg", certs: [{ c: "US", level: "Platinum" }, { c: "BR", level: "Platinum" }, { c: "NZ", level: "Platinum" }, { c: "CA", level: "Gold" }, { c: "FR", level: "Gold" }, { c: "GR", level: "Gold" }, { c: "HU", level: "Gold" }, { c: "UK", level: "Gold" }, { c: "ZA", level: "Gold", body: "Sony Music Africa", source: "label" }] }, // ZA ▣: Sony Music Africa plaque (owner's ruling, 3 Oct 2026)
      // ZA (▣), 16 Dec 2026 — the LABEL'S OWN ANNOUNCEMENT, not a register row
      // and not the framed award (none of these five has a disc on that plaque).
      // Sony Music Africa, on its verified Instagram account @sonymusicafrica,
      // 8 Dec 2026: a video naming five titles, each with its tier — "CHANEL:
      // DOUBLE PLATINUM", "IS IT: PLATINUM", "SHE DID IT AGAIN: GOLD", "THAT
      // GIRL: GOLD", "IS IT LOVE: GOLD" — captioned "S/O to the Tygers for
      // streaming, breathing, and living A*POP! You did THAT! 🔥🐾🇿🇦". Read from
      // the owner's copy of the video and his screenshot of the post, 16 Dec
      // 2026. Counted on the owner's rulings of 3 Oct 2026: a label-issued South
      // African plaque counts (the AKA precedent, the award above), and an
      // issuer's own post counts where the register misses it (the album's
      // French Or). Only the titles, the tiers and South Africa are used: the
      // figure under each ("29 MILLION+ IN SOUTH AFRICA" and so on) is not a
      // certification level and is not recorded. Chanel was Gold here from the
      // label's X post of 8 Jan 2026 ("CHANEL goes Gold in South Africa"); the
      // newer tier replaces it. The other four are new plaques.
      // docs/sweeps/tyla-certifications-v1.md, "16 Dec 2026".
      { title: "Chanel", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/5abac68deeb720d1aaea68ae179608df/500x500-000000-80-0-0.jpg", certs: [{ c: "ZA", level: "Platinum", x: 2, body: "Sony Music Africa", source: "label", announced: { via: "its own Instagram account", on: "2026-12-08" } }, { c: "US", level: "Gold" }, { c: "AU", level: "Gold" }, { c: "FR", level: "Gold" }, { c: "NZ", level: "Gold" }, { c: "PT", level: "Gold" }, { c: "CH", level: "Gold" }, { c: "BE", level: "Gold" }, { c: "UK", level: "Silver" }] }, // BE: Ultratop 2026 singles list, "10/08/2026: Goud", read 19 Sep 2026; ZA ▣: see the note above
      { title: "Truth or Dare", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/1ae9486180d1f50e7dbbb099b1e66825/500x500-000000-80-0-0.jpg", certs: [{ c: "ZA", level: "Platinum", x: 3, body: "Sony Music Africa", source: "label" }, { c: "NZ", level: "Platinum" }, { c: "US", level: "Gold" }, { c: "BR", level: "Gold" }, { c: "CA", level: "Gold" }, { c: "PT", level: "Gold" }, { c: "UK", level: "Silver" }] }, // ZA ▣: Sony Music Africa plaque, three discs (owner's ruling, 3 Oct 2026)
      { title: "Jump", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/373ba020e129cca1360301be7dc5701a/500x500-000000-80-0-0.jpg", certs: [{ c: "ZA", level: "Platinum", body: "Sony Music Africa", source: "label" }, { c: "TR", level: "Platinum", body: "Epic Records", source: "label" }, { c: "US", level: "Gold" }, { c: "BR", level: "Gold" }, { c: "CA", level: "Gold" }, { c: "NZ", level: "Gold" }, { c: "UK", level: "Silver" }] }, // ZA ▣: Sony Music Africa plaque (owner's ruling, 3 Oct 2026); TR ▣: Epic Records' TYLA plaque, "PLATINUM TURKEY", listed but not priced, as no Turkish Platinum level is published (owner's ruling, 18 Dec 2026; ON_40)
      { title: "Art", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/373ba020e129cca1360301be7dc5701a/500x500-000000-80-0-0.jpg", certs: [{ c: "ZA", level: "Platinum", body: "Sony Music Africa", source: "label" }, { c: "US", level: "Gold" }, { c: "NZ", level: "Gold" }] }, // ZA ▣: Sony Music Africa plaque (owner's ruling, 3 Oct 2026)
      // Four titles certified nowhere else, each named with its tier in Sony Music
      // Africa's video of 8 Dec 2026 (▣, the note above "Chanel"), each wearing
      // the A*POP sleeve its chart row already carries.
      { title: "Is It", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/5abac68deeb720d1aaea68ae179608df/500x500-000000-80-0-0.jpg", certs: [{ c: "ZA", level: "Platinum", body: "Sony Music Africa", source: "label", announced: { via: "its own Instagram account", on: "2026-12-08" } }] },
      { title: "She Did It Again", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/5abac68deeb720d1aaea68ae179608df/500x500-000000-80-0-0.jpg", certs: [{ c: "ZA", level: "Gold", body: "Sony Music Africa", source: "label", announced: { via: "its own Instagram account", on: "2026-12-08" } }] },
      { title: "That Girl", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/5abac68deeb720d1aaea68ae179608df/500x500-000000-80-0-0.jpg", certs: [{ c: "ZA", level: "Gold", body: "Sony Music Africa", source: "label", announced: { via: "its own Instagram account", on: "2026-12-08" } }] },
      { title: "Is It Love", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/5abac68deeb720d1aaea68ae179608df/500x500-000000-80-0-0.jpg", certs: [{ c: "ZA", level: "Gold", body: "Sony Music Africa", source: "label", announced: { via: "its own Instagram account", on: "2026-12-08" } }] },
      // Three titles certified nowhere else, each a Gold disc on the same Sony
      // Music Africa plaque (▣, owner's ruling, 3 Oct 2026). No.1 wears the TYLA
      // sleeve its chart row already carries; Safer and the Travis Scott remix
      // have no cover on the site, so they draw the placeholder.
      { title: "No.1", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/373ba020e129cca1360301be7dc5701a/500x500-000000-80-0-0.jpg", certs: [{ c: "ZA", level: "Gold", body: "Sony Music Africa", source: "label" }] },
      { title: "Safer", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/373ba020e129cca1360301be7dc5701a/500x500-000000-80-0-0.jpg", certs: [{ c: "ZA", level: "Gold", body: "Sony Music Africa", source: "label" }] },
      { title: "Water (Remix) (ft. Travis Scott)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/2341b64e5bc3827076904d3d4fe24c14/500x500-000000-80-0-0.jpg", certs: [{ c: "ZA", level: "Gold", body: "Sony Music Africa", source: "label" }] },
      { title: "Dynamite (Tyla & Wizkid)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/b9de2c8e816295f124dd7b227f7fa668/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Show Me Love", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/33cc78686fd6ca7863758a5408d6eabe/500x500-000000-80-0-0.jpg", certs: [{ c: "GR", level: "Gold" }] },
    ],
    charts: [
      { title: "Water", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b246276eba02e22c9e08605924395480/500x500-000000-80-0-0.jpg", entries: [{ c: "AE", peak: 1 }, { c: "NZ", peak: 1 }, { c: "SR", peak: 1 }, { c: "BG", peak: 2 }, { c: "EE", peak: 3 }, { c: "ZA", peak: 3 }, { c: "UK", peak: 4 }, { c: "PH", peak: 4 }, { c: "GR", peak: 5 }, { c: "AU", peak: 6 }, { c: "GLB", peak: 6 }, { c: "GLBX", peak: 6 }, { c: "IE", peak: 6 }, { c: "LU", peak: 6 }, { c: "NL", peak: 6 }, { c: "US", peak: 7 }, { c: "PT", peak: 9 }, { c: "DK", peak: 10 }, { c: "PA", peak: 10 }, { c: "SE", peak: 10 }, { c: "CH", peak: 11 }, { c: "BE", peak: 12 }, { c: "NG", peak: 13 }, { c: "IS", peak: 14 }, { c: "LT", peak: 14 }, { c: "LV", peak: 14 }, { c: "NO", peak: 14 }, { c: "SG", peak: 14 }, { c: "CA", peak: 15 }, { c: "FR", peak: 22 }, { c: "DE", peak: 25 }, { c: "VE", peak: 36 }, { c: "AT", peak: 46 }, { c: "SK", peak: 57 }, { c: "BR", peak: 59 }, { c: "PL", peak: 83 }, { c: "UA", peak: 86 }] },
      { title: "Chanel", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/5abac68deeb720d1aaea68ae179608df/500x500-000000-80-0-0.jpg", entries: [{ c: "IN", peak: 2 }, { c: "AE", peak: 3 }, { c: "SR", peak: 3 }, { c: "PH", peak: 4 }, { c: "MY", peak: 5 }, { c: "SG", peak: 6 }, { c: "RS", peak: 7 }, { c: "GLBX", peak: 8 }, { c: "GT", peak: 8 }, { c: "SA", peak: 11 }, { c: "GLB", peak: 11 }, { c: "LB", peak: 12 }, { c: "GR", peak: 14 }, { c: "AU", peak: 15 }, { c: "UK", peak: 15 }, { c: "MT", peak: 16 }, { c: "NZ", peak: 16 }, { c: "NL", peak: 19 }, { c: "EE", peak: 20 }, { c: "LU", peak: 20 }, { c: "CA", peak: 22 }, { c: "CH", peak: 23 }, { c: "ZA", peak: 24 }, { c: "SE", peak: 28 }, { c: "BE", peak: 29 }, { c: "NG", peak: 29 }, { c: "IE", peak: 33 }, { c: "DE", peak: 34 }, { c: "AT", peak: 39 }, { c: "US", peak: 43 }, { c: "PA", peak: 48 }, { c: "PT", peak: 49 }, { c: "FR", peak: 50 }, { c: "NO", peak: 53 }, { c: "IL", peak: 85 }, { c: "LT", peak: 85 }, { c: "KR", peak: 196 }] },
      { title: "She Did It Again", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/5abac68deeb720d1aaea68ae179608df/500x500-000000-80-0-0.jpg", entries: [{ c: "SE", peak: 2 }, { c: "SR", peak: 4 }, { c: "ZA", peak: 9 }, { c: "GR", peak: 28 }, { c: "NO", peak: 32 }, { c: "CH", peak: 34 }, { c: "UK", peak: 40 }, { c: "DE", peak: 47 }, { c: "AT", peak: 48 }, { c: "CA", peak: 55 }, { c: "US", peak: 59 }, { c: "IE", peak: 61 }, { c: "NG", peak: 62 }, { c: "NL", peak: 62 }, { c: "GLB", peak: 74 }, { c: "GLBX", peak: 79 }, { c: "AU", peak: 87 }, { c: "EE", peak: 91 }, { c: "FR", peak: 110 }, { c: "PT", peak: 125 }] },
      { title: "Push 2 Start", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/65d6063121e97ede49869ceedc250875/500x500-000000-80-0-0.jpg", entries: [{ c: "SR", peak: 3 }, { c: "ZA", peak: 3 }, { c: "LB", peak: 8 }, { c: "MK", peak: 10 }, { c: "AE", peak: 16 }, { c: "PH", peak: 17, note: "IFPI Official Philippines Chart, 2025 week 5 (24–30 Jan 2025)." }, { c: "GR", peak: 18 }, { c: "NZ", peak: 20 }, { c: "UK", peak: 23 }, { c: "NG", peak: 30 }, { c: "NL", peak: 38 }, { c: "AU", peak: 44 }, { c: "GLBX", peak: 54 }, { c: "CH", peak: 55 }, { c: "IE", peak: 60 }, { c: "CA", peak: 70 }, { c: "GLB", peak: 70 }, { c: "US", peak: 88 }, { c: "PT", peak: 99 }] },
      { title: "Jump", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/373ba020e129cca1360301be7dc5701a/500x500-000000-80-0-0.jpg", entries: [{ c: "GR", peak: 31 }, { c: "UK", peak: 38 }, { c: "CH", peak: 49 }, { c: "NL", peak: 51 }, { c: "NG", peak: 57 }, { c: "IE", peak: 66 }, { c: "CA", peak: 87 }, { c: "PT", peak: 179 }, { c: "GLBX", peak: 190 }, { c: "GLB", peak: 195 }] },
      { title: "Talk to Me", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/cd07d0b83bcc8a17928619b3771e42df/500x500-000000-80-0-0.jpg", entries: [{ c: "BG", peak: 5 }, { c: "EE", peak: 11 }, { c: "SI", peak: 14, note: "Peak still open — at No. 14 on Radiomonitor Slovenia when read 2 Oct 2026; the widget shows the current week only, so an earlier week may have been higher." }, { c: "NL", peak: 15 }, { c: "LB", peak: 16 }, { c: "KZ", peak: 33 }, { c: "BE", peak: 44 }] },
      { title: "Is It", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/5abac68deeb720d1aaea68ae179608df/500x500-000000-80-0-0.jpg", entries: [{ c: "ZA", peak: 7 }, { c: "GR", peak: 54 }, { c: "NG", peak: 69 }, { c: "UK", peak: 99 }] },
      { title: "Art", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/373ba020e129cca1360301be7dc5701a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 61 }, { c: "UK", peak: 85 }] },
      { title: "That Girl", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/5abac68deeb720d1aaea68ae179608df/500x500-000000-80-0-0.jpg", entries: [{ c: "ZA", peak: 5 }, { c: "NG", peak: 41 }] }, // NG: TurnTable week 37, rank 71, highestPosition 41, 7 weeks (read 17 Sep 2026)
      { title: "One Call", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a9b6e5da215b7be592fcfc2bfe966703/500x500-000000-80-0-0.jpg", entries: [{ c: "SR", peak: 8 }, { c: "NG", peak: 35 }] },
      { title: "Dynamite", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b9de2c8e816295f124dd7b227f7fa668/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 13 }] },
      { title: "Bliss", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/82/9c/a9/829ca9e9-55ae-1a78-8d72-1e5d1794224d/196873111872.jpg/300x300bb.jpg", entries: [{ c: "LB", peak: 19 }] },
      { title: "Game Time", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/cd9051638bd5d70e43eff9dc09faa344/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 77 }] },
      { title: "When I'm with You", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/8e87690a458cb1629014434230b84001/500x500-000000-80-0-0.jpg", entries: [{ c: "TH", peak: 6 }] },
      { title: "Body Go", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b6f4a2f8139b305bf9f5d0ab6ffcd01b/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 31 }] },
      { title: "Memories", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/78aa5e4e8f3b6c345057c0ecc236fc20/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 93 }] },
      // Nigeria, read from TurnTable's own archive route on 17 Sep 2026 (every held issue re-read; the twelve rows above reproduce exactly): five closed runs the board never had — Girl Next Door (Tyla & Ayra Starr, 18 May 2023), Truth Or Dare (7 Dec 2023), No.1 (ft. Tems, Mar 2024), Breathe Me (Oct 2024), Show Me Love (WizTheMc, bees & honey & Tyla, May–Jun 2025) — and the WWP EP at 18 on the albums chart (31 Jul 2025, 17 issues).
      { title: "Girl Next Door", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/cb8519674e09af5b0213f9b335f4a29e/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 73 }] },
      // GR 8: IFPI Greece Digital Singles Chart (International), best week 19/2025, https://web.archive.org/web/20250703124748/https://www.ifpi.gr/digital_ien.html, read 22 Dec 2026.
      { title: "Show Me Love", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/33cc78686fd6ca7863758a5408d6eabe/500x500-000000-80-0-0.jpg", entries: [{ c: "GR", peak: 8 }, { c: "NO", peak: 48 }, { c: "NG", peak: 59 }] },
      { title: "No.1", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/373ba020e129cca1360301be7dc5701a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 79 }] },
      { title: "Breathe Me", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/373ba020e129cca1360301be7dc5701a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 89 }] },
      { title: "Truth or Dare", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/373ba020e129cca1360301be7dc5701a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 95 }] },
      // South Africa, read in the in-app browser at theofficialsacharts.co.za (Local & International Streaming Chart Top 20, Week 31 2026, PEAK column): IS IT LOVE 17, DOUBLE BLIND 19, MR. NONCHALANT 20 — inside the Top 20 the body publishes, credited "Tyla"; runs closed by Week 33. The 6 Sep sweep had removed them as "below the published chart depth", a rule built for the 2024 Local chart.
      { title: "Is It Love", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/5abac68deeb720d1aaea68ae179608df/500x500-000000-80-0-0.jpg", entries: [{ c: "ZA", peak: 17 }] },
      { title: "Double Blind", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/5abac68deeb720d1aaea68ae179608df/500x500-000000-80-0-0.jpg", entries: [{ c: "ZA", peak: 19 }] },
      { title: "Mr. Nonchalant", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/5abac68deeb720d1aaea68ae179608df/500x500-000000-80-0-0.jpg", entries: [{ c: "ZA", peak: 20 }] },
      { title: "WWP", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/b9de2c8e816295f124dd7b227f7fa668/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 18 }] },
      { title: "Tyla", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/373ba020e129cca1360301be7dc5701a/500x500-000000-80-0-0.jpg", entries: [{ c: "NL", peak: 11 }, { c: "CH", peak: 12 }, { c: "NZ", peak: 16 }, { c: "UK", peak: 19 }, { c: "NO", peak: 19 }, { c: "PT", peak: 23 }, { c: "US", peak: 24 }, { c: "NG", peak: 25 }, { c: "CA", peak: 26 }, { c: "FR", peak: 31 }, { c: "LT", peak: 36 }, { c: "BE", peak: 44 }, { c: "AT", peak: 48 }, { c: "AU", peak: 48 }, { c: "SE", peak: 57 }, { c: "IE", peak: 59 }, { c: "JP", peak: 65 }, { c: "ES", peak: 73 }, { c: "DE", peak: 86 }] },
      { title: "A*POP", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/5abac68deeb720d1aaea68ae179608df/500x500-000000-80-0-0.jpg", entries: [{ c: "CH", peak: 19 }, { c: "NZ", peak: 21 }, { c: "AU", peak: 28 }, { c: "DE", peak: 37 }, { c: "UK", peak: 43 }, { c: "US", peak: 43 }, { c: "BE", peak: 48 }, { c: "FR", peak: 56 }, { c: "NL", peak: 64 }, { c: "PT", peak: 64 }, { c: "NG", peak: 77 }, { c: "ES", peak: 89 }] },
    ],
  },
  {
    slug: "ayra-starr",
    name: "Ayra Starr",
    fullName: "Oyinkansola Sarah Aderibigbe",
    country: "Nigeria",
    flag: "🇳🇬",
    // "Youngest artist on this board" is bounded to the board on purpose — the
    // margin is only 135 days over Tyla (30 Jan 2002 vs Ayra's 14 June 2002),
    // so RE-CHECK IT whenever an artist is added. Nothing in this file records
    // a date of birth, so no test can hold this claim; the board expansion
    // checklist has to. The earlier hook also called her "the fastest-rising",
    // which is not a measurable claim and is gone.
    // The count and the countries are read from her releases, not typed: the
    // hook said "42 certifications across twelve countries" until SNEP listed
    // "Commas" Or (4 Nov 2026).
    get hook() {
      return `The youngest artist on this board, and “Rush” went Diamond in France — one of ${certsAcrossCountriesOf(this)}.`;
    },
    spotifyId: "3ZpEKRjHaHANcpk10u6Ntq",
    wikipedia: "https://en.wikipedia.org/wiki/Ayra_Starr",
    image: "https://i.scdn.co/image/ab6761610000e5ebc2074e9ac0e35662936cde67",
    brand: "starrgirl",
    verifiedOn: AFROBEATS_VERIFIED_ON_39,
    swept: true,
    chartPublished: { entries: 113, territories: 31, no1s: 11 },
    releases: [
      // 11 Nov 2026 — US Platinum, RIAA's database (riaa.com/gold-platinum, se=ayra+starr):
      // row default_455979, "AYRA STARR | RUSH | MAVIN GLOBAL HOLDINGS LIMITED | SINGLE |
      // November 5, 2026", badge "1X Platinum" (docs/sweeps/targeted-sweep-2026-11-11.md).
      // PT Platinum, awarded 11 Aug 2025 — AFP/Audiogest's emailed reply to a
      // fan's enquiry, signed by its Operations Specialist and relayed by Paul
      // on 21 Nov 2026: "The track Rush by Ayra Starr was awarded Platinum
      // certification on 11 August 2025." The body's own written answer, not a
      // register row (Portugal keeps none) and not a published post; counted on
      // Paul's ruling of 21 Nov 2026 that it is confirmed
      // (AFROBEATS_VERIFIED_ON_32; docs/sweeps/targeted-sweep-2026-11-21.md). A
      // new plaque; Portugal was hers already ("Santa").
      { title: "Rush", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/a73bed954d61b52564118ac926925d76/500x500-000000-80-0-0.jpg", certs: [{ c: "FR", level: "Diamond" }, { c: "NG", level: "Platinum", x: 3 }, { c: "US", level: "Platinum" }, { c: "UK", level: "Platinum" }, { c: "CA", level: "Platinum" }, { c: "NZ", level: "Platinum" }, { c: "ES", level: "Gold" }, { c: "DK", level: "Gold" }, { c: "PT", level: "Platinum" }] },
      // Central America Diamond, 2 May 2025 — CFC's own list ("CFC a mayo
      // 2026.pdf", cfc-musica.com/certificaciones-1): "Rvssian, Rauw Alejandro &
      // Ayra Starr. | Santa | SINGLE TRACK | DIAMANTE | 2/5/2025", listed again at
      // the same level on 18/3/2026, one plaque; read 17 Dec 2026
      // (docs/sweeps/targeted-sweep-2026-12-17.md).
      { title: "Santa", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/965eeb50245f3178580ac5bda885e56b/500x500-000000-80-0-0.jpg", certs: [{ c: "US", level: "Diamond", platinums: 16, body: "RIAA Latin" }, { c: "ES", level: "Platinum", x: 5 }, { c: "MX", level: "Platinum", x: 4 }, { c: "PT", level: "Platinum" }, { c: "FR", level: "Gold" }, { c: "IT", level: "Gold" }, { c: "CAM", level: "Diamond" }] },
      { title: "Bloody Samaritan", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/6811d7a880826af2be69b81686f629f2/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }, { c: "UK", level: "Silver" }] },
      // 4 Nov 2026 — FR Or, SNEP's own list (snepmusique.com/les-certifications/):
      // "Singles | COMMAS | AYRA STARR | Or | sortie 01/02/2024 | constat
      // 30/10/2026" (docs/sweeps/targeted-sweep-2026-11-04.md).
      { title: "Commas", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/d096ea1c1019d1af67c0a2e434890e1e/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }, { c: "CA", level: "Gold" }, { c: "FR", level: "Gold" }] },
      { title: "Bad Vibes", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/e61faaeb59320961cbd17a1ef7f9e6e7/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "Sability", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/6d6d6db9d6a54f8735971b8cab496784/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Stamina", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/0c45088ffcfc5d0d7043c51a98d45082/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Who's Dat Girl", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/fe3deba215d998d74542663a84621852/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Gimme Dat", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/2e52f4bf8bdb05c98002b714669ee2c2/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Hot Body", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/4b5a287c8f574407dc5b1b03b5ae0c58/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Away", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/24407cf49fdf864463cb5ca5ad974630/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "All the Love", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/d30dbeb4d445f5cc6f7f100b830731c4/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Beggie Beggie (ft. CKay)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/b922c719d3a9901f749140e8f532a8d0/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      // 11 Nov 2026 — ZA Gold, RiSA's register on risa.org.za, read by the owner by
      // hand (his screenshot): "Ayra Starr | Last Heartbreak Song | Mavin Records /
      // Republic Records | Single | 2026-10-06", a Gold disc
      // (docs/sweeps/targeted-sweep-2026-11-11.md).
      { title: "Last Heartbreak Song (with Giveon)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/d096ea1c1019d1af67c0a2e434890e1e/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }, { c: "ZA", level: "Gold" }] },
      { title: "Rhythm & Blues", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/4f920b01bcb9ce9949049741f8720fc7/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      // 14 Nov 2026 — NG Gold, new: TurnTable's own article 2241 (23 Aug 2026,
      // https://turntablecharts.com/news/2241) says "treat u right" debuted at No. 1,
      // spent four weeks on the chart and has 10 million streams and a Gold
      // certification. Not in the register (no readable state lists the record).
      // The credit is article 2199's (14 Jul 2026): FOLA & Ayra Starr. A lead single
      // by Rule C — the single is on her own Spotify releases, though FOLA is billed
      // first. Titled and sleeved as her chart row. Paul's ruling, 14 Nov 2026:
      // TurnTable's own articles count as the body's announcement
      // (docs/sweeps/targeted-sweep-2026-11-14.md).
      { title: "treat u right", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/a88a32de107d134d181e111b3ae5f780/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold", source: "announcement", announced: { via: "its own news site", on: "2026-08-23" } }] },
      { title: "Fashion Killer", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/b922c719d3a9901f749140e8f532a8d0/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Goodbye (Warm Up) (with Asake)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/d096ea1c1019d1af67c0a2e434890e1e/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      // FR Diamond on Paul's ruling of 9 Dec 2026 (AFROBEATS_VERIFIED_ON_35;
      // docs/sweeps/targeted-sweep-2026-12-09.md). SNEP's own X post (@snep,
      // 23 Sep 2024): "Le titre « No love » de Ninho feat. Ayra Starr est
      // certifié Single Diamant ! … 50 000 000 équivalents streams". Its
      // register lists the same batch as "NO LOVE | NINHO FEAT. AYRA STARR | Or
      // | Date de constat 19/09/2024" (read 9 Dec 2026; the same in the Wayback
      // capture of 14 Dec 2024). Was Gold: an upgrade, so her count holds.
      { title: "No Love", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/7b49d51e89ff07824c8c62043775a2ab/500x500-000000-80-0-0.jpg", certs: [{ c: "FR", level: "Diamond", source: "announcement", announced: { via: "its own X account", on: "2024-09-23" } }, { c: "CH", level: "Gold" }] },
      { title: "2 Sugar", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/e4286ac8a38829b6cf5d225c311bccf7/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }, { c: "CA", level: "Gold" }] },
      { title: "Overloading", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/7861d849c8157fbffc37ccebf0ee75c5/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 4 }] },
      { title: "Ngozi", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/12ca87c2ea2fa9506d6fc562bd8f5a01/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "Hypé", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/c22b652917676317beb469e5bce1cd24/500x500-000000-80-0-0.jpg", certs: [{ c: "FR", level: "Diamond" }] },
      { title: "Won Da Mo", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/342ebddd40c9c6b60b9d432d7e609f20/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Escaladizzy II", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/d47d959a99da468afdd69a8f855be482/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Love Don't Cost a Dime", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/1421f8aa54dc60efbd0ab4034f7ba7f8/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "People", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/0dda3f7dc6c530814d51c9cb6eca57be/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      // 23 Sep 2026 — TCSN ids 1050 and 2283 (Silver), credit printed
      // "Zinoleesky ft. Ayra Staar" [sic]; TurnTable's own chart prints "Ayra
      // Starr" for the same record. Applied on Paul's ruling.
      { title: "Many Roads", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/3772b0b5eabc8b7efd2ba401dd555fc4/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
    ],
    charts: [
      { title: "Rush", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a73bed954d61b52564118ac926925d76/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }, { c: "SR", peak: 1 }, { c: "LB", peak: 3 }, { c: "FR", peak: 5 }, { c: "ZA", peak: 6 }, { c: "LU", peak: 8 }, { c: "BE", peak: 16 }, { c: "NL", peak: 17 }, { c: "CH", peak: 18 }, { c: "HU", peak: 18 }, { c: "UK", peak: 24 }, { c: "IE", peak: 56 }, { c: "SE", peak: 56 }, { c: "CA", peak: 63 }, { c: "GLBX", peak: 87 }, { c: "GLB", peak: 115 }] },
      { title: "Santa", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/965eeb50245f3178580ac5bda885e56b/500x500-000000-80-0-0.jpg", entries: [{ c: "ES", peak: 1 }, { c: "PE", peak: 1 }, { c: "BO", peak: 1 }, { c: "CO", peak: 2 }, { c: "EC", peak: 2 }, { c: "PA", peak: 5 }, { c: "CL", peak: 7 }, { c: "AR", peak: 11 }, { c: "GLBX", peak: 14 }, { c: "MX", peak: 15 }, { c: "GLB", peak: 24 }, { c: "CH", peak: 38 }, { c: "IT", peak: 46 }, { c: "PT", peak: 50 }] },
      { title: "My Love", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/7ca022ded50772370b6984e9bfa4d1fd/500x500-000000-80-0-0.jpg", entries: [{ c: "SR", peak: 5 }, { c: "UK", peak: 28 }, { c: "NG", peak: 51 }] },
      { title: "2 Sugar", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/e4286ac8a38829b6cf5d225c311bccf7/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 5 }, { c: "UK", peak: 70 }, { c: "ZA", peak: 70 }] },
      { title: "Gimme Dat", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/2e52f4bf8bdb05c98002b714669ee2c2/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 3 }, { c: "SR", peak: 6 }] },
      { title: "Bloody Samaritan", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6811d7a880826af2be69b81686f629f2/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }, { c: "SR", peak: 34 }] },
      { title: "Sability", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6d6d6db9d6a54f8735971b8cab496784/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }, { c: "SR", peak: 6 }] },
      { title: "Commas", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/d096ea1c1019d1af67c0a2e434890e1e/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }, { c: "NL", peak: 83 }] },
      { title: "All the Love", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/d30dbeb4d445f5cc6f7f100b830731c4/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 10 }, { c: "SR", peak: 12 }] },
      { title: "Where Do We Go", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/227c27e8b3db2fc1be8808745b5c9fc1/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 10 }, { c: "MT", peak: 18 }] },
      { title: "Good Feelings", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/8f63a01593c329798544895109f36f8c/500x500-000000-80-0-0.jpg", entries: [{ c: "SR", peak: 17 }, { c: "RU", peak: 82 }, { c: "NG", peak: 92 }] },
      { title: "Won Da Mo", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/342ebddd40c9c6b60b9d432d7e609f20/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "treat u right", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a88a32de107d134d181e111b3ae5f780/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      // SR 1: Nationale Top 40 (Suriname), 29 October to 5 November 2026, https://nationaletop40.sr/top-40-29-oktober-05-november-2026/, read 22 Dec 2026.
      { title: "Heaven Baby", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/64f822132d39a3677d59f745a248a2ce/500x500-000000-80-0-0.jpg", entries: [{ c: "SR", peak: 1 }, { c: "NG", peak: 2 }] },
      { title: "Who's Dat Girl", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/fe3deba215d998d74542663a84621852/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "Bad Vibes", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/e61faaeb59320961cbd17a1ef7f9e6e7/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "Overloading", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/7861d849c8157fbffc37ccebf0ee75c5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "Bora Bora", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/8161f0489096a1deadd03392a151c0bc/500x500-000000-80-0-0.jpg", entries: [{ c: "SR", peak: 3 }, { c: "NG", peak: 96 }] },
      { title: "Stamina", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/0c45088ffcfc5d0d7043c51a98d45082/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 3 }] },
      { title: "Hot Body", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/4b5a287c8f574407dc5b1b03b5ae0c58/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 3 }] },
      { title: "Away", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/24407cf49fdf864463cb5ca5ad974630/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 4 }] },
      { title: "Colorado", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a4d16c0dbdfcfa22baaec4a11c3f283a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 5 }] },
      { title: "Hypé", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c22b652917676317beb469e5bce1cd24/500x500-000000-80-0-0.jpg", entries: [{ c: "FR", peak: 7 }] },
      { title: "No Love", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/7b49d51e89ff07824c8c62043775a2ab/500x500-000000-80-0-0.jpg", entries: [{ c: "FR", peak: 7 }] },
      { title: "Tornado", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/faa0b0578b463b8808c25da8f594aced/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 7 }] },
      { title: "Goodbye", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/d096ea1c1019d1af67c0a2e434890e1e/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 9 }] },
      { title: "Rhythm & Blues", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/4f920b01bcb9ce9949049741f8720fc7/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 12 }] },
      { title: "Last Heartbreak Song", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/d096ea1c1019d1af67c0a2e434890e1e/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 14 }] },
      { title: "You're Hired", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/cc0e119ad29b8403a7ba69bd6c405b32/500x500-000000-80-0-0.jpg", entries: [{ c: "SR", peak: 20 }, { c: "NG", peak: 86 }] },
      { title: "Jazzy's Song", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/d096ea1c1019d1af67c0a2e434890e1e/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 24 }] },
      { title: "Dangerous", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/64f822132d39a3677d59f745a248a2ce/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 31 }] },
      { title: "Aye Kan", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/5b1a13631d26a3e81a34f4abdd139a28/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 33 }] },
      { title: "Treasure", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/64f822132d39a3677d59f745a248a2ce/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 38 }] },
      { title: "Show Me", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/bcb9403427453639027af3debbd7acdd/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 54 }] },
      // SR 24: Nationale Top 40 (Suriname), 17 to 24 December 2026, https://nationaletop40.sr/top40-17-tot-en-met-24-december-2026/, read 22 Dec 2026.
      { title: "Ms. Paper", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/64f822132d39a3677d59f745a248a2ce/500x500-000000-80-0-0.jpg", entries: [{ c: "SR", peak: 24, note: "Peak still open — a new entry on the 17–24 Dec 2026 Nationale Top 40, the newest list when read 22 Dec 2026." }, { c: "NG", peak: 66 }] },
      // Nigeria, read from TurnTable's own archive route (chart 1, all 306 issues 2020-11-05 → 2026-09-10, matched on artiste AND title) on 17 Sep 2026 — 25 peaks the text-mined sweep never had, every run closed. "Bloody Samaritan (Remix)" (Ayra Starr & Kelly Rowland) charted as its own row, 4 weeks from 2022-10-06, and is published as one, the way "Sungba (Remix)" and "Alone (Remix)" are.
      { title: "Ngozi", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/12ca87c2ea2fa9506d6fc562bd8f5a01/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "People", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/0dda3f7dc6c530814d51c9cb6eca57be/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 6 }] },
      { title: "Love Don't Cost A Dime (Re-Up)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/1421f8aa54dc60efbd0ab4034f7ba7f8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 8 }] },
      { title: "PINACOLADA", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ffdc025fa19b2bf8dbb39f79d82e000a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 15 }] },
      { title: "Beggie Beggie", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b922c719d3a9901f749140e8f532a8d0/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 26 }] },
      { title: "Alle", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ee5b8bb977ed14449b1a4cdde235ba53/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 29 }] },
      { title: "How Many Times", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b2cd8b6ebe59722997ea6e34decfdec3/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 30 }] },
      { title: "Running", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/937b1cd4f41db02513dbe7e16b2189d2/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 34 }] },
      { title: "Escaladizzy II", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/d47d959a99da468afdd69a8f855be482/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 34 }] },
      { title: "Disturbing U", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/e66f1abdb931e7ce1f9c033f73d43772/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 36 }] },
      { title: "Amina", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ee5b8bb977ed14449b1a4cdde235ba53/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 45 }] },
      { title: "Many Roads", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/3772b0b5eabc8b7efd2ba401dd555fc4/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 47 }] },
      { title: "Woman Commando", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/d096ea1c1019d1af67c0a2e434890e1e/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 56 }] },
      { title: "On A Low", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/f9f7a4e2185b95c5b7c1c4fd6b33e5de/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 62 }] },
      { title: "Make It Up To You", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c73a12800a11289dd7c17db0010a2b5f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 65 }] },
      { title: "Bloody Samaritan (Remix)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b2cf04be7a0c12deb9a39c76c3df01f1/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 66 }] },
      { title: "Amazing", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/64f822132d39a3677d59f745a248a2ce/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 70 }] },
      { title: "Girl Next Door", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/cb8519674e09af5b0213f9b335f4a29e/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 73 }] },
      { title: "Birds Sing of Money", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/d096ea1c1019d1af67c0a2e434890e1e/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 74 }] },
      { title: "Control", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/d096ea1c1019d1af67c0a2e434890e1e/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 81 }] },
      { title: "Misunderstood", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/64f822132d39a3677d59f745a248a2ce/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 86 }] },
      { title: "Jane", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/138b4f915ef57bfbdc0069db504339fa/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 94 }] },
      { title: "Lonely Refix", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/937b1cd4f41db02513dbe7e16b2189d2/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 95 }] },
      { title: "Midnight in New York", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/64f822132d39a3677d59f745a248a2ce/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 95 }] },
      { title: "Lagos Love Story", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/d096ea1c1019d1af67c0a2e434890e1e/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 99 }] },
      // ── Charts sweep, 2 Oct 2026 (docs/sweeps/charts-sweep-2026-10-02.md) ──
      // PROPHON's World TOP 10 — the combined list Dai Dai's BG row uses (see
      // Rema's "Calm Down" for why it is not a repertoire component). No. 2 on
      // 4–10 Sep and again 25 Sep–1 Oct 2026; still on the list when read 2 Oct.
      { title: "Wo, man", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c4c1696f82feac0a7fa1e26379b9f7e2/500x500-000000-80-0-0.jpg", entries: [{ c: "BG", peak: 2, note: "Peak still open — still on PROPHON's World TOP 10 when read 2 Oct 2026, 6 issues in (21 Aug to 25 Sep 2026), No. 2 on 4 Sep and again on 25 Sep." }] },
      // Nigeria: TurnTable Official Top 100 Albums — week 34 (20 Aug 2026) rank 2 on debut, weeks 35 and 36 highestPosition 2 (read 17 Sep 2026). The 6 Sep sweep held the row over a 2-vs-3 conflict with TurnTable's written week-34 report; the body's own payload says 2 across three issues.
      { title: "Starrgirl", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/64f822132d39a3677d59f745a248a2ce/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2, note: "Peak still open — still on the Top 100 Albums when read 2 Oct 2026, 5 weeks in (20 Aug to 17 Sep 2026, the newest albums issue), after reaching No. 2 on 20 Aug." }, { c: "FR", peak: 100 }] },
      { title: "The Year I Turned 21", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/d096ea1c1019d1af67c0a2e434890e1e/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }, { c: "FR", peak: 72 }, { c: "UK", peak: 80 }, { c: "CA", peak: 89 }, { c: "US", peak: 195 }] },
      { title: "19 & Dangerous", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/b922c719d3a9901f749140e8f532a8d0/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 7 }] },
    ],
  },
  {
    slug: "asake",
    name: "Asake",
    fullName: "Ahmed Ololade",
    country: "Nigeria",
    flag: "🇳🇬",
    hook: "Eighty-two certifications and 24 Nigerian No. 1s — more chart-toppers at home than anyone else on this board.",
    spotifyId: "3a1tBryiczPAZpgoZN9Rzg",
    wikipedia: "https://en.wikipedia.org/wiki/Asake",
    image: "https://i.scdn.co/image/ab6761610000e5ebff54cbafa23b728b49954587",
    verifiedOn: AFROBEATS_VERIFIED_ON_28,
    swept: true,
    chartPublished: { entries: 142, territories: 13, no1s: 24 },
    releases: [
      // 14 Nov 2026 — NG 9× Platinum on both albums, new, at TCSN's album levels
      // (50,000 units a Platinum). No readable state of the register holds a row for
      // either (its only album row ever was Wizkid's "Made in Lagos", Feb 2023).
      // Paul's ruling, 14 Nov 2026: TurnTable's own articles count as the body's
      // announcement (docs/sweeps/targeted-sweep-2026-11-14.md).
      // Mr. Money With The Vibe: TurnTable's own article 2260 (8 Sep 2026,
      // https://turntablecharts.com/news/2260): 200 weeks on the albums chart, 725
      // million streams, 9× Platinum.
      { title: "Mr. Money With The Vibe", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/f15012ed6d84db07276cff80e8dcd75f/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 9, source: "announcement", announced: { via: "its own news site", on: "2026-09-08" } }, { c: "UK", level: "Gold" }] },
      // Work of Art: TurnTable's own article 2178 (17 Jun 2026,
      // https://turntablecharts.com/news/2178): No. 1, 155 weeks on the albums chart,
      // over 752 million streams, 9× Platinum. TurnTable's published album rule
      // (1 unit = 1,500 streams) would make that 10×; the article's stated 9× is
      // what stands.
      { title: "Work of Art", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/57c1ee5810247893a3fc33500c08d5b8/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 9, source: "announcement", announced: { via: "its own news site", on: "2026-06-17" } }, { c: "UK", level: "Silver" }] },
      { title: "Lonely At The Top", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/57c1ee5810247893a3fc33500c08d5b8/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 8 }, { c: "UK", level: "Silver" }] },
      { title: "Terminator", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/f15012ed6d84db07276cff80e8dcd75f/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 7 }, { c: "UK", level: "Silver" }] },
      { title: "Sungba", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/671d8a1ee4c2d4ca3e7c32877bbfee6a/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 4 }, { c: "UK", level: "Silver" }] },
      { title: "Amapiano", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/ca53dc32e25c8249389aa28d80ad8fe7/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 4 }, { c: "UK", level: "Silver" }] },
      { title: "MMS", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/9b36905d4dcb4eb744bb219d311a52e5/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 6 }] },
      { title: "2:30", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/e6c71c7ed5e7a36560c69937e7947afc/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 4 }] },
      { title: "Joha", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/f15012ed6d84db07276cff80e8dcd75f/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 4 }] },
      { title: "Nzaza", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/f15012ed6d84db07276cff80e8dcd75f/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 4 }] },
      { title: "Peace Be Unto You (PBUY)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/f70fc3aeb97c91d07c50ba62d8fa0f57/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 4 }] },
      { title: "Remember", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/57c1ee5810247893a3fc33500c08d5b8/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 4 }] },
      { title: "Basquiat", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/57c1ee5810247893a3fc33500c08d5b8/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 3 }] },
      { title: "Omo Ope", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/636b24b8b52148a55ce3bf9c263ba19e/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 3 }] },
      { title: "Organise", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/f15012ed6d84db07276cff80e8dcd75f/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 3 }] },
      { title: "Ototo", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/f15012ed6d84db07276cff80e8dcd75f/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 3 }] },
      { title: "Active", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/678e2eec76ee9bd39c394da63d24b4b9/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "Badman Gangsta", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/15071ecd8b0292000edb00d1152ff166/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "Dull", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/f15012ed6d84db07276cff80e8dcd75f/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "Mogbe", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/57c1ee5810247893a3fc33500c08d5b8/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "Sunshine", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/57c1ee5810247893a3fc33500c08d5b8/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "Wave", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/dddc1ab2353b71ff80f1627a1e3e5f64/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "Why Love", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/6e1ad63b14bb184c957d0887f1097e43/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "Yoga", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/c994c161b1d0f25c8d33afacc8ed75d6/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "Awodi", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/57c1ee5810247893a3fc33500c08d5b8/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Dupe", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/f15012ed6d84db07276cff80e8dcd75f/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Fuji Vibe", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/9b36905d4dcb4eb744bb219d311a52e5/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Great Guy", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/57c1ee5810247893a3fc33500c08d5b8/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "I Believe", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/57c1ee5810247893a3fc33500c08d5b8/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Mentally", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/9b36905d4dcb4eb744bb219d311a52e5/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Mood", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/9b36905d4dcb4eb744bb219d311a52e5/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Muse", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/f15012ed6d84db07276cff80e8dcd75f/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "My Heart", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/9b36905d4dcb4eb744bb219d311a52e5/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Olorun", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/57c1ee5810247893a3fc33500c08d5b8/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Only Me", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/1d8f2c6ca55bf20bb84ef8687ad655b4/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Reason", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/f15012ed6d84db07276cff80e8dcd75f/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Trabaye", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/692c4f384976719fee0db6f5309d7c8d/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Uhh Yeahh", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/9b36905d4dcb4eb744bb219d311a52e5/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "What's Up My G", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/57c1ee5810247893a3fc33500c08d5b8/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Worldwide", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/9b36905d4dcb4eb744bb219d311a52e5/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Baba God", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/692c4f384976719fee0db6f5309d7c8d/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "I Swear", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/9b36905d4dcb4eb744bb219d311a52e5/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Introduction", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/57c1ee5810247893a3fc33500c08d5b8/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Ligali", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/9b36905d4dcb4eb744bb219d311a52e5/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Skating", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/9b36905d4dcb4eb744bb219d311a52e5/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Start", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/9b36905d4dcb4eb744bb219d311a52e5/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Sunmomi", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/f15012ed6d84db07276cff80e8dcd75f/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Suru", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/9b36905d4dcb4eb744bb219d311a52e5/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Military", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/4b901e7360f07f9ad792b47fe9b52e5f/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Whine", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/9b36905d4dcb4eb744bb219d311a52e5/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Bandana", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/3a0ea8b02098effdf5ecce496d515176/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 7 }, { c: "US", level: "Gold" }, { c: "UK", level: "Silver" }, { c: "NZ", level: "Gold" }] },
      { title: "99", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/3e2739afe89b70d123d223f12e6f5d92/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 3 }] },
      { title: "Bad Girl", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/2538836fe7ba780c5a3a4c04aef4fac5/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "Happiness", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/1aca731992c29efe91ca4639235a69c8/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "No Competition", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/89d5885fe38a406504224ed98c1ab605/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "Palazzo", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/0bcd709f154f3696394779095ad0c3c9/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "Stubborn", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/8ecef1fd19cf7846a2fe2cf0e3ef3532/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "2Factor", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/0dd0b79a37a28f75ab7f61b38d0dccda/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Bust Down", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/aab01b2d1bb04ed44066415cd622b0b6/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Che Che", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/1984fe149317952b26571c66ffe624dd/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Getting Paid", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/77fc9f281aabc0cfb5c17649afe08c8c/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Jogodo", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/a4c216574fd4d381c73a4df2f512f599/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Loaded", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/9b03df03bca455a07bd0e11fc06f85d3/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "New Religion", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/01b08635a150d3221c128ea77d024b91/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Uptown Disco", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/1d54453224f17a5f5271d50f793fca7b/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Alaye", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/a4c216574fd4d381c73a4df2f512f599/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Gold", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/37a1e393eac1f82ef88031629a1eeffb/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Turbulence", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/a4c216574fd4d381c73a4df2f512f599/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Blessings", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/af30a7aeb43913343236936ca5237084/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Get It Right", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/66c0e3ff739ce671cee90fea6eb1047c/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Goodbye (Warm Up)", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/d096ea1c1019d1af67c0a2e434890e1e/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Iskolodo", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/a4c216574fd4d381c73a4df2f512f599/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Satisfaction", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/332d8393d5c9e2d7c5345b8e5fd2a049/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
    ],
    charts: [
      { title: "Active", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/678e2eec76ee9bd39c394da63d24b4b9/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }, { c: "UK", peak: 58 }, { c: "IE", peak: 88 }, { c: "CA", peak: 95 }, { c: "GLBX", peak: 156 }, { c: "GLB", peak: 176 }] },
      { title: "Jogodo", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a4c216574fd4d381c73a4df2f512f599/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }, { c: "UK", peak: 73 }, { c: "GLBX", peak: 75 }, { c: "GLB", peak: 120 }] },
      { title: "Turbulence", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a4c216574fd4d381c73a4df2f512f599/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }, { c: "UK", peak: 76 }, { c: "GLBX", peak: 131 }, { c: "GLB", peak: 178 }] },
      { title: "Terminator", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/f15012ed6d84db07276cff80e8dcd75f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }, { c: "UK", peak: 82 }, { c: "IE", peak: 91 }, { c: "GLBX", peak: 153 }, { c: "GLB", peak: 172 }] },
      { title: "Lonely At The Top", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/57c1ee5810247893a3fc33500c08d5b8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }, { c: "UK", peak: 90 }] },
      { title: "Amapiano", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ca53dc32e25c8249389aa28d80ad8fe7/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }, { c: "UK", peak: 86 }] },
      { title: "Badman Gangsta", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/15071ecd8b0292000edb00d1152ff166/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }, { c: "FR", peak: 41 }] },
      { title: "Bandana", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/3a0ea8b02098effdf5ecce496d515176/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }, { c: "ZA", peak: 79 }] },
      { title: "Wave", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/dddc1ab2353b71ff80f1627a1e3e5f64/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }, { c: "UK", peak: 41 }, { c: "IE", peak: 82 }] },
      { title: "Gold", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/37a1e393eac1f82ef88031629a1eeffb/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 9 }, { c: "UK", peak: 64 }] },
      { title: "Peace Be Unto You (PBUY)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/f70fc3aeb97c91d07c50ba62d8fa0f57/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Organise", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/f15012ed6d84db07276cff80e8dcd75f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Yoga", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c994c161b1d0f25c8d33afacc8ed75d6/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "02:30", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/57c1ee5810247893a3fc33500c08d5b8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "MMS", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9b36905d4dcb4eb744bb219d311a52e5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "No Competition", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/89d5885fe38a406504224ed98c1ab605/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "99", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/3e2739afe89b70d123d223f12e6f5d92/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "WORSHIP", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/580fc298c0319c8037b1062f389790b0/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }, { c: "SR", peak: 2 }] },
      { title: "Gratitude", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6e1ad63b14bb184c957d0887f1097e43/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }, { c: "GLBX", peak: 131 }] },
      { title: "Forgiveness", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6e1ad63b14bb184c957d0887f1097e43/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }, { c: "GLBX", peak: 141 }] },
      { title: "Chanel (Blaqbonez ft. Asake)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9bf17dcba25cf3ae10aa25070e72b58e/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }, { c: "GLBX", peak: 185 }] },
      { title: "Sungba (Remix) (ft. Burna Boy)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/671d8a1ee4c2d4ca3e7c32877bbfee6a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Omo Ope (ft. Olamide)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/636b24b8b52148a55ce3bf9c263ba19e/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Bad Girl", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/2538836fe7ba780c5a3a4c04aef4fac5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "Basquiat", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/57c1ee5810247893a3fc33500c08d5b8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "Getting Paid", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/77fc9f281aabc0cfb5c17649afe08c8c/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "Joha", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/f15012ed6d84db07276cff80e8dcd75f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "New Religion", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/01b08635a150d3221c128ea77d024b91/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "Stubborn", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/8ecef1fd19cf7846a2fe2cf0e3ef3532/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "2Factor", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/0dd0b79a37a28f75ab7f61b38d0dccda/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 3 }] },
      { title: "Alaye", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a4c216574fd4d381c73a4df2f512f599/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 3 }] },
      { title: "Loaded", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9b03df03bca455a07bd0e11fc06f85d3/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 3 }] },
      { title: "Only Me", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/1d8f2c6ca55bf20bb84ef8687ad655b4/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 3 }] },
      { title: "Che Che", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/1984fe149317952b26571c66ffe624dd/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 4 }] },
      { title: "Eja Meja", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/065baff6ae2b9caecf19bb6aa423644a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 4 }] },
      { title: "MCBH", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6e1ad63b14bb184c957d0887f1097e43/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 4 }] },
      { title: "Palazzo (SPINALL & Asake)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/82fcbd3bcbb8d3a79247dba426b79f53/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "Why Love", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6e1ad63b14bb184c957d0887f1097e43/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 5 }] },
      { title: "Sunshine", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/57c1ee5810247893a3fc33500c08d5b8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 5 }] },
      { title: "Bust Down", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/aab01b2d1bb04ed44066415cd622b0b6/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 5 }] },
      { title: "Happiness", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/1aca731992c29efe91ca4639235a69c8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 5 }] },
      { title: "Iskolodo", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a4c216574fd4d381c73a4df2f512f599/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 5 }] },
      { title: "Rora", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6e1ad63b14bb184c957d0887f1097e43/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 5 }] },
      { title: "Dull", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/f15012ed6d84db07276cff80e8dcd75f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 6 }] },
      { title: "Oba", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6e1ad63b14bb184c957d0887f1097e43/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 6 }] },
      { title: "Uptown Disco", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/1d54453224f17a5f5271d50f793fca7b/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 6 }] },
      { title: "Wa", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6e1ad63b14bb184c957d0887f1097e43/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 6 }] },
      { title: "Mood", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9b36905d4dcb4eb744bb219d311a52e5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 7 }] },
      { title: "Nzaza", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/f15012ed6d84db07276cff80e8dcd75f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 8 }] },
      { title: "Fuji Vibe", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9b36905d4dcb4eb744bb219d311a52e5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 9 }] },
      { title: "Amen", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6e1ad63b14bb184c957d0887f1097e43/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 9 }] },
      { title: "Goodbye (Warm Up)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/d096ea1c1019d1af67c0a2e434890e1e/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 9 }] },
      { title: "Dupe", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/f15012ed6d84db07276cff80e8dcd75f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 10 }] },
      { title: "Olorun", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/57c1ee5810247893a3fc33500c08d5b8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 10 }] },
      { title: "Asambe", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6e1ad63b14bb184c957d0887f1097e43/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 11 }] },
      { title: "C'mon Look!", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/66d62731e603f1e0d72252eaec108d79/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 11 }] },
      { title: "Get It Right", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/66c0e3ff739ce671cee90fea6eb1047c/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 12 }] },
      { title: "Mogbe", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/57c1ee5810247893a3fc33500c08d5b8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 12 }] },
      { title: "Remember", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/57c1ee5810247893a3fc33500c08d5b8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 13 }] },
      { title: "Ototo", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/f15012ed6d84db07276cff80e8dcd75f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 14 }] },
      { title: "Skilful", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6e1ad63b14bb184c957d0887f1097e43/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 14 }] },
      { title: "Suru", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9b36905d4dcb4eb744bb219d311a52e5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 14 }] },
      { title: "I Believe", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/57c1ee5810247893a3fc33500c08d5b8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 15 }] },
      { title: "Awodi", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/57c1ee5810247893a3fc33500c08d5b8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 17 }] },
      { title: "Muse", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/f15012ed6d84db07276cff80e8dcd75f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 18 }] },
      { title: "What's Up My G", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/57c1ee5810247893a3fc33500c08d5b8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 18 }] },
      { title: "Worldwide", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9b36905d4dcb4eb744bb219d311a52e5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 18 }] },
      { title: "My Heart", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9b36905d4dcb4eb744bb219d311a52e5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 19 }] },
      { title: "Reason", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/f15012ed6d84db07276cff80e8dcd75f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 20 }] },
      { title: "THAT GIRL!", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/868b5607719ea2740a79887299cdb5be/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 20 }] },
      { title: "Uhh Yeahh", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9b36905d4dcb4eb744bb219d311a52e5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 20 }] },
      { title: "Mentally", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9b36905d4dcb4eb744bb219d311a52e5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 21 }] },
      { title: "Satisfaction", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/332d8393d5c9e2d7c5345b8e5fd2a049/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 21 }] },
      { title: "Start", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9b36905d4dcb4eb744bb219d311a52e5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 23 }] },
      { title: "Sunmomi", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/f15012ed6d84db07276cff80e8dcd75f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 23 }] },
      { title: "Skating", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9b36905d4dcb4eb744bb219d311a52e5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 24 }] },
      { title: "Ako (Live in London)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/d3d1d769407f8180412a67a4f9ef7c85/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 28 }] },
      { title: "Great Guy", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/57c1ee5810247893a3fc33500c08d5b8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 28 }] },
      { title: "I Swear", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9b36905d4dcb4eb744bb219d311a52e5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 31 }] },
      { title: "Introduction", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/57c1ee5810247893a3fc33500c08d5b8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 31 }] },
      { title: "Ligali", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9b36905d4dcb4eb744bb219d311a52e5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 33 }] },
      { title: "Whine", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9b36905d4dcb4eb744bb219d311a52e5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 38 }] },
      { title: "Blessings (Remix)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/af30a7aeb43913343236936ca5237084/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 39 }] },
      { title: "Ego (Live in London)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/d3d1d769407f8180412a67a4f9ef7c85/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 49 }] },
      { title: "Military", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/4b901e7360f07f9ad792b47fe9b52e5f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 58 }] },
      { title: "Trabaye", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/692c4f384976719fee0db6f5309d7c8d/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 24 }] },
      { title: "BROTHER", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/fd1bb6032dce468651e87bb2a4e4daec/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 89 }] },
      // ── Charts sweep, 2 Oct 2026 (docs/sweeps/charts-sweep-2026-10-02.md) ──
      { title: "Bad Boy (Live in London)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/d3d1d769407f8180412a67a4f9ef7c85/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 70 }] },
      { title: "Psycho (Live in London)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/d3d1d769407f8180412a67a4f9ef7c85/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 71 }] },
      // IKEBE 3000, NG 5: TurnTable's Official Nigeria Top 100, on it since the issue of 8 Oct 2026, credited to Blaqbonez ft. Asake; every issue to 10 Dec 2026 read on 18 Dec 2026 (docs/sweeps/turntable-refresh-2026-12-18.md).
      { title: "IKEBE 3000", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9bf17dcba25cf3ae10aa25070e72b58e/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 5 }] },
      // Aloe Vera, NG 31: TurnTable's Official Nigeria Top 100, on it since the issue of 12 Nov 2026, credited to Skepta ft. Asake; every issue to 10 Dec 2026 read on 18 Dec 2026 (docs/sweeps/turntable-refresh-2026-12-18.md).
      { title: "Aloe Vera", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/3074abf102bd38e5ea6f05abf2200fae/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 31 }] },
      // Playtime, NG 87: TurnTable's Official Nigeria Top 100, on it since the issue of 19 Nov 2026, credited to Shenseea & Asake; every issue to 10 Dec 2026 read on 18 Dec 2026 (docs/sweeps/turntable-refresh-2026-12-18.md).
      { title: "Playtime", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/309837b4d90712c6fc68cf6d7e6fb61e/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 87 }] },
      { title: "Lungu Boy", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/9b36905d4dcb4eb744bb219d311a52e5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }, { c: "UK", peak: 15 }, { c: "IE", peak: 42 }, { c: "CA", peak: 54 }, { c: "CH", peak: 97 }, { c: "BE", peak: 167 }, { c: "US", peak: 115 }, ] },
      { title: "Mr. Money With The Vibe", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/f15012ed6d84db07276cff80e8dcd75f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }, { c: "UK", peak: 22 }, { c: "IE", peak: 27 }, { c: "CA", peak: 96 }, { c: "US", peak: 66 }, ] },
      { title: "M$NEY", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/6e1ad63b14bb184c957d0887f1097e43/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }, { c: "UK", peak: 27 }, { c: "IE", peak: 58 }, { c: "CA", peak: 69 }, { c: "PT", peak: 160 }] },
      { title: "Work of Art", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/57c1ee5810247893a3fc33500c08d5b8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }, { c: "UK", peak: 20 }, { c: "IE", peak: 59 }, { c: "US", peak: 66 }] },
      { title: "REAL, Vol. 1 – EP", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/a4c216574fd4d381c73a4df2f512f599/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "M$NEY Live In London (Spotify Live)", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/d3d1d769407f8180412a67a4f9ef7c85/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "Ololade Asake – EP", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/692c4f384976719fee0db6f5309d7c8d/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 15 }] },
    ],
  },
  {
    slug: "omah-lay",
    name: "Omah Lay",
    fullName: "Stanley Omah Didia",
    country: "Nigeria",
    flag: "🇳🇬",
    hook: "Two French Diamonds — “soso” and Jul's “Namek” — and certifications in nine countries.",
    spotifyId: "5yOvAmpIR7hVxiS6Ls5DPO",
    wikipedia: "https://en.wikipedia.org/wiki/Omah_Lay",
    image: "https://i.scdn.co/image/ab6761610000e5eb35ba3ee6067196268c5528cb",
    verifiedOn: AFROBEATS_VERIFIED_ON_28,
    swept: true,
    chartPublished: { entries: 102, territories: 18, no1s: 9 },
    releases: [
      { title: "Boy Alone", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/e51306cd0211b33a043b1fef073026e5/500x500-000000-80-0-0.jpg", certs: [{ c: "FR", level: "Gold" }, { c: "UK", level: "Silver" }] },
      { title: "soso", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/e51306cd0211b33a043b1fef073026e5/500x500-000000-80-0-0.jpg", certs: [{ c: "FR", level: "Diamond" }, { c: "NG", level: "Platinum", x: 6 }, { c: "PT", level: "Platinum" }, { c: "CA", level: "Platinum" }, { c: "US", level: "Gold" }, { c: "ES", level: "Gold" }, { c: "UK", level: "Silver" }] },
      { title: "Understand", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/ebaba8c1ec645c396628a92f7aca871b/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 4 }, { c: "FR", level: "Gold" }, { c: "CA", level: "Gold" }, { c: "PT", level: "Gold" }, { c: "UK", level: "Silver" }] },
      { title: "Holy Ghost", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/5b4fd7e67b985be9489dbf58dc74497b/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 4 }, { c: "FR", level: "Gold" }] },
      { title: "Attention", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/ae9663b409e03e98646161728b176979/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }, { c: "CA", level: "Gold" }] },
      { title: "Reason", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/fc81a1daef5228b3e31fb1f37bc1ad67/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 5 }] },
      { title: "Godly", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/ed64774f56cf5d0f3fcb8e25c9fe39f6/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 3 }] },
      { title: "I'm A Mess", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/e51306cd0211b33a043b1fef073026e5/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 3 }] },
      { title: "Woman", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/1724f66c550648b497bd7ccec64b9179/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      // 2 Oct 2026 — TCSN live id 136 ("Bad Influence | Asake | Platinum_2"),
      // archive ids 457 (Platinum) and 1496 (Platinum_2). No Asake recording of
      // the title exists; it is Omah Lay's 2020 single, track 4 of Get Layd.
      // Applied on Paul's ruling, as Rema's "Smooth Criminal" and Ayra Starr's
      // "Many Roads". Sleeve: Get Layd's (his "Damn", "Lo Lo", "Ye Ye Ye").
      { title: "Bad Influence", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/c9d87c5a3f02efbf52b0a27d553f1a87/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "Bend You", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/e51306cd0211b33a043b1fef073026e5/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "It's Yours", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/fc81a1daef5228b3e31fb1f37bc1ad67/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Moving", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/f913fed89932ceb56f7809aa7f811c0c/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Waist", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/39ef498a2ba8764bae8c87f00ae13441/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Can't Relate", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/ed64774f56cf5d0f3fcb8e25c9fe39f6/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Come Closer", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/fc81a1daef5228b3e31fb1f37bc1ad67/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Confession", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/ed64774f56cf5d0f3fcb8e25c9fe39f6/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Damn", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/c9d87c5a3f02efbf52b0a27d553f1a87/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Damn (Remix)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/e5b4b8f46e89adf757a3133770aea42e/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Joanna", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/fc81a1daef5228b3e31fb1f37bc1ad67/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Lo Lo", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/c9d87c5a3f02efbf52b0a27d553f1a87/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "My Bebe", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/ed64774f56cf5d0f3fcb8e25c9fe39f6/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Safe Haven", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/e51306cd0211b33a043b1fef073026e5/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Temptations", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/e51306cd0211b33a043b1fef073026e5/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "You", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/5d6f7e168ec16377ae3bfa88dbf1ebb5/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Do Not Disturb", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/1b2bca57a7cfd3a6b2435783d6e810f1/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Free My Mind", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/f29cb71b391aa82400f19692ea6374d4/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Hello Brother", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/ef0cdba98ec2ded511a923054520c656/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "How To Luv", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/e51306cd0211b33a043b1fef073026e5/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "I", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/b38a20520a3084e0e07332273a98158a/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Imagine", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/fc81a1daef5228b3e31fb1f37bc1ad67/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Never Forget", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/fc81a1daef5228b3e31fb1f37bc1ad67/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Recognize", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/e51306cd0211b33a043b1fef073026e5/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Ye Ye Ye", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/c9d87c5a3f02efbf52b0a27d553f1a87/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Infinity", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/2f5c91242bfb5ed7be4ccb2b435b6f7f/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 3 }, { c: "UK", level: "Silver" }] },
      { title: "Forever (Remix)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/ada9bcfee9900dd72f862562ae032550/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }, { c: "ZA", level: "Platinum" }] },
      // 14 Nov 2026 — NG 4× → 5× Platinum, Davido's record with him: TurnTable's own
      // article 2242 (23 Aug 2026, https://turntablecharts.com/news/2242), 80
      // million streams and a 5× Platinum certification, against the register's
      // "With You (Davido) | Davido ft. Omah Lay | Platinum_4" (live position 25).
      // Paul's ruling, 14 Nov 2026: TurnTable's own articles count as the body's
      // announcement (docs/sweeps/targeted-sweep-2026-11-14.md).
      { title: "With You", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/08304eb172098540c635de98530d4929/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 5, source: "announcement", announced: { via: "its own news site", on: "2026-08-23" } }] },
      { title: "My Dealer", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/aaa4960d22af1e2e24af2d80c99594b6/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 3 }] },
      { title: "Philo", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/1bf6a908848c2b2af94e3dd83423b6b3/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "Isaka (6AM)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/d015c74bed325b8928343913858fb3c2/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Last Time", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/3772b0b5eabc8b7efd2ba401dd555fc4/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Pami", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/bd76a1b1daca04cea85edf1c9b022a27/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Namek", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/aed5606a9b6dd1485de036b6852d08ce/500x500-000000-80-0-0.jpg", certs: [{ c: "FR", level: "Diamond" }] },
      { title: "Bad", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/f31fc975fcb1a6ea4130d536558ecd96/500x500-000000-80-0-0.jpg", certs: [{ c: "FR", level: "Gold" }] },
      { title: "Another Vibe", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/9f09fad4dd68b71ecf233d253580ae84/500x500-000000-80-0-0.jpg", certs: [{ c: "DE", level: "Gold" }] },
      { title: "My Healer", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/ff869559b2b6b876cc2b7811bb7e4436/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "People", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/0dda3f7dc6c530814d51c9cb6eca57be/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Pronto", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/471c33b06470fd0025cb1beb9f587e71/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
    ],
    charts: [
      { title: "Attention", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ae9663b409e03e98646161728b176979/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 4 }, { c: "CA", peak: 45 }, { c: "CH", peak: 49 }, { c: "NL", peak: 62 }, { c: "GLBX", peak: 73 }, { c: "GLB", peak: 74 }, { c: "UK", peak: 76 }, { c: "IE", peak: 78 }, { c: "SE", peak: 87 }, { c: "ZA", peak: 91 }, { c: "PT", peak: 158 }] },
      { title: "soso", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/e51306cd0211b33a043b1fef073026e5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }, { c: "CH", peak: 52 }, { c: "NL", peak: 79 }, { c: "FR", peak: 174 }, { c: "PT", peak: 196 }] },
      { title: "Another Vibe", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9f09fad4dd68b71ecf233d253580ae84/500x500-000000-80-0-0.jpg", entries: [{ c: "CH", peak: 13 }, { c: "DE", peak: 17 }, { c: "LU", peak: 24 }, { c: "AT", peak: 25 }] },
      { title: "Namek", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/aed5606a9b6dd1485de036b6852d08ce/500x500-000000-80-0-0.jpg", entries: [{ c: "FR", peak: 2 }, { c: "CH", peak: 42 }, { c: "BE", peak: 50 }] },
      { title: "With You", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/08304eb172098540c635de98530d4929/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }, { c: "SR", peak: 7 }, { c: "UK", peak: 85 }] },
      { title: "Bad", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/f31fc975fcb1a6ea4130d536558ecd96/500x500-000000-80-0-0.jpg", entries: [{ c: "FR", peak: 9 }] },
      { title: "Woman", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/1724f66c550648b497bd7ccec64b9179/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 5 }, { c: "ZA", peak: 100 }] },
      { title: "reason", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/fc81a1daef5228b3e31fb1f37bc1ad67/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Holy Ghost", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/5b4fd7e67b985be9489dbf58dc74497b/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Waist", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/39ef498a2ba8764bae8c87f00ae13441/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }, { c: "SR", peak: 20 }] },
      { title: "Moving", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/f913fed89932ceb56f7809aa7f811c0c/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "MY HEALER", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ff869559b2b6b876cc2b7811bb7e4436/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "I AM", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b38a20520a3084e0e07332273a98158a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "Soweto (Remix)", kind: "Singles", cover: "https://i.scdn.co/image/ab67616d0000b27330710c06252084a0e2dbc0c3", entries: [{ c: "NG", peak: 4 }] },
      { title: "DON'T LOVE ME", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b38a20520a3084e0e07332273a98158a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 4 }] },
      { title: "Philo", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/1bf6a908848c2b2af94e3dd83423b6b3/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 5 }] },
      { title: "My Dealer", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/aaa4960d22af1e2e24af2d80c99594b6/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 5 }] },
      { title: "ANGELS", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/400fd12df115a4aa37e3464e41658563/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 5 }] },
      { title: "People", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/0dda3f7dc6c530814d51c9cb6eca57be/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 6 }] },
      { title: "ARTIFICIAL HAPPINESS", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b38a20520a3084e0e07332273a98158a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 6 }] },
      { title: "CANADA BREEZE", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b38a20520a3084e0e07332273a98158a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 7 }] },
      { title: "COPING MECHANISM", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b38a20520a3084e0e07332273a98158a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 8 }] },
      { title: "Isaka II (6am)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/d015c74bed325b8928343913858fb3c2/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 10 }] },
      { title: "i'm a mess", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/e51306cd0211b33a043b1fef073026e5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 12 }, { c: "SR", peak: 19 }] },
      { title: "WATER SPIRIT", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b38a20520a3084e0e07332273a98158a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 14 }] },
      { title: "JAH JAH KNOWS", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b38a20520a3084e0e07332273a98158a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 15 }] },
      { title: "JULIA", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b38a20520a3084e0e07332273a98158a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 19 }] },
      { title: "MARY GO ROUND", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b38a20520a3084e0e07332273a98158a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 21 }] },
      { title: "Last Time", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/3772b0b5eabc8b7efd2ba401dd555fc4/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 23 }] },
      { title: "Gut Genug", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/f4f5c145b06c62888141b2a7eabad4b3/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 24 }] },
      { title: "AMEN", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b38a20520a3084e0e07332273a98158a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 29 }] },
      { title: "bend you", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/e51306cd0211b33a043b1fef073026e5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 32 }] },
      { title: "it's yours", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/fc81a1daef5228b3e31fb1f37bc1ad67/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 33 }] },
      { title: "One Call", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a9b6e5da215b7be592fcfc2bfe966703/500x500-000000-80-0-0.jpg", entries: [{ c: "SR", peak: 8 }, { c: "NG", peak: 35 }] },
      // TurnTable week 37 (10 Sep 2026): debut at 35, credited "bees & honey, OMAH LAY, BEAM & Gyptian" on the chart body's own line — a featured entry under the lead-and-featured rule, as Gut Genug is. Read 17 Sep 2026.
      // SR 17: Nationale Top 40 (Suriname), 10 to 17 December 2026, https://nationaletop40.sr/top40-10-tot-en-met-17-december-2026/, read 22 Dec 2026.
      { title: "As We Get High", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b4d2ad60759dd994a1a8440baa1c61e8/500x500-000000-80-0-0.jpg", entries: [{ c: "SR", peak: 17, note: "Peak still open — still on the Nationale Top 40 (No. 17) on the 17–24 Dec 2026 list, the newest when read 22 Dec 2026." }, { c: "NG", peak: 25, note: "Peak still open — still on the Top 100 when read 2 Oct 2026, 3 weeks in (10 to 24 Sep 2026), after reaching No. 25 on 17 Sep." }] },
      { title: "temptations", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/e51306cd0211b33a043b1fef073026e5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 47 }] },
      { title: "understand", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ebaba8c1ec645c396628a92f7aca871b/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "how to luv", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/e51306cd0211b33a043b1fef073026e5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 68 }] },
      { title: "Blessings", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/02e3bf9a87b002f4e52e9395e8a7348b/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 79 }] },
      { title: "Damn", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c9d87c5a3f02efbf52b0a27d553f1a87/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 25, note: "The best printing titled \"Damn\" (19 Nov 2020). The No. 11 printings of that month are titled \"Damn (Remix)\", ft. 6lack, and are not counted here." }] },
      { title: "i", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b38a20520a3084e0e07332273a98158a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 85 }] },
      { title: "safe haven", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/e51306cd0211b33a043b1fef073026e5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 88 }] },
      { title: "never forget", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/fc81a1daef5228b3e31fb1f37bc1ad67/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 90 }] },
      { title: "recognize", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/e51306cd0211b33a043b1fef073026e5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 94 }] },
      // ── Charts sweep, 2 Oct 2026 (docs/sweeps/charts-sweep-2026-10-02.md) ──
      // SR 5: Nationale Top 40 (Suriname), 19 to 26 November 2026, https://nationaletop40.sr/top-40-12-19-november-2026/, read 22 Dec 2026.
      { title: "Company", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6d9ca878974f4d47b8d671a0ea95ecd2/500x500-000000-80-0-0.jpg", entries: [{ c: "MK", peak: 4, note: "Radiomonitor's widget shows the current week only; read 2 Oct 2026, the run's best may be higher." }, { c: "SR", peak: 5, note: "Peak still open — still on the Nationale Top 40 (No. 27) on the 17–24 Dec 2026 list, the newest when read 22 Dec 2026." }, { c: "NG", peak: 62, note: "Peak still open — still on the Top 100 when read 2 Oct 2026, 1 week in (24 Sep 2026)." }] },
      { title: "Godly", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ed64774f56cf5d0f3fcb8e25c9fe39f6/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Forever (Remix)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ada9bcfee9900dd72f862562ae032550/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Infinity", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/2f5c91242bfb5ed7be4ccb2b435b6f7f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "Pronto", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/471c33b06470fd0025cb1beb9f587e71/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 3 }] },
      { title: "Peaches (Masterkraft Remix)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/0b1bb26adc7a30d3cd3c8c8b0235c27a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 4 }] },
      { title: "Free My Mind", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/f29cb71b391aa82400f19692ea6374d4/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 7 }] },
      { title: "PAMI", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/bd76a1b1daca04cea85edf1c9b022a27/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 12 }] },
      { title: "My Bebe", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ed64774f56cf5d0f3fcb8e25c9fe39f6/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 12 }] },
      { title: "Can't Relate", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ed64774f56cf5d0f3fcb8e25c9fe39f6/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 18 }] },
      { title: "Bad Influence", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c9d87c5a3f02efbf52b0a27d553f1a87/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 20 }] },
      { title: "Confession", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ed64774f56cf5d0f3fcb8e25c9fe39f6/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 22 }] },
      { title: "Lo Lo", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c9d87c5a3f02efbf52b0a27d553f1a87/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 32 }] },
      { title: "You", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/5d6f7e168ec16377ae3bfa88dbf1ebb5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 40 }] },
      { title: "joanna", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/fc81a1daef5228b3e31fb1f37bc1ad67/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 41 }] },
      { title: "imagine", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/fc81a1daef5228b3e31fb1f37bc1ad67/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 44 }] },
      { title: "come closer", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/fc81a1daef5228b3e31fb1f37bc1ad67/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 45 }] },
      { title: "Abeg", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/e12d6bb8005b278593e0d0d2b6aebc64/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 49 }] },
      { title: "Take It On (Sprite Limelight)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/5850c8b89e4f4726c16ef035da9edaf4/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 85 }] },
      { title: "10 Toes", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/4a86b9640c901038e282fbf0a1b6258b/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 87 }] },
      { title: "Boy Alone", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/e51306cd0211b33a043b1fef073026e5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }, { c: "NL", peak: 42 }, { c: "CH", peak: 82 }, { c: "FR", peak: 106 }, { c: "BE", peak: 158 }] },
      { title: "CLARITY OF MIND", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/b38a20520a3084e0e07332273a98158a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Get Layd", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/c9d87c5a3f02efbf52b0a27d553f1a87/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 29 }] },
      { title: "What Have We Done", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/ed64774f56cf5d0f3fcb8e25c9fe39f6/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 31 }] },
      { title: "BACK TO LAGOS", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/585803a576ab859fac7aaf8a9e8741fd/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 19 }] },
      { title: "TAKE", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/585803a576ab859fac7aaf8a9e8741fd/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 86 }] },
    ],
  },
  {
    slug: "seyi-vibez",
    name: "Seyi Vibez",
    fullName: "Balogun Afolabi Oluwaloseyi",
    country: "Nigeria",
    flag: "🇳🇬",
    // "the most home-market record here" crowned a limitation as a superlative —
    // a ranking on a metric nobody measures. Paul called the tone out; the fact
    // states itself, and "so far" leaves the door open rather than closing it.
    hook: "103 certifications and 130 chart entries, every one of them Nigerian — a record built at home, so far.",
    spotifyId: "4zmZ8lVLzGc84S4v2B1rLx",
    wikipedia: "https://en.wikipedia.org/wiki/Seyi_Vibez",
    image: "https://i.scdn.co/image/ab6761610000e5eb9902f473df31601d5938e0bd",
    verifiedOn: AFROBEATS_VERIFIED_ON_42,
    swept: true,
    chartPublished: { entries: 130, territories: 1, no1s: 14 },
    releases: [
      // 23 Dec 2026 — NG Platinum, at TCSN's album levels: Vibez Inc's mixtape, Seyi Vibez co-billed, certified in TurnTable's
      // own article 1344 (21 July 2024, https://turntablecharts.com/news/1344). No readable
      // state of the register holds a row for it. TurnTable's own articles count as the body's announcement (Paul's ruling, 14 Nov 2026).
      { title: "Vibez Incorporation Mixtape, Vol. 1", kind: "Albums", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/99/76/cb/9976cba2-b8af-72b3-1619-a765443cbc30/196922974915_Cover.jpg/600x600bb.jpg", certs: [{ c: "NG", level: "Platinum", source: "announcement", announced: { via: "its own news site", on: "2024-07-21" } }] },
      { title: "Cana", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/7811d182331cada5bb161fbb2edf0f40/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 6 }] },
      { title: "Different Pattern", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/7811d182331cada5bb161fbb2edf0f40/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 4 }] },
      { title: "Doha", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/44b6b558a027125f253bbf9538541db4/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 4 }] },
      { title: "Man Of The Year", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/c8ebad7f5af3f521ca579199d9e05150/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 4 }] },
      { title: "Karma", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/c8ebad7f5af3f521ca579199d9e05150/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 3 }] },
      { title: "Mario Kart", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/aa8d9ee07662959c9f52b4e9282a0f54/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 3 }] },
      { title: "Pressure", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/ee26d796ad7fe0cc761309d449f775ae/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 3 }] },
      { title: "Shaolin", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/aa8d9ee07662959c9f52b4e9282a0f54/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 3 }] },
      { title: "Bullion Van", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/0329b1f6bbf2ecd84127850e6939055d/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "Chance (Na Ham)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/bd6ee4f7ca4e570c6a0b6319f7e57730/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "Dejavu", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/6954c3e880713a3d27089b7a0ad8570d/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "Happy Song", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/aa8d9ee07662959c9f52b4e9282a0f54/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "Hat-Trick", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/6954c3e880713a3d27089b7a0ad8570d/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "234", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/bd6ee4f7ca4e570c6a0b6319f7e57730/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Apala Interlude", kind: "Lead singles", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Bank Of America", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/bd6ee4f7ca4e570c6a0b6319f7e57730/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "BD Baby", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/bd6ee4f7ca4e570c6a0b6319f7e57730/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Billion Dollar", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/bd6ee4f7ca4e570c6a0b6319f7e57730/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Casablanca", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/44b6b558a027125f253bbf9538541db4/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Catalyst", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/3f47680977ad5f31c014b7d49127ce8a/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Darling", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/bd6ee4f7ca4e570c6a0b6319f7e57730/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Fuji Moto", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/4f0e7e1508278c9c558f8e0a6ea0de3b/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "How Are You", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/65338596d2138717cab1e115fd412599/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Hushpuppi", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/c8ebad7f5af3f521ca579199d9e05150/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Ife", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/bd6ee4f7ca4e570c6a0b6319f7e57730/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Kun Faya Kun (Be And It Is)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/bd6ee4f7ca4e570c6a0b6319f7e57730/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Lagos", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/44b6b558a027125f253bbf9538541db4/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Macho", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/aa8d9ee07662959c9f52b4e9282a0f54/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Santorini", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/44b6b558a027125f253bbf9538541db4/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Shazam", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/7811d182331cada5bb161fbb2edf0f40/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Today", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/7811d182331cada5bb161fbb2edf0f40/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Amdallah", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/cba92c4f3d0ded5e303929474c745828/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Gangsta", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/bd6ee4f7ca4e570c6a0b6319f7e57730/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Para Boi", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/48381e9f42170865f4eaa548d3b014c4/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Psalm 23", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/bd6ee4f7ca4e570c6a0b6319f7e57730/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "90's", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/83b784692505844a0ce0b4ba3b99029a/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Abu Dhabi", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/44b6b558a027125f253bbf9538541db4/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Alaska", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/48381e9f42170865f4eaa548d3b014c4/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Albert Einstein", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/44b6b558a027125f253bbf9538541db4/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "All The Time", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/c8ebad7f5af3f521ca579199d9e05150/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Ama", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/06/b5/8c/06b58c80-1956-1523-f5ef-025c8c432807/199316326895_cover.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Big Vibe", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/3f47680977ad5f31c014b7d49127ce8a/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Blacka Rhythm", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/6954c3e880713a3d27089b7a0ad8570d/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Flakky", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/c8ebad7f5af3f521ca579199d9e05150/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "For The Gods", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/6954c3e880713a3d27089b7a0ad8570d/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Fuji Interlude", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/6954c3e880713a3d27089b7a0ad8570d/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Go Low", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/bd6ee4f7ca4e570c6a0b6319f7e57730/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "God Sent", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/3f47680977ad5f31c014b7d49127ce8a/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Highlife Interlude", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/c8ebad7f5af3f521ca579199d9e05150/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "IG Story", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/48381e9f42170865f4eaa548d3b014c4/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "IQ", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/bd6ee4f7ca4e570c6a0b6319f7e57730/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Kingdom", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/6954c3e880713a3d27089b7a0ad8570d/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Manchester", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/44b6b558a027125f253bbf9538541db4/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Migos", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/c8ebad7f5af3f521ca579199d9e05150/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Money Matter", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/6954c3e880713a3d27089b7a0ad8570d/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "My Healer", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/ff869559b2b6b876cc2b7811bb7e4436/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Pay Day", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/e6874b471174dff6f025936ea962ad41/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Professor", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/c8ebad7f5af3f521ca579199d9e05150/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Saro", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/bd6ee4f7ca4e570c6a0b6319f7e57730/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Suddenly", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/6954c3e880713a3d27089b7a0ad8570d/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Superstar", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/3f47680977ad5f31c014b7d49127ce8a/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Trumpet", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/c8ebad7f5af3f521ca579199d9e05150/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Universe", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/4f0e7e1508278c9c558f8e0a6ea0de3b/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Up", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/47b72924cef36764e12e24f894bb0bd9/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Bad Type", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/d48ac7fef1e0a2c9d5bf490ac94bddb7/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "C Major", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/68570c54b8f702872cd1790f55891ef1/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Fuji House", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/06/b5/8c/06b58c80-1956-1523-f5ef-025c8c432807/199316326895_cover.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Fuji Party", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/9b55814d80a5c5ed1ee99d1630fc76d7/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "G.O.A.T", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/48381e9f42170865f4eaa548d3b014c4/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Loml", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/c8ebad7f5af3f521ca579199d9e05150/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "NSNV", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/3f47680977ad5f31c014b7d49127ce8a/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Ogochukwu", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/bd6ee4f7ca4e570c6a0b6319f7e57730/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Over Sabi", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/3f47680977ad5f31c014b7d49127ce8a/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Para Mode", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/3f47680977ad5f31c014b7d49127ce8a/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Professor Peller", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/2e2f037330cfd4fff4ed764ad8e86aaa/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Tortoise Mambo", kind: "Lead singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/06/b5/8c/06b58c80-1956-1523-f5ef-025c8c432807/199316326895_cover.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Gwagwalada", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/7f89da381e2508e30a82f7dc2d18287f/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 5 }] },
      { title: "Instagram", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/c75b2cd0abfbe74aa799b7e04caa9018/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 5 }] },
      { title: "Where I'm From", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/b4fe00e347d44e64c014306d1f5f778b/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 4 }] },
      { title: "99", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/3e2739afe89b70d123d223f12e6f5d92/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 3 }] },
      { title: "Giza", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/1120c9c53e59dcbaffb9d7f77908db16/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 3 }] },
      { title: "Bad Vibes", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/e61faaeb59320961cbd17a1ef7f9e6e7/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "Apala Disco", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/4e44b886a595181a9bc06efabd864b89/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Big Big Things", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/6f160ebeb49e3bcae4edadc24aa7d1cc/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Free", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/3e2739afe89b70d123d223f12e6f5d92/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Ogo", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/79212a851adfab930b307e93a4402cb5/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Realize", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/b8d730f2e9759962519d125a2fe4e4d0/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Set Up", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/47b72924cef36764e12e24f894bb0bd9/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "WhatsApp", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/cc74c9cd480b52460eaa03f4ee75f937/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "247", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/bd47fb7f9480aa36a6a136dc423e30c7/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Bounce", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/541a6bd7704ca3ec57542cd9b964479c/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Let There Be Light", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/0d3b3f15e7c633880a6653e97ab81cd2/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Gang", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/ba2c077cd1d6f4e3b15a2b06c58da85c/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "On God (Vibez Inc, ODUMODUBLVCK & Tml Vibez)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/4bd46ae32cb5d4ceaf64d487aa4bcb07/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Richer", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/cbece273781ad75851cb62a87fe877e2/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "40 BTC", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/7ed287317374905089708c8db5e302ab/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "4ck Up", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/4235ec7d2986f726a07f8093fd2b6061/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Different Conversation Live 4", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/da6a056bf3a91276bdae05ebebe4d535/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Goated", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/b1dc126a2f91edc548817a2f1a55473f/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Malaika", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/ff588634a842a66d624f256a55bfd975/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "No Caution (Gbemidebe)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/eb65f956f5669e899d233fa4e4a41edf/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "On God (Kashy)", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/a6acdb5ee43cbdee9a1bca3b243b89af/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
    ],
    charts: [
      { title: "99", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/3e2739afe89b70d123d223f12e6f5d92/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Gwagwalada", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/7f89da381e2508e30a82f7dc2d18287f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Instagram", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c75b2cd0abfbe74aa799b7e04caa9018/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Pressure", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ee26d796ad7fe0cc761309d449f775ae/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "SHAOLIN", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/aa8d9ee07662959c9f52b4e9282a0f54/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Bad Vibes", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/e61faaeb59320961cbd17a1ef7f9e6e7/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "Giza", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/1120c9c53e59dcbaffb9d7f77908db16/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "GTA", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/4f0e7e1508278c9c558f8e0a6ea0de3b/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      // TurnTable Official Nigeria Top 100, week 37 (issue dated 10 Sep 2026): rank 10, highestPosition 8, 2 weeks — read 17 Sep 2026.
      { title: "BACK 2 U", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/625f9538bb2952a5b160aef95aeb7ed0/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 4, note: "Peak still open — still on the Top 100 when read 2 Oct 2026, 4 weeks in (3 to 24 Sep 2026), after reaching No. 4 on 24 Sep." }] },
      { title: "Hat-Trick", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6954c3e880713a3d27089b7a0ad8570d/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "MY HEALER", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ff869559b2b6b876cc2b7811bb7e4436/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "Different Pattern", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/7811d182331cada5bb161fbb2edf0f40/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 3 }] },
      { title: "Man of the Year", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c8ebad7f5af3f521ca579199d9e05150/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 3 }] },
      { title: "AMA", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/06/b5/8c/06b58c80-1956-1523-f5ef-025c8c432807/199316326895_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 4 }] },
      { title: "Big Big Things", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6f160ebeb49e3bcae4edadc24aa7d1cc/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 4 }] },
      { title: "Cana", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/7811d182331cada5bb161fbb2edf0f40/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 4 }] },
      { title: "Doha", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/44b6b558a027125f253bbf9538541db4/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 4 }] },
      { title: "HAPPY SONG", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/aa8d9ee07662959c9f52b4e9282a0f54/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 5 }] },
      { title: "MARIO KART", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/aa8d9ee07662959c9f52b4e9282a0f54/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 6 }] },
      { title: "Apala Interlude", kind: "Singles", entries: [{ c: "NG", peak: 7 }] },
      { title: "Chance (Na Ham)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/bd6ee4f7ca4e570c6a0b6319f7e57730/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 7 }] },
      { title: "HOW ARE YOU", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/65338596d2138717cab1e115fd412599/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 7 }] },
      { title: "Ogo", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/79212a851adfab930b307e93a4402cb5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 7 }] },
      { title: "OPERA MINI", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/5e37e124be45628fb7dfd24df7f1673d/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 7 }] },
      { title: "Dejavu", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6954c3e880713a3d27089b7a0ad8570d/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 8 }] },
      { title: "FUJI MOTO (single)", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/06/b5/8c/06b58c80-1956-1523-f5ef-025c8c432807/199316326895_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 8 }] },
      { title: "Bounce", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/541a6bd7704ca3ec57542cd9b964479c/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 9 }] },
      { title: "Shazam", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/7811d182331cada5bb161fbb2edf0f40/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 9 }] },
      { title: "MACHO", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/aa8d9ee07662959c9f52b4e9282a0f54/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 11 }] },
      { title: "Para Boi", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/48381e9f42170865f4eaa548d3b014c4/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 11 }] },
      { title: "Richer", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/cbece273781ad75851cb62a87fe877e2/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 11 }] },
      { title: "Where I'm From", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b4fe00e347d44e64c014306d1f5f778b/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 11 }] },
      { title: "Lagos", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/44b6b558a027125f253bbf9538541db4/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 12 }] },
      { title: "Let There Be Light", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/0d3b3f15e7c633880a6653e97ab81cd2/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 12 }] },
      { title: "UP", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/47b72924cef36764e12e24f894bb0bd9/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 12 }] },
      { title: "Free", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/3e2739afe89b70d123d223f12e6f5d92/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 13 }] },
      { title: "Fuji Interlude", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6954c3e880713a3d27089b7a0ad8570d/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 13 }] },
      { title: "Today", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/7811d182331cada5bb161fbb2edf0f40/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 13 }] },
      { title: "WhatsApp", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/cc74c9cd480b52460eaa03f4ee75f937/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 13 }] },
      { title: "UNIVERSE", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/4f0e7e1508278c9c558f8e0a6ea0de3b/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 14 }] },
      { title: "Apala Disco (Remix)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/4e44b886a595181a9bc06efabd864b89/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 15 }] },
      { title: "FUJI PARTY", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9b55814d80a5c5ed1ee99d1630fc76d7/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 16 }] },
      { title: "Casablanca", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/44b6b558a027125f253bbf9538541db4/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 17 }] },
      { title: "Tortoise Mambo", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/06/b5/8c/06b58c80-1956-1523-f5ef-025c8c432807/199316326895_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 18 }] },
      { title: "Amdallah", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/cba92c4f3d0ded5e303929474c745828/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 19 }] },
      { title: "Santorini", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/44b6b558a027125f253bbf9538541db4/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 19 }] },
      { title: "234", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/bd6ee4f7ca4e570c6a0b6319f7e57730/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 21 }] },
      { title: "Bullion Van", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/0329b1f6bbf2ecd84127850e6939055d/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 22 }] },
      { title: "For the Gods", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6954c3e880713a3d27089b7a0ad8570d/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 23 }] },
      { title: "Kun Faya Kun (Be and It Is)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/bd6ee4f7ca4e570c6a0b6319f7e57730/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 23 }] },
      { title: "Alaska", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/48381e9f42170865f4eaa548d3b014c4/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 24 }] },
      { title: "FUJI HOUSE", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/06/b5/8c/06b58c80-1956-1523-f5ef-025c8c432807/199316326895_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 24 }] },
      { title: "Hushpuppi", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c8ebad7f5af3f521ca579199d9e05150/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 25 }] },
      { title: "On God", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/4bd46ae32cb5d4ceaf64d487aa4bcb07/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 26 }] },
      { title: "Set Up", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/47b72924cef36764e12e24f894bb0bd9/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 26 }] },
      { title: "Abu Dhabi", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/44b6b558a027125f253bbf9538541db4/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 27 }] },
      { title: "Kingdom", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6954c3e880713a3d27089b7a0ad8570d/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 27 }] },
      { title: "IG Story", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/48381e9f42170865f4eaa548d3b014c4/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 28 }] },
      { title: "Manchester", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/44b6b558a027125f253bbf9538541db4/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 28 }] },
      { title: "Fakosi (Remix)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/d39b0eaf1167e601ad1b22569d248ad4/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 29 }] },
      { title: "Albert Einstein", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/44b6b558a027125f253bbf9538541db4/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 30 }] },
      { title: "Suddenly", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6954c3e880713a3d27089b7a0ad8570d/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 30 }] },
      { title: "Darling", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/bd6ee4f7ca4e570c6a0b6319f7e57730/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 31 }] },
      { title: "Karma", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c8ebad7f5af3f521ca579199d9e05150/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 31 }] },
      { title: "Big Vibe", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/3f47680977ad5f31c014b7d49127ce8a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 34 }] },
      { title: "G.O.A.T", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/48381e9f42170865f4eaa548d3b014c4/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 34 }] },
      { title: "90's", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/630457859184c0c7a5adf25835a86d2d/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 36 }] },
      { title: "Gatti", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/122a86ec1cf3e71ef32e30a5a457bca4/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 38 }] },
      { title: "Money Matter", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6954c3e880713a3d27089b7a0ad8570d/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 38 }] },
      { title: "BD Baby", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/bd6ee4f7ca4e570c6a0b6319f7e57730/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 39 }] },
      { title: "Gangsta (Remix)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6954c3e880713a3d27089b7a0ad8570d/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 39 }] },
      { title: "Professor", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c8ebad7f5af3f521ca579199d9e05150/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 41 }] },
      { title: "Psalm 23", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/bd6ee4f7ca4e570c6a0b6319f7e57730/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 41 }] },
      { title: "Blacka Rhythm", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6954c3e880713a3d27089b7a0ad8570d/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 43 }] },
      { title: "Accidentally", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/857aa55add8c1c980003a924402a5a25/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 44 }] },
      { title: "Pay Day", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/e6874b471174dff6f025936ea962ad41/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 44 }] },
      { title: "Gang", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ba2c077cd1d6f4e3b15a2b06c58da85c/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 45 }] },
      { title: "Highlife Interlude", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c8ebad7f5af3f521ca579199d9e05150/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 46 }] },
      { title: "Love Is War", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/68e89d3c3cf21992db408a616d70a8b9/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 46 }] },
      { title: "Cash", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/f7ecaf1bea6bf1b19de4076543c1d533/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 48 }] },
      { title: "Malaika", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ff588634a842a66d624f256a55bfd975/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 49 }] },
      { title: "Catalyst", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/3f47680977ad5f31c014b7d49127ce8a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 50 }] },
      { title: "247", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/bd47fb7f9480aa36a6a136dc423e30c7/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 51 }] },
      { title: "Migos", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c8ebad7f5af3f521ca579199d9e05150/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 51 }] },
      { title: "Goated", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b1dc126a2f91edc548817a2f1a55473f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 52 }] },
      { title: "Saro", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/bd6ee4f7ca4e570c6a0b6319f7e57730/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 53 }] },
      { title: "Flakky", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c8ebad7f5af3f521ca579199d9e05150/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 54 }] },
      { title: "Ife", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/bd6ee4f7ca4e570c6a0b6319f7e57730/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 56 }] },
      { title: "Trumpet", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c8ebad7f5af3f521ca579199d9e05150/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 58 }] },
      { title: "YSF", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a5301ae76c392bdc95bb11e01f5a02dc/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 59 }] },
      { title: "Ogochukwu", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/bd6ee4f7ca4e570c6a0b6319f7e57730/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 63 }] },
      { title: "Go Low", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/bd6ee4f7ca4e570c6a0b6319f7e57730/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 65 }] },
      { title: "Bank Of America", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/bd6ee4f7ca4e570c6a0b6319f7e57730/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 67 }] },
      { title: "Loml", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c8ebad7f5af3f521ca579199d9e05150/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 67 }] },
      { title: "CBN", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c0a4fa8d9159536d1c464d3997f44268/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 68 }] },
      { title: "Emo (Remix)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b58ef70ebc957eef0bdcaaba9b8199f7/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 69 }] },
      { title: "All The Time", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c8ebad7f5af3f521ca579199d9e05150/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 73 }] },
      { title: "4ck Up", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/4235ec7d2986f726a07f8093fd2b6061/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 74 }] },
      { title: "Gangsta (original)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/bd6ee4f7ca4e570c6a0b6319f7e57730/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 74 }] },
      { title: "IQ", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/bd6ee4f7ca4e570c6a0b6319f7e57730/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 78 }] },
      { title: "Ten", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/bd6ee4f7ca4e570c6a0b6319f7e57730/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 79 }] },
      { title: "Realize", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b8d730f2e9759962519d125a2fe4e4d0/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 80 }] },
      { title: "Shine", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/cdfc27515f589b8125a8e88ce735d134/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 80 }] },
      { title: "Mamba", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6c4eaf373c6d7442169ed566f72638c0/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 92 }] },
      // ── Charts sweep, 2 Oct 2026 (docs/sweeps/charts-sweep-2026-10-02.md) ──
      { title: "Volume", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/cf3225fd6ccebd61ef2d071f59b1a5d9/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1, note: "No. 1 on its debut, the issue of 24 Sep 2026 — the newest read 2 Oct 2026, so the run is still open." }] },
      { title: "Ilome", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/cf3225fd6ccebd61ef2d071f59b1a5d9/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1, note: "Peak still open — still on the Top 100 when read 2 Oct 2026, 1 week in (24 Sep 2026)." }] },
      { title: "Diamonds", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/cf3225fd6ccebd61ef2d071f59b1a5d9/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 5, note: "Peak still open — still on the Top 100 when read 2 Oct 2026, 1 week in (24 Sep 2026)." }] },
      { title: "Pansa", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/cf3225fd6ccebd61ef2d071f59b1a5d9/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 7, note: "Peak still open — still on the Top 100 when read 2 Oct 2026, 1 week in (24 Sep 2026)." }] },
      { title: "GOD", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/cf3225fd6ccebd61ef2d071f59b1a5d9/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 9, note: "Peak still open — still on the Top 100 when read 2 Oct 2026, 1 week in (24 Sep 2026)." }] },
      { title: "Swaguu (single)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/cf3225fd6ccebd61ef2d071f59b1a5d9/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 13, note: "Peak still open — still on the Top 100 when read 2 Oct 2026, 1 week in (24 Sep 2026)." }] },
      { title: "Melanin", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/cf3225fd6ccebd61ef2d071f59b1a5d9/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 14, note: "Peak still open — still on the Top 100 when read 2 Oct 2026, 1 week in (24 Sep 2026)." }] },
      { title: "El Jaja", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/cf3225fd6ccebd61ef2d071f59b1a5d9/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 15, note: "Peak still open — still on the Top 100 when read 2 Oct 2026, 1 week in (24 Sep 2026)." }] },
      { title: "Alubarika", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/cf3225fd6ccebd61ef2d071f59b1a5d9/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 16, note: "Peak still open — still on the Top 100 when read 2 Oct 2026, 1 week in (24 Sep 2026)." }] },
      { title: "Akpan Akpari", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/cf3225fd6ccebd61ef2d071f59b1a5d9/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 17, note: "Peak still open — still on the Top 100 when read 2 Oct 2026, 1 week in (24 Sep 2026)." }] },
      { title: "Alafia", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/cf3225fd6ccebd61ef2d071f59b1a5d9/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 18, note: "Peak still open — still on the Top 100 when read 2 Oct 2026, 1 week in (24 Sep 2026)." }] },
      { title: "Oble (Original)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/cf3225fd6ccebd61ef2d071f59b1a5d9/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 23, note: "Peak still open — still on the Top 100 when read 2 Oct 2026, 1 week in (24 Sep 2026)." }] },
      { title: "Billion Dollar", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/bd6ee4f7ca4e570c6a0b6319f7e57730/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 10 }] },
      // Ndu Ka Aku, NG 58: TurnTable's Official Nigeria Top 100, on it since the issue of 5 Nov 2026, credited to Phyno & Seyi Vibez; every issue to 10 Dec 2026 read on 18 Dec 2026 (docs/sweeps/turntable-refresh-2026-12-18.md).
      { title: "Ndu Ka Aku", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c32d3ffe2898d4e8c98aaf6f45e13e28/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 58 }] },
      { title: "Billion Dollar Baby 2.0", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/bd6ee4f7ca4e570c6a0b6319f7e57730/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "NAHAMciaga – EP", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/7811d182331cada5bb161fbb2edf0f40/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Children Of Africa – EP", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/aa8d9ee07662959c9f52b4e9282a0f54/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Vibez Incorporation Mixtape, Vol. 1", kind: "Albums", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/99/76/cb/9976cba2-b8af-72b3-1619-a765443cbc30/196922974915_Cover.jpg/600x600bb.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "FUJI MOTO", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/4f0e7e1508278c9c558f8e0a6ea0de3b/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Vibe Till Thy Kingdom Come", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/6954c3e880713a3d27089b7a0ad8570d/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Billion Dollar Baby", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/bd6ee4f7ca4e570c6a0b6319f7e57730/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "Loseyi Professor", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/44b6b558a027125f253bbf9538541db4/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "Thy Kingdom Come", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/c8ebad7f5af3f521ca579199d9e05150/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "Memory Card – EP", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/48381e9f42170865f4eaa548d3b014c4/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 3 }] },
      { title: "NSNV", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/3f47680977ad5f31c014b7d49127ce8a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 28 }] },
      // ── Charts sweep, 2 Oct 2026 (docs/sweeps/charts-sweep-2026-10-02.md) ──
      { title: "Swaguu", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/cf3225fd6ccebd61ef2d071f59b1a5d9/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1, note: "No. 1 on its debut, the Top 100 Albums week of 18–24 Sep 2026 — TurnTable's own chart graphic and its news post of 29 Sep; the archive had not published the issue when read 2 Oct 2026, so the run is still open." }] },
    ],
  },
  {
    slug: "victony",
    name: "Victony",
    fullName: "Anthony Ebuka Victor",
    country: "Nigeria",
    flag: "🇳🇬",
    hook: "Outside Nigeria, five countries have certified him — and all five did it for the same record, “Soweto”.",
    spotifyId: "1E5hfn5BduN2nnoZCJmUVG",
    wikipedia: "https://en.wikipedia.org/wiki/Victony",
    image: "https://i.scdn.co/image/ab6761610000e5eb2edf000427bb95912c77163c",
    verifiedOn: AFROBEATS_VERIFIED_ON_42,
    swept: true,
    chartPublished: { entries: 56, territories: 7, no1s: 2 },
    releases: [
      // 23 Dec 2026 — NG Platinum, at TCSN's album levels: the EP, certified in TurnTable's
      // own article 1324 (30 June 2024, https://turntablecharts.com/news/1324). No readable
      // state of the register holds a row for it. TurnTable's own articles count as the body's announcement (Paul's ruling, 14 Nov 2026).
      { title: "Outlaw", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/b7f8a994a2879ad8100aab10404627a4/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", source: "announcement", announced: { via: "its own news site", on: "2024-06-30" } }] },
      { title: "Pity This Boy", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/92d9434341384d2ebdca52fd613a18d6/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 3 }] },
      { title: "Soweto", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/a21fb655cf3e2fc8b05db68fc6eb34b1/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 3 }, { c: "PT", level: "Platinum" }, { c: "US", level: "Gold" }, { c: "UK", level: "Gold" }, { c: "ES", level: "Gold" }, { c: "FR", level: "Gold" }] },
      { title: "Stubborn", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/8ecef1fd19cf7846a2fe2cf0e3ef3532/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "Different Size", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/b1a616ee2bb150d5293c0d732ae4d516/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Everything", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/04f0aa35363a5f1d380cf0d898738084/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Golibe", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/a742269ca782601c794d592fc3570628/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Holy Father", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/7c44504f57343c69b9a6e2219cb857ab/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Kolomental", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/1e70681ffc17bc33020aea63c1654dd5/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "OHEMA", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/2222c3405fde64a7b5660d7d063f2971/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Apollo", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/b7f8a994a2879ad8100aab10404627a4/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Babylon", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/2d663b939236f5b42b169e75ec16fc14/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Jaga Jaga", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/42248d8b06dd650f1f1f6eafcca490e0/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "All Power", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/b7f8a994a2879ad8100aab10404627a4/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Ave Maria", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/1a3a682e27ec8572c53ad00804749e09/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Cough Syrup", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/47b72924cef36764e12e24f894bb0bd9/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Holy Water (Davido)", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/08304eb172098540c635de98530d4929/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Ludo", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/8ecef1fd19cf7846a2fe2cf0e3ef3532/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Risk", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/8ecef1fd19cf7846a2fe2cf0e3ef3532/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Rosemary", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/e5f927ff1190f95950fc1a604b654cc6/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
    ],
    charts: [
      // SR 1: Nationale Top 40 (Suriname), 9 to 16 October 2026, https://nationaletop40.sr/top-40-09-tot-en-met-16-oktober-2026/, read 22 Dec 2026.
      { title: "SLICK", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/3be386ed5da6f28d57ce4808d7d07802/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }, { c: "SR", peak: 1 }, { c: "UK", peak: 99 }] },
      { title: "PITY THIS BOY", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/92d9434341384d2ebdca52fd613a18d6/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "Stubborn", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/8ecef1fd19cf7846a2fe2cf0e3ef3532/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "Soweto", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a21fb655cf3e2fc8b05db68fc6eb34b1/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 4 }, { c: "CH", peak: 29 }, { c: "NL", peak: 46 }, { c: "UK", peak: 65 }, { c: "CA", peak: 76 }, { c: "GLBX", peak: 175 }] },
      { title: "OHEMA", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/2222c3405fde64a7b5660d7d063f2971/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 5 }] },
      { title: "Everything", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/04f0aa35363a5f1d380cf0d898738084/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 6 }] },
      { title: "Outlaw", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/b7f8a994a2879ad8100aab10404627a4/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 6 }] },
      { title: "golibe", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a742269ca782601c794d592fc3570628/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 7 }] },
      { title: "Different Size", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b1a616ee2bb150d5293c0d732ae4d516/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 8 }] },
      { title: "FRE$H", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/720a729019b9a6c8873652d993302775/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 8 }] },
      { title: "Jaga Jaga", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/42248d8b06dd650f1f1f6eafcca490e0/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 10 }] },
      { title: "Risk", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/8ecef1fd19cf7846a2fe2cf0e3ef3532/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 10 }] },
      { title: "Tanko", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9006b3beadf51c1be30df723a7edc6c0/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 15 }] },
      { title: "Skido", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ebd3e7b46a4d85fb7a46e4cfc3dcbf14/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 16 }] },
      { title: "Kolomental", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/1e70681ffc17bc33020aea63c1654dd5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 10 }] },
      { title: "Holy Water", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/08304eb172098540c635de98530d4929/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 19 }] },
      { title: "Glory", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/eee79a810fa9e9004dc19a2313b5afe4/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 20 }] },
      { title: "Glory II", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/bf8fb83b97c7af2a88be5a11b45ceb90/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 26 }] },
      { title: "Ludo", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/8ecef1fd19cf7846a2fe2cf0e3ef3532/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 21 }] },
      { title: "Very Stubborn", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/9006b3beadf51c1be30df723a7edc6c0/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 23 }] },
      { title: "STARLIFE", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/eae1950cf642fef40ae06c76d29dc1b8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      // ── Charts sweep, 2 Oct 2026 (docs/sweeps/charts-sweep-2026-10-02.md) ──
      { title: "Stubborn (album)", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/8ecef1fd19cf7846a2fe2cf0e3ef3532/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "Ave Maria", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/1a3a682e27ec8572c53ad00804749e09/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 25 }] },
      { title: "Margaret", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b0d069434246ca2c8b00e1a798bf29e7/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 30 }] },
      { title: "Babylon", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/2d663b939236f5b42b169e75ec16fc14/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 35 }] },
      { title: "Hello", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/56bbf7807715d0374f6b8084268052e2/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 35 }] },
      { title: "Sawa", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/78aa5e4e8f3b6c345057c0ecc236fc20/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 36 }] },
      { title: "Belle Full", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/faf118a79e05c6fa5af763f2b0e3edc8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 37 }] },
      { title: "WHO THIS", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/eae1950cf642fef40ae06c76d29dc1b8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 24, note: "Peak still open — still on the Top 100 when read 2 Oct 2026, 5 weeks in (27 Aug to 24 Sep 2026), after reaching No. 24 on 10 Sep." }] }, // TurnTable week 37: rank 24, highestPosition 24, 3 weeks (read 17 Sep 2026)
      { title: "My Darling", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a3032dcd9afff6195ffe3a7730afde02/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 46 }] },
      { title: "STARLIFE", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/eae1950cf642fef40ae06c76d29dc1b8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 51 }] },
      { title: "Holy Father", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/7c44504f57343c69b9a6e2219cb857ab/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "2FRESH", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/eae1950cf642fef40ae06c76d29dc1b8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 61 }] },
      { title: "Cough Syrup", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/47b72924cef36764e12e24f894bb0bd9/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 62 }] },
      { title: "Anita", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/8ecef1fd19cf7846a2fe2cf0e3ef3532/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 63 }] },
      { title: "TWIN", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/eae1950cf642fef40ae06c76d29dc1b8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 18, note: "Peak still open — still on the Top 100 when read 2 Oct 2026, 5 weeks in (27 Aug to 24 Sep 2026), after reaching No. 18 on 3, 10 and 17 Sep." }] }, // TurnTable week 37: rank 18, highestPosition 18, 3 weeks (read 17 Sep 2026)
      { title: "TYPO", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/eae1950cf642fef40ae06c76d29dc1b8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 69 }] },
      { title: "TOO LIT", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/eae1950cf642fef40ae06c76d29dc1b8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 70 }] },
      { title: "PINO", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/eae1950cf642fef40ae06c76d29dc1b8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 72 }] },
      { title: "Obianuju", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/89065ce1a5ab5eef830f1a006fc7f62e/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 74 }] },
      { title: "ARMED & DANGEROUS", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/eae1950cf642fef40ae06c76d29dc1b8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 80 }] },
      { title: "Apollo", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b7f8a994a2879ad8100aab10404627a4/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 13 }] },
      { title: "All Power", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b7f8a994a2879ad8100aab10404627a4/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 83 }] },
      { title: "Ordinary Things", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9006b3beadf51c1be30df723a7edc6c0/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 92 }] },
      { title: "FYNE", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/eae1950cf642fef40ae06c76d29dc1b8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 93 }] },
      { title: "MISSIN PIECE", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/eae1950cf642fef40ae06c76d29dc1b8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 96 }] },
      // ── Charts sweep, 2 Oct 2026 (docs/sweeps/charts-sweep-2026-10-02.md) ──
      { title: "Mili", kind: "Singles", entries: [{ c: "SR", peak: 17, note: "Best rank in a published Nationale Top 40 list; the run began before the first list the archive holds, so this is a floor." }] },
      { title: "B&B (Booze & Bumbum)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/907c164639f229e07b1dc0b14101a60e/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 83 }] },
      { title: "Ba$tard, Don't Be Silly", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/8ecef1fd19cf7846a2fe2cf0e3ef3532/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 99 }] },
    ],
  },
  {
    slug: "fireboy-dml",
    name: "Fireboy DML",
    fullName: "Adedamola Oyinlola Adefolahan",
    country: "Nigeria",
    flag: "🇳🇬",
    hook: "“Peru” is Diamond in France and 3× Platinum in the UK — and every certification outside Nigeria is for it, “Bandana” or “Playboy”.",
    spotifyId: "75VKfyoBlkmrJFDqo1o2VY",
    wikipedia: "https://en.wikipedia.org/wiki/Fireboy_DML",
    image: "https://i.scdn.co/image/ab6761610000e5eb0a244d35a311e51fcbf794d4",
    verifiedOn: AFROBEATS_VERIFIED_ON_36,
    swept: true,
    chartPublished: { entries: 86, territories: 16, no1s: 2 },
    releases: [
      { title: "Bandana", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/3a0ea8b02098effdf5ecce496d515176/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 7 }, { c: "US", level: "Gold" }, { c: "UK", level: "Silver" }, { c: "NZ", level: "Gold" }] },
      { title: "Dealer", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/149a623f2423b057b53f3c8082f52464/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 5 }] },
      { title: "Peru", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/4ab733790d692331a550d79a27e254ae/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 3 }, { c: "UK", level: "Platinum", x: 3 }, { c: "FR", level: "Diamond" }, { c: "US", level: "Platinum" }, { c: "DK", level: "Platinum" }, { c: "NZ", level: "Platinum" }] },
      // 🇬🇧 Silver, 13 Dec 2026: the BPI's own card, read by Paul by hand — "FIREBOY
      // DML | PLAYBOY | Single | YBNL NATION | Latest Certification 27.11.2026 |
      // Released 25.03.2022 | Silver". The 2022 single, as TurnTable's 🇳🇬 rows are
      // ("Playboy", Fireboy DML, format Single): one record, one row.
      { title: "Playboy", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/20b709c21edd2d8924cf88132a94ff1e/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }, { c: "UK", level: "Silver" }] },
      { title: "All Of Us (Ashawo)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/48963b4c8969105192017e3dbe543fc9/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Everyday", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/86d8d6db321a04e6b49342da728b2e58/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "History", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/a0db260ae940d4870a73c5a735408d67/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Iseoluwa", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/a687087e03dff683b56b53044b52c551/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "So It Goes", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/3fe94d046b5097983f35fcc47037c799/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Uptown Disco", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/1d54453224f17a5f5271d50f793fca7b/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Champion", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/bd9b968d69b674b887fc7e166af5ae23/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Compromise", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/48963b4c8969105192017e3dbe543fc9/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Firegun", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/2b530c47b3e4d511423fd52ed35b04dd/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Running", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/3fe3018e8c21ff7c1ea65cf28a3e4fec/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Vex For U", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/05c226d5c2a070709a27f6e335ac7b67/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Yawa", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/e01d168e57db1df9f9ce27151aff6d23/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Airplane Mode", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/bd9b968d69b674b887fc7e166af5ae23/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Back N Forth", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/a687087e03dff683b56b53044b52c551/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Diana", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/48963b4c8969105192017e3dbe543fc9/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Dopamine", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/2454c47103560319b1992920e1a866e9/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Hell And Back", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/a687087e03dff683b56b53044b52c551/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Like I Do", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/9b8ce8a62a6484f053bdd2cf80818a2d/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Obaa Sima", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/50606da0b42d56b340881942967d4f62/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Olufunmi Reimagined", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/41d430848198837fbc5c0bb86a703444/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Outside", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/50606da0b42d56b340881942967d4f62/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Shibebe", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/498d4ae81da58e1fcf5e2704a99e0ed8/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Southy Love", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/d598629f8f3ab55d660f91c0498e2cd7/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Vibration", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/9b8ce8a62a6484f053bdd2cf80818a2d/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
    ],
    charts: [
      { title: "Bandana", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/3a0ea8b02098effdf5ecce496d515176/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }, { c: "ZA", peak: 79 }] },
      { title: "Dealer", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/149a623f2423b057b53f3c8082f52464/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "adedamola", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/a687087e03dff683b56b53044b52c551/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "Uptown Disco", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/1d54453224f17a5f5271d50f793fca7b/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 6 }] },
      // The album's own cover since 13 Dec 2026 (Apple Music album 1633281947, ℗ 2022
      // YBNL Nation / EMPIRE). Until then this row showed the "Playboy" single's,
      // which stays on the single's two rows.
      { title: "Playboy", kind: "Albums", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/f3/e9/34/f3e93478-8d0e-b366-55c1-bfc05d2f4e0b/194690888939_cover.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 8 }, { c: "US", peak: 123 }] },
      { title: "iseoluwa", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a687087e03dff683b56b53044b52c551/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 8 }] },
      { title: "Vex For U", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/05c226d5c2a070709a27f6e335ac7b67/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 9 }] },
      { title: "Everyday", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/86d8d6db321a04e6b49342da728b2e58/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 10 }] },
      { title: "FIREGUN", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/2b530c47b3e4d511423fd52ed35b04dd/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 10 }] },
      { title: "So It Goes", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/3fe94d046b5097983f35fcc47037c799/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 10 }] },
      { title: "On a Kentro", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a19df9f63c79c232775c01c7086845f3/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 13 }] },
      { title: "hell and back", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a687087e03dff683b56b53044b52c551/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 13 }] },
      { title: "Innocent", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/45b3efe39a89962bd8299feb399e782b/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 14 }] },
      { title: "Oh My", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ab844040ca267ea92e9454e0a56f9667/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 14 }] },
      { title: "Olufunmi Reimagined", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/41d430848198837fbc5c0bb86a703444/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 15 }] },
      { title: "Peace By Piece - EP", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/a19df9f63c79c232775c01c7086845f3/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 15 }] },
      { title: "All of Us (Ashawo)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/48963b4c8969105192017e3dbe543fc9/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 16, note: "One TurnTable entry, retitled from 'Ashawo' on 15 Sep 2022; the No. 16 (11 Aug 2022) printed as 'Ashawo'. Best under the new title: No. 43." }] },
      { title: "Angelina", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/4dee3560f6ab4877b1ab810e8064d7f5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 18 }] },
      { title: "Obaa Sima", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/50606da0b42d56b340881942967d4f62/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 19 }] },
      { title: "letting go", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a687087e03dff683b56b53044b52c551/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 19 }] },
      { title: "CLAAT!", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/29bf5b5ad5f962997dbb7c369a8320d9/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 21 }] },
      { title: "back n forth", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a687087e03dff683b56b53044b52c551/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 22 }] },
      { title: "Compromise", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/48963b4c8969105192017e3dbe543fc9/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 23 }] },
      { title: "Diana", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/48963b4c8969105192017e3dbe543fc9/500x500-000000-80-0-0.jpg", entries: [{ c: "SR", peak: 15, note: "Best rank in a published Nationale Top 40 list; the run began before the first list the archive holds, so this is a floor." }, { c: "NG", peak: 25 }] },
      { title: "Outside", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/50606da0b42d56b340881942967d4f62/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 25 }] },
      { title: "Pressure", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/58a1697c95938687b34571909a29a698/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 25 }] },
      { title: "Dopamine", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/2454c47103560319b1992920e1a866e9/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 27 }] },
      { title: "Someone", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c8eaed3cbe2b59c660026c0b8740edb6/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 29 }] },
      { title: "Laughter, Tears & Goosebumps", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/9b8ce8a62a6484f053bdd2cf80818a2d/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 31 }] },
      { title: "wande's bop", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a687087e03dff683b56b53044b52c551/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 31 }] },
      { title: "Elon Musk (Remix)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/64848fe0101531bf052925a25c209b53/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 32 }] },
      { title: "YAWA", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/e01d168e57db1df9f9ce27151aff6d23/500x500-000000-80-0-0.jpg", entries: [{ c: "SR", peak: 11 }, { c: "NG", peak: 32 }] },
      // NL 11: Dutch Single Top 100, 44 weeks, https://swisscharts.com/song/Fireboy-DML-&-Ed-Sheeran/Peru-2241026, read 23 Dec 2026.
      // LB 2: The Official Lebanese Top 20, dated 14 March 2022, http://www.olt20.com/Artists/Lebanese_Top_20/Fireboy_DML, read 22 Dec 2026.
      { title: "Peru", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/4ab733790d692331a550d79a27e254ae/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1, note: "No. 1 for four weeks, 30 Dec 2021 to 20 Jan 2022, as Fireboy DML & Ed Sheeran — one TurnTable entry with the solo original, whose own best printing is No. 3." }, { c: "UK", peak: 2 }, { c: "LB", peak: 2 }, { c: "IE", peak: 7 }, { c: "NL", peak: 11 }, { c: "HU", peak: 27 }, { c: "FR", peak: 28 }, { c: "GLBX", peak: 29 }, { c: "CH", peak: 31 }, { c: "GLB", peak: 34 }, { c: "SE", peak: 35 }, { c: "CA", peak: 37 }, { c: "US", peak: 53 }] },
      { title: "Jabo", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6ad8afc71c45c93d886c91fdfb60b9f8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 37 }] },
      { title: "call me", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a687087e03dff683b56b53044b52c551/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 37 }] },
      { title: "Apollo", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/bd9b968d69b674b887fc7e166af5ae23/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 39 }] },
      { title: "Change", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a687087e03dff683b56b53044b52c551/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 45 }] },
      { title: "Liar", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/02f95e0adec6b496dca2088c17fd8744/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 47 }] },
      { title: "Shibebe", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/498d4ae81da58e1fcf5e2704a99e0ed8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 48 }] },
      { title: "Hustler", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/1bde8eff31203261ec03907622360859/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 53 }] },
      { title: "ecstasy", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a687087e03dff683b56b53044b52c551/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 58 }] },
      { title: "Adore", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/48963b4c8969105192017e3dbe543fc9/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 63 }] },
      { title: "Nobody", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/343ad695353e0f914fbdd4bdc8473982/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 69 }] },
      { title: "Sofri", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/48963b4c8969105192017e3dbe543fc9/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 69 }] },
      { title: "So Much Sense", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ce80a55a6f7d4fefcc2e749bc8360663/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 71 }] },
      { title: "Count On Me", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6a0d83b5a1fa56cf486351ec59327c6e/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 76 }] },
      { title: "One Of A Kind", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/3e07a0697ccfa86c08c5e450c5928e98/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 76 }] },
      { title: "Afro Highlife", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/48963b4c8969105192017e3dbe543fc9/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 80 }] },
      { title: "Timoti", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/48963b4c8969105192017e3dbe543fc9/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 83 }] },
      { title: "Diamonds", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/45b3efe39a89962bd8299feb399e782b/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 87 }] },
      { title: "Ogaranya", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/5cb992ab2c3f0025f5c1e3c00ce25deb/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 95 }] },
      { title: "ready", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a687087e03dff683b56b53044b52c551/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 96 }] },
      { title: "change your life", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a687087e03dff683b56b53044b52c551/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 100 }] },
      { title: "Body", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c98671159d2fdba497f51ba29f0d610d/500x500-000000-80-0-0.jpg", entries: [{ c: "BE", peak: 17 }, { c: "NL", peak: 17 }] },
      // ── Charts sweep, 2 Oct 2026 (docs/sweeps/charts-sweep-2026-10-02.md) ──
      { title: "IMALI", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9405ef9f7a00125ec0e7f408a7640d14/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 18, note: "Peak still open — still on the Top 100 when read 2 Oct 2026, 2 weeks in (17 to 24 Sep 2026), after reaching No. 22 on 24 Sep." }] },
      { title: "Playboy (single)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/20b709c21edd2d8924cf88132a94ff1e/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "History", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a0db260ae940d4870a73c5a735408d67/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 4 }] },
      { title: "Ozumba Mbadiwe (Remix)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/f81e13decb5d2c09bb21bfe1a6b04399/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 4 }] },
      { title: "Running", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/3fe3018e8c21ff7c1ea65cf28a3e4fec/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 5 }] },
      { title: "Southy Love", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/d598629f8f3ab55d660f91c0498e2cd7/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 18 }] },
      { title: "Sere (Remix)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6086e5976e144ca084bf4000ea218e95/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 20 }] },
      { title: "Champion", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/bd9b968d69b674b887fc7e166af5ae23/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 25 }] },
      { title: "Spell", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/bd9b968d69b674b887fc7e166af5ae23/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 28 }] },
      { title: "She Knows", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/84ed93e3da66852cb75322632282c7d5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 38 }] },
      { title: "Coming Back For You", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6d416dc66a55cc8914425c365c1e7b74/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 100 }] },
      { title: "BY FIRE!", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/169a811bba3c33c478651f1e2b250db6/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 82 }] },
      { title: "GODDESS", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/169a811bba3c33c478651f1e2b250db6/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 86 }] },
      { title: "ONE MAN REGIMENT", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/169a811bba3c33c478651f1e2b250db6/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 64 }] },
      { title: "ZUKO!", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/169a811bba3c33c478651f1e2b250db6/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 6 }] },
    ],
  },
  {
    slug: "ckay",
    name: "CKay",
    fullName: "Chukwuka Ekweani",
    country: "Nigeria",
    flag: "🇳🇬",
    hook: "France certified two of his records Diamond — the only country to certify him Diamond, and it did it twice.",
    spotifyId: "048LktY5zMnakWq7PTtFrz",
    wikipedia: "https://en.wikipedia.org/wiki/CKay",
    image: "https://i.scdn.co/image/ab6761610000e5ebff101c2e561cfcff3f6195aa",
    verifiedOn: AFROBEATS_VERIFIED_ON_8,
    swept: true,
    chartPublished: { entries: 78, territories: 33, no1s: 7 },
    releases: [
      { title: "love nwantiti (ah ah ah)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/ed3944c139089af1359c26d78843d435/500x500-000000-80-0-0.jpg", certs: [{ c: "FR", level: "Diamond" }, { c: "US", level: "Platinum", x: 8 }, { c: "PT", level: "Platinum", x: 6 }, { c: "NZ", level: "Platinum", x: 3 }, { c: "CA", level: "Platinum", x: 4 }, { c: "PL", level: "Platinum", x: 4 }, { c: "NL", level: "Platinum", x: 2 }, { c: "UK", level: "Platinum", x: 2 }, { c: "AT", level: "Platinum" }, { c: "DE", level: "Platinum" }, { c: "DK", level: "Platinum" }, { c: "ES", level: "Platinum" }, { c: "IT", level: "Platinum" }, { c: "AU", level: "Gold" }, { c: "NG", level: "Gold" }] },
      { title: "love nwantiti (Remix) (ft. DJ Yo! & AX'EL)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/bf7cd5c61c2c7062c7b9019b86e2beca/500x500-000000-80-0-0.jpg", certs: [{ c: "PT", level: "Platinum" }] }, // PT: AFP's April 2026 monthly card (Audiogest post, 11 May 2026; read 18 Sep 2026) prints "Love Nwantiti / CKay feat. DJ Yo! & AX'EL / Warner Music" at 1ª Platina, the remix's own product, not an upgrade of the row above. Own row on Paul's ruling of 18 Dec 2026: a remix a body certifies on its own counts on its own.
      { title: "love nwantiti (Remix) (ft. ElGrande Toto)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/75ae57364aac308391c0e7e5116facd1/500x500-000000-80-0-0.jpg", certs: [{ c: "PT", level: "Gold" }] }, // PT: AFP registers `love nwantiti / CKay feat. ElGrande Toto / WARNER` as its own product at OU, badged in the weekly TOP of 22.10.2021 (register read 28 Aug 2026). Own row on the same ruling of 18 Dec 2026.
      { title: "Emiliana", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/17c6e2a5233d9bb0920643922dd4f210/500x500-000000-80-0-0.jpg", certs: [{ c: "FR", level: "Diamond" }, { c: "NG", level: "Platinum" }, { c: "CA", level: "Gold" }, { c: "NL", level: "Gold" }, { c: "PT", level: "Gold" }, { c: "UK", level: "Silver" }] }, // PT: AFP "Galardões de Ouro de Abril de 2026" card (Audiogest post, 11 May 2026), read 18 Sep 2026
      { title: "BODY (danz)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/9459473384eb531223194f0960de6ee8/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "Beggie Beggie", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/b922c719d3a9901f749140e8f532a8d0/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Felony", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/9adfaa37a1fbd5ab5907e3fb78ff7a70/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "HALLELUJAH", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/b606366687e3c46d407569aa03ae26bf/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "La La", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/95ecb7f95449cc2d447857e552353218/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Trumpet (Olamide & CKay)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/c4230c9e47469a112e9f05745c603c44/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "WATAWI", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/d35686d80a19646ea2d5c3584eb1e33f/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "by now", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/71000d4cdf0e9d662dd70c614e1de2a8/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
    ],
    charts: [
      // GR 4: IFPI Greece Digital Singles Chart (International), best week 42/2021, https://web.archive.org/web/20211126204802/https://www.ifpi.gr/digital_ien.html, read 22 Dec 2026.
      // SG 5: RIAS Top Charts, Top Streaming Chart, week 41/2021 (8 to 14 October 2021), again in the list saved 10 November, https://web.archive.org/web/20211019101218/https://www.rias.org.sg/wp-admin/admin-ajax.php?action=wp_ajax_ninja_tables_public_action&table_id=1830&target_action=get-all-data&default_sorting=manual_sort, read 22 Dec 2026.
      // IN 1: IMI International Top 20 Singles, week 39/2021, week ending 4 October 2021, https://web.archive.org/web/20211004124619/https://imicharts.com/, read 22 Dec 2026.
      // LB 12: The Official Lebanese Top 20, dated 1 November 2021, http://www.olt20.com/Artists/Lebanese_Top_20/Ckay, read 22 Dec 2026.
      // CO 19: APDIF Colombia's Stream Rankings, week 43 of 2021, 22 to 28 October, https://web.archive.org/web/20211105161915/https://www.apdifcolombia.com/index.php/stream-rankings/280-2021semana-43, read 22 Dec 2026; counted by the owner's ruling of 23 Dec 2026.
      // PE 13: UNIMPRO's Total Streams Peru, week 45 of 2021 (best place 13), https://web.archive.org/web/20211127142913/http://www.unimpro.org/sitio/wp-content/uploads/2021/11/BMAT-Total-Streams-PE-TOP-3000-Week-45.pdf, read 22 Dec 2026; counted by the owner's ruling of 23 Dec 2026.
      { title: "love nwantiti (ah ah ah)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ed3944c139089af1359c26d78843d435/500x500-000000-80-0-0.jpg", entries: [{ c: "CH", peak: 1 }, { c: "FR", peak: 1 }, { c: "NL", peak: 1 }, { c: "NO", peak: 1 }, { c: "PT", peak: 1 }, { c: "IN", peak: 1 }, { c: "GLBX", peak: 2 }, { c: "NZ", peak: 2 }, { c: "UK", peak: 3 }, { c: "AT", peak: 4 }, { c: "SE", peak: 4 }, { c: "GR", peak: 4 }, { c: "SG", peak: 5 }, { c: "DE", peak: 6 }, { c: "DK", peak: 6 }, { c: "SK", peak: 6 }, { c: "AU", peak: 8 }, { c: "BE", peak: 8, note: "Flanders #8 · Wallonia #10" }, { c: "CZ", peak: 9 }, { c: "IS", peak: 11 }, { c: "LT", peak: 12 }, { c: "LB", peak: 12 }, { c: "PE", peak: 13, note: "The record industry's own list, week 45 of 2021, from before Billboard had a chart for Peru.", body: "UNIMPRO Total Streams Peru" }, { c: "NG", peak: 14 }, { c: "CO", peak: 19, note: "The record industry's own list, 22 to 28 October 2021, from before Billboard had a chart for Colombia.", body: "APDIF Colombia Stream Rankings" }, { c: "IT", peak: 20 }, { c: "ES", peak: 46 }, { c: "US", peak: 26 }, { c: "CA", peak: 5 }, { c: "GLB", peak: 2 }, { c: "IE", peak: 5 }, { c: "HU", peak: 6 }] }, // IE: Official Irish Singles Chart, peak 5 (15 Oct 2021, Peak field 5 through its last week, 4 Feb 2022) — read at officialcharts.com 17 Sep 2026. HU: MAHASZ Single Top 40, peak 6 (2021/39), read at slagerlistak.hu 17 Sep 2026.
      { title: "BODY (danz)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9459473384eb531223194f0960de6ee8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      // NL 21: Dutch Single Top 100, 21 weeks, https://swisscharts.com/song/CKay/Emiliana-2243780, read 23 Dec 2026.
      // PT 137: AFP Top 200 Singles, chart of 21 Jan 2022, https://portuguesecharts.com/song/ckay/emiliana-2243780, read 22 Dec 2026.
      { title: "Emiliana", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/17c6e2a5233d9bb0920643922dd4f210/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 5 }, { c: "FR", peak: 9 }, { c: "NL", peak: 21 }, { c: "CH", peak: 27 }, { c: "BE", peak: 29 }, { c: "SE", peak: 90 }, { c: "PT", peak: 137 }, { c: "GLB", peak: 176 }, { c: "HU", peak: 26 }] }, // HU: MAHASZ Single Top 40 2022/2, debut and peak 26, one week — read 17 Sep 2026
      { title: "BADAMINTON", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a106938c3ca0a60d06c56c5fad831b00/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 11 }, { c: "SR", peak: 21 }] },
      { title: "E CLEAR", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/1d0daaf8c0025c2d95c96beafe4e0a0b/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 16 }] },
      { title: "AFRICAN GIRLS", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/558d63bcba858d840fc84efcc3dad6a7/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 20 }] },
      // TurnTable week 37 (10 Sep 2026): rank 50, highestPosition 50, 5 weeks, still climbing. The 6 Sep sweep held this back "because the run is live"; the board publishes live runs at their current peak with the open-run note (Rema's TEA, five Davido rows), so it is published the same way.
      { title: "SHEGE", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/1d0daaf8c0025c2d95c96beafe4e0a0b/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 50 }] },
      // ── Charts sweep, 2 Oct 2026 (docs/sweeps/charts-sweep-2026-10-02.md) ──
      { title: "Felony", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9adfaa37a1fbd5ab5907e3fb78ff7a70/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 8 }] },
      { title: "HALLELUJAH", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b606366687e3c46d407569aa03ae26bf/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 9 }] },
      { title: "La La", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/95ecb7f95449cc2d447857e552353218/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 10 }] },
      { title: "WATAWI", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/d35686d80a19646ea2d5c3584eb1e33f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 10 }] },
      { title: "Egwu Eji", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/123a0319e432df4d26218c6577c8d370/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 11 }] },
      { title: "Trumpet (Olamide & CKay)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c4230c9e47469a112e9f05745c603c44/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 15 }] },
      { title: "ADDICTED", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/8f2c610ad0f59119d6991e2d97a3f717/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 15 }] },
      { title: "forever", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/73e10a485de513f9c18f87575ae66d58/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 16 }] },
      { title: "MYSTERIOUS LOVE", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/cf90f6a34d861f23d58fe02d6532673f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 19 }] },
      { title: "Wahala", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/505d283890dd9d15b39cacf3ec8d5d4d/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 20 }, { c: "SR", peak: 29, note: "Best rank in a published Nationale Top 40 list (3–10 Oct 2024); that list prints last week as 23, for a week the archive never published, so this is a floor." }] },
      { title: "by now", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/71000d4cdf0e9d662dd70c614e1de2a8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 25 }] },
      { title: "Beggie Beggie", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b922c719d3a9901f749140e8f532a8d0/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 26 }] },
      { title: "By Your Side", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/edcbeca0da36db3f7f4c822f62ba6a2f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 39 }] },
      { title: "Wetin Be Love", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/3106e51648512e69a00d2943b6ae4b22/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 45 }] },
      { title: "IS IT YOU?", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/cf90f6a34d861f23d58fe02d6532673f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 54 }] },
      { title: "nwayi", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b606366687e3c46d407569aa03ae26bf/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 58 }] },
      { title: "mmadu", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/71000d4cdf0e9d662dd70c614e1de2a8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 67 }] },
      { title: "In My Bed", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/8f2c610ad0f59119d6991e2d97a3f717/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 71 }] },
      { title: "Obianuju", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/89065ce1a5ab5eef830f1a006fc7f62e/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 74 }] },
      { title: "you", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/71000d4cdf0e9d662dd70c614e1de2a8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 95 }] },
      { title: "CKay The First", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/ed3944c139089af1359c26d78843d435/500x500-000000-80-0-0.jpg", entries: [{ c: "NL", peak: 12 }, { c: "DK", peak: 24 }, { c: "FR", peak: 35 }, { c: "US", peak: 117 }, { c: "CA", peak: 20 }, ] },
      { title: "Boyfriend", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/ba3181c9fe6a8e7e725a04506efb1dda/500x500-000000-80-0-0.jpg", entries: [{ c: "FR", peak: 60 }] },
      { title: "Sad Romance", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/71000d4cdf0e9d662dd70c614e1de2a8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 17 }, { c: "FR", peak: 88 }] },
      { title: "BANGER BOY", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/1d0daaf8c0025c2d95c96beafe4e0a0b/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 62 }] },
      // ── Charts sweep, 2 Oct 2026 (docs/sweeps/charts-sweep-2026-10-02.md) ──
      { title: "EMOTIONS", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/8f2c610ad0f59119d6991e2d97a3f717/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 35 }] },
    ],
  },
  // Kizz Daniel, Ruger, Oxlade and Tiwa Savage joined on 25 Sep 2026: the four the
  // owner took from the eight swept on 24 Sep (Mr Eazi, Yemi Alade, Stonebwoy and
  // Sarkodie stay staged). Evidence: docs/sweeps/<slug>-*-v1.md.
  //
  // A row whose ONLY evidence is a by-hand source is not here, whatever it says:
  // TOSAC (South Africa's chart), RiSA, FIMI, the BPI, ARIA's Dropbox, AFP's
  // uploads, dutchcharts.nl, top40.nl and billboard.com are read by Paul, never by
  // an agent, and a Wayback copy is not a way round that. Two rows fell to it,
  // Kizz Daniel's "Buga" ZA #3 and Oxlade's "Ku Lo Sa" ZA #5, both read from
  // archived TOSAC pages. They wait for the weekly hand check with the two held
  // rows: Kizz Daniel's "Cough (Odo)" ZA #86, a floor from a run the archive loses
  // mid-climb, and "Cry Baby (Ruger Remix)" NG #54, whose chart credit never
  // names Ruger.
  //
  // A hand check that lands is a source like any other. Oxlade's "Ku Lo Sa"
  // Portugal Gold (26 Sep 2026) is read from AFP's 2022 annual TOP in the copy
  // the owner downloaded himself; no agent requested audiogest.pt/uploads.
  {
    slug: "kizz-daniel",
    name: "Kizz Daniel",
    fullName: "Daniel Oluwatobiloba Anidugbe",
    country: "Nigeria",
    flag: "🇳🇬",
    hook: "His Nigerian No. 1s run from singles to an EP and an album — and “Buga”, with Tekno, is the record the United States certified Gold.",
    spotifyId: "1X6cBGnXpEpN7CmflLKmLV",
    wikipedia: "https://en.wikipedia.org/wiki/Kizz_Daniel",
    image: "https://i.scdn.co/image/ab6761610000e5ebac3bab90f4cb7b14f36ea00c",
    verifiedOn: AFROBEATS_VERIFIED_ON_42,
    swept: true,
    chartPublished: { entries: 56, territories: 3, no1s: 10 },
    releases: [
      // 23 Dec 2026 — NG Platinum, at TCSN's album levels: the EP, certified in TurnTable's
      // own article 1292 (25 May 2024, https://turntablecharts.com/news/1292). No readable
      // state of the register holds a row for it. TurnTable's own articles count as the body's announcement (Paul's ruling, 14 Nov 2026).
      { title: "TZA - EP", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/69d136ea3b7e745bfeda1796e2494289/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", source: "announcement", announced: { via: "its own news site", on: "2024-05-25" } }] },
      { title: "Twe Twe", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/f0a8912bba25b958294948c435c99a8a/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 5 }] },
      { title: "Gwagwalada", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/7f89da381e2508e30a82f7dc2d18287f/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 5 }] },
      { title: "Buga (Lo Lo Lo)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/2ed4231dd65e7727d82ba06f7d05e44f/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 4 }, { c: "US", level: "Gold" }, { c: "UK", level: "Silver" }] },
      { title: "Cough (Odo)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/9176335c8808dce1c372cdd55a035706/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 4 }] },
      { title: "Lie", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/54c83ae08920953b2766cdec3138586c/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 3 }] },
      { title: "Lost", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/56b7e22a5fd90249012da4aa0e45f60d/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 3 }] },
      { title: "Eh God (Barnabas)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/3b72a2abeaf0a982b9c093667d6d1440/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "Marhaba", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/b35c5cb4840707a3fa174c60b87bc0c5/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "Pour Me Water", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/3b72a2abeaf0a982b9c093667d6d1440/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "RTID (Rich Till I Die)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/d33bcd40d2036e32cf25906c3c87f220/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "Showa", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/69d136ea3b7e745bfeda1796e2494289/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "Titi", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/7f5dd177b9c16d06857bf6e30c74e558/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "Al-Jannah", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/7f5dd177b9c16d06857bf6e30c74e558/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Double", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/5a9e5ae3f9c27b27b9f5f312c99678ce/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "My G", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/2ac63dd6fe23d319b5b6ef545f36f642/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Oshe", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/3b72a2abeaf0a982b9c093667d6d1440/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Shu-Peru", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/247dedcb798c413f1be72d64ae7e1170/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Too Busy To Be Bae", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/4fd243305ac1a6f7ac70fb21be1ca437/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Big Big Things", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/6f160ebeb49e3bcae4edadc24aa7d1cc/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "No Wahala", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/e28445f0249267e236d98f23aee68947/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Anchovy", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/2ac63dd6fe23d319b5b6ef545f36f642/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Black Girl Magic", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/7f5dd177b9c16d06857bf6e30c74e558/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Pano Tona", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/14c17a2bbae57654987a4683e658de13/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Police", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/fd3f7448ecf7713bef5c44c3b7eecbdc/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Sooner", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/69d136ea3b7e745bfeda1796e2494289/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "To Be A Man", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/3c138fdec99af4a0686f5de2355d4de3/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Like (Iyanya ft. Davido & Kizz Daniel)", kind: "Featured appearances", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/2e/ab/c3/2eabc3ee-2870-6ff3-b39d-65ee6f1b1f74/190296200144.jpg/300x300bb.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Addict", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/3b72a2abeaf0a982b9c093667d6d1440/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Burn", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/3b72a2abeaf0a982b9c093667d6d1440/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Currently", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/f73b9ad944371cc665ad7ed3aa054192/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Flex", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/54cda5689329dbd2fe24008741bd567c/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Secure", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/7f5dd177b9c16d06857bf6e30c74e558/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Skin", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/3b72a2abeaf0a982b9c093667d6d1440/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Unleash", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/371b798964dbace0ead1aadd6ac5f817/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
    ],
    charts: [
      { title: "Gwagwalada", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/7f89da381e2508e30a82f7dc2d18287f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Buga (Lo Lo Lo)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/2ed4231dd65e7727d82ba06f7d05e44f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Lie", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/54c83ae08920953b2766cdec3138586c/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Pour Me Water", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/3b72a2abeaf0a982b9c093667d6d1440/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Cough (Odo)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9176335c8808dce1c372cdd55a035706/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }, { c: "SR", peak: 3 }] },
      { title: "Twe Twe", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/f0a8912bba25b958294948c435c99a8a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Showa", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/69d136ea3b7e745bfeda1796e2494289/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Marhaba", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b35c5cb4840707a3fa174c60b87bc0c5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "My G", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/2ac63dd6fe23d319b5b6ef545f36f642/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "RTID (Rich Till I Die)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/d33bcd40d2036e32cf25906c3c87f220/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "Shu-Peru", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/247dedcb798c413f1be72d64ae7e1170/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "Double", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/5a9e5ae3f9c27b27b9f5f312c99678ce/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "Al-Jannah", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/7f5dd177b9c16d06857bf6e30c74e558/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "Lost", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/56b7e22a5fd90249012da4aa0e45f60d/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 3 }] },
      { title: "Eh God (Barnabas)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/3b72a2abeaf0a982b9c093667d6d1440/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 3 }] },
      { title: "My Dealer (Remix)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/687062e594e27501d07ee2b4db9a8a29/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 3 }] },
      { title: "Big Big Things", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6f160ebeb49e3bcae4edadc24aa7d1cc/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 4 }] },
      { title: "Pano Tona", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/14c17a2bbae57654987a4683e658de13/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 5 }] },
      { title: "Titi", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/7f5dd177b9c16d06857bf6e30c74e558/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 6 }] },
      { title: "Too Busy To Be Bae", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/4fd243305ac1a6f7ac70fb21be1ca437/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 8 }] },
      { title: "Follow Her", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/893605d1c491e689837d80a43b4de674/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 8 }] },
      { title: "Oshe", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/3b72a2abeaf0a982b9c093667d6d1440/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 9 }] },
      { title: "No Wahala", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/e28445f0249267e236d98f23aee68947/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 9 }] },
      { title: "We Must", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b35c5cb4840707a3fa174c60b87bc0c5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 11 }] },
      { title: "Police", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/fd3f7448ecf7713bef5c44c3b7eecbdc/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 12 }] },
      { title: "Energy", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/1715f8029781b7535beef6d7f5924cff/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 13 }] },
      { title: "Flex", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/54cda5689329dbd2fe24008741bd567c/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 13 }] },
      { title: "Currently", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/f73b9ad944371cc665ad7ed3aa054192/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 14 }] },
      { title: "Day By Day", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/3786075d70683431f6da3d76cb06016e/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 14 }] },
      { title: "Like (Iyanya ft. Davido & Kizz Daniel)", kind: "Singles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/2e/ab/c3/2eabc3ee-2870-6ff3-b39d-65ee6f1b1f74/190296200144.jpg/300x300bb.jpg", entries: [{ c: "NG", peak: 15 }] },
      { title: "Black Girl Magic", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/7f5dd177b9c16d06857bf6e30c74e558/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 15 }] },
      { title: "Sooner", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/69d136ea3b7e745bfeda1796e2494289/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 18 }] },
      { title: "To Be A Man", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/3c138fdec99af4a0686f5de2355d4de3/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 19 }] },
      { title: "Secure", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/7f5dd177b9c16d06857bf6e30c74e558/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 22 }] },
      { title: "Unleash", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/371b798964dbace0ead1aadd6ac5f817/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 29 }] },
      { title: "Nesesari", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/8451a61626d27a1cd0a51ebf866e20f5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 33 }, { c: "CH", peak: 45, weeksAtPeak: 1, weeks: 9 }] },
      { title: "Addict", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/3b72a2abeaf0a982b9c093667d6d1440/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 34 }] },
      { title: "Peace I Chose", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/7f5dd177b9c16d06857bf6e30c74e558/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 36 }] },
      { title: "A1", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/2138c0d8458b2bd1e9a482f2484dd820/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 40 }] },
      { title: "Burn", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/3b72a2abeaf0a982b9c093667d6d1440/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 40 }] },
      { title: "YBIL (You Believe in Love)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/f96dd0d764533df705e513cfe580f010/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 41 }] },
      { title: "Skin", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/3b72a2abeaf0a982b9c093667d6d1440/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 46 }] },
      { title: "Ijoba", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b816af5e9bb3e1fd67da326c3bca3255/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 47 }] },
      { title: "Boys Are Bad", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6827c74cb3ae549d8408455eafc3138e/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 48 }] },
      { title: "Anchovy", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/2ac63dd6fe23d319b5b6ef545f36f642/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 49 }] },
      { title: "Eyo", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/7f5dd177b9c16d06857bf6e30c74e558/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 60 }] },
      { title: "Holy Romance", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9658aebc4a65018fae791d3573774830/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 68 }] },
      { title: "Owo Oluwa", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/45fa3c5eefecb0ca4d057277f419af7a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 3, note: "Peak still open — still on the Top 100 when read 2 Oct 2026, 2 weeks in (17 to 24 Sep 2026), after reaching No. 8 on 24 Sep." }] },
      { title: "Red & Green", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/2ac63dd6fe23d319b5b6ef545f36f642/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 92 }] },
      { title: "Uncle K: Lemon Chase", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/7f5dd177b9c16d06857bf6e30c74e558/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "TZA - EP", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/69d136ea3b7e745bfeda1796e2494289/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Maverick", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/2ac63dd6fe23d319b5b6ef545f36f642/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "Barnabas", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/3b72a2abeaf0a982b9c093667d6d1440/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 16, note: "Best rank since TurnTable's albums chart began on 2 Nov 2022 (16 on that first issue); the EP was released in Nov 2021, before any Nigerian albums chart existed." }] },
      { title: "Loner (Zinoleesky ft. Kizz Daniel)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/2b87ddb8902678a6ad2ee618f8bc6770/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 24 }] },
    ],
  },
  {
    slug: "ruger",
    name: "Ruger",
    fullName: "Michael Adebayo Olayinka",
    country: "Nigeria",
    flag: "🇳🇬",
    hook: "“Asiwaju” went to No. 1 in Nigeria and Gold in France — and New Zealand certified “Girlfriend” Gold.",
    spotifyId: "0a1SidMjD8D6EHvJph4n2H",
    wikipedia: "https://en.wikipedia.org/wiki/Ruger_(musician)",
    image: "https://i.scdn.co/image/ab6761610000e5eb26c5385b3d2b2dc901bcba49",
    verifiedOn: AFROBEATS_VERIFIED_ON_42,
    swept: true,
    chartPublished: { entries: 46, territories: 2, no1s: 2 },
    releases: [
      // 23 Dec 2026 — NG Silver, at TCSN's album levels: the joint EP with BNXN, certified in TurnTable's
      // own article 1294 (25 May 2024, https://turntablecharts.com/news/1294). No readable
      // state of the register holds a row for it. TurnTable's own articles count as the body's announcement (Paul's ruling, 14 Nov 2026).
      { title: "RnB", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/589173416a36ce1395e49b85c4e6a9f8/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver", source: "announcement", announced: { via: "its own news site", on: "2024-05-25" } }] },
      { title: "Asiwaju", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/78b014342472081dff80a8cafe54b8ca/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 4 }, { c: "FR", level: "Gold" }, { c: "UK", level: "Silver" }] },
      { title: "Poe", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/12b39d25fb640779483f443dcbedf748/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 3 }] },
      { title: "Girlfriend", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/b42b9963b567481843c14d0f3991639c/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }, { c: "NZ", level: "Gold" }] },
      { title: "Bae Bae", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/589173416a36ce1395e49b85c4e6a9f8/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "Bounce", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/47ff5c26da8186dd164697a1371d48eb/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Dior", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/b42b9963b567481843c14d0f3991639c/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Ilashe", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/589173416a36ce1395e49b85c4e6a9f8/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Romeo Must Die (RMD)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/10b6b03e8cd85b81b9038c881e91f77f/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Toma Toma", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/7b53fdf22f2af7bdf64ddd57854d1a6a/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Snapchat", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/ff9947dd8e69e04e37ab50e243e0d0d5/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Giveaway", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/2011b1e1c72dec0b8e9397cd129a646a/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Jay Jay", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/697c596fc7ba72e1e6e81fba0246d975/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "WeWe", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/b42b9963b567481843c14d0f3991639c/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Bienvenue", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/8f89536c6e127e62e6c3f266a1947025/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Red Flags", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/78b014342472081dff80a8cafe54b8ca/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Tour", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/78b014342472081dff80a8cafe54b8ca/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
    ],
    charts: [
      { title: "Asiwaju", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/78b014342472081dff80a8cafe54b8ca/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }, { c: "SR", peak: 26 }] },
      { title: "POE", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/12b39d25fb640779483f443dcbedf748/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Toma Toma", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/7b53fdf22f2af7bdf64ddd57854d1a6a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "Bounce", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/47ff5c26da8186dd164697a1371d48eb/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 4 }] },
      { title: "Romeo Must Die (RMD)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/10b6b03e8cd85b81b9038c881e91f77f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 4 }] },
      { title: "Girlfriend", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b42b9963b567481843c14d0f3991639c/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 5 }] },
      { title: "Jay Jay", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/697c596fc7ba72e1e6e81fba0246d975/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 7 }] },
      { title: "Ilashe", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/589173416a36ce1395e49b85c4e6a9f8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 9 }] },
      { title: "Dior", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b42b9963b567481843c14d0f3991639c/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 10 }] },
      { title: "Tour", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/78b014342472081dff80a8cafe54b8ca/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 11 }] },
      { title: "Giveaway", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/2011b1e1c72dec0b8e9397cd129a646a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 11 }] },
      { title: "Muhammad Ali (Can't Relate)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a979738c47be5a49e276347f78dc0547/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 14 }] },
      { title: "Goddess", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/e018a10f3cf2b892e24027f77ff80677/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 15 }] },
      { title: "Lately", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/d0e0c37e3ae8bd2ad647bb23b732dbcc/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 15 }, { c: "SR", peak: 23 }] },
      { title: "Dudu", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/2011b1e1c72dec0b8e9397cd129a646a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 16 }] },
      { title: "Bienvenue", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/8f89536c6e127e62e6c3f266a1947025/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 18 }] },
      { title: "Make Way", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/96a26f019ffc8debb633b87562fa257a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 19 }] },
      { title: "Red Flags", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/78b014342472081dff80a8cafe54b8ca/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 21 }] },
      { title: "Do Nothing", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/572b0dc0138ad1d2b37264e18cd75bf2/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 22, note: "Peak still open — still on the Top 100 when read 2 Oct 2026, 7 weeks in (13 Aug to 24 Sep 2026), after reaching No. 22 on 20 Aug." }] },
      { title: "Snapchat", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ff9947dd8e69e04e37ab50e243e0d0d5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 23 }] },
      { title: "Luv Again", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/96a26f019ffc8debb633b87562fa257a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 25 }] },
      { title: "WeWe", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b42b9963b567481843c14d0f3991639c/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 26 }] },
      { title: "One Shirt", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/de5c2bebff0304adf3c490d78693f4ac/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 27 }] },
      { title: "Jonzing Boy", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/78b014342472081dff80a8cafe54b8ca/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 28 }] },
      { title: "GBESUNMO", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/4ca7c1764ea3bb93d61509a611b4a08c/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 34 }] },
      { title: "Kristy", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/78b014342472081dff80a8cafe54b8ca/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 38 }] },
      { title: "All Of Us", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/d4550c150794b13165f60f13405857ad/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 38 }] },
      { title: "Bae Bae", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/589173416a36ce1395e49b85c4e6a9f8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 40 }] },
      { title: "All Die", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/572b0dc0138ad1d2b37264e18cd75bf2/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 42 }] },
      { title: "Private Chef", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/572b0dc0138ad1d2b37264e18cd75bf2/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 52, note: "Peak still open — still on the Top 100 when read 2 Oct 2026, 7 weeks in (13 Aug to 24 Sep 2026), after reaching No. 52 on 20 Aug." }] },
      { title: "Toro (A Colors Show)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c38db16bf4037e1297c7eeb154e18d07/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 60 }] },
      { title: "Body Tuff", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/e920314212c8ffd3e5286a73be6ceeb8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 69 }] },
      { title: "Till We Die", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/609ad9a5e70a318f5a2c0fe5f93d7ff1/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 73 }] },
      { title: "Calculate Love", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/589173416a36ce1395e49b85c4e6a9f8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 74 }] },
      { title: "Party Monster", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/589173416a36ce1395e49b85c4e6a9f8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 86 }] },
      { title: "Not Done", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/589173416a36ce1395e49b85c4e6a9f8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 90 }] },
      { title: "I Want Peace", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/78b014342472081dff80a8cafe54b8ca/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 91 }] },
      { title: "RnB", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/589173416a36ce1395e49b85c4e6a9f8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "Blownboy RU", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/2011b1e1c72dec0b8e9397cd129a646a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 3 }] },
      { title: "RU The World", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/78b014342472081dff80a8cafe54b8ca/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 9 }] },
      { title: "The Second Wave (Deluxe)", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/b42b9963b567481843c14d0f3991639c/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 13, note: "Best rank since TurnTable's albums chart began on 2 Nov 2022: it was 13 on that very first issue, so the release predates the chart and any earlier peak was never charted." }] },
      { title: "PANDEMIC - EP", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/47ff5c26da8186dd164697a1371d48eb/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 36, note: "Best rank since TurnTable's albums chart began on 2 Nov 2022: the EP was already on that first issue (40), so it predates the chart; 36 came three weeks later." }] },
      { title: "R.U. (Raw & Unfiltered), Vol. 1 - EP", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/572b0dc0138ad1d2b37264e18cd75bf2/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 61 }] },
      { title: "DRTY", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/999de0db363b5fa9fcdd6e759f61d22c/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 17 }] },
    ],
  },
  {
    slug: "oxlade",
    name: "Oxlade",
    fullName: "Ikuforiji Olaitan Abdulrahman",
    country: "Nigeria",
    flag: "🇳🇬",
    hook: "Every certification outside Nigeria is for one record, “Ku Lo Sa” — and France certified it Diamond.",
    spotifyId: "3WTrdbZU99dgTtt3ZkyamT",
    wikipedia: "https://en.wikipedia.org/wiki/Oxlade_(singer)",
    image: "https://i.scdn.co/image/ab6761610000e5eb2cdb1148e14bf21f3adc78de",
    verifiedOn: AFROBEATS_VERIFIED_ON_14,
    swept: true,
    chartPublished: { entries: 34, territories: 11, no1s: 0 },
    releases: [
      { title: "Ku Lo Sa", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/8ffa1ebe726f6367c9cd7852bde139c3/500x500-000000-80-0-0.jpg", certs: [{ c: "FR", level: "Diamond" }, { c: "CA", level: "Platinum", x: 2 }, { c: "CH", level: "Platinum" }, { c: "NG", level: "Platinum" }, { c: "NL", level: "Platinum" }, { c: "NZ", level: "Platinum" }, { c: "UK", level: "Platinum" }, { c: "DK", level: "Gold" }, { c: "ES", level: "Gold" }, { c: "PT", level: "Gold" }, { c: "SE", level: "Gold" }, { c: "US", level: "Gold" }] }, // PT: TOP AFP/Audiogest 2022 annual, Gal. "OU" (Streaming #544, Singles + EPs Digitais #527) = Gold by 29 Dec 2022; read 26 Sep 2026 from the owner's own download
      { title: "Intoxycated", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/561fca8c26d6e1be1d4367eb5975781f/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Ojuju", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/52543bcf18dd3d65bfd5f99697893386/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Kolo", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/3ed12ece9fa3923f3f160790a1ad5089/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
    ],
    charts: [
      // No NL or PT row (25 Sep 2026). The Netherlands #13 and Portugal #60 rested on Hung Medien's cross-country block, re-read
      // on swisscharts.com as "NL Peak: 13 / Wochen: 45" and "PT Peak: 60 / Wochen: 25": the peak, but neither the chart nor
      // the week. The pages that print those are dutchcharts.nl (by hand only) and portuguesecharts.com (robots.txt behind a
      // Cloudflare challenge), so both rows are on Paul's hand check. See docs/sweeps/oxlade-chart-peaks-v1.md.
      // NL 13: Dutch Single Top 100, 45 weeks, https://swisscharts.com/song/Oxlade/Ku-Lo-Sa-A-Colors-Show-2291609, read 23 Dec 2026.
      // PT 60: AFP Top 200 Singles, chart of 23 Sep 2022, https://portuguesecharts.com/singles/2022-09-23, read 22 Dec 2026.
      { title: "Ku Lo Sa - A COLORS SHOW", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/81015160c51d43ed5f8e15f07f39e9c0/500x500-000000-80-0-0.jpg", entries: [{ c: "SR", peak: 2 }, { c: "NG", peak: 9 }, { c: "NL", peak: 13 }, { c: "CH", peak: 14, weeksAtPeak: 3, weeks: 27 }, { c: "FR", peak: 18 }, { c: "UK", peak: 24, weeksAtPeak: 1, weeks: 20 }, { c: "BE", peak: 32, note: "Wallonia #32 · no Flanders entry", weeksAtPeak: 1, weeks: 10 }, { c: "SE", peak: 35, weeksAtPeak: 1, weeks: 9 }, { c: "IE", peak: 50 }, { c: "PT", peak: 60 }, { c: "GR", peak: 83 }] },
      { title: "KOLO", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/3ed12ece9fa3923f3f160790a1ad5089/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 7 }] },
      { title: "Ojuju", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/52543bcf18dd3d65bfd5f99697893386/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 11 }] },
      { title: "All My Life", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/1ec6808cc8ae948f825f930f441840c2/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 13 }] },
      { title: "OLOLUFE", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/01f0709ec5285b59d21dca79ede2da59/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 22 }] },
      { title: "Bad Boy", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/e7e8c0636ba8a013b7c6bf0cfadd09e9/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 23 }] },
      { title: "INTOXYCATED", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/561fca8c26d6e1be1d4367eb5975781f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 24 }, { c: "UK", peak: 49, weeksAtPeak: 1, weeks: 3 }] },
      { title: "KATIGORI", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ff1bfcaaccfe7d1c2b792bc503461c3a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 27 }] },
      { title: "OVAMI", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/86797a3a1150f0102aa0cb44beb9b9ba/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 29 }] },
      { title: "How Many Times", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b2cd8b6ebe59722997ea6e34decfdec3/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 30 }] },
      { title: "DOINGZ", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/39dff396e3a352f6b78dfdfc3cc652bd/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 39 }] },
      { title: "IFA", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/d2e68981c4ab1d665bbb449f5d9af938/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 46 }] },
      { title: "Myself", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/7a60efda80ac79b9774081647b960567/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 48 }] },
      { title: "Spell (Remix)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/f15cbcfaef80f9a48a9d8173ff0c542a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 52 }] },
      { title: "Mine Alone", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/0971ad6a3336214c0c05c92448b2af65/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 76 }] },
      { title: "Undress You", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b9a30672bf6a784fcbece544c86d3637/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 77 }] },
      { title: "Mistaken", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/8032a3fddabf798a8f9bc0ff3bd8b1a6/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 96 }] },
      { title: "Pressure", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/3a7105176413f243b1a2bb52651abb5c/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 98 }] },
      { title: "Clueless", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/7882a681eff933fc532a3117f2f37d78/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 99 }] },
      { title: "Melanin", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/66855e1bc52cc2e17508936fcaa8268a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 99 }] },
      { title: "Woman", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/3106e51648512e69a00d2943b6ae4b22/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 100 }] },
      { title: "ARABAMBI", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/47d2e48b5656095688828c3462402f79/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 100 }] },
      { title: "OFA (Oxlade From Africa)", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/01f0709ec5285b59d21dca79ede2da59/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 40 }] },
    ],
  },
  {
    slug: "tiwa-savage",
    name: "Tiwa Savage",
    fullName: "Tiwatope Omolara Savage",
    country: "Nigeria",
    flag: "🇳🇬",
    hook: "Her top certification is Spyro's “Who Is Your Guy? (Remix)”, a remix in her own Spotify discography — and New Zealand certified her feature on Korede Bello's “Romantic”.",
    spotifyId: "1hNaHKp2Za5YdOAG0WnRbc",
    wikipedia: "https://en.wikipedia.org/wiki/Tiwa_Savage",
    image: "https://i.scdn.co/image/ab6761610000e5ebf50933ec70ba9ca9648fcadf",
    verifiedOn: AFROBEATS_VERIFIED_ON_12,
    swept: true,
    chartPublished: { entries: 35, territories: 2, no1s: 0 },
    releases: [
      { title: "Who Is Your Guy? (Remix)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/c30e36dcd1d84bddc05343a97acf3eaa/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "Jaiye Foreign", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/8feb72523177276c2e6d4afb9f1f704b/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Loaded", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/9b03df03bca455a07bd0e11fc06f85d3/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Stamina", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/0c45088ffcfc5d0d7043c51a98d45082/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "No Wahala", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/e28445f0249267e236d98f23aee68947/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Toma Toma", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/7b53fdf22f2af7bdf64ddd57854d1a6a/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Somebody's Son", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/4eafcb4aaf8c114be22cb15604860a21/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Romantic", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/91acd5dd5d26b891599c961cb7b63083/500x500-000000-80-0-0.jpg", certs: [{ c: "NZ", level: "Gold" }] },
      { title: "Pick Up", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/840a88d58e5c0665a2b1274a0915f420/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "100 Million", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/534e46217bbee53226d572fbdd51a54a/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Gbese", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/d4483a7f649492bad77a93a953787ec5/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "NSV", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/f7226f06935bb3669b305af50f8411c1/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
    ],
    charts: [
      { title: "Who Is Your Guy? (Remix)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c30e36dcd1d84bddc05343a97acf3eaa/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "Toma Toma", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/7b53fdf22f2af7bdf64ddd57854d1a6a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "Loaded", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9b03df03bca455a07bd0e11fc06f85d3/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 3 }] },
      { title: "Stamina", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/0c45088ffcfc5d0d7043c51a98d45082/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 3 }] },
      { title: "Awolowo (Remix)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ae1862219e7923f9e448fa4fa275ed69/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 3 }] },
      { title: "Somebody's Son", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/4eafcb4aaf8c114be22cb15604860a21/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 5 }] },
      // TurnTable Top 100: No. 7 on 30 Jul 2026 (week 31), No. 34 on the latest issue read (17 Sep 2026), 16 issues from 4 Jun. The standard open-run note says "first weeks"; this run is 16 weeks old, so it says what was read.
      // Re-read 2 Oct 2026 (charts sweep): No. 82 on the 24 Sep issue, 17 issues from 4 Jun, still on the chart.
      { title: "Energy", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/d810fadc02c818d3ed7d6af2d6c8d2de/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 7, note: "Peak still open — still on the Top 100 when read 2 Oct 2026, 17 weeks in (4 Jun to 24 Sep 2026), after reaching No. 7 on 30 Jul." }] },
      { title: "Jaiye Foreign", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/8feb72523177276c2e6d4afb9f1f704b/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 8 }] },
      { title: "100 MILLION", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/534e46217bbee53226d572fbdd51a54a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 8 }] },
      { title: "Forgiveness", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a86863fed5b5f6318f6da589eeeb48ba/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 8 }] },
      { title: "No Wahala", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/e28445f0249267e236d98f23aee68947/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 9 }] },
      { title: "Mega Money Mega", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/4fe474d08104c3e6c9898ceafe4b59f3/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 9 }] },
      { title: "You4Me", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/8a3b9ed1c337fcd1a130b48778c708b2/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 12 }] },
      { title: "Tanana (ft. Tiwa Savage)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/95ecb7f95449cc2d447857e552353218/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 16 }] },
      { title: "Pick Up", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/840a88d58e5c0665a2b1274a0915f420/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 16 }] },
      { title: "Over The Moon", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ad114f5e0825957c3526e1ca150b2dea/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 16 }] },
      { title: "Koroba", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9dab45cce5e1ddb6499c01517cacdb85/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 21, note: "Best rank since TurnTable's singles chart began on 5 Nov 2020: it was 24 on that very first issue, so the release predates the chart and any earlier peak was never charted." }] },
      { title: "Men Are Crazy", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/0f145bc95e8aebaba2b08f3eab1bfa7d/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 21 }] },
      { title: "BBC (Remix)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/1738ed70a05844a41786e6c557e5d249/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 22 }] },
      { title: "NSV", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/f7226f06935bb3669b305af50f8411c1/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 23 }] },
      { title: "Commitment", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/887f71615fedf8692c3f0dec91cd53d8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 36 }] },
      { title: "In My Head", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/766dbe87d21e373f7d8c7517c6c5b9f6/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 37 }] },
      { title: "Gbese", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/d4483a7f649492bad77a93a953787ec5/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 38 }] },
      { title: "Tales By Moonlight", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/4eafcb4aaf8c114be22cb15604860a21/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 42 }] },
      { title: "On The Low", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ce4277e03a5b88cc40761c56f24043ae/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 42 }] },
      { title: "Ole", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/d1bc7cce23666bf5bfb91d95768c0b3e/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 49 }] },
      { title: "Can't Let You Go", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/e2aa9fa574a845158961c94fa7f3243b/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 50 }] },
      { title: "Lost Time", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/089e0625609acde012d0a415bfce3636/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 51 }] },
      { title: "Commona", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/13bdca0e12011753a0c1912e8c8a63c1/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 60 }] },
      { title: "Turn It Up", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/298a573b52204d41a2e1827759d6d0b9/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 80 }] },
      { title: "10%", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ce4277e03a5b88cc40761c56f24043ae/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 82 }] },
      { title: "African Sugar", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ac87d848cb127f6359b6b307b10b9aa5/500x500-000000-80-0-0.jpg", entries: [{ c: "FR", peak: 148 }] },
      { title: "Water & Garri (Original Motion Picture Soundtrack)", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/13bdca0e12011753a0c1912e8c8a63c1/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 30 }] },
      { title: "This One Is Personal", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/ce4277e03a5b88cc40761c56f24043ae/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 79 }] },
      { title: "African Baddie", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/3f666c83abff872d4a16b8abb39bf857/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 5 }] },
    ],
  },
  {
    slug: "mr-eazi",
    name: "Mr Eazi",
    fullName: "Oluwatosin Oluwole Ajibade",
    country: "Nigeria",
    flag: "🇳🇬",
    hook: "“Bad Vibe” is 2× Platinum and “Decline” Platinum in the UK, both Top 20 hits there — and “Como un bebé”, with J Balvin and Bad Bunny, is Platinum in Spain.",
    spotifyId: "4TAoP0f9OuWZUesao43xUW",
    wikipedia: "https://en.wikipedia.org/wiki/Mr_Eazi",
    image: "https://i.scdn.co/image/ab6761610000e5ebdf0d3391542c42d34a722293",
    verifiedOn: AFROBEATS_VERIFIED_ON_42,
    swept: true,
    chartPublished: { entries: 40, territories: 11, no1s: 0 },
    releases: [
      { title: "Bad Vibe", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/95d6f165281f1f666e46408dc84abc56/500x500-000000-80-0-0.jpg", certs: [{ c: "UK", level: "Platinum", x: 2 }] },
      { title: "Decline", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/f44eff19f4d05b6fd62b29f78c0ef737/500x500-000000-80-0-0.jpg", certs: [{ c: "UK", level: "Platinum" }] },
      { title: "Can't Lose", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/6cde1ede770a163ffc35c4a8e08b6221/500x500-000000-80-0-0.jpg", certs: [{ c: "DK", level: "Gold" }] },
      { title: "Skin Tight", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/698e8ebd2b3b96bc6d304c16626b866d/500x500-000000-80-0-0.jpg", certs: [{ c: "UK", level: "Silver" }] },
      { title: "Leg Over", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/f322d28dfee307e7c7734dc29d777c18/500x500-000000-80-0-0.jpg", certs: [{ c: "UK", level: "Silver" }] },
      { title: "Dance for Me", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/a7f0be52f4b5f050d4f1395387eb2d2c/500x500-000000-80-0-0.jpg", certs: [{ c: "UK", level: "Silver" }] },
      { title: "Como un bebé", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/ef1cb84fc7b70a390d80af20768cf065/500x500-000000-80-0-0.jpg", certs: [{ c: "US", level: "Platinum", x: 5, body: "RIAA Latin" }, { c: "ES", level: "Platinum" }] },
      { title: "Let Me Live", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/5c195929282b1b1cf17840cd174b5f7e/500x500-000000-80-0-0.jpg", certs: [{ c: "AU", level: "Gold" }, { c: "NZ", level: "Gold" }] },
      { title: "Arcoíris", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/38b80954bf64148690fc6047582e98c1/500x500-000000-80-0-0.jpg", certs: [{ c: "US", level: "Platinum", body: "RIAA Latin" }] },
    ],
    charts: [
      { title: "Comfort", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/5f674fec10d67282223776f2c7cc369e/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 11, note: "Peak still open — still on the Top 100 when read 23 Dec 2026, 10 weeks in (8 Oct to 10 Dec 2026), after reaching No. 11 on 29 Oct." }] },
      { title: "Can't Lose", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6cde1ede770a163ffc35c4a8e08b6221/500x500-000000-80-0-0.jpg", entries: [{ c: "DK", peak: 14 }] },
      { title: "Decline", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/f44eff19f4d05b6fd62b29f78c0ef737/500x500-000000-80-0-0.jpg", entries: [{ c: "UK", peak: 15 }, { c: "IE", peak: 28 }] },
      { title: "Let Me Live", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/5c195929282b1b1cf17840cd174b5f7e/500x500-000000-80-0-0.jpg", entries: [{ c: "BE", peak: 16 }, { c: "UK", peak: 42, note: "The chart's own line is cut short before Mr Eazi's name; the song's credit carries it." }, { c: "IE", peak: 43, note: "The chart's own line is cut short before Mr Eazi's name; the song's credit carries it." }, { c: "NL", peak: 73 }, { c: "CH", peak: 99 }, { c: "FR", peak: 173 }] },
      { title: "That Way", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/381e3e079944057218251499a5aed9cc/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 16 }] },
      { title: "Bad Vibe", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/95d6f165281f1f666e46408dc84abc56/500x500-000000-80-0-0.jpg", entries: [{ c: "UK", peak: 18 }, { c: "IE", peak: 31 }] },
      { title: "Panadol", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/86b8a8dc40756cb506fb4e1acc5883c7/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 20 }] },
      { title: "See What We've Done", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/63e4c55f3f9e8fadec4a70a2fe1c1884/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 20 }] },
      { title: "Banike (Don Julio)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b1c38c426cdb87fc94c0894facea2629/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 22, note: "Peak still open — still on the Top 100 when read 23 Dec 2026, 4 weeks in (19 Nov to 10 Dec 2026), after reaching No. 22 on 3 Dec." }] },
      { title: "Money", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/fbd27ba3a7f60e17a3a1f8b628ac3888/500x500-000000-80-0-0.jpg", entries: [{ c: "BE", peak: 22 }] },
      { title: "Arcoíris", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/38b80954bf64148690fc6047582e98c1/500x500-000000-80-0-0.jpg", entries: [{ c: "ES", peak: 23 }] },
      { title: "Legalize", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/2643ddd3975b29e7d21a43f0db4d9b3f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 28 }] },
      { title: "Patek", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6bc3f94073668d685b1cb885cdff764c/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 28 }] },
      { title: "Bad", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/f434966583a05d3c071c98f1ca9b93ef/500x500-000000-80-0-0.jpg", entries: [{ c: "UK", peak: 29, note: "The chart's own line is cut short before Mr Eazi's name; the song's credit carries it." }] },
      { title: "Chop Time, No Friend", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/834022a9a074ffd8fa9ff5a336a6ba09/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 30 }] },
      { title: "Casanova", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/5038222e82bb83574deb598dc74e32aa/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 36 }] },
      { title: "Make E No Tey", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9a095f66a65126722f405b2f91b6b1d4/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 36 }] },
      { title: "Lambo", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/dcf8ea61f5beb0edc49dfd17f2243041/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 37 }] },
      { title: "Corny", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/cc3fd7d30fe1711072ba6ddd5330cf71/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 42 }] },
      { title: "For My Head", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/fd0bfc79948a9e947c44a80c75655808/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 45 }] },
      { title: "Hide Your Love", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/af8c2f04599cb23677de9afd91726abe/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 47 }] },
      { title: "Werser", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/2f285c4821ffe16c007d5ad74b5a716e/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 53 }] },
      { title: "Como un bebé", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ef1cb84fc7b70a390d80af20768cf065/500x500-000000-80-0-0.jpg", entries: [{ c: "ES", peak: 55 }] },
      { title: "Combo", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/513b7b7704deb60eb68bc00f20aa91e0/500x500-000000-80-0-0.jpg", entries: [{ c: "IT", peak: 57 }] },
      { title: "See Something", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ffbdf372489dfc7240765c89c3274085/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 58 }] },
      { title: "Love Me Now", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/cfdba0131223ad6f633a61c4da451547/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 69 }] },
      { title: "Blow My Mind", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/81558d51cf3dfcb14414d1e742a73a8f/500x500-000000-80-0-0.jpg", entries: [{ c: "SE", peak: 75 }] },
      { title: "Advice", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/27c50f4bf71c33cd8d3573d7e6cf94d0/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 82 }] },
      { title: "Fefe Ne Fefe", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/cb985d929a295bd916d2619a425581ed/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 83 }] },
      { title: "All Night", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/107be75f8c4110a632b30268eac5392a/500x500-000000-80-0-0.jpg", entries: [{ c: "UK", peak: 98 }] },
      { title: "Miss You", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/f4c1714af6c5d8b33499efaa556d049d/500x500-000000-80-0-0.jpg", entries: [{ c: "FR", peak: 175 }] },
      { title: "The Evil Genius", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/86b8a8dc40756cb506fb4e1acc5883c7/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 27 }] },
      { title: "Life Is Eazi, Vol. 1 – Accra to Lagos", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/0914ba59441c6021f464168d5b4f5ba4/500x500-000000-80-0-0.jpg", entries: [{ c: "BE", peak: 191 }] },
    ],
  },
  {
    slug: "moliy",
    name: "MOLIY",
    fullName: "Moliy Ama Montgomery",
    country: "Ghana",
    flag: "🇬🇭",
    hook: "“Shake It To The Max (FLY)” reached the UK Top 20 and the US Hot 100, and is Platinum in the UK, France and New Zealand.",
    spotifyId: "2hVWBpjLW4Q7fboYz2pVYK",
    wikipedia: "https://en.wikipedia.org/wiki/Moliy",
    image: "https://i.scdn.co/image/ab6761610000e5eb93583a9563f1c44bf895192d",
    verifiedOn: AFROBEATS_VERIFIED_ON_42,
    swept: true,
    chartPublished: { entries: 45, territories: 26, no1s: 0 },
    releases: [
      { title: "SAD GIRLZ LUV MONEY", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/ae46a40f0a8504752fdc324ed0161012/500x500-000000-80-0-0.jpg", certs: [{ c: "US", level: "Platinum" }, { c: "CA", level: "Platinum" }, { c: "NZ", level: "Platinum" }, { c: "UK", level: "Gold" }, { c: "FR", level: "Gold" }, { c: "PL", level: "Gold" }] },
      { title: "Shake It To The Max (FLY) (Remix)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/055a323dcf0943c86f4c1b4ac619b0e3/500x500-000000-80-0-0.jpg", certs: [{ c: "FR", level: "Platinum" }, { c: "NZ", level: "Platinum" }, { c: "US", level: "Gold" }, { c: "GR", level: "Gold" }] },
      { title: "Shake It To The Max (FLY)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/6f5c4d512b5115fb101e13e688fc7fd8/500x500-000000-80-0-0.jpg", certs: [{ c: "UK", level: "Platinum" }] },
    ],
    charts: [
      { title: "Shake It To The Max (FLY) (Remix)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/055a323dcf0943c86f4c1b4ac619b0e3/500x500-000000-80-0-0.jpg", entries: [{ c: "SR", peak: 2 }, { c: "GR", peak: 4 }, { c: "AE", peak: 6 }, { c: "AT", peak: 10 }, { c: "BG", peak: 10 }, { c: "DE", peak: 10 }, { c: "CH", peak: 11 }, { c: "NL", peak: 16 }, { c: "NZ", peak: 20 }, { c: "FR", peak: 22 }, { c: "CA", peak: 24 }, { c: "LT", peak: 25 }, { c: "SK", peak: 25 }, { c: "HU", peak: 27 }, { c: "NG", peak: 43 }, { c: "AU", peak: 43 }, { c: "US", peak: 44 }, { c: "BE", peak: 46, note: "Wallonia #46 · no Flanders entry" }, { c: "CZ", peak: 54 }, { c: "NO", peak: 67 }, { c: "SE", peak: 68 }, { c: "PT", peak: 112 }] },
      { title: "SAD GIRLZ LUV MONEY", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ae46a40f0a8504752fdc324ed0161012/500x500-000000-80-0-0.jpg", entries: [{ c: "LT", peak: 3 }, { c: "GR", peak: 4 }, { c: "IN", peak: 7 }, { c: "PT", peak: 13 }, { c: "CH", peak: 18 }, { c: "IE", peak: 28 }, { c: "UK", peak: 29 }, { c: "NZ", peak: 29 }, { c: "SK", peak: 30 }, { c: "NG", peak: 49 }, { c: "AT", peak: 49 }, { c: "PE", peak: 51, note: "The record industry's own list, week 2 of 2022, from before Billboard had a chart for Peru.", body: "UNIMPRO Total Streams Peru" }, { c: "NL", peak: 55 }, { c: "DE", peak: 64 }, { c: "CZ", peak: 74 }, { c: "US", peak: 80 }] },
      { title: "Shake It To The Max (FLY)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6f5c4d512b5115fb101e13e688fc7fd8/500x500-000000-80-0-0.jpg", entries: [{ c: "IN", peak: 4 }, { c: "UK", peak: 12 }, { c: "IE", peak: 28 }, { c: "NG", peak: 72 }] },
      { title: "Comfort", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/5f674fec10d67282223776f2c7cc369e/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 11, note: "Peak still open — still on the Top 100 when read 23 Dec 2026, 10 weeks in (8 Oct to 10 Dec 2026), after reaching No. 11 on 29 Oct." }] },
      { title: "Body Go", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b6f4a2f8139b305bf9f5d0ab6ffcd01b/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 31 }] },
      { title: "Off My Mind", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/bae47bb759ec2ee817229fd41b0cdbf9/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 57 }] },
    ],
  },
  {
    slug: "amaarae",
    name: "Amaarae",
    fullName: "Ama Serwah Genfi",
    country: "Ghana",
    flag: "🇬🇭",
    hook: "“SAD GIRLZ LUV MONEY”, with MOLIY and Kali Uchis, is Platinum in the US, Canada and New Zealand, and Gold in the UK, France and Poland.",
    spotifyId: "21UPYSRWFKwtqvSAnFnSvS",
    wikipedia: "https://en.wikipedia.org/wiki/Amaarae",
    image: "https://i.scdn.co/image/ab6761610000e5eb82d2f8ad2b13647357e18582",
    verifiedOn: AFROBEATS_VERIFIED_ON_42,
    swept: true,
    chartPublished: { entries: 21, territories: 17, no1s: 0 },
    releases: [
      { title: "SAD GIRLZ LUV MONEY", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/ae46a40f0a8504752fdc324ed0161012/500x500-000000-80-0-0.jpg", certs: [{ c: "US", level: "Platinum" }, { c: "CA", level: "Platinum" }, { c: "NZ", level: "Platinum" }, { c: "UK", level: "Gold" }, { c: "FR", level: "Gold" }, { c: "PL", level: "Gold" }] },
      { title: "Bling", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/63f256a1ff7b04288344dfc834070211/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "KUBOLOR", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/9cf0066719970c1fc97a61dd4fc8aaac/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
    ],
    charts: [
      { title: "SAD GIRLZ LUV MONEY", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ae46a40f0a8504752fdc324ed0161012/500x500-000000-80-0-0.jpg", entries: [{ c: "LT", peak: 3 }, { c: "GR", peak: 4 }, { c: "IN", peak: 7 }, { c: "PT", peak: 13 }, { c: "CH", peak: 18 }, { c: "IE", peak: 28 }, { c: "UK", peak: 29 }, { c: "NZ", peak: 29 }, { c: "SK", peak: 30 }, { c: "NG", peak: 49 }, { c: "AT", peak: 49 }, { c: "PE", peak: 51, note: "The record industry's own list, week 2 of 2022, from before Billboard had a chart for Peru.", body: "UNIMPRO Total Streams Peru" }, { c: "NL", peak: 55 }, { c: "DE", peak: 64 }, { c: "CZ", peak: 74 }, { c: "US", peak: 80 }] },
      { title: "Bling", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/63f256a1ff7b04288344dfc834070211/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 3 }] },
      { title: "KUBOLOR", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9cf0066719970c1fc97a61dd4fc8aaac/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 15 }] },
      { title: "The Rush", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/0335cd286bdfd0c51f4bc6fc47f4eb4d/500x500-000000-80-0-0.jpg", entries: [{ c: "SR", peak: 23 }] },
      { title: "Tales By Moonlight", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/4eafcb4aaf8c114be22cb15604860a21/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 42 }] },
      { title: "WHISTLE", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/27f49c24011c34be5ab80b77e62a9280/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 59 }] },
    ],
  },
  {
    slug: "odumodublvck",
    name: "ODUMODUBLVCK",
    fullName: "Tochukwu Gbubemi Ojogwu",
    country: "Nigeria",
    flag: "🇳🇬",
    hook: "EZIOKWU, THE MACHINE IS COMING and INDUSTRY MACHINE all went to No. 1 in Nigeria — and so did “Cast”, “JUJU”, “Funds” and “BLOOD ON THE DANCE FLOOR”.",
    spotifyId: "3LOm0AZjpwVQebvkyanjDy",
    wikipedia: "https://en.wikipedia.org/wiki/Odumodublvck",
    image: "https://i.scdn.co/image/ab6761610000e5eb2483a055a5c429bb90810bf4",
    verifiedOn: AFROBEATS_VERIFIED_ON_42,
    swept: true,
    chartPublished: { entries: 80, territories: 1, no1s: 7 },
    releases: [
      { title: "THE MACHINE IS COMING", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/33a35014bc33a30f4c1fe776478a0801/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2, source: "announcement", announced: { via: "its own news site", on: "2026-08-15" } }] },
      { title: "INDUSTRY MACHINE (album)", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/0af8d1b7ecebd4fec1dbb6c048f2105f/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", source: "announcement", announced: { via: "its own news site", on: "2026-08-15" } }] },
      { title: "DOG EAT DOG II", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/d5a63675388befe25770b0edf6b0758a/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 4 }] },
      { title: "JUJU", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/bf9724a087cd6cbe81d44069e6e36369/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 4 }] },
      { title: "BLOOD ON THE DANCE FLOOR", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/9cf0066719970c1fc97a61dd4fc8aaac/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 3 }] },
      { title: "Funds", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/28cbbe0064bd5b7494523e75b6ebeb95/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 3 }] },
      { title: "PITY THIS BOY", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/92d9434341384d2ebdca52fd613a18d6/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 3 }] },
      { title: "WOTOWOTO SEASONING", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/8cbdf2202137ed965826a417dd88e821/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 3 }] },
      { title: "BIG TIME", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/0af8d1b7ecebd4fec1dbb6c048f2105f/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "COMMEND", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/9cf0066719970c1fc97a61dd4fc8aaac/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "DECLAN RICE", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/f48046fb33053a83143ddcc1b4999169/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "INDUSTRY MACHINE", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/0af8d1b7ecebd4fec1dbb6c048f2105f/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "LEGOLAS", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/33a35014bc33a30f4c1fe776478a0801/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "MOTION SICKNESS", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/03475cdded0e0c32d475553fca52d397/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", source: "announcement", announced: { via: "its own news site", on: "2026-11-23" } }] },
      { title: "PICANTO", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/8996207a438ed3877397aea2033f4e49/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "EASY WITH ME", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/2e5bc56dd547bcc84a47089b865230cb/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "FIREGUN", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/2b530c47b3e4d511423fd52ed35b04dd/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "GROOVING", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/0af8d1b7ecebd4fec1dbb6c048f2105f/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "KUBOLOR", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/9cf0066719970c1fc97a61dd4fc8aaac/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "MC OLUOMO", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/978d963faa9fa38d2a3d850b2b1c0e27/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "100 MILLION", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/534e46217bbee53226d572fbdd51a54a/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "2:02PM IN LONDON (FREESTYLE)", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/b67c782074e1686cbb9fdf2ffa5da965/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "ADAMMA BEKE", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/9cf0066719970c1fc97a61dd4fc8aaac/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Big Smile", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/1bd15d8a253c6c0c774f17867daed642/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Devil Wears White", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/6ee09d7c2e0e764affa7eb252609d4d2/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "FLAKO", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/22fb947e90842d3193d1871bc14d1309/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "HAMMER TIME", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/9cf0066719970c1fc97a61dd4fc8aaac/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "IF YOU LIKE GYM", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/0af8d1b7ecebd4fec1dbb6c048f2105f/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Ndi Ike", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/1f641ec367cbc010e6bdb6b243836e61/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Olufunmi Reimagined", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/41d430848198837fbc5c0bb86a703444/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "PAY ME", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/65a9562c1413e699a6bc352df204f822/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "SHOOT AND GO HOME", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/9cf0066719970c1fc97a61dd4fc8aaac/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "TECHNICIAN", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/340b1127f2cfdd8fc38e0c70728f94f9/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "TESLA BOY", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/9cf0066719970c1fc97a61dd4fc8aaac/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "TOY GIRL", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/33a35014bc33a30f4c1fe776478a0801/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Cast", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/abf4b201091e7c98fb1f08989215f69a/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 5 }] },
      { title: "Al-Jannah", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/7f5dd177b9c16d06857bf6e30c74e558/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "Normally", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/3106e51648512e69a00d2943b6ae4b22/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Oganigwe", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/1bbe489ce0a254c77fe99797d82153e2/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "On God", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/4bd46ae32cb5d4ceaf64d487aa4bcb07/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "WAR MACHINE", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/4891a944de9418f059cabda0c7699160/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Mademoiselle", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/77fc9f281aabc0cfb5c17649afe08c8c/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Wrong Person", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/e86ab7166b57a8cdbf56258f4a2c8ecb/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
    ],
    charts: [
      { title: "BLOOD ON THE DANCE FLOOR", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9cf0066719970c1fc97a61dd4fc8aaac/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Cast", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/abf4b201091e7c98fb1f08989215f69a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "JUJU", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/bf9724a087cd6cbe81d44069e6e36369/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Funds", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/28cbbe0064bd5b7494523e75b6ebeb95/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "PITY THIS BOY", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/92d9434341384d2ebdca52fd613a18d6/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "Al-Jannah", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/7f5dd177b9c16d06857bf6e30c74e558/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "BIG TIME", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/0af8d1b7ecebd4fec1dbb6c048f2105f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 3 }] },
      { title: "INDUSTRY MACHINE", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/0af8d1b7ecebd4fec1dbb6c048f2105f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 4 }] },
      { title: "ANGELS", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/400fd12df115a4aa37e3464e41658563/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 5 }] },
      { title: "GROOVING", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/0af8d1b7ecebd4fec1dbb6c048f2105f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 6 }] },
      { title: "THEY LOVE ME", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c1c5412463f01167a34464133be32c85/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 6 }] },
      { title: "10 Minutes", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/17c93dd1ec508f8209840e4f7ca3c96b/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 7 }] },
      { title: "DECLAN RICE", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/f48046fb33053a83143ddcc1b4999169/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 8 }] },
      { title: "Ndi Ike", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/1f641ec367cbc010e6bdb6b243836e61/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 8 }] },
      { title: "100 MILLION", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/534e46217bbee53226d572fbdd51a54a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 8 }] },
      { title: "EASY WITH ME", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/2e5bc56dd547bcc84a47089b865230cb/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 9 }] },
      { title: "MOTION SICKNESS", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/03475cdded0e0c32d475553fca52d397/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 9 }] },
      { title: "Normally", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/3106e51648512e69a00d2943b6ae4b22/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 10 }] },
      { title: "FIREGUN", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/2b530c47b3e4d511423fd52ed35b04dd/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 10 }] },
      { title: "LEGOLAS", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/33a35014bc33a30f4c1fe776478a0801/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 10 }] },
      { title: "KUBOLOR", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9cf0066719970c1fc97a61dd4fc8aaac/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 15 }] },
      { title: "Olufunmi Reimagined", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/41d430848198837fbc5c0bb86a703444/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 15 }] },
      { title: "DOG EAT DOG II", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/d5a63675388befe25770b0edf6b0758a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 17 }] },
      { title: "DRTY", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/999de0db363b5fa9fcdd6e759f61d22c/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 17, note: "Peak still open — still on the Top 100 when read 23 Dec 2026, 4 weeks in (19 Nov to 10 Dec 2026), after reaching No. 17 on 19 Nov." }] },
      { title: "Oganigwe", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/1bbe489ce0a254c77fe99797d82153e2/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 19 }] },
      { title: "WOTOWOTO SEASONING", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/8cbdf2202137ed965826a417dd88e821/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 21 }] },
      { title: "Big Smile", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/1bd15d8a253c6c0c774f17867daed642/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 21 }] },
      { title: "Celine Dion", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/8bba1cf799d09ca382189cc4c229fff7/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 22 }] },
      { title: "RAMADAN KAREEM", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/ca88fe4bd5a56585902ad7a1b4333ab2/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 22 }] },
      { title: "Jangrova", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a685a921f3951abf573e47cc2d4c4e1e/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 24 }] },
      { title: "PICANTO", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/8996207a438ed3877397aea2033f4e49/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 25 }] },
      { title: "WAR MACHINE", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/4891a944de9418f059cabda0c7699160/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 25 }] },
      { title: "FLAKO", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/22fb947e90842d3193d1871bc14d1309/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 25 }] },
      { title: "On God", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/4bd46ae32cb5d4ceaf64d487aa4bcb07/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 26 }] },
      { title: "PAY ME", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/65a9562c1413e699a6bc352df204f822/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 27 }] },
      { title: "Wrong Person", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/e86ab7166b57a8cdbf56258f4a2c8ecb/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 28 }] },
      { title: "Devil Wears White", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6ee09d7c2e0e764affa7eb252609d4d2/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 29 }] },
      { title: "TECHNICIAN", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/340b1127f2cfdd8fc38e0c70728f94f9/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 30 }] },
      { title: "MC OLUOMO", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/978d963faa9fa38d2a3d850b2b1c0e27/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 33 }] },
      { title: "IF YOU LIKE GYM", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/0af8d1b7ecebd4fec1dbb6c048f2105f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 37 }] },
      { title: "4 by 4!", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/d35634da2a8c7938ab5058cef8af4dae/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 41 }] },
      { title: "NATURAL VIBER II", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/02d205ad37418f56f625cc9d712564a2/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 41, note: "Peak still open — a new entry on the Top 100 dated 10 Dec 2026, the newest issue when read 23 Dec 2026." }] },
      { title: "SHOOT AND GO HOME", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9cf0066719970c1fc97a61dd4fc8aaac/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 43 }] },
      { title: "COMMEND", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9cf0066719970c1fc97a61dd4fc8aaac/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 44 }] },
      { title: "Mademoiselle", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/77fc9f281aabc0cfb5c17649afe08c8c/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 47 }] },
      { title: "Dance For Jesus", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/dba982f164920648e32fbc61f5e607b2/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 51 }] },
      { title: "JABO", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a2ee5844be9f2fdea3089630f63fbaae/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 52 }] },
      { title: "ADAMMA BEKE", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9cf0066719970c1fc97a61dd4fc8aaac/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 58 }] },
      { title: "Mad Apology", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/07cb2c1db23828b664e95d548a15aad7/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 58 }] },
      { title: "2:02PM IN LONDON (FREESTYLE)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/b67c782074e1686cbb9fdf2ffa5da965/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 58 }] },
      { title: "TOY GIRL", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/33a35014bc33a30f4c1fe776478a0801/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 59 }] },
      { title: "TESLA BOY", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9cf0066719970c1fc97a61dd4fc8aaac/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 60 }] },
      { title: "Salt", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/6b31aa9db5e44ee9a55917c9f7ae64f8/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 62 }] },
      { title: "VINICIUS", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/0af8d1b7ecebd4fec1dbb6c048f2105f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 66 }] },
      { title: "BADMAN BOUNCE", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/8cbdf2202137ed965826a417dd88e821/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 68 }] },
      { title: "OPP (S)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/48dab3767089007142e534c30f565e4b/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 68 }] },
      { title: "CANDY MUSIC", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/0af8d1b7ecebd4fec1dbb6c048f2105f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 71 }] },
      { title: "Pass Me The Light", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/0cac96f28cccc8e5874d45c3fd3c56b7/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 74 }] },
      { title: "TIFFANY", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/0af8d1b7ecebd4fec1dbb6c048f2105f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 75 }] },
      { title: "HOTEL LOBBY", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/8cbdf2202137ed965826a417dd88e821/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 77 }] },
      { title: "Refund (Part 2)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/2034ef1437800009b02e70e46b9d0a7d/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 80 }] },
      { title: "BANZA BOY", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/0af8d1b7ecebd4fec1dbb6c048f2105f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 81 }] },
      { title: "DOLLERZ", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/65d37fc3fcc95d0e9a5558f498da9e4a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 82 }] },
      { title: "NOT ALL THAT", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/132e1cb57806e47b62f475ab70da4674/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 84 }] },
      { title: "PAPILO (Smadamodu)", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/89299258d760d8a7db0f6794a9147b87/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 86 }] },
      { title: "ABUJA PEOPLE", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/8cbdf2202137ed965826a417dd88e821/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 87 }] },
      { title: "A1 PERICO", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/8cbdf2202137ed965826a417dd88e821/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 88 }] },
      { title: "SAINT OBI", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9cf0066719970c1fc97a61dd4fc8aaac/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 91 }] },
      { title: "UNAWARE", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/0af8d1b7ecebd4fec1dbb6c048f2105f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 91 }] },
      { title: "ISALE EKO", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c2952d35438d6d054baa1449832ae110/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 92 }] },
      { title: "WAGE WAR", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/33a35014bc33a30f4c1fe776478a0801/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 93 }] },
      { title: "Dog Eat Dog", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/593e7116164ab0725d8e9b11b1e65e80/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 96 }] },
      { title: "MINIMAL FUSS", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/8cbdf2202137ed965826a417dd88e821/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 96 }] },
      { title: "ADENUGA", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/0af8d1b7ecebd4fec1dbb6c048f2105f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 97 }] },
      { title: "HALLELUJAH", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/0af8d1b7ecebd4fec1dbb6c048f2105f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 97 }] },
      { title: "NO PROTOCOL", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/8cbdf2202137ed965826a417dd88e821/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 99 }] },
      { title: "EZIOKWU", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/9cf0066719970c1fc97a61dd4fc8aaac/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "THE MACHINE IS COMING", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/33a35014bc33a30f4c1fe776478a0801/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "INDUSTRY MACHINE (album)", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/0af8d1b7ecebd4fec1dbb6c048f2105f/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Time & Chance (Deluxe)", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/4cbf854b911c8dbc30916498c5ff72ba/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 46, note: "Best rank since TurnTable's albums chart began on 2 Nov 2022: the album is older than the chart, so any earlier peak was never charted." }] },
    ],
  },
  {
    slug: "adekunle-gold",
    name: "Adekunle Gold",
    fullName: "Adekunle Almoruf Kosoko",
    country: "Nigeria",
    flag: "🇳🇬",
    hook: "“Party No Dey Stop”, with Zinoleesky, went to No. 1 in Nigeria — and “On My Mind”, with Yamê, reached the French singles chart.",
    spotifyId: "2IK173RXLiCSQ8fhDlAb3s",
    wikipedia: "https://en.wikipedia.org/wiki/Adekunle_Gold",
    image: "https://i.scdn.co/image/ab6761610000e5eba04328b8180f0437435f0a78",
    verifiedOn: AFROBEATS_VERIFIED_ON_42,
    swept: true,
    chartPublished: { entries: 41, territories: 2, no1s: 1 },
    releases: [
      { title: "Party No Dey Stop", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/1099c1a0826255c126cf95019040053e/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 3 }] },
      { title: "High", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/05ba3ed47b0af042f38e49cb3789ec7c/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum", x: 2 }] },
      { title: "Sinner", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/f46a74caa65e77425ce587e5cfa480b4/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
      { title: "It Is What It Is", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/7c89c479dfe9b61296694a48801b54ef/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Many People", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/9dc2387618201c87ade90d29b6749fe6/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Ogaranya", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/e86ab7166b57a8cdbf56258f4a2c8ecb/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "Pano Tona", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/14c17a2bbae57654987a4683e658de13/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Gold" }] },
      { title: "5 Star", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/4d0eae8748ff741a49651dc86965a069/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Bobo", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/369a7ff58600bc42fc112096c146abd9/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Coco Money", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/af57dee187381bf1ea714c6363617a56/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Mercy", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/c2923c4f0f26835de2ea3f2fa5f53e15/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Obimo", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/dbf3471d3012e9701f1bd469b7b1f804/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Okay", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/434ec87b87c3150eb8275b6880b79021/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Rodo", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/0f1a0af90778a892a72c7dcdd00a08fb/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Wrong Person", kind: "Lead singles", cover: "https://cdn-images.dzcdn.net/images/cover/e86ab7166b57a8cdbf56258f4a2c8ecb/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Silver" }] },
      { title: "Pami", kind: "Featured appearances", cover: "https://cdn-images.dzcdn.net/images/cover/bd76a1b1daca04cea85edf1c9b022a27/500x500-000000-80-0-0.jpg", certs: [{ c: "NG", level: "Platinum" }] },
    ],
    charts: [
      { title: "Party No Dey Stop", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/1099c1a0826255c126cf95019040053e/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 1 }] },
      { title: "Sinner", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/f46a74caa65e77425ce587e5cfa480b4/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "High", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/05ba3ed47b0af042f38e49cb3789ec7c/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 2 }] },
      { title: "Mercy", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/c2923c4f0f26835de2ea3f2fa5f53e15/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 4 }] },
      { title: "Ogaranya", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/e86ab7166b57a8cdbf56258f4a2c8ecb/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 5 }] },
      { title: "Pano Tona", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/14c17a2bbae57654987a4683e658de13/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 5 }] },
      { title: "Obimo", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/dbf3471d3012e9701f1bd469b7b1f804/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 6 }] },
      { title: "Coco Money", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/af57dee187381bf1ea714c6363617a56/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 6 }] },
      { title: "It Is What It Is", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/7c89c479dfe9b61296694a48801b54ef/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 7 }] },
      { title: "Only God Can Save Me", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9dc2387618201c87ade90d29b6749fe6/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 7 }] },
      { title: "Formation", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/3ee06d9cf953f4249eb86f403754372d/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 7 }] },
      { title: "The Life I Chose", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/2dfc38f9c2046311514f756403748374/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 8 }] },
      { title: "Rodo", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/0f1a0af90778a892a72c7dcdd00a08fb/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 8 }] },
      { title: "Many People", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9dc2387618201c87ade90d29b6749fe6/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 8 }] },
      { title: "Pami", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/bd76a1b1daca04cea85edf1c9b022a27/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 12 }] },
      { title: "Money In A Wheelbarrow", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/70c8cf5b349c88995d2dc2f4f6f14b4c/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 13, note: "Peak still open — still on the Top 100 when read 23 Dec 2026, 3 weeks in (26 Nov to 10 Dec 2026), after reaching No. 13 on 3 Dec." }] },
      { title: "Bobo", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/369a7ff58600bc42fc112096c146abd9/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 14 }] },
      { title: "5 Star", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/4d0eae8748ff741a49651dc86965a069/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 20 }] },
      { title: "One Woman", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/2a2ea672c818be88a6c98e34db359b1b/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 22 }] },
      { title: "Wrong Person", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/e86ab7166b57a8cdbf56258f4a2c8ecb/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 28 }] },
      { title: "Who Go Pay", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/26ca7fd9155f157e586f475bda72647e/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 28 }] },
      { title: "Wahala", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/7d0381eb541b259d4607f35db955d7de/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 31 }] },
      { title: "Believe", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/9dc2387618201c87ade90d29b6749fe6/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 33 }] },
      { title: "Omo Eko", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/a70f9bd52e6cebf0045b70e0d739b61d/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 37 }] },
      { title: "Balance", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/3bd329e4aa04462f26d06bb69ff5cf2a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 42 }] },
      { title: "Okay", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/434ec87b87c3150eb8275b6880b79021/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 43 }] },
      { title: "Fast Fast", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/2b87ddb8902678a6ad2ee618f8bc6770/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 46, note: "Peak still open — a new entry on the Top 100 dated 10 Dec 2026, the newest issue when read 23 Dec 2026." }] },
      { title: "Feel Different", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/2ca778bfba1d2f778478e6e7845291bd/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 47 }] },
      { title: "EKWE", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/8a3912753e8904106ea2d029274b065e/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 47 }] },
      { title: "Life Of The Faaji", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/0c0246810b0600a5ded873645d975b48/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 47 }] },
      { title: "Do You Mind?", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/41d800801f9d1ac2501014d2c221e3eb/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 49 }] },
      { title: "Blue Fire", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/0c0246810b0600a5ded873645d975b48/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 60 }] },
      { title: "Look What You Made Me Do", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/e86ab7166b57a8cdbf56258f4a2c8ecb/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 62 }] },
      { title: "On My Mind", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/bf6b7199e8fdf78443eb279daa8a6044/500x500-000000-80-0-0.jpg", entries: [{ c: "FR", peak: 79 }] },
      { title: "AG Baby", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/e115dd0ba1ff672e23e40b68c64f614a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 96 }] },
      { title: "Fuji", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/9dc2387618201c87ade90d29b6749fe6/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 5 }] },
      { title: "Tequila Ever After", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/e86ab7166b57a8cdbf56258f4a2c8ecb/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 7 }] },
      { title: "Catch Me If You Can", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/66950eb4396b58d078631f2e15173895/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 46, note: "Best rank since TurnTable's albums chart began on 2 Nov 2022: the album is older than the chart, so any earlier peak was never charted." }] },
      { title: "Gold", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/c5a340518ae305efb378b995507e0b61/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 92, note: "Best rank since TurnTable's albums chart began on 2 Nov 2022: the album is older than the chart, so any earlier peak was never charted." }] },
      { title: "Afro Pop, Vol. 1", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/434ec87b87c3150eb8275b6880b79021/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 100, note: "Best rank since TurnTable's albums chart began on 2 Nov 2022: the album is older than the chart, so any earlier peak was never charted." }] },
      { title: "Fuji Orchestra (Live From The Royal Festival Hall, London, 2025)", kind: "Albums", cover: "https://cdn-images.dzcdn.net/images/cover/cca243ba1935f4bd6a03d7aeebdca01a/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 100 }] },
    ],
  },
  {
    slug: "fuse-odg",
    name: "Fuse ODG",
    fullName: "Nana Richard Abiona",
    country: "Ghana",
    flag: "🇬🇭",
    hook: "“Antenna”, “Million Pound Girl (Badder Than Bad)” and “Dangerous Love” are Platinum in the UK, each a Top 10 hit there — and “Light It Up (Remix)”, with Major Lazer and Nyla, is 2× Platinum in the US.",
    spotifyId: "374sWpAJsbZckf98df2jJJ",
    wikipedia: "https://en.wikipedia.org/wiki/Fuse_ODG",
    image: "https://i.scdn.co/image/ab6761610000e5eb1b1294e6c6d496095fd75ba7",
    verifiedOn: AFROBEATS_VERIFIED_ON_44,
    swept: true,
    chartPublished: { entries: 29, territories: 16, no1s: 0 },
    releases: [
      { title: "T.I.N.A. (album)", kind: "Albums", cover: "https://i.scdn.co/image/ab67616d00001e0233a19be4bf502ba55dd8126d", certs: [{ c: "UK", level: "Gold" }] },
      { title: "Antenna", kind: "Lead singles", cover: "https://i.scdn.co/image/ab67616d00001e02b7d0e3f8553ef062175245e1", certs: [{ c: "UK", level: "Platinum" }] },
      { title: "Million Pound Girl (Badder Than Bad)", kind: "Lead singles", cover: "https://i.scdn.co/image/ab67616d00001e02ec0a2cc1b81f13c27f51d561", certs: [{ c: "UK", level: "Platinum" }] },
      { title: "Dangerous Love", kind: "Lead singles", cover: "https://i.scdn.co/image/ab67616d00001e02d44fa5aeb2bd22adda9bb5f3", certs: [{ c: "UK", level: "Platinum" }] },
      { title: "Azonto", kind: "Lead singles", cover: "https://i.scdn.co/image/ab67616d00001e020abd264babce6a1f2fe9ca09", certs: [{ c: "UK", level: "Silver" }] },
      { title: "Feels Like Home", kind: "Lead singles", cover: "https://i.scdn.co/image/ab67616d00001e0254576f37ac3d4419ffc2c6e6", certs: [{ c: "UK", level: "Silver" }] },
      { title: "T.I.N.A.", kind: "Lead singles", cover: "https://i.scdn.co/image/ab67616d00001e020314f1146eef6db7c5fde244", certs: [{ c: "UK", level: "Silver" }] },
      { title: "Light It Up (Remix)", kind: "Featured appearances", cover: "https://i.scdn.co/image/ab67616d00001e022236ac983588045e42fef5ed", certs: [{ c: "US", level: "Platinum", x: 2 }, { c: "ES", level: "Platinum", x: 3 }, { c: "DK", level: "Platinum", x: 3 }, { c: "AT", level: "Gold" }, { c: "BE", level: "Platinum", x: 2 }, { c: "AU", level: "Gold" }] },
    ],
    charts: [
      { title: "Light It Up (Remix)", kind: "Singles", cover: "https://i.scdn.co/image/ab67616d00001e022236ac983588045e42fef5ed", entries: [{ c: "NL", peak: 2 }, { c: "SE", peak: 3 }, { c: "BE", peak: 4 }, { c: "DE", peak: 4 }, { c: "IT", peak: 4 }, { c: "CZ", peak: 4 }, { c: "IE", peak: 5 }, { c: "NO", peak: 5 }, { c: "FI", peak: 6 }, { c: "ES", peak: 6 }, { c: "CH", peak: 7 }, { c: "DK", peak: 10 }, { c: "FR", peak: 12 }, { c: "HU", peak: 16 }, { c: "US", peak: 73 }] },
      { title: "Dangerous Love", kind: "Singles", cover: "https://i.scdn.co/image/ab67616d00001e02d44fa5aeb2bd22adda9bb5f3", entries: [{ c: "UK", peak: 3 }, { c: "IE", peak: 22 }] },
      { title: "Million Pound Girl (Badder Than Bad)", kind: "Singles", cover: "https://i.scdn.co/image/ab67616d00001e02ec0a2cc1b81f13c27f51d561", entries: [{ c: "UK", peak: 5 }] },
      { title: "Antenna", kind: "Singles", cover: "https://i.scdn.co/image/ab67616d00001e02b7d0e3f8553ef062175245e1", entries: [{ c: "UK", peak: 7 }] },
      { title: "T.I.N.A.", kind: "Singles", cover: "https://i.scdn.co/image/ab67616d00001e020314f1146eef6db7c5fde244", entries: [{ c: "UK", peak: 9 }, { c: "IE", peak: 91 }] },
      { title: "Azonto", kind: "Singles", cover: "https://i.scdn.co/image/ab67616d00001e020abd264babce6a1f2fe9ca09", entries: [{ c: "UK", peak: 30 }, { c: "NL", peak: 91 }] },
      { title: "Boa Me", kind: "Singles", cover: "https://i.scdn.co/image/ab67616d00001e02a223743d006dd2ae59fab9bc", entries: [{ c: "UK", peak: 52 }, { c: "IE", peak: 99 }] },
      { title: "Feels Like Home", kind: "Singles", cover: "https://i.scdn.co/image/ab67616d00001e0254576f37ac3d4419ffc2c6e6", entries: [{ c: "IE", peak: 52 }, { c: "UK", peak: 71 }] },
      { title: "Thinking About U", kind: "Singles", cover: "https://i.scdn.co/image/ab67616d00001e024737270d46f00eb573794e22", entries: [{ c: "UK", peak: 74 }] },
      { title: "T.I.N.A. (album)", kind: "Albums", cover: "https://i.scdn.co/image/ab67616d00001e0233a19be4bf502ba55dd8126d", entries: [{ c: "UK", peak: 25 }] },
    ],
  },
  {
    slug: "libianca",
    name: "Libianca",
    fullName: "Libianca Kenzonkinboum Fonji",
    country: "Cameroon",
    flag: "🇨🇲",
    hook: "“People” reached No. 2 in the UK and Ireland, and is Diamond in France, 4× Platinum in New Zealand and 2× Platinum in the UK.",
    spotifyId: "7kjSuFGKhLm8b5qXoMhRkJ",
    wikipedia: "https://en.wikipedia.org/wiki/Libianca",
    image: "https://i.scdn.co/image/ab6761610000e5eb75f0f71dfcd5d60fa935bb35",
    verifiedOn: AFROBEATS_VERIFIED_ON_44,
    swept: true,
    chartPublished: { entries: 28, territories: 22, no1s: 2 },
    releases: [
      { title: "People", kind: "Lead singles", cover: "https://i.scdn.co/image/ab67616d00001e02fc342f95f117d48dbdde9735", certs: [{ c: "US", level: "Platinum" }, { c: "CA", level: "Platinum" }, { c: "FR", level: "Diamond" }, { c: "NL", level: "Platinum", x: 2 }, { c: "DK", level: "Platinum" }, { c: "DE", level: "Gold" }, { c: "AT", level: "Gold" }, { c: "CH", level: "Platinum", x: 2 }, { c: "ES", level: "Gold" }, { c: "NZ", level: "Platinum", x: 4 }, { c: "AU", level: "Platinum" }, { c: "PL", level: "Platinum" }, { c: "BE", level: "Platinum" }, { c: "NG", level: "Gold" }, { c: "UK", level: "Platinum", x: 2 }, { c: "PT", level: "Platinum" }] },
    ],
    charts: [
      { title: "People", kind: "Singles", cover: "https://i.scdn.co/image/ab67616d00001e02fc342f95f117d48dbdde9735", entries: [{ c: "SR", peak: 1 }, { c: "NL", peak: 1 }, { c: "UK", peak: 2 }, { c: "IE", peak: 2 }, { c: "NZ", peak: 2 }, { c: "LB", peak: 2 }, { c: "IN", peak: 3 }, { c: "DK", peak: 4 }, { c: "BE", peak: 5 }, { c: "NG", peak: 6 }, { c: "CH", peak: 9 }, { c: "SE", peak: 16 }, { c: "NO", peak: 16 }, { c: "FR", peak: 19 }, { c: "AE", peak: 19 }, { c: "HU", peak: 21 }, { c: "AU", peak: 22 }, { c: "GR", peak: 30 }, { c: "DE", peak: 35 }, { c: "PT", peak: 38 }, { c: "AT", peak: 39 }, { c: "US", peak: 80 }] },
      { title: "Jah", kind: "Singles", cover: "https://i.scdn.co/image/ab67616d00001e02df71ba53cdf7f9d0e2b8eb96", entries: [{ c: "SR", peak: 4 }] },
      { title: "Darling", kind: "Singles", cover: "https://i.scdn.co/image/ab67616d00001e02c47b4a331d8bbe22166a6c48", entries: [{ c: "SR", peak: 32 }] },
      { title: "Promiscuous", kind: "Singles", cover: "https://i.scdn.co/image/ab67616d00001e0283dd17403adb04634bc31cb4", entries: [{ c: "NG", peak: 52 }] },
      { title: "Let Me Be In Your Arms", kind: "Singles", cover: "https://i.scdn.co/image/ab67616d00001e0202f6e411905e177df834776e", entries: [{ c: "UK", peak: 64 }] },
      { title: "I Wish", kind: "Singles", cover: "https://i.scdn.co/image/ab67616d00001e02d833bf9ecddb107692246376", entries: [{ c: "NG", peak: 80 }] },
      { title: "Mistaken", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/8032a3fddabf798a8f9bc0ff3bd8b1a6/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 96 }] },
    ],
  },
  {
    slug: "fally-ipupa",
    name: "Fally Ipupa",
    fullName: "Fally Ipupa Nsimba",
    country: "DR Congo",
    flag: "🇨🇩",
    hook: "XX went to No. 1 in France — and his feature on Ninho's “À Kinshasa” is Diamond there.",
    spotifyId: "6IflU2YrY5Cyw7YoBICosV",
    wikipedia: "https://en.wikipedia.org/wiki/Fally_Ipupa",
    image: "https://i.scdn.co/image/ab6761610000e5ebf7b94aee93b6ab388380a774",
    verifiedOn: AFROBEATS_VERIFIED_ON_44,
    swept: true,
    chartPublished: { entries: 24, territories: 3, no1s: 1 },
    releases: [
      { title: "Tokooos", kind: "Albums", cover: "https://i.scdn.co/image/ab67616d00001e02b3fe6859a8dfa45482b971b1", certs: [{ c: "FR", level: "Gold" }] },
      { title: "Tokooos II", kind: "Albums", cover: "https://i.scdn.co/image/ab67616d00001e02e653503a1acad0fbbdddc1ba", certs: [{ c: "FR", level: "Gold" }] },
      { title: "Bad Boy", kind: "Lead singles", cover: "https://i.scdn.co/image/ab67616d00001e02db3de60185c03e939569d9ee", certs: [{ c: "FR", level: "Platinum" }] },
      { title: "Kiname", kind: "Lead singles", cover: "https://i.scdn.co/image/ab67616d00001e02b0e875c3578db9c5882fcfdb", certs: [{ c: "FR", level: "Gold" }] },
      { title: "Likolo", kind: "Lead singles", cover: "https://i.scdn.co/image/ab67616d00001e02f440c667aa267f688ad27dff", certs: [{ c: "FR", level: "Gold" }] },
      { title: "À Kinshasa", kind: "Featured appearances", cover: "https://i.scdn.co/image/ab67616d00001e028c7e885a89abd9500f39a1d0", certs: [{ c: "FR", level: "Diamond" }] },
      { title: "Trouvez-la moi", kind: "Featured appearances", cover: "https://i.scdn.co/image/ab67616d00001e023cc8ceca99e45ce4984eab3b", certs: [{ c: "FR", level: "Platinum", source: "announcement", announced: { via: "its own X account", on: "2025-01-27" } }] },
      { title: "FAIS ÇA BIEN", kind: "Featured appearances", cover: "https://i.scdn.co/image/ab67616d00001e0238198004ae6d8e6e2120f446", certs: [{ c: "FR", level: "Gold" }] },
      { title: "S U I S - M O I", kind: "Featured appearances", cover: "https://i.scdn.co/image/ab67616d00001e02f788f9cd52aac713e2816301", certs: [{ c: "FR", level: "Gold" }] },
    ],
    charts: [
      { title: "À Kinshasa", kind: "Singles", cover: "https://i.scdn.co/image/ab67616d00001e028c7e885a89abd9500f39a1d0", entries: [{ c: "FR", peak: 11 }] },
      { title: "FAIS ÇA BIEN", kind: "Singles", cover: "https://i.scdn.co/image/ab67616d00001e0238198004ae6d8e6e2120f446", entries: [{ c: "FR", peak: 17 }] },
      { title: "Kiname", kind: "Singles", cover: "https://i.scdn.co/image/ab67616d00001e02b0e875c3578db9c5882fcfdb", entries: [{ c: "FR", peak: 30 }, { c: "BE", peak: 38 }] },
      { title: "Trouvez-la moi", kind: "Singles", cover: "https://i.scdn.co/image/ab67616d00001e023cc8ceca99e45ce4984eab3b", entries: [{ c: "FR", peak: 38 }] },
      { title: "Jam", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/09422f55197ec57417a5742ce5801f13/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 40 }] },
      { title: "IFA", kind: "Singles", cover: "https://cdn-images.dzcdn.net/images/cover/d2e68981c4ab1d665bbb449f5d9af938/500x500-000000-80-0-0.jpg", entries: [{ c: "NG", peak: 46 }] },
      { title: "S U I S - M O I", kind: "Singles", cover: "https://i.scdn.co/image/ab67616d00001e02f788f9cd52aac713e2816301", entries: [{ c: "FR", peak: 61 }] },
      { title: "Bad Boy", kind: "Singles", cover: "https://i.scdn.co/image/ab67616d00001e02db3de60185c03e939569d9ee", entries: [{ c: "FR", peak: 69 }] },
      { title: "Likolo", kind: "Singles", cover: "https://i.scdn.co/image/ab67616d00001e02f440c667aa267f688ad27dff", entries: [{ c: "FR", peak: 162 }] },
      { title: "Doucement", kind: "Singles", cover: "https://i.scdn.co/image/ab67616d00001e02ff4048cd2b32080916d46cc6", entries: [{ c: "FR", peak: 166 }] },
      { title: "XX", kind: "Albums", cover: "https://i.scdn.co/image/ab67616d00001e0211776a43f15f712fdda0d6f8", entries: [{ c: "FR", peak: 1 }, { c: "BE", peak: 14 }, { c: "NG", peak: 38 }] },
      { title: "Tokooos", kind: "Albums", cover: "https://i.scdn.co/image/ab67616d00001e02b3fe6859a8dfa45482b971b1", entries: [{ c: "BE", peak: 21 }, { c: "FR", peak: 28 }] },
      { title: "XX : Délirium", kind: "Albums", cover: "https://i.scdn.co/image/ab67616d00001e021a43d9bad13b796e8f49fee1", entries: [{ c: "FR", peak: 39 }, { c: "BE", peak: 73 }] },
      { title: "Tokooos II", kind: "Albums", cover: "https://i.scdn.co/image/ab67616d00001e02e653503a1acad0fbbdddc1ba", entries: [{ c: "BE", peak: 58 }, { c: "FR", peak: 80 }] },
      { title: "Control", kind: "Albums", cover: "https://i.scdn.co/image/ab67616d00001e02d818e52afbec6a30eb33c986", entries: [{ c: "BE", peak: 58 }, { c: "FR", peak: 74 }] },
      { title: "Formule 7", kind: "Albums", cover: "https://i.scdn.co/image/ab67616d00001e02e12bb62655e72073a6fbb630", entries: [{ c: "FR", peak: 85 }, { c: "BE", peak: 134 }] },
    ],
  },
  {
    slug: "master-kg",
    name: "Master KG",
    fullName: "Kgaogelo Moagi",
    country: "South Africa",
    flag: "🇿🇦",
    hook: "“Jerusalema” is Diamond in France and Poland, and went to No. 1 in Switzerland, Belgium, the Netherlands and Hungary.",
    spotifyId: "523y9KSneKh6APd1hKxLuF",
    wikipedia: "https://en.wikipedia.org/wiki/Master_KG",
    image: "https://i.scdn.co/image/ab6761610000e5ebcab7641233163bb5d6c5d527",
    verifiedOn: AFROBEATS_VERIFIED_ON_44,
    swept: true,
    chartPublished: { entries: 25, territories: 17, no1s: 4 },
    releases: [
      { title: "Jerusalema (album)", kind: "Albums", cover: "https://i.scdn.co/image/ab67616d00001e025206b258d1a6f0689577fe58", certs: [{ c: "FR", level: "Gold" }] },
      { title: "Jerusalema", kind: "Lead singles", cover: "https://i.scdn.co/image/ab67616d00001e02c675324253a5709469ef5dfa", certs: [{ c: "FR", level: "Diamond" }, { c: "IT", level: "Platinum", x: 4 }, { c: "DE", level: "Platinum" }, { c: "AT", level: "Gold" }, { c: "ES", level: "Platinum", x: 2 }, { c: "DK", level: "Platinum" }, { c: "NZ", level: "Platinum" }, { c: "US", level: "Gold" }, { c: "PL", level: "Diamond" }, { c: "BE", level: "Platinum", x: 2 }, { c: "PT", level: "Platinum", x: 2 }, { c: "UK", level: "Platinum" }] },
    ],
    charts: [
      { title: "Jerusalema", kind: "Singles", cover: "https://i.scdn.co/image/ab67616d00001e02c675324253a5709469ef5dfa", entries: [{ c: "CH", peak: 1 }, { c: "NL", peak: 1 }, { c: "BE", peak: 1 }, { c: "HU", peak: 1 }, { c: "FR", peak: 2 }, { c: "AT", peak: 2 }, { c: "IT", peak: 2 }, { c: "SE", peak: 3 }, { c: "DE", peak: 3 }, { c: "IE", peak: 4 }, { c: "ES", peak: 10 }, { c: "PT", peak: 15 }, { c: "NG", peak: 20 }, { c: "GLB", peak: 38 }, { c: "SK", peak: 46 }, { c: "UK", peak: 55 }, { c: "GR", peak: 98 }] },
      { title: "Shine Your Light", kind: "Singles", cover: "https://i.scdn.co/image/ab67616d00001e0225eff5f3ad8c76e33843b473", entries: [{ c: "BE", peak: 29 }, { c: "SE", peak: 96 }] },
      { title: "Jerusalema (album)", kind: "Albums", cover: "https://i.scdn.co/image/ab67616d00001e025206b258d1a6f0689577fe58", entries: [{ c: "NL", peak: 10 }, { c: "CH", peak: 12 }, { c: "FR", peak: 27 }, { c: "DE", peak: 32 }, { c: "BE", peak: 35 }, { c: "AT", peak: 54 }] },
    ],
  },
];

/** Countries these artists are certified in that Burna Boy is NOT, so they are
 *  absent from certifications.ts's COUNTRIES map. Kept here rather than added
 *  there: that map is his ledger, and a country he holds no plaque in does not
 *  belong in it. */
const EXTRA_COUNTRIES: Record<string, { name: string; flag: string; body: string; url?: string }> = {
  // AMPROFON's register is the deepest on the board: 8,589 rows, 1999 to date,
  // server-rendered in one page. Mexico is board-only — Burna Boy holds no
  // Mexican plaque — so it is not in the certifications COUNTRIES map.
  MX: { name: "Mexico", flag: "🇲🇽", body: "AMPROFON", url: "https://amprofon.com.mx/es/pages/certificaciones.php" },
  // Central America is one market here because its body certifies it as one:
  // CFC's manual lists the territory as Costa Rica, El Salvador, Guatemala,
  // Panama, Honduras, Nicaragua and Belize, and an award is never for one of
  // them. So it has no ISO code and no flag: CAM and the Americas globe stand
  // in, and it counts once in a "countries" total (17 Dec 2026). Not Mexico,
  // which AMPROFON certifies. Board-only, like Mexico.
  CAM: { name: "Central America", flag: "🌎", body: "CFC", url: "https://cfc-musica.com/certificaciones-1" },
  // No GLB/GLBX, MK or SI here (14 Oct 2026). charts.ts's CHART_COUNTRIES
  // carries all four, and both lookups below read it before this map, so the
  // copies here were never reached — and the two Billboard worldwide charts had
  // drifted: their globes were the other way round and GLBX was "Billboard
  // Global 200 Excl. US", which is not Billboard's name for it. One entry per
  // code; tests/boardCountryMap.test.ts fails on any code this map shadows.
  // Malta, North Macedonia, Serbia, Slovenia and Belarus are AIRPLAY carve-outs,
  // and until 3 Sep 2026 four of them named an organisation that never supplied
  // the figure. The sweep documents in docs/sweeps/ record what was actually
  // read: "Radiomonitor Malta airplay — Malta has no sales/streaming chart",
  // "Radiomonitor North Macedonia radio airplay", "Radiomonitor Serbia Radio
  // Airplay Chart", "Radiomonitor Slovenia airplay (SloTop50's domain no longer
  // resolves)" and "TopHit Top Radio Hits Belarus (Top 100)".
  //
  // Slovenia is the clearest case: the body named here was SloTop50, whose
  // domain does not resolve, so it cannot have been the source. Six live rows
  // carried these attributions — Tyla in RS, MT, MK and SI, Rema in BY and Ayra
  // Starr in MT — on pages built to be cited.
  MT: { name: "Malta", flag: "🇲🇹", body: "Radiomonitor Malta (airplay — no other national chart)" },
  RS: { name: "Serbia", flag: "🇷🇸", body: "Radiomonitor Serbia (airplay — no other national chart)" },
  KR: { name: "South Korea", flag: "🇰🇷", body: "Circle Chart" },
  PH: { name: "Philippines", flag: "🇵🇭", body: "Billboard Philippines Songs" },
  TH: { name: "Thailand", flag: "🇹🇭", body: "Billboard Thailand Songs" },
  ID: { name: "Indonesia", flag: "🇮🇩", body: "Billboard Indonesia Songs" },
  BY: { name: "Belarus", flag: "🇧🇾", body: "TopHit Top Radio Hits (airplay — no other national chart)" },
  TW: { name: "Taiwan", flag: "🇹🇼", body: "Billboard Taiwan Songs" },
};

/** The certifying body, for a country whose CHART Burna Boy has entered but
 *  where only a board artist is certified. charts.ts already carries such a
 *  country under its chart's compiler, and countryMeta reads that map before
 *  EXTRA_COUNTRIES, so without this a Finnish certification would be credited
 *  to "Suomen virallinen lista", the chart. The name and flag stay charts.ts's.
 *  Not in COUNTRIES, for EXTRA_COUNTRIES's reason: that map is his ledger, and
 *  his country total is counted from it.
 *
 *  Finland, added 21 Dec 2026 with Wizkid's "One Dance". IFPI Finland's online
 *  gold and platinum archive ends with 2015 (it lists 1953 to 2015, read that
 *  day), so no award since is in it, and what stands for one is the body's own
 *  certificate (`source: "announcement"`). The link opens the body's gold and
 *  platinum section, which holds its rules and that archive. */
export const BOARD_CERTIFIERS: Record<string, { body: string; url?: string }> = {
  FI: { body: "IFPI Finland", url: "https://ifpi.fi/tilastot/tietoa-kulta-ja-platinalevyista/" },
};

/** Resolves a country in the order the site already defines them: the
 *  certification ledger first (it names the certifying body), then the chart
 *  map (which covers 71 chart territories Burna has entered; the certifier in
 *  BOARD_CERTIFIERS replaces the chart's compiler), then this module's own
 *  extension for places none of his data reaches.
 *
 *  This answers "who awarded the plaque?" and ONLY that. A chart row must go
 *  through chartCountryMeta below — see the note there. */
export const countryMeta = (code: string): { name: string; flag: string; body: string; url?: string } =>
  BURNA_COUNTRIES[code] ??
  (BOARD_CERTIFIERS[code] ? { ...CHART_COUNTRIES[code], ...BOARD_CERTIFIERS[code] } : CHART_COUNTRIES[code]) ??
  EXTRA_COUNTRIES[code] ?? { name: code, flag: "🏳️", body: code };

/** Board countries whose CHART body is not the body EXTRA_COUNTRIES names.
 *
 *  Mexico was the first, and it needs both answers: its plaques come from
 *  AMPROFON, which is why it is in EXTRA_COUNTRIES with AMPROFON's register
 *  link — but AMPROFON's Top 100 was discontinued in July 2020, so the two
 *  chart rows the board carries (Rema's "Calm Down" at 16, Ayra Starr's "Santa"
 *  at 15) were read from Billboard Mexico Songs, which is what the sweeps
 *  recorded. Attributing them to AMPROFON names a chart that did not exist when
 *  the songs were released — the same fault PR #154 fixed for Malta, North
 *  Macedonia, Serbia, Slovenia and Belarus. */
const CHART_BODY_OVERRIDES: Record<string, string> = {
  MX: "Billboard Mexico Songs",
  // Ecuador, added 2 Oct 2026. charts.ts switched EC to IFPI Latin America in
  // Aug 2026 for Burna Boy's own row, but the board's two Ecuadorian rows —
  // Ayra Starr's "Santa" (2) and Rema's "Bubalu" (21) — were read from Billboard
  // Ecuador Songs (ayra-starr-chart-peaks-v1.md, rema-chart-peaks-v1.md), so
  // the label has to name the chart they came from.
  EC: "Billboard Ecuador Songs",
  // Russia, added 16 Dec 2026. charts.ts names the TopHit STREAMING chart, where
  // Burna Boy's own row was read; the board's four Russian rows — Wizkid's
  // "Pongo" (29), Rema's "Calm Down" (16), Tems' "Raindance" (8) and Ayra
  // Starr's "Good Feelings" (82) — were read from TopHit's Top Radio Hits, as
  // each artist's chart-peaks document says. So four radio peaks were published
  // as "TopHit streaming", until a fan asked which chart "Pongo"'s came from.
  // It gives charts.ts's reason for Russia, not the other radio charts' "no other
  // national chart": his row is on TopHit's streaming chart, so there is one.
  RU: "TopHit Top Radio Hits (airplay — no industry chart since 2022)",
};

/** Resolves the body that published the CHART a peak was read from.
 *
 *  countryMeta reads the certification ledger FIRST, so every chart row on the
 *  board resolved through it was credited to a CERTIFYING body: 1,063 rendered
 *  rows across 20 countries said a US peak came from "RIAA", a UK peak from
 *  "BPI", Germany's from "BVMI" (its chart is GfK), Denmark's from "IFPI
 *  Denmark" (Hitlisten), Sweden's from "GLF" (Sverigetopplistan), Canada's from
 *  "Music Canada" (Billboard Canada) — on the one page type built to be cited.
 *  A certifier is not a chart compiler, and on this site the two maps disagree
 *  about the name in 20 of the 71 territories the board charts in.
 *
 *  Chart rows resolve here; certification rows resolve through countryMeta. */
export const chartCountryMeta = (
  code: string
): { name: string; flag: string; body: string } => {
  const base =
    CHART_COUNTRIES[code] ?? EXTRA_COUNTRIES[code] ?? { name: code, flag: "🏳️", body: code };
  return {
    name: base.name,
    flag: base.flag,
    // No `url`: what EXTRA_COUNTRIES carries is a certification register, and a
    // chart row is not evidence of a plaque.
    body: CHART_BODY_OVERRIDES[code] ?? base.body,
  };
};

/** The chart one row was read from: the list the row names itself, else its
 *  country's chart. */
export const peakBody = (e: { c: string; body?: string }): string => e.body ?? chartCountryMeta(e.c).body;

// ── Derived ────────────────────────────────────────────────────────────────
/** "five countries": the countries a release is certified Diamond in, counted
 *  from its own row. Wizkid's hook typed the number and went false the day the
 *  US award was restored to its count (21 Oct 2026). Declared as functions so
 *  the hooks that read them never meet them uninitialised. */
export function diamondCountriesOf(a: { releases: readonly AfroRelease[] }, title: string): string {
  const certs = a.releases.find((r) => r.title === title)?.certs ?? [];
  const n = new Set(certs.filter((c) => c.level === "Diamond").map((c) => c.c)).size;
  return `${cardinalWord(n)} ${plural(n, "country", "countries")}`;
}
/** "43 certifications across twelve countries": an artist's plaque count and
 *  the countries behind it, counted from the releases. Ayra Starr's hook typed
 *  "42 … twelve" and went stale the day SNEP listed "Commas" Or (4 Nov 2026).
 *  A function, so the hooks that read it never meet it uninitialised. */
export function certsAcrossCountriesOf(a: { releases: readonly AfroRelease[] }): string {
  const n = a.releases.reduce((sum, r) => sum + r.certs.length, 0);
  const countries = new Set(a.releases.flatMap((r) => r.certs.map((c) => c.c))).size;
  return `${count(n, "certification", "certifications")} across ${cardinalWord(countries)} ${plural(countries, "country", "countries")}`;
}
/** A release's US plaque in the site's own words ("Diamond (11× Platinum)"), for a hook. */
export function usLevelOf(a: { releases: readonly AfroRelease[] }, title: string): string {
  const us = a.releases.find((r) => r.title === title)?.certs.find((c) => c.c === "US");
  if (!us) throw new Error(`${title} holds no US plaque`);
  return plaqueLabel(us);
}
export const certCount = (a: AfroArtist) => a.releases.reduce((n, r) => n + r.certs.length, 0);
export const countryCount = (a: AfroArtist) =>
  new Set(a.releases.flatMap((r) => r.certs.map((c) => c.c))).size;
export const tierCount = (a: AfroArtist, tier: Tier) =>
  a.releases.reduce((n, r) => n + r.certs.filter((c) => c.level === tier).length, 0);

/** Plaques counted from a label-issued award rather than a register row
 *  (`source: "label"`). Zero for every artist but the ones a ruling names. */
export const labelPlaqueCount = (a: AfroArtist) =>
  a.releases.reduce((n, r) => n + r.certs.filter((c) => c.source === "label").length, 0);

/** Plaques counted from the certifying body's own published announcement
 *  rather than a register row (`source: "announcement"`). */
export const announcementCount = (a: AfroArtist) =>
  a.releases.reduce((n, r) => n + r.certs.filter((c) => c.source === "announcement").length, 0);

/** Every plaque NOT read off a register row, label-issued or announced. */
export const offRegisterCount = (a: AfroArtist) => labelPlaqueCount(a) + announcementCount(a);

const andList = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(", ")} and ${xs.at(-1)}` : xs[0]);

/** The artist as one certs view shows them (lib/certScope) — a thin wrapper
 *  over certsInView, so offRegisterPhrase(a, form, view) groups only the
 *  plaques that view holds (item 26b, approved 4 Oct 2026): outside South
 *  Africa, Tyla's caption names France's one announced plaque and nothing in
 *  South Africa. The featured titles are the board's own "Featured
 *  appearances" group — certUnits.featuredTitlesOf's rule, restated here
 *  because certUnits imports this file (tests/certScope.test.ts holds the two
 *  equal for every board artist). No view = the artist as given. */
export const artistInView = (a: AfroArtist, view?: CertView): AfroArtist =>
  view
    ? {
        ...a,
        releases: certsInView(
          a.releases,
          {
            home: homeCodeFor(a.country),
            featured: new Set(a.releases.filter((r) => isFeaturedKind(r.kind)).map((r) => r.title)),
          },
          view,
        ),
      }
    : a;

/** A certifying body's own certificate for the award, told from its
 *  announcements by the words of `announced.via` ("its own certificate").
 *  First use: Wizkid's "One Dance" 🇫🇮, IFPI Finland's of 21 Dec 2026. */
export const isCertificate = (c: { announced?: { via: string } }): boolean =>
  /\bcertificate\b/.test(c.announced?.via ?? "");

/** The off-register plaques, one group per kind of evidence, in a fixed order
 *  (label plaques, then body announcements, then body certificates) — the
 *  parts every "read in the issuing body's own register" sentence qualifies
 *  itself with. A label group holding both the label's award and the label's
 *  own announcement (`announced` set) carries `split`, so the copy says how
 *  many came from each — Tyla's 9 from Sony Music Africa's framed award and 5
 *  from its Instagram video of 8 Dec 2026 ("Chanel" alone, from its X post,
 *  until 16 Dec 2026).
 *
 *  Label plaques group per COUNTRY, in the order the artist's releases first
 *  meet them: each country's are a different label's award (Tyla's South
 *  African ones Sony Music Africa's, her Turkish 3× Diamond Epic Records'
 *  plaque, 7 Oct 2026), and one group across both read "11 plaques in South
 *  Africa and Turkey, 10 read from the label's own award" — one label, one
 *  award, which neither is. */
export const offRegisterGroups = (
  a: AfroArtist,
): { n: number; where: string; from: string; split?: { n: number; from: string }[] }[] =>
  (["label", "announcement"] as const).flatMap((source) => {
    const certs = a.releases.flatMap((r) => r.certs.filter((c) => c.source === source));
    if (!certs.length) return [];
    if (source === "label") {
      const byCountry = new Map<string, AfroCert[]>();
      for (const c of certs) byCountry.set(c.c, [...(byCountry.get(c.c) ?? []), c]);
      return [...byCountry.entries()].map(([code, here]) => {
        const at = countryMeta(code).name;
        const awards = here.filter((c) => !c.announced).length;
        const posts = here.length - awards;
        if (!posts) return { n: here.length, where: at, from: "the label's own plaque" };
        if (!awards) return { n: here.length, where: at, from: "the label's own announcement" };
        return {
          n: here.length,
          where: at,
          from: "the label's own plaque and announcement",
          split: [
            { n: awards, from: "the label's own plaque" },
            { n: posts, from: "its own announcement" },
          ],
        };
      });
    }
    // No possessive after a parenthesis (compareIn-15): "TurnTable (TCSN)" owns
    // as "TurnTable's", the rule lib/certCountry.ts bodyOwner applies, inlined
    // because that module imports this one. Until TurnTable's own articles were
    // counted (14 Nov 2026) every announcing body was a bare name like SNEP.
    const owner = (body: string) => body.replace(/\s*\([^)]*\)$/, "");
    // A body's certificate is named as one, in a group of its own, never as an
    // announcement (Finland's "One Dance", 21 Dec 2026).
    return (["announcement", "certificate"] as const).flatMap((kind) => {
      const here = certs.filter((c) => isCertificate(c) === (kind === "certificate"));
      if (!here.length) return [];
      const where = andList([...new Set(here.map((c) => countryMeta(c.c).name))]);
      const bodies = [...new Set(here.map((c) => c.body ?? countryMeta(c.c).body))];
      const from = bodies.length === 1 ? `${owner(bodies[0])}'s own ${kind}` : `the certifying bodies' own ${kind}s`;
      return [{ n: here.length, where, from }];
    });
  });

/** "9 certifications in South Africa, read from the label's own plaque, and 1
 *  in France, read from SNEP's own announcement" — or undefined when every
 *  plaque is a register row. `short` drops the "read": "9 certifications in
 *  South Africa from the label's own plaque; 1 in France from SNEP's own
 *  announcement". A split group says both halves: "10 certifications in South
 *  Africa, 9 read from the label's own plaque and 1 from its own announcement"
 *  (short: "10 certifications in South Africa, 9 from the label's own plaque and
 *  1 from its own announcement" — no brackets, since the page sets the short
 *  form inside its own). The count's noun is "certifications", the site's one
 *  word for a plaque, and the label's document is its "plaque", never an
 *  "award" (design review B-10, 8 Oct 2026). */
export const offRegisterPhrase = (
  a: AfroArtist,
  form: "long" | "short" = "long",
  view?: CertView,
): string | undefined => {
  const groups = offRegisterGroups(artistInView(a, view));
  if (!groups.length) return undefined;
  const parts = groups.map((g, i) => {
    const head = `${i === 0 ? (g.n === 1 ? "1 certification" : `${g.n} certifications`) : g.n} in ${g.where}`;
    if (g.split)
      return form === "long"
        ? `${head}, ${g.split.map((x, k) => `${x.n}${k === 0 ? " read" : ""} from ${x.from}`).join(" and ")}`
        : `${head}, ${g.split.map((x) => `${x.n} from ${x.from}`).join(" and ")}`;
    return `${head}${form === "long" ? ", read" : ""} from ${g.from}`;
  });
  if (form === "short") return parts.join("; ");
  // Two parts keep the ", and" they always had. Three or more each carry
  // commas of their own ("10 certifications in South Africa, 9 read from …"), so
  // they take semicolons and a final "; and" (Tyla, from 7 Oct 2026).
  return parts.length < 3 ? parts.join(", and ") : `${parts.slice(0, -1).join("; ")}; and ${parts.at(-1)}`;
};

/** "which the register does not hold" — plural when the exceptions sit in more
 *  than one country's register. Where one of them sits in a country with no
 *  register at all (Turkey, `labelLevel`), "the registers do not hold" told the
 *  reader Turkey has one: Tyla's FAQ, Dataset and provenance line said so over
 *  her Turkish 3× Diamond (review of 7 Oct 2026). "Which no register holds" is
 *  true of every kind of exception at once. */
export const offRegisterHold = (a: AfroArtist, view?: CertView): string => {
  const places = new Set(artistInView(a, view).releases.flatMap((r) => r.certs.filter((c) => c.source).map((c) => c.c)));
  if ([...places].some(hasNoRegister)) return "which no register holds";
  return places.size > 1 ? "which the registers do not hold" : "which the register does not hold";
};

/** The hover text's tail for a plaque that is not a register row: "label-issued
 *  plaque", or "announced on its own X account, 6 Apr 2026" for a body's or a
 *  label's own post, or "its own certificate, 21 Dec 2026" for the body's
 *  certificate. Undefined for a register row, whose hover stays
 *  "Country — Body". */
export const certProvenance = (c: AfroCert): string | undefined => {
  // A label's own announcement reads like a body's ("South Africa — Sony
  // Music Africa, announced on its own Instagram account, 8 Dec 2026"): the issuer
  // before the comma is the label either way.
  if (c.source === "label" && !c.announced) return "label-issued plaque";
  if (c.source && c.announced) {
    const on = enGbDate(new Date(`${c.announced.on}T12:00:00Z`), {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    });
    // A certificate is not an announcement: "its own certificate, 21 Dec 2026".
    return isCertificate(c) ? `${c.announced.via}, ${on}` : `announced on ${c.announced.via}, ${on}`;
  }
  if (c.source === "announcement") return "announced by the body, not in its register";
  return undefined;
};

/** Chart headline, counted from the rows the page actually renders.
 *
 *  These used to prefer `chartPublished`, which meant a page could assert
 *  "118 entries across 53 territories" in its title, meta description, OG card
 *  and Dataset schema while the table below it drew 115 rows and a 52-country
 *  rail — a structured-data claim contradicted by the visible page, on the one
 *  page type built to be cited as a source. `chartPublished` is still here as
 *  the sweep's own verified assertion, and a test holds these to it; it is a
 *  check on the rows, not a substitute for counting them. */
export const chartEntries = (a: AfroArtist) => a.charts.reduce((n, r) => n + r.entries.length, 0);
export const chartTerritories = (a: AfroArtist) =>
  new Set(a.charts.flatMap((r) => r.entries.map((e) => e.c))).size;

/** Billboard's worldwide lines — GLB (Global 200), GLBX (Global 200 Excl. US).
 *
 *  A territory on this site is a country OR one of these two, the same
 *  definition /records/charts publishes for Burna Boy's own 69. They are not
 *  countries and they are not national charts, so any sentence that pairs
 *  `chartTerritories` with the words "country" or "national chart" has to
 *  subtract them or name them: eleven of the fifteen boards told a reader — and
 *  a Dataset consumer — that every one of their territories was a country's own
 *  principal national chart, two of which were Billboard's global charts.
 *
 *  Derived rather than assumed to be 2. Victony's sweep found one global line,
 *  not two, and four artists have none at all. */
export const chartGlobalLines = (a: AfroArtist) =>
  new Set(
    a.charts.flatMap((r) => r.entries.map((e) => e.c)).filter((c) => c === "GLB" || c === "GLBX")
  ).size;

/** ", plus 2 Billboard global charts", or "" for an artist who has charted on
 *  neither — the disclosure every chart-standard sentence beside the territory
 *  count carries (see chartGlobalLines). */
export const chartGlobalsClause = (a: AfroArtist): string => {
  const globals = chartGlobalLines(a);
  return globals ? `, plus ${count(globals, "Billboard global chart", "Billboard global charts")}` : "";
};

/** "each country's principal national chart, plus 2 Billboard global charts".
 *
 *  The territory count includes Billboard's Global 200 and Global 200 Excl. US
 *  wherever the artist has charted on them, so a flat "each country's principal
 *  national chart" over that figure is false for two of them — the same
 *  countries-vs-territories confusion PR #160 fixed across the Burna Boy pages,
 *  inherited here by the board. One derivation, used by the charts page's meta
 *  description, Dataset node and both layouts' ledes, and by the artist page's
 *  chart card (which said "Principal national chart per country" under
 *  Calm Down's Global 200 No. 1 until the debug pass of 5 Oct 2026).
 *
 *  `principal` is dropped in the meta description only: it is worth 10 of the
 *  160 characters check-seo allows, and the page body still spells the full
 *  standard out under "Where the charts come from". */
export const chartSourceClause = (a: AfroArtist, short = false): string =>
  `${short ? "each country's national chart" : "each country's principal national chart"}${chartGlobalsClause(a)}`;
/**
 * Each country's BEST peak, best countries first — the OG share card's chips.
 *
 * The dedupe sorts worst-first on purpose: new Map keeps the LAST entry per
 * key, so the best peak per country survives. Sorted the intuitive way round,
 * the map keeps each country's WORST peak — which is what the card shipped:
 * Wizkid's showed Norway at 10 and New Zealand at 15 where "One Dance" was
 * No. 1 in both. tests/afrobeats.test.ts holds this to a straight fold.
 */
export const bestPeaks = (a: AfroArtist, n: number) =>
  [...new Map(
    a.charts
      .flatMap((r) => r.entries)
      .sort((x, y) => y.peak - x.peak)
      .map((e) => [e.c, e] as const)
  ).values()]
    .sort((x, y) => x.peak - y.peak)
    .slice(0, n);

export const chartNo1s = (a: AfroArtist) =>
  a.charts.reduce((n, r) => n + r.entries.filter((e) => e.peak === 1).length, 0);

/** The plaque that heads the artist's record — the hub tile's badge, the meta
 *  description's "topped by", the share card's "Highest award".
 *  awardRank: tier, then multiplier, then any half step on top (a 4×
 *  Platinum + Gold beats a 4× Platinum, loses to a 5×) — and never a label's
 *  own plaque (owner's ruling, 7 Oct 2026; lib/headlineAward). Tyla's is
 *  Pro-Música Brasil's "Water" 2× Diamond, not Epic Records' Turkish 3×. */
export const topAward = (a: AfroArtist): AfroCert | null =>
  headlineAward(
    a.releases.flatMap((r) => r.certs),
    (c) => countryMeta(c.c).body,
  );

/** Plaque label in the site's own wording — "5× Platinum", "Silver". */
/** "16× Platinum", or "16× Platinum · Latin" when the plaque is from a separate
 *  award programme — derived the way every other surface derives it: whatever
 *  the override adds beyond the country's default body. Used on the hub tiles
 *  and the share cards, where a Latin plaque printed as plain Platinum would
 *  overstate it sixteen-fold with nothing on screen to say so. */
export const plaqueLabel = (c: AfroCert) => {
  // The tier as the PROGRAMME names it — a RIAA Latin plaque is a Platino, not
  // a Platinum (app/lib/awardName.ts).
  const base = awardLabel(c);
  const marker = plaqueMarker(c, countryMeta(c.c).body);
  return marker ? `${base} · ${marker}` : base;
};

export const artistBySlug = (slug: string) => afrobeatsArtists.find((a) => a.slug === slug);
export const afrobeatsSlugs = afrobeatsArtists.map((a) => a.slug);
export const sweptArtists = afrobeatsArtists.filter((a) => a.swept);
export const pendingArtists = afrobeatsArtists.filter((a) => !a.swept);

export const BURNA = {
  name: "Burna Boy",
  flag: "🇳🇬",
  country: "Nigeria",
  // His tile and door both advertise a plaque count — "231 certifications · 26
  // countries" — so that is where a click should land. It pointed at the home
  // page on the reasoning that he is the site's subject and his tile is the way
  // back into all of it, but a control labelled with a certification total and
  // wired to the home page is a promise the click does not keep.
  href: "/certifications",
  image: "https://i.scdn.co/image/ab6761610000e5ebb4e44d0f4e3e47af2cf06f3f",
  hook: "The African Giant — this site's subject, updated daily.",
};
