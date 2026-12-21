// ============================================================================
//  CERTIFICATION UNIT THRESHOLDS — what one plaque is worth, per body
// ============================================================================
//
// Researched 10 September 2026, every figure read on the CERTIFYING BODY'S OWN
// site or a PDF it publishes. A cited table on Wikipedia, a chart blog or a fan
// wiki is not a source here and was never accepted as one. Full evidence, with
// each source URL and the body's own wording: docs/sourcing/CERT-THRESHOLDS.md
// and CERT-THRESHOLDS.json.
//
// THE FINDING THAT SHAPES THIS FILE: "units" is NOT a common currency. These
// bodies do not all measure the same thing. France states a Gold single as
// 15,000,000 STREAMS; Australia states one as 35,000 UNITS. Poland measures
// singles in ZŁOTY OF REVENUE. Adding those together would produce a number
// that means nothing, so this file puts everything it can on ONE scale —
// sales-equivalent units — and refuses to price the rest.
//
// NORMALISATION USES THE BODY'S OWN ARITHMETIC, NEVER AN ESTIMATE. Seven
// countries publish in streams AND publish a sale-equivalence; those are divided
// by it and the printed figure is kept alongside in `*Raw` so the conversion can
// be checked. Where a body publishes thresholds in something other than units and
// has never published a conversion, the format is EXCLUDED rather than guessed.
// (ZPAV's current rules print złoty and no rate; its rules from 1 March 2017 to
// the end of 2024 put one single at 2 zł, and that is what Poland's singles are
// divided by — see the second exception below.)
//
// null MEANS TWO DIFFERENT THINGS AND THE DIFFERENCE MATTERS:
//   • a null TIER inside a present object = that body does not award that tier.
//     There is no Diamond at the BPI, and Silver exists at only three bodies —
//     TCSN, the BPI, and ARIA for albums. Nothing is missing; no plaque can
//     ever land in a null tier.
//   • a null FORMAT (with an `Excluded` reason beside it) = real plaques exist
//     and CANNOT be priced. Those must be surfaced to the reader, per artist,
//     because silently scoring them zero penalises whoever holds more of them.
//
// DO NOT fill a gap by interpolating from a neighbouring country, by carrying a
// figure over from a secondary source, or by assuming a tier exists because it
// exists elsewhere. A null with a reason is the correct answer; a plausible
// invented number is the worst outcome this file can produce.
//
// TWO EXCEPTIONS, both carried in `historic` and rendered as the ¶ footnote:
//   • Greece (Paul, 20 Sep 2026). IFPI Greece publishes no current level, so it
//     is priced at the last level ever published for it — IFPI's own
//     "International Certification Award levels", updated June 2013 (the
//     umbrella body's publication, grade C, not a secondary source; the
//     evidence is docs/sourcing/IFPI-AWARD-LEVELS-2013.md). ¶ on every Greek
//     line.
//   • Poland's singles (Paul, 23 Sep 2026: "we have to use 62,500 until
//     anything changes"). ZPAV publishes today's level — 125,000 zł for a Gold
//     single — but prints it in złoty of revenue and states no rate. It is
//     divided by 2 zł a single, the value ZPAV's own rules printed from 1 March
//     2017 to the end of 2024, so the LEVEL is current and the RATE is the last
//     one published. ¶ on Polish single lines only (`historicFormat`); its
//     albums are units at today's level.
// These are the only figures priced on something their body does not print
// today.
//
// TODAY'S THRESHOLDS, FOR EVERY BODY (Paul, 11 Sep 2026). Twelve of the 27
// bodies changed their levels inside the window the plaques span, and eleven
// of them RAISED them. Two rules were weighed:
//   • price every plaque at the body's LOWEST level since 2015, so "at least"
//     is never false whatever the award date — at the cost of understating
//     every plaque earned after a rise (Tyla's 2024 South African plaques at
//     half what she cleared);
//   • price every plaque at TODAY'S level, which is what the bodies publish
//     and what a reader will check against — at the cost that a plaque awarded
//     before a rise may have cleared a lower bar than the figure implies.
// Paul chose today's. So the pricing values below are the current published
// levels, and every body that raised its levels carries a ‡ note saying so on
// screen. The floor values sit beside them in `floor`, because establishing
// them cost three agent passes and the trail is worth keeping.
//
// Two facts from that work still shape the table under either rule:
//   • A body that changed WHAT IT MEASURES — ZPAV to złoty of revenue in Mar
//     2017, AMPROFON to raw streams in Nov 2020 — is priced at the level it
//     sets TODAY, in today's measure: AMPROFON at the § ratio (12 Sep 2026),
//     ZPAV's current złoty divided by the 2 zł its own 2017–2024 single tables
//     paired with each unit (23 Sep). Its older unit bands stay in `floor`
//     only, as they do for every body.
//   • BVMI keys single bands to RELEASE date; every German single here was
//     released 2016 or later, so its band is the one that ever applied.
// ============================================================================

export type CertFormat = "single" | "album";

// ---------------------------------------------------------------------------
// PROGRAMME OVERRIDES — a body can run more than one award scheme, and their
// tiers are NOT interchangeable.
//
// RIAA runs two. The standard programme certifies a single at 500,000 units for
// Gold and 1,000,000 for Platinum. Its Latin programme — Premios de Oro y
// Platino, which requires a recording at least 51% Spanish — certifies at
// 30,000 for Oro and 60,000 for Platino. That is a SIXTEEN-fold difference, and
// certifications.ts has carried the warning in prose since long before this file
// existed: "Never total it against standard-programme plaques as if the tiers
// meant the same thing."
//
// A cert names its programme through the optional `body` field. When it does,
// the figures here replace the country's own — the country still says WHERE, the
// programme says AT WHAT SCALE.
//
// Sourced with the rest of the table; see docs/sourcing/CERT-THRESHOLDS.md.
// ---------------------------------------------------------------------------
export const CERT_PROGRAMS: Record<string, { single: TierUnits; album: TierUnits; note: string }> = {
  "RIAA Latin": {
    single: { silver: null, gold: 30_000, platinum: 60_000, diamond: 600_000 },
    album: { silver: null, gold: 30_000, platinum: 60_000, diamond: 600_000 },
    note:
      "Premios de Oro y Platino. Oro 30,000 units, Platino 60,000, Multi-Platino in 60,000 steps; " +
      "Diamante is 10x Platino. Requires a recording at least 51% Spanish, which is why a US certification " +
      "on a Spanish-language record must never be priced at the standard programme's 1,000,000.",
  },
};


/** Units required for each tier. A null tier is one the body does not award. */
export interface TierUnits {
  silver: number | null;
  gold: number | null;
  platinum: number | null;
  diamond: number | null;
}

/** A date as a threshold note gives it: `iso` at the note's own precision — a
 *  day (2018-04-27), a month (2025-04), an ISO week (2020-W01) or a year
 *  (2016) — and `long`, the note's own words for it ("mid-2016"). */
export interface NoteDate {
  iso: string;
  long: string;
}

/** One dated change to a programme's levels, as the body's ‡ note prints it.
 *  Only what no other field holds is written here: `from` falls back to the
 *  previous change's `to` in the same format and measure, then (units) to
 *  `floor`; `to` falls back to today's level in the measure — `single` or
 *  `album` (units), `singleRaw` or `albumRaw` (streams), `singleRawPln`
 *  (złoty). */
export interface LevelChange {
  /** null where the note dates the change only as "inside the window". */
  on: NoteDate | null;
  format: CertFormat;
  measure: "units" | "streams" | "zloty";
  /** A narrower programme than the format, where the note names one. */
  repertoire?: "international" | "foreign";
  /** The body keys the change to a record's release date. */
  byReleaseDate?: true;
  /** Raised this many times from `on` (FIMI: three, from week 01/2020). */
  steps?: number;
  from?: Partial<TierUnits>;
  to?: Partial<TierUnits>;
  /** The tiers the note speaks to, where it names fewer than `to` holds. */
  tiers?: readonly (keyof TierUnits)[];
}

/** /methodology's threshold history for one body — its ‡ and ¶ notes — as
 *  data, for the methodology feed (S1c), which carries the notes' facts and
 *  never their words. tests/methodologyFeed.test.tsx fails if a figure or
 *  date here is not in the note the page prints, or if the note prints a
 *  figure that is not here. */
export interface ThresholdHistory {
  /** The dated level changes, in the note's order. */
  levels?: readonly LevelChange[];
  /** A change to the body's own download-equivalence, in streams to a
   *  download; today's is `singleRaw` over `single`. */
  ratio?: { on: NoteDate; from: number; revisionsBetween?: number };
  /** What the body certified on before streams. */
  measureBefore?: { until: NoteDate; measure: string };
  /** ¶ — the list a body that publishes no level now is priced at, and its
   *  date; the levels themselves are `single` and `album`. */
  lastPublished?: { by: string; list: string; on: NoteDate; albumRepertoire?: "international" };
  /** ¶ — when the body's own tables printed `plnPerSingle`, and the album
   *  rate set by the rules that dropped it. */
  rate?: { printedFrom: NoteDate; printedUntil: NoteDate; albumRate: { on: NoteDate; from: number; to: number } };
}

export interface CountryThresholds {
  code: string;
  body: string;
  /** The page actually read. */
  sourceUrl: string;
  /** null = this format cannot be priced; see the matching `*Excluded`. */
  single: TierUnits | null;
  album: TierUnits | null;
  singleExcluded?: string;
  albumExcluded?: string;
  /** What the body PRINTED, where this file had to convert it. */
  singleRaw?: Partial<Record<keyof TierUnits, number>>;
  albumRaw?: Partial<Record<keyof TierUnits, number>>;
  /** How and why the conversion was done. */
  normalised?: string;
  /** Set where the body does NOT publish a rule this file had to assume — shown
   *  to the reader as a footnote rather than hidden. */
  caveat?: string;
  /** The LOWEST level the body applied at any point since 1 Jan 2015 to a record
   *  on this roster, kept for the record where it differs from today's. The
   *  pricing values above are TODAY'S (Paul, 11 Sep 2026) — see the header for
   *  the rule and what it costs. Established by three agent passes, the last an
   *  adversarial one; docs/sourcing/CERT-THRESHOLDS.md has the trail. */
  floor?: { single?: TierUnits; album?: TierUnits };
  /** Set where this file applied a stream-to-unit ratio the body itself does
   *  NOT publish — rendered as the § footnote, on every line for the country.
   *  Ifpi Sverige and AMPROFON (Paul, 12 Sep 2026: "no cert should go
   *  unseen") both publish their song levels in streams and no
   *  download-equivalence, so their plaques were listed and never summed.
   *  They are converted at 100 streams to a unit — the ratio IFPI Denmark and
   *  IFPI Norway publish for the same measure — and the page says so. CFC
   *  (Central America, 17 Dec 2026) is the same case, on the same ruling. */
  assumed?: string;
  /** Set where the body RAISED its thresholds inside the window. Attached to
   *  every line for the country, not only multiplied ones, and rendered as the
   *  ‡ footnote: it says the figure is today's level and that a plaque awarded
   *  before the rise may have cleared a lower bar. */
  vintage?: string;
  /** Set where a figure rests on something the body published once and no
   *  longer prints — rendered as the ¶ footnote. Two bodies:
   *    • IFPI Greece (Paul, 20 Sep 2026): no current LEVEL, so priced at IFPI's
   *      own International Certification Award levels list, updated June 2013 —
   *      docs/sourcing/IFPI-AWARD-LEVELS-2013.md. Every Greek line.
   *    • ZPAV (Paul, 23 Sep 2026): today's single levels are printed in złoty
   *      with no RATE, so they are divided by the 2 zł a single its rules
   *      printed until the end of 2024 (`plnPerSingle`). Polish single lines
   *      only — see `historicFormat`.
   *  Distinct from `vintage` (the body raised a level it still publishes) and
   *  `assumed` (a stream ratio the body never published). */
  historic?: string;
  /** What prices this country's plaques, as a phrase after "priced at", where
   *  it is NOT simply the body's own thresholds. The country boards' meta
   *  description, lede and search entry read it; without it they said "IFPI
   *  Greece's own thresholds" of a body that publishes none. */
  pricedAt?: string;
  /** Set where the country has NO certifying body and its levels are the
   *  issuing LABEL's own published figure — Turkey, Sony Music Türkiye's
   *  75,000 units a Diamond single (owner's ruling, 7 Oct 2026). A null tier
   *  there means the label has published no level for it, not that the tier
   *  is not awarded — the reverse of what a null tier means everywhere else in
   *  this file, so /methodology's threshold table and the /compare method card
   *  say so, by name, from this sentence. */
  labelLevel?: string;
  /** What the board's source link says where it opens neither the body's own
   *  levels nor a register — Turkey links Sony Music Türkiye's site, which
   *  prints no level (its 75,000 is on a social post this site cannot fetch),
   *  so "Sony Music Türkiye's own Diamond level ↗" was a promise the link did
   *  not keep (review of 7 Oct 2026). */
  sourceLinkText?: string;
  /** The one format `historic` speaks to, where it is not both. Poland: its
   *  albums are units at the level ZPAV prints today, so an album-only Polish
   *  line carries no ¶. */
  historicFormat?: CertFormat;
  /** The one format `vintage` speaks to, where it is not both. */
  vintageFormat?: CertFormat;
  /** The one format `assumed` speaks to, where it is not both. */
  assumedFormat?: CertFormat;
  /** What the body PRINTED where it sets a format's levels in złoty (ZPAV
   *  singles, since 1 Jan 2025). Kept out of `singleRaw` on purpose: every
   *  reader of `singleRaw` takes it to be STREAMS (the /compare method card's
   *  "Streams-based bodies", /methodology's "publish it in streams"). */
  singleRawPln?: Partial<Record<keyof TierUnits, number>>;
  /** Złoty per single that `singleRawPln` is divided by — ZPAV's own figure,
   *  «o wartości 2 zł», printed in its rules from 1 March 2017 to the end of
   *  2024 and in none since. */
  plnPerSingle?: number;
  /** The ‡ and ¶ notes as data — see `ThresholdHistory`. */
  history?: ThresholdHistory;
}

export const CERT_THRESHOLDS: Record<string, CountryThresholds> = {
  AT: {
    code: "AT",
    caveat:
      "IFPI Austria’s Richtlinien set quantities for Gold and Platin only and give no formula for multiples, although its own database displays a multiple as “N-fach PLATIN”. An N× certification is priced here as N × Platinum.",
    body: "IFPI Austria (Verband der Österreichischen Musikwirtschaft)",
    sourceUrl: "https://ifpi.at/website2018/wp-content/uploads/2018/12/gold-platin_richtlinien.pdf",
    single: { silver: null, gold: 15_000, platinum: 30_000, diamond: null },
    album: { silver: null, gold: 7_500, platinum: 15_000, diamond: null },
  },
  AU: {
    code: "AU",
    body: "ARIA (Australian Recording Industry Association)",
    sourceUrl: "https://www.aria.com.au/accreditations",
    single: { silver: null, gold: 35_000, platinum: 70_000, diamond: null },
    album: { silver: 20_000, gold: 35_000, platinum: 70_000, diamond: 500_000 },
  },
  BE: {
    code: "BE",
    normalised:
      "Found on 10 Sep 2026 after the body's own site proved empty: BRMA sets the thresholds and Ultratop, its chart-and-awards operator, publishes them — «De drempels voor Goud/Platina worden vastgesteld door BRMA» — read in the 21 Feb 2026 archive of ultratop.be/nl/info_goud_platina.asp, identical since 2022. Two tiers by REPERTOIRE LANGUAGE: singles 10,000 / 20,000 / 100,000 for Belgian or Dutch/French-sung records and 20,000 / 40,000 / 200,000 for all other repertoire; albums 10,000 / 20,000 / 100,000 regardless. Every plaque on this board is 'other repertoire' and is priced on that tier; a French- or Dutch-sung record would take the lower one.",
    body: "BRMA — Belgian Recorded Music Association (renamed from BEA in 2022); the gold/platinum roster is published by Ultratop on BRMA's behalf",
    sourceUrl: "https://www.ultratop.be/nl/info_goud_platina.asp",
    single: { silver: null, gold: 20_000, platinum: 40_000, diamond: 200_000 },
    album: { silver: null, gold: 10_000, platinum: 20_000, diamond: 100_000 },
  },
  BR: {
    code: "BR",
    normalised:
      "INTERNACIONAL table, not NACIONAL. Pro-Música Brasil publishes two tables side by side and certifies non-Brazilian repertoire on the international one at exactly half: Ouro 20,000 / Platina 40,000 / Diamante 160,000 for both singles and albums. Every plaque on this site is international repertoire. The first version of this file carried the Nacional figures (40,000 / 80,000 / 300,000) and priced all 15 Brazilian plaques at double.",
    body: "Pro-Música Brasil (Pró-Música Brasil Produtores Fonográficos Associados)",
    sourceUrl: "https://pro-musicabr.org.br/home-2/certificados/tabela-de-niveis-de-certificacao-pro-musica/",
    single: { silver: null, gold: 20_000, platinum: 40_000, diamond: 160_000 },
    album: { silver: null, gold: 20_000, platinum: 40_000, diamond: 160_000 },
  },
  CA: {
    code: "CA",
    body: "Music Canada (Gold & Platinum Certification Program)",
    sourceUrl: "https://musiccanada.com/certification/",
    single: { silver: null, gold: 40_000, platinum: 80_000, diamond: 800_000 },
    album: { silver: null, gold: 40_000, platinum: 80_000, diamond: 800_000 },
  },
  // Central America, one territory to the body that certifies it: CFC counts
  // streams in Costa Rica, El Salvador, Guatemala, Panama, Honduras, Nicaragua
  // and Belize, and its manual prints one table for all of them — «Sin
  // restricción en la fecha de lanzamiento: Oro 3.5 millones, Platino 7
  // millones, Diamante 35 millones» — headed «Certificación de streams en forma
  // directa (sin factor de conversión)». The manual is the 2021 one, the newest
  // CFC publishes (file last modified 16 July 2021); read 17 Dec 2026. CFC's
  // register also lists albums and «Doble Platino» rows, and the manual states
  // a rule for neither.
  CAM: {
    code: "CAM",
    assumedFormat: "single",
    body: "CFC — Certificación Fonográfica Centroamericana, administered by FONOTICA (Costa Rica)",
    sourceUrl:
      "https://img1.wsimg.com/blobby/go/82333d89-295c-472b-b9a2-59f1bce4de30/Servicios%20de%20CFC%202021.pdf",
    normalised:
      "SINGLES converted: CFC publishes its levels in streams (Oro 3,500,000), certifies them \"sin factor de conversión\", and states no download-equivalence. Divided by 100 streams to a unit — the ratio IFPI Denmark and IFPI Norway publish — see `assumed`.",
    assumed:
      "CFC certifies Central America as one territory (Costa Rica, El Salvador, Guatemala, Panama, Honduras, Nicaragua and Belize) on streams reported there, and publishes no stream-to-unit ratio. Its certifications are converted at 100 streams to a unit, the ratio IFPI Denmark and IFPI Norway publish for the same measure.",
    caveat:
      "CFC states no multiplier rule, though its register lists 2× Platinum awards. An N× certification is priced here as N × Platinum.",
    single: { silver: null, gold: 35_000, platinum: 70_000, diamond: 350_000 },
    singleRaw: { gold: 3_500_000, platinum: 7_000_000, diamond: 35_000_000 },
    album: null,
    albumExcluded:
      "CFC certifies albums as well, but its manual prints a single table, in streams, and sets no separate level for an album.",
  },
  CH: {
    code: "CH",
    body: "IFPI Schweiz (IFPI Switzerland)",
    sourceUrl: "https://www.ifpi.ch/_files/ugd/b5a9f7_3d842e23897f4a89b177618e9146a598.pdf",
    single: { silver: null, gold: 15_000, platinum: 30_000, diamond: null },
    album: { silver: null, gold: 10_000, platinum: 20_000, diamond: null },
  },
  CO: {
    code: "CO",
    body: "PRO MÚSICA (Pro Música Colombia) — IFPI-affiliated body covering Colombia, Ecuador and Peru",
    sourceUrl: "https://pro-musica.co/certificaciones-2/",
    single: null,
    singleExcluded:
      "Pro Música Colombia publishes an awarded roster but no unit thresholds. Its whole site was read: the body says only that it awards for 'la música más vendida en formatos físicos y digitales'.",
    album: null,
    albumExcluded:
      "Pro Música Colombia publishes an awarded roster but no unit thresholds. Its whole site was read: the body says only that it awards for 'la música más vendida en formatos físicos y digitales'.",
  },
  CZ: {
    code: "CZ",
    normalised:
      "Found 10 Sep 2026; the body's site had been unreachable from every earlier route. ČNS IFPI's rules effective 9 March 2026 state every threshold in SUBSCRIPTION STREAMS — Zlatý singl 2,500,000, Platinový singl 5,000,000, Zlaté album 5,000,000, Platinové album 10,000,000 — and publish the equivalence «1 download = 222 subscription streamů», which is what these are divided by. Both formats normalised. The body awards Zlatý and Platinový only: no Silver, no Diamond, no multiplier rule. Eligible releases: from 1 January 2022 onward.",
    caveat:
      "ČNS IFPI states no multiplier rule. An N× certification is priced here as N × Platinum.",
    vintage:
      "ČNS IFPI's stream thresholds have not moved, but its download equivalence fell from 225 to 222 subscription streams on 9 March 2026, so the same threshold is worth slightly more units today than in 2025. Priced at today's ratio. Before July 2025 Czech certification ran on CZK revenue — a different measure.",
    history: {
      ratio: { on: { iso: "2026-03-09", long: "9 March 2026" }, from: 225 },
      measureBefore: { until: { iso: "2025-07", long: "July 2025" }, measure: "CZK revenue" },
    },
    body: "ČNS IFPI — Česká národní skupina IFPI",
    sourceUrl: "https://ifpicr.cz/files/page/c3/7a/c37a8df18b916ffe6a7a40db48f8000f/Pravidla-pro-udelovani-oceneni-od-9.3.2026-CR-2084.pdf",
    single: { silver: null, gold: 11_261, platinum: 22_522, diamond: null },
    singleRaw: { gold: 2_500_000, platinum: 5_000_000 },
    album: { silver: null, gold: 22_522, platinum: 45_045, diamond: null },
    floor: { single: { silver: null, gold: 11_111, platinum: 22_222, diamond: null }, album: { silver: null, gold: 22_222, platinum: 44_444, diamond: null } },
    albumRaw: { gold: 5_000_000, platinum: 10_000_000 },
  },
  DE: {
    code: "DE",
    vintageFormat: "single",
    caveat:
      "BVMI’s ladder is NOT linear — it runs 1x Gold, 1x Platin, 3x Gold, 2x Platin, 5x Gold, skipping the even Gold multiples because they collide with Platinum. Multiples are priced here as N × that tier’s own threshold.",
    body: "BVMI (Bundesverband Musikindustrie e.V.)",
    sourceUrl: "https://www.musikindustrie.de/fileadmin/bvmi/upload/01_Der_BVMI/Dokumente-zum-Download/Richtlinien_BVMI_Gold_Platin_3_0_FINAL.pdf",
    vintage:
      "BVMI raised its single levels on 30 June 2023 from 200,000 / 400,000 / 1,000,000 to 300,000 / 600,000 / 1,500,000. Albums moved the other way on the same date, keyed to release date: Gold 100,000 / Platin 200,000 for albums first released 1 January 2003 to 29 June 2023, 75,000 / 150,000 for releases from 30 June 2023 — the table prints the newer band, and no German album certification is on the site. Priced at today's level; a certification awarded before then may have cleared the lower bar. BVMI keys bands to release date and every German single here was released 2016 or later.",
    history: {
      levels: [
        { on: { iso: "2023-06-30", long: "30 June 2023" }, format: "single", measure: "units", byReleaseDate: true },
        {
          on: { iso: "2023-06-30", long: "30 June 2023" },
          format: "album",
          measure: "units",
          byReleaseDate: true,
          from: { gold: 100_000, platinum: 200_000 },
          tiers: ["gold", "platinum"],
        },
      ],
    },
    single: { silver: null, gold: 300_000, platinum: 600_000, diamond: 1_500_000 },
    floor: { single: { silver: null, gold: 200_000, platinum: 400_000, diamond: 1_000_000 } },
    album: { silver: null, gold: 75_000, platinum: 150_000, diamond: 750_000 },
  },
  DK: {
    code: "DK",
    body: "IFPI Danmark",
    sourceUrl: "http://www.ifpi.dk/guld-platin",
    normalised:
      "SINGLES normalised: IFPI Danmark counts 1 stream = 1 enhed, so Guld reads 4,500,000. Divided by its own «1 download = 100 enheder». Albums were already units.",
    single: { silver: null, gold: 45_000, platinum: 90_000, diamond: null },
    singleRaw: { gold: 4_500_000, platinum: 9_000_000 },
    album: { silver: null, gold: 10_000, platinum: 20_000, diamond: null },
  },
  ES: {
    code: "ES",
    vintageFormat: "single",
    caveat:
      "Promusicae publishes Oro and Platino thresholds only and never states the arithmetic for a multiple. An N× certification is priced here as N × Platinum.",
    body: "Promusicae (Productores de Música de España), publishing through its own portal El Portal de Música (EPDM)",
    sourceUrl: "https://www.elportaldemusica.es/awards/index",
    vintage:
      "Promusicae raised its song thresholds in April 2025 from 20,000 / 40,000 to 50,000 / 100,000. Priced at today's level; a certification awarded before then may have cleared the lower bar.",
    history: { levels: [{ on: { iso: "2025-04", long: "April 2025" }, format: "single", measure: "units" }] },
    single: { silver: null, gold: 50_000, platinum: 100_000, diamond: null },
    floor: { single: { silver: null, gold: 20_000, platinum: 40_000, diamond: null } },
    album: { silver: null, gold: 20_000, platinum: 40_000, diamond: null },
  },
  FI: {
    code: "FI",
    vintageFormat: "single",
    // Musiikkituottajat – IFPI Finland ry, read at ifpi.fi on 21 Dec 2026. Its
    // song levels are streams from Finnish accounts, keyed to release date:
    // «1.1.2014 jälkeen julkaistuilla singleillä 2 000 000 striimiä, platinaraja
    // 4 000 000 striimiä jne.», then «1.7.2026 jälkeen julkaistuilla singleillä
    // 3 000 000 (kolme miljoonaa) striimiä, platinaraja 6 000 000 (kuusi
    // miljoonaa) striimiä»; «Muutosta ei sovelleta takautuvasti». It publishes
    // its own equivalence («1 lataus = 100 striimiä»), so nothing is assumed (§).
    // Its one plaque here, Wizkid's "One Dance" (2016), was certified at the
    // earlier level — the certificate prints 8,000,000 streams for 2× Platinum —
    // and is priced at today's, as BVMI's release-date bands are (DE above).
    body: "Musiikkituottajat – IFPI Finland ry",
    sourceUrl: "https://ifpi.fi/tilastot/tietoa-kulta-ja-platinalevyista/kulta-ja-platinalevyjen-myontaminen/",
    normalised:
      "SINGLES normalised: IFPI Finland sets song levels in streams (Gold 3,000,000) and counts one download as 100 streams («1 lataus = 100 striimiä»). Divided by 100. Albums were already units.",
    vintage:
      "IFPI Finland raised its song levels on 1 July 2026 from 2 and 4 million streams to 3 and 6 million — 20,000 / 40,000 to 30,000 / 60,000 units at its own 100 streams to a download. It keys levels to release date, so a song released before then is still certified at 2 and 4 million, as “One Dance” was. Priced at today's level; a certification of an earlier release cleared the lower bar.",
    history: {
      levels: [
        {
          on: { iso: "2026-07-01", long: "1 July 2026" },
          format: "single",
          measure: "streams",
          byReleaseDate: true,
          from: { gold: 2_000_000, platinum: 4_000_000 },
        },
        { on: { iso: "2026-07-01", long: "1 July 2026" }, format: "single", measure: "units", byReleaseDate: true },
      ],
    },
    single: { silver: null, gold: 30_000, platinum: 60_000, diamond: null },
    singleRaw: { gold: 3_000_000, platinum: 6_000_000 },
    floor: { single: { silver: null, gold: 20_000, platinum: 40_000, diamond: null } },
    album: { silver: null, gold: 10_000, platinum: 20_000, diamond: null },
  },
  FR: {
    code: "FR",
    vintageFormat: "single",
    body: "SNEP — Syndicat National de l'Édition Phonographique",
    sourceUrl: "https://snepmusique.com/les-certifications/a-propos-des-certifications/",
    vintage:
      "SNEP raised its single levels on 27 April 2018 from 10, 20 and 35 million équivalent streams to 15, 30 and 50 million — 66,666 / 133,333 / 233,333 units to 100,000 / 200,000 / 333,333 at its 150:1 ratio. Priced at today's level; a certification awarded before then may have cleared the lower bar.",
    history: {
      levels: [
        {
          on: { iso: "2018-04-27", long: "27 April 2018" },
          format: "single",
          measure: "streams",
          from: { gold: 10_000_000, platinum: 20_000_000, diamond: 35_000_000 },
        },
        { on: { iso: "2018-04-27", long: "27 April 2018" }, format: "single", measure: "units" },
      ],
    },
    normalised:
      "SINGLES normalised: SNEP publishes them in streams (Gold 15,000,000). Divided by the body's own «1 téléchargement = 150 streams». Albums were already units.",
    single: { silver: null, gold: 100_000, platinum: 200_000, diamond: 333_333 },
    floor: { single: { silver: null, gold: 66_666, platinum: 133_333, diamond: 233_333 } },
    singleRaw: { gold: 15_000_000, platinum: 30_000_000, diamond: 50_000_000 },
    album: { silver: null, gold: 50_000, platinum: 100_000, diamond: 500_000 },
  },
  GR: {
    code: "GR",
    body: "IFPI Greece",
    // Priced 20 Sep 2026 (Paul's decision) at IFPI's own "International
    // Certification Award levels — Updated June 2013", the last level ever
    // published for Greece: singles Gold 3,000 / Platinum 6,000; albums the
    // INTERNATIONAL-repertoire column, 3,000 / 6,000 (domestic is 6,000 /
    // 12,000 and applies to nobody on this site). No Silver, no Diamond, no
    // multiplier rule. Evidence: docs/sourcing/IFPI-AWARD-LEVELS-2013.md.
    // Until then both formats were null: ifpi.gr (all 15 pages, Greek and
    // English) publishes no criteria page and no streaming ratio, and still
    // does not — hence `historic`, the ¶ footnote.
    sourceUrl: "https://web.archive.org/web/20140328112251id_/http://ifpi.org/content/library/international-award-levels.pdf",
    single: { silver: null, gold: 3_000, platinum: 6_000, diamond: null },
    album: { silver: null, gold: 3_000, platinum: 6_000, diamond: null },
    pricedAt: "IFPI's last published level (June 2013)",
    historic:
      "IFPI Greece publishes no current level. Priced at IFPI's own International Certification Award levels list, updated June 2013 — the last figure ever published for Greece (singles Gold 3,000 / Platinum 6,000 unit sales; international-repertoire albums the same). The body now certifies from its streaming Digital Singles chart and states no ratio, so a certification awarded today may sit on a different bar.",
    history: {
      lastPublished: {
        by: "IFPI",
        list: "International Certification Award levels",
        on: { iso: "2013-06", long: "June 2013" },
        albumRepertoire: "international",
      },
    },
    caveat:
      "IFPI’s June 2013 list sets Gold and Platinum only and gives no formula for multiples, although IFPI Greece’s own Digital Singles chart prints 2P and 3P in its Award column. An N× certification is priced here as N × Platinum.",
  },
  HU: {
    code: "HU",
    body: "MAHASZ — Magyar Hangfelvétel-kiadók Szövetsége (the Hungarian group of IFPI)",
    sourceUrl: "https://slagerlistak.hu/arany-es-platinalemezek/mi-szamit-arany-es-platinalemeznek",
    vintage:
      "MAHASZ raised singles from 1,500 / 3,000 to 5,000 / 10,000 and international albums from 1,000 / 2,000 to 2,000 / 4,000 inside the window, keying the changes to release date. Priced at today's level; a certification on an earlier release may have cleared the lower bar.",
    history: {
      levels: [
        { on: null, format: "single", measure: "units", byReleaseDate: true },
        { on: null, format: "album", measure: "units", byReleaseDate: true, repertoire: "international" },
      ],
    },
    single: { silver: null, gold: 5_000, platinum: 10_000, diamond: null },
    album: { silver: null, gold: 2_000, platinum: 4_000, diamond: null },
    floor: { single: { silver: null, gold: 1_500, platinum: 3_000, diamond: null }, album: { silver: null, gold: 1_000, platinum: 2_000, diamond: null } },
  },
  IT: {
    code: "IT",
    vintageFormat: "single",
    body: "FIMI (Federazione Industria Musicale Italiana), with sales measurement by NIQ (formerly GfK) — 'Dal gennaio 2009 FIMI in collaborazione con NIQ … ufficializza le certificazioni di vendita di ogni singola registrazione musicale pubblicata e venduta in Italia.'",
    sourceUrl: "https://www.fimi.it/top-of-the-music/certificazioni/",
    vintage:
      "FIMI raised its single levels three times from week 01/2020 — 15,000 / 30,000 / 300,000 to today's 100,000 / 200,000 / 2,000,000. Albums never moved. Priced at today's level; a certification awarded before 2020 may have cleared a bar as low as a seventh of this.",
    history: { levels: [{ on: { iso: "2020-W01", long: "week 01/2020" }, format: "single", measure: "units", steps: 3 }] },
    single: { silver: null, gold: 100_000, platinum: 200_000, diamond: 2_000_000 },
    floor: { single: { silver: null, gold: 15_000, platinum: 30_000, diamond: 300_000 } },
    album: { silver: null, gold: 25_000, platinum: 50_000, diamond: 500_000 },
  },
  MX: {
    code: "MX",
    assumedFormat: "single",
    body: "AMPROFON — Asociación Mexicana de Productores de Fonogramas y Videogramas",
    sourceUrl: "https://amprofon.com.mx/es/media/documentos/antecedentes_criterios_certificaciones.pdf",
    vintage:
      "AMPROFON raised album levels from 30,000 / 60,000 / 300,000 to 70,000 / 140,000 / 700,000, and single levels from 9.3 / 18.6 / 93 million to 22 / 44 / 220 million audio streams, for releases from 1 November 2020. Priced at today's level; a certification on an earlier release may have cleared the lower bar.",
    history: {
      levels: [
        { on: { iso: "2020-11-01", long: "1 November 2020" }, format: "album", measure: "units", byReleaseDate: true },
        {
          on: { iso: "2020-11-01", long: "1 November 2020" },
          format: "single",
          measure: "streams",
          byReleaseDate: true,
          from: { gold: 9_300_000, platinum: 18_600_000, diamond: 93_000_000 },
        },
      ],
    },
    // Singles: «Niveles medidos en audio streams — Oro 22,000,000 / Platino
    // 44,000,000 / Diamante 220,000,000» for releases from 1 November 2020,
    // 9.3 / 18.6 / 93 million before (the body's criteria PDF, read 12 Sep
    // 2026). Video streams may be added since November 2020; no ratio.
    normalised:
      "SINGLES converted: AMPROFON publishes single levels in audio streams (Oro 22,000,000) and no download-equivalence. Divided by 100 streams to a unit — the ratio IFPI Denmark and IFPI Norway publish — see `assumed`. Albums were already units.",
    assumed:
      "AMPROFON measures singles in audio streams (video streams may be added since November 2020) and publishes no stream-to-unit ratio. Its certifications are converted at 100 streams to a unit, the ratio IFPI Denmark and IFPI Norway publish for the same measure.",
    caveat:
      "AMPROFON publishes no multiplier rule for singles; its own register stacks the levels it has awarded. An N× certification is priced here as N × Platinum, and a combined certification (Platino & Oro, 4 & 1) as the sum of its parts, 4 × Platinum + 1 × Gold.",
    single: { silver: null, gold: 220_000, platinum: 440_000, diamond: 2_200_000 },
    singleRaw: { gold: 22_000_000, platinum: 44_000_000, diamond: 220_000_000 },
    album: { silver: null, gold: 70_000, platinum: 140_000, diamond: 700_000 },
    floor: {
      single: { silver: null, gold: 93_000, platinum: 186_000, diamond: 930_000 },
      album: { silver: null, gold: 30_000, platinum: 60_000, diamond: 300_000 },
    },
  },
  NG: {
    code: "NG",
    body: "TurnTable Certification System of Nigeria (TCSN) — TurnTable Charts / TurnTable Media, Data and Analytics",
    sourceUrl: "https://www.turntablecharts.com/news/751",
    single: { silver: 25_000, gold: 50_000, platinum: 100_000, diamond: null },
    album: { silver: 12_500, gold: 25_000, platinum: 50_000, diamond: null },
  },
  NL: {
    code: "NL",
    vintageFormat: "single",
    caveat:
      "NVPI abolished Meervoudig Platina on 1 January 2024 and replaced it with Diamant, so no multiplier rule is in force today. A pre-2024 N× Platina is priced here as N × Platinum.",
    body: "NVPI (Nederlandse Vereniging van Producenten en Importeurs van beeld- en geluidsdragers) — NVPI Muziek/Audio, which runs the official certification register at goudplatina.nl",
    sourceUrl: "https://www.goudplatina.nl/informatie",
    vintage:
      "NVPI's singles were 15,000 / 30,000 units before mid-2016 and are 10, 20 and 50 million streams at 215 streams per sale today — 46,511 / 93,023 / 232,558 units. Priced at today's level; a certification awarded under an earlier regime may have cleared a lower bar.",
    // Before mid-2016 the levels were units, so the streams change has no
    // `from`, and today's Diamond (232,558) had no earlier level.
    history: {
      levels: [
        { on: { iso: "2016", long: "mid-2016" }, format: "single", measure: "units" },
        { on: { iso: "2016", long: "mid-2016" }, format: "single", measure: "streams" },
      ],
    },
    normalised:
      "BOTH normalised: NVPI is the reverse of everyone else — it converts sales INTO streams and states thresholds in streams. Divided by its own «1 singleverkoop = 215 streams» and «1 albumverkoop = 2150 streams».",
    single: { silver: null, gold: 46_511, platinum: 93_023, diamond: 232_558 },
    floor: { single: { silver: null, gold: 15_000, platinum: 30_000, diamond: 232_558 } },
    singleRaw: { gold: 10_000_000, platinum: 20_000_000, diamond: 50_000_000 },
    album: { silver: null, gold: 18_604, platinum: 37_209, diamond: 93_023 },
    albumRaw: { gold: 40_000_000, platinum: 80_000_000, diamond: 200_000_000 },
  },
  NO: {
    code: "NO",
    caveat:
      "IFPI Norway publishes no written multiplier rule, although its trophy register carries a Nivå column running 1x to 9x beside the Platina marker. An N× certification is priced here as N × Platinum.",
    body: "IFPI Norge AS",
    sourceUrl: "https://ifpi.no/vilkar/",
    normalised:
      "SINGLES normalised: IFPI Norge counts 1 stream = 1 salg, so Gull reads 3,000,000. Divided by its own «1 nedlastning = 100 salg». Albums were already units.",
    single: { silver: null, gold: 30_000, platinum: 60_000, diamond: null },
    singleRaw: { gold: 3_000_000, platinum: 6_000_000 },
    album: { silver: null, gold: 10_000, platinum: 20_000, diamond: null },
  },
  NZ: {
    code: "NZ",
    caveat:
      "RMNZ publishes no multiplier rule: its Chart Rules and About page define Gold and Platinum only, with one threshold each, and never use the words multi-platinum or 2x. An N× certification is priced here as N × Platinum.",
    body: "Recorded Music NZ (RMNZ), which compiles and publishes the Official Aotearoa Music Charts",
    sourceUrl: "https://aotearoamusiccharts.co.nz/api/media/file/2025-09-30%20-%20Chart%20Rules%20-%20PDF%20version%20for%20website.pdf",
    single: { silver: null, gold: 15_000, platinum: 30_000, diamond: null },
    album: { silver: null, gold: 7_500, platinum: 15_000, diamond: null },
  },
  PL: {
    code: "PL",
    body: "ZPAV (Związek Producentów Audio-Video)",
    sourceUrl: "https://www.olis.pl/terms_oliw",
    // SINGLES priced 23 Sep 2026 (Paul: "we have to use 62,500 until anything
    // changes"). Read on olis.pl/terms_oliw, which prints BOTH rulebooks:
    //   • from 1 Jan 2025, «SINGLE AUDIO | Sprzedaż cyfrowa (PLN)»: Złota Płyta
    //     125 000 zł, Platynowa 250 000 zł, Podwójna / Potrójna Platynowa
    //     500 000 / 750 000 zł, Diamentowa 1 000 000 zł, Podwójna / Potrójna
    //     Diamentowa 2 000 000 / 3 000 000 zł — złoty only, no rate;
    //   • «(do końca 2024)», in force from 01.08.2021: «SINGLE CYFROWE (ilość /
    //     wysokość przychodu) 25 000 / 50 000 zł | 50 000 / 100 000 zł |
    //     250 000 / 500 000 zł», and item 4b values one single «o wartości 2 zł».
    // «o wartości 2 zł» is in every rulebook from 1 March 2017 to the end of
    // 2024 (Wayback captures of bestsellery.zpav.pl/wyroznienia/regulamin.php),
    // under the clause for sales before 28 Feb 2017; from October 2017 the
    // single table itself pairs units with złoty at exactly 2:1, which is the
    // rate applied here. None of it survives in the 2025 rules — which also
    // raised the album rate from 20 zł to 35 zł (review, 23 Sep 2026). The
    // printed 2× / 3× rows are exactly N × the base, as priced.
    // Before 1 Aug 2021 the single levels were 10,000 / 20,000 / 100,000
    // (20,000 / 40,000 / 200,000 zł from March 2017). ZPAV's register dates
    // every Polish single plaque on this roster 11 Aug 2021 or later, but the
    // earliest — One Dance's 3× Platinum, 11 Aug 2021 — sits in a batch of
    // older records ten days into the new rules and may have been judged on
    // July data, so `floor` holds the lowest band since 2015 (review, 23 Sep
    // 2026). Evidence: docs/sourcing/CERT-THRESHOLDS.md.
    normalised:
      "SINGLES converted: ZPAV prints single levels in złoty of revenue (Złota Płyta 125,000 zł) and, since 1 January 2025, no rate. Divided by 2 zł a single — the rate its own single tables used from 2017 to the end of 2024 — see `historic`. Albums were already units.",
    historic:
      "ZPAV sets single levels in złoty of revenue — Gold 125,000 zł, Platinum 250,000 zł, Diamond 1,000,000 zł — and its current rules state no rate. They are converted at 2 zł a single, the rate its own tables used from 2017 to the end of 2024, printing every single level in units and złoty side by side, so a Gold single is 62,500 units. The same 2025 rules raised the album rate from 20 zł to 35 zł, so the units behind a złoty level may differ.",
    historicFormat: "single",
    vintage:
      "ZPAV raised its single levels on 1 August 2021, from 20,000 / 40,000 / 200,000 zł to 50,000 / 100,000 / 500,000 zł, and on 1 January 2025, to 125,000 / 250,000 / 1,000,000 zł; foreign-repertoire albums rose from 10,000 / 20,000 / 100,000 to 15,000 / 30,000 / 150,000 on the same 2025 date. Priced at today's level; a certification awarded before a rise may have cleared a lower bar.",
    history: {
      levels: [
        {
          on: { iso: "2021-08-01", long: "1 August 2021" },
          format: "single",
          measure: "zloty",
          from: { gold: 20_000, platinum: 40_000, diamond: 200_000 },
          to: { gold: 50_000, platinum: 100_000, diamond: 500_000 },
        },
        { on: { iso: "2025-01-01", long: "1 January 2025" }, format: "single", measure: "zloty" },
        { on: { iso: "2025-01-01", long: "1 January 2025" }, format: "album", measure: "units", repertoire: "foreign" },
      ],
      rate: {
        printedFrom: { iso: "2017", long: "2017" },
        printedUntil: { iso: "2024-12-31", long: "the end of 2024" },
        albumRate: { on: { iso: "2025", long: "2025" }, from: 20, to: 35 },
      },
    },
    single: { silver: null, gold: 62_500, platinum: 125_000, diamond: 500_000 },
    singleRawPln: { gold: 125_000, platinum: 250_000, diamond: 1_000_000 },
    plnPerSingle: 2,
    album: { silver: null, gold: 15_000, platinum: 30_000, diamond: 150_000 },
    floor: {
      single: { silver: null, gold: 10_000, platinum: 20_000, diamond: 100_000 },
      album: { silver: null, gold: 10_000, platinum: 20_000, diamond: 100_000 },
    },
  },
  PT: {
    code: "PT",
    vintageFormat: "single",
    body: "Audiogest (issuer of the galardões under the AFP/Audiogest TOP regime; AFP – Associação Fonográfica Portuguesa has no live website)",
    sourceUrl: "https://audiogest.pt/documents/files/Regulamento%20_%20TOP%20e%20Galard%C3%A3o_novas%20altera%C3%A7%C3%B5es%20_%202025%281%29.pdf",
    vintage:
      "AFP/Audiogest raised its single levels from 5,000 / 10,000 / 100,000 to 12,000 / 25,000 / 250,000 on 1 January 2024. Albums did not move. Priced at today's level; a certification awarded before 2024 may have cleared the lower bar.",
    history: { levels: [{ on: { iso: "2024-01-01", long: "1 January 2024" }, format: "single", measure: "units" }] },
    single: { silver: null, gold: 12_000, platinum: 25_000, diamond: 250_000 },
    floor: { single: { silver: null, gold: 5_000, platinum: 10_000, diamond: 100_000 } },
    album: { silver: null, gold: 3_500, platinum: 7_000, diamond: 70_000 },
  },
  SE: {
    code: "SE",
    assumedFormat: "single",
    vintageFormat: "single",
    // IFPI Sverige certifies; GLF (Grammofonleverantörernas förening) is a
    // separate legal person and is named only as the operator of Grammotex,
    // the register the plaques are read in (Paul, 24 Sep 2026). The quote is
    // the body's own words, in its own spelling.
    body: "IFPI Sverige — 'Guld- och Platinacertifikat delas ut av Ifpi Sverige.'",
    sourceUrl: "https://www.ifpi.se/musikbolag/guld-och-platina/",
    // Songs: «Låt (enbart streams) 6 000 000 / 12 000 000» since 1 January 2024
    // (ifpi.se, read 12 Sep 2026); 4 / 8 million from 1 January 2018 (the
    // body's own page, archived 2018-09, 2020-12 and 2023-03); units with
    // downloads and streams before that (Singel 20,000 / 40,000, archived
    // 2017-12). «Enbart streams får räknas» — and capped streams at that, per
    // its Guld och Platina-guide.
    normalised:
      "SINGLES converted: IFPI Sverige publishes song levels in capped streams (Guld 6,000,000) and no download-equivalence. Divided by 100 streams to a unit — the ratio IFPI Denmark and IFPI Norway publish — see `assumed`. Albums were already units.",
    assumed:
      "IFPI Sverige counts songs in capped streams only (since 1 January 2018) and publishes no stream-to-unit ratio. Its certifications are converted at 100 streams to a unit, the ratio IFPI Denmark and IFPI Norway publish for the same measure; capped streams undercount plays, so the figure is a floor.",
    vintage:
      "IFPI Sverige raised its song levels on 1 January 2024 from 4 and 8 million streams to 6 and 12 million — 40,000 / 80,000 to 60,000 / 120,000 units at 100 streams to a unit. Priced at today's level; a certification awarded before then may have cleared the lower bar.",
    history: {
      levels: [
        {
          on: { iso: "2024-01-01", long: "1 January 2024" },
          format: "single",
          measure: "streams",
          from: { gold: 4_000_000, platinum: 8_000_000 },
        },
        { on: { iso: "2024-01-01", long: "1 January 2024" }, format: "single", measure: "units" },
      ],
    },
    single: { silver: null, gold: 60_000, platinum: 120_000, diamond: null },
    singleRaw: { gold: 6_000_000, platinum: 12_000_000 },
    floor: { single: { silver: null, gold: 40_000, platinum: 80_000, diamond: null } },
    album: { silver: null, gold: 15_000, platinum: 30_000, diamond: null },
  },
  SK: {
    code: "SK",
    normalised:
      "Found 10 Sep 2026 in a 21 May 2026 archive of the body's own PDF, confirmed current by ČNS IFPI's awards page as captured 1 September 2026. The Slovak rules effective 9 March 2026 state every threshold in SUBSCRIPTION STREAMS — Zlatý singel 850,000, Platinový singel 1,700,000, Zlatý album 1,750,000, Platinový album 3,500,000 — and publish «1 download = 217 subscription streamov», which is what these are divided by. Both formats normalised. Zlatý and Platinový only: no Silver, no Diamond, no multiplier rule.",
    caveat:
      "ČNS IFPI's Slovak rules state no multiplier rule. An N× certification is priced here as N × Platinum.",
    vintage:
      "ČNS IFPI's Slovak stream thresholds have not moved, but its download equivalence fell from 240 to 217 subscription streams on 9 March 2026, with two unarchived revisions between, so the same threshold is worth more units today than in 2025. Priced at today's ratio. Until 2022 the Slovak certifications ran on euro revenue — a different measure.",
    history: {
      ratio: { on: { iso: "2026-03-09", long: "9 March 2026" }, from: 240, revisionsBetween: 2 },
      measureBefore: { until: { iso: "2022", long: "2022" }, measure: "euro revenue" },
    },
    body: "ČNS IFPI — Česká národní skupina IFPI (which administers the Slovak certifications; SNS IFPI / ifpi.sk is the Slovak national group)",
    // The file Wayback captured on 21 May 2026 is "oceneni…-SR-2084.pdf" (the
    // same 386,006-byte PDF ifpicr.cz serves today, re-read 24 Sep 2026). The
    // "ocenenia…-SR.pdf" spelling cited until then is a 404 on both.
    sourceUrl: "https://web.archive.org/web/20260521153213id_/https://ifpicr.cz/files/page/4b/9c/4b9c16f09271779fffe0975269b85eed/Pravidla-pre-udelovanie-oceneni-od-9.3.2026-SR-2084.pdf",
    single: { silver: null, gold: 3_917, platinum: 7_834, diamond: null },
    singleRaw: { gold: 850_000, platinum: 1_700_000 },
    album: { silver: null, gold: 8_064, platinum: 16_129, diamond: null },
    floor: { single: { silver: null, gold: 3_541, platinum: 7_083, diamond: null }, album: { silver: null, gold: 7_291, platinum: 14_583, diamond: null } },
    albumRaw: { gold: 1_750_000, platinum: 3_500_000 },
  },
  TR: {
    code: "TR",
    // Turkey has no certification register (COUNTRIES.TR in certifications.ts):
    // its single plaques are LABEL-ISSUED — Sony Music Türkiye awards its own,
    // from Spotify, TikTok and YouTube data, and Tyla's is Epic Records' — and
    // no label publishes a threshold table. The one level any has printed is
    // Sony Music Türkiye's: "Dai Dai" "certified
    // DIAMOND SINGLE for 75,000 units sold in Türkiye" — Sony Music Türkiye's
    // graphic, credited to "Shakira and Sony Music Türkiye", read in the owner's
    // screenshots on 7 Oct 2026 (the post itself is on a social platform this
    // site's reader is barred from, so it cannot be linked). Owner's ruling,
    // 7 Oct 2026: price the Turkish plaques on it, so they are COUNTED on
    // /compare and the unpriced pin stays ["CO/single"].
    //
    // Gold and Platinum are null because no level for them has been published
    // anywhere, NOT because the label does not award them — it does: Tyla's
    // "Jump" carries a Turkish Platinum on Epic Records' plaque. Owner's ruling,
    // 18 Dec 2026: list it without pricing it, as Colombia's single plaques are
    // listed, so the unpriced pin is ["CO/single", "TR/single"] and its Turkish
    // half is exactly that one plaque (tests/compareReconciliation.test.ts).
    // Any other Turkish Gold or Platinum: price it or ask; never widen the pin.
    // sourceUrl: the label's own site, the closest honest link (robots.txt
    // allows all; it carries no thresholds and no register), so its link text
    // names the site, not the level (sourceLinkText).
    body: "Sony Music Türkiye — its own published Diamond level; Turkey has no certification register for singles or streaming, and its certifications are label-issued",
    sourceUrl: "https://www.sonymusic.com.tr/",
    single: { silver: null, gold: null, platinum: null, diamond: 75_000 },
    album: null,
    albumExcluded:
      "Turkey has no certification register, and no label issuing certifications there, Sony Music Türkiye included, publishes an album level.",
    pricedAt: "Sony Music Türkiye's own Diamond level",
    sourceLinkText: "Sony Music Türkiye's site",
    labelLevel:
      "Turkey has no certification register: its single certifications are issued by record labels, and the one level any label has published is Sony Music Türkiye's — 75,000 units for a Diamond single. Turkish Gold and Platinum levels are unpublished, so those cells are blank for that reason, not because the tier is not awarded.",
    caveat:
      "Sony Music Türkiye publishes no threshold table and no multiplier rule; its one printed level is 75,000 units for a Diamond single. An N× Diamond is priced here as N × 75,000.",
  },
  UK: {
    code: "UK",
    body: "BPI — British Phonographic Industry (BRIT Certified Awards)",
    sourceUrl: "https://certified-awards.bpi.co.uk/about",
    single: { silver: 200_000, gold: 400_000, platinum: 600_000, diamond: null },
    album: { silver: 60_000, gold: 100_000, platinum: 300_000, diamond: null },
  },
  US: {
    code: "US",
    body: "RIAA (Recording Industry Association of America)",
    sourceUrl: "https://www.riaa.com/gold-platinum/about-awards/",
    single: { silver: null, gold: 500_000, platinum: 1_000_000, diamond: 10_000_000 },
    album: { silver: null, gold: 500_000, platinum: 1_000_000, diamond: 10_000_000 },
  },
  ZA: {
    code: "ZA",
    body: "RiSA (Recording Industry of South Africa)",
    sourceUrl: "https://risa.org.za/certification-levels/",
    vintage:
      "RiSA roughly doubled its thresholds for sales after 1 January 2024 — singles Gold 10,000 → 20,000, Platinum 20,000 → 40,000; albums Gold 15,000 → 25,000, Platinum 30,000 → 50,000 — and prints both regimes side by side. Priced at today's level; a certification awarded before 2024 may have cleared the lower bar.",
    history: {
      levels: [
        { on: { iso: "2024-01-01", long: "1 January 2024" }, format: "single", measure: "units" },
        { on: { iso: "2024-01-01", long: "1 January 2024" }, format: "album", measure: "units" },
      ],
    },
    single: { silver: null, gold: 20_000, platinum: 40_000, diamond: null },
    album: { silver: null, gold: 25_000, platinum: 50_000, diamond: null },
    floor: { single: { silver: null, gold: 10_000, platinum: 20_000, diamond: null }, album: { silver: null, gold: 15_000, platinum: 30_000, diamond: null } },
  },
};

/**
 * Units for one tier, or null when it cannot be priced.
 *
 * Returns null for BOTH reasons a figure can be absent — the tier does not exist
 * at that body, or the format is excluded — because a caller totalling units
 * must treat them identically: neither can contribute a number. Callers that
 * need to TELL THE READER which it was ask `exclusionFor` instead.
 */
export function thresholdFor(
  code: string,
  format: CertFormat,
  tier: "Silver" | "Gold" | "Platinum" | "Diamond",
  /** The cert's own `body`, when it names a programme other than the country's
   *  default. Passing it is not optional for correctness — omitting it prices a
   *  RIAA Latin Platino at 1,000,000 instead of 60,000. */
  program?: string,
): number | null {
  const key = tier.toLowerCase() as keyof TierUnits;
  if (program && CERT_PROGRAMS[program]) return CERT_PROGRAMS[program][format][key] ?? null;
  const tiers = CERT_THRESHOLDS[code]?.[format];
  if (!tiers) return null;
  return tiers[key] ?? null;
}

/** A number of units as an exact fraction, `num / den`. */
export interface ExactUnits {
  num: number;
  den: number;
}

/** The stream-to-unit ratio a format's stored levels were divided by, where
 *  the body prints them in streams (`singleRaw` / `albumRaw`): 215 for NVPI's
 *  singles and 2150 for its albums, 222 for ČNS IFPI, 217 for its Slovak
 *  rules, 150 for SNEP, 100 for the bodies that publish it or are priced at
 *  the § ratio. Read off the stored pair rather than typed a second time —
 *  tests/debug1005Boards.test.ts holds every stored level to floor(raw / ratio).
 *  null where the format is stored in units already. */
export function streamRatio(code: string, format: CertFormat): number | null {
  const c = CERT_THRESHOLDS[code];
  const raw = format === "single" ? c?.singleRaw : c?.albumRaw;
  const tiers = c?.[format];
  if (!raw || !tiers) return null;
  const key = (Object.keys(raw) as (keyof TierUnits)[]).find((k) => raw[k] && tiers[k]);
  return key ? Math.round(raw[key]! / tiers[key]!) : null;
}

/**
 * `thresholdFor`, exactly: the level as the fraction the body's own figures
 * give — NVPI's single Gold is 10,000,000 / 215 = 46,511.63 units, where the
 * table stores the floored 46,511.
 *
 * The stored integer is right for one plaque, and wrong for a SUM of them:
 * three Dutch plaques worth 130,232.56 between them added up to 130,231 while
 * Tyla's two, worth exactly the same, added up to 130,232 — and the board
 * ranked her above Burna Boy on a rounding remainder rather than on the rule
 * that breaks a tie, more plaques first (debug pass, 5 Oct 2026). certUnits
 * sums these and floors each sum once.
 */
export function exactThresholdFor(
  code: string,
  format: CertFormat,
  tier: "Silver" | "Gold" | "Platinum" | "Diamond",
  program?: string,
): ExactUnits | null {
  const units = thresholdFor(code, format, tier, program);
  if (units === null) return null;
  if (program && CERT_PROGRAMS[program]) return { num: units, den: 1 };
  const c = CERT_THRESHOLDS[code];
  const raw = (format === "single" ? c?.singleRaw : c?.albumRaw)?.[tier.toLowerCase() as keyof TierUnits];
  const ratio = streamRatio(code, format);
  return raw && ratio ? { num: raw, den: ratio } : { num: units, den: 1 };
}

/** Why a format cannot be priced at all, or null when it can. */
export function exclusionFor(
  code: string,
  format: CertFormat,
  program?: string,
): string | null {
  // A named programme brings its own published scale, so it is priceable even
  // where the country's own thresholds are not.
  if (program && CERT_PROGRAMS[program]) return null;
  const c = CERT_THRESHOLDS[code];
  if (!c) return `No threshold record for ${code}.`;
  return (format === "single" ? c.singleExcluded : c.albumExcluded) ?? null;
}

/** The ¶ note a plaque of this format carries in this country, or undefined.
 *  Greece's covers both formats; Poland's only its singles, which are the
 *  figures divided by the 2 zł a single ZPAV no longer prints. */
export function historicFor(code: string, format: CertFormat): string | undefined {
  const c = CERT_THRESHOLDS[code];
  if (!c?.historic) return undefined;
  return !c.historicFormat || c.historicFormat === format ? c.historic : undefined;
}

export function vintageFor(code: string, format: CertFormat): string | undefined {
  const c = CERT_THRESHOLDS[code];
  if (!c?.vintage) return undefined;
  return !c.vintageFormat || c.vintageFormat === format ? c.vintage : undefined;
}

export function assumedFor(code: string, format: CertFormat): string | undefined {
  const c = CERT_THRESHOLDS[code];
  if (!c?.assumed) return undefined;
  return !c.assumedFormat || c.assumedFormat === format ? c.assumed : undefined;
}

/** Countries whose plaques can be priced at all, for a given format. */
export const pricedCountries = (format: CertFormat) =>
  Object.values(CERT_THRESHOLDS).filter((c) => c[format] !== null).map((c) => c.code);

/** A country with no certification register at all — its plaques are the
 *  issuing labels' own, priced at a label's published level (`labelLevel`):
 *  Turkey since 7 Oct 2026. Copy that says a register "does not hold" a
 *  plaque, or that a label's plaque stands "where the register holds no row",
 *  reads this so it does not give such a country a register. */
export const hasNoRegister = (code: string): boolean => Boolean(CERT_THRESHOLDS[code]?.labelLevel);
