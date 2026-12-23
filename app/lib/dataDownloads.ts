// ============================================================================
//  DATA DOWNLOADS — the dataset as CSV, for anyone who works in a spreadsheet
// ============================================================================
//
// /press offers the files a journalist can open straight in Excel, Sheets or
// Numbers. They are the SAME records the pages and /api/v1 serve, flattened to
// one row each, and every value below is read off the data modules — nothing
// here is typed. A download that disagrees with the page it came from is worse
// than no download, so the row counts are the site's own counts by
// construction (tests/dataDownloads.test.tsx holds them to it).
//
// Three rules the format itself has to get right, because a spreadsheet will
// not tell anyone it got them wrong:
//
//  1. A UTF-8 BYTE-ORDER MARK. Excel opens a BOM-less CSV as Windows-1252 and
//     turns "4 Kampé II (Remix)" into "4 KampÃ© II (Remix)". The BOM is the
//     only signal Excel reads. (Fetch's `text()` strips it on the way in, so a
//     test has to read the bytes.)
//  2. RFC 4180 QUOTING. "Love, Damini" is a real album title; unquoted, it
//     splits into two columns and every field after it shifts one to the right.
//     A field holding a comma, a double quote or a line break is wrapped in
//     double quotes, and a double quote inside it is doubled. Lines end CRLF.
//  3. BLANK MEANS NOT PUBLISHED. A weeks-on-chart the body never printed, or a
//     plaque that cannot be priced, is an empty cell — never 0, which a reader
//     would take for a measured zero.
// ============================================================================

import { apiHeaders, lastUpdated, API_VERSION } from "./api";
import { creditLineDated } from "./credit";
import {
  unitsForCert,
  plaqueNotes,
  programOf,
  PLAQUE_NOTE_ORDER,
  PLAQUE_NOTE_HEADINGS,
} from "./certUnits";
import type { CertFormat } from "../data/certThresholds";
import {
  albums as burnaAlbums,
  singles as burnaSingles,
  features as burnaFeatures,
  COUNTRIES as BURNA_COUNTRIES,
  CERTS_VERIFIED_ON,
  totalAwards,
  type Release,
} from "../data/certifications";
import {
  albumCharts,
  singleCharts,
  featureCharts,
  CHART_COUNTRIES,
  chartEntryCount,
  type ChartRelease,
} from "../data/charts";
import { ceremonies, pendingResults, totalNominations, type AwardNom } from "../data/awards";
import {
  sweptArtists,
  countryMeta,
  chartCountryMeta,
  certCount,
  chartEntries,
  BURNA,
  artistBySlug,
} from "../data/afrobeats";
import { BURNA_ROLES, BOARD_ROLES, type ReleaseRole } from "../data/songRoles";
import { andList } from "./coLead";
import { revenueShows, revenueStands } from "../data/tourRevenue";
import { countryOfFlag } from "./revenueByCountry";

export type Cell = string | number | boolean | null | undefined;

/** The UTF-8 byte-order mark — rule 1 above. */
export const CSV_BOM = "\uFEFF";

/** One field, quoted only where RFC 4180 requires it. */
export function csvCell(v: Cell): string {
  if (v === null || v === undefined) return "";
  const s = typeof v === "string" ? v : String(v);
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

/** A whole file: BOM, header, rows, CRLF after every record. */
export function toCsv(header: readonly string[], rows: readonly Cell[][]): string {
  const lines = [header, ...rows].map((r) => r.map(csvCell).join(","));
  return CSV_BOM + lines.join("\r\n") + "\r\n";
}

// ---------------------------------------------------------------------------
// `kind` is the category each ledger itself records, and the two files differ.
// Lead or featured is the artist's own role on the record by Rule C (Paul,
// 7 Oct 2026, the way ChartMasters files it; app/data/songRoles.ts): a lead
// when the song is on one of their own Spotify releases or they are
// first-listed on it, featured otherwise. Both his ledgers and the board's
// `kind` are filed that way:
//
//  • certifications.csv — ONE vocabulary. Burna Boy's three ledgers and the
//    board's releases both split Albums / Lead singles / Featured appearances,
//    the same values /api/v1/afrobeats publishes for both, so a row joins
//    against that JSON without a lookup table.
//  • chart-peaks.csv — TWO. His chart ledgers split the same three ways; the
//    board's chart data records only Singles / Albums, with no lead-or-featured
//    split to read. Nothing here invents one. `format` (single / album) is the
//    column that means the same on every row, and the file's description says
//    so where it is offered.
// ---------------------------------------------------------------------------

type CertKind = "Albums" | "Lead singles" | "Featured appearances";

// The parts of Rule C the one-line rule does not cover, read off the roles of
// the releases this file holds — so its description names every row filed
// some other way. Until 8 Oct 2026 it gave the rule alone, and three rows
// broke it exactly as published: Tyla's "Show Me Love", Ayra Starr's
// "Overloading" and Black Sherif's "Come & Go" sit on the artist's own Spotify
// single, which the sentence calls a lead single, and the file says
// "Featured appearances" (roleOverrides.json, Paul, 7 Oct 2026, the way
// ChartMasters files them). The billing fallback was missing too (debug pass
// of 7 Oct 2026, DATA-2).
const certRoles: { artist: string; title: string; role: ReleaseRole }[] = [
  ...[...burnaSingles, ...burnaFeatures].map((r) => ({ artist: BURNA.name, title: r.title, role: BURNA_ROLES[r.title] })),
  ...Object.entries(BOARD_ROLES).flatMap(([slug, roles]) =>
    Object.entries(roles).map(([title, role]) => ({ artist: artistBySlug(slug)?.name ?? slug, title, role })),
  ),
].filter((r) => r.role);

/** "Tyla's “Show Me Love”, …": the releases filed featured by an override. */
const certRoleOverrides = certRoles.filter((r) => r.role.rule === "override");
/** Some release in the file was filed by its billing (not on Spotify with the artist). */
const certRolesUseBilling = certRoles.some((r) => r.role.rule === "billing");

const kindRule = [
  "kind is the artist's own role on the record: a lead single where the song is on one of their own Spotify releases or they are listed first on it, a featured appearance otherwise.",
  certRolesUseBilling
    ? "Where Spotify has no track of the song with the artist, the billing decides: “X ft. Artist” is a featured appearance, anything else a lead single."
    : "",
  certRoleOverrides.length
    ? `Filed as featured appearances, the way ChartMasters files them, though each is on the artist's own Spotify single: ${andList(
        certRoleOverrides.map((r) => `${r.artist}'s “${r.title}”`),
      )}.`
    : "",
]
  .filter(Boolean)
  .join(" ");

const BURNA_CERT_LEDGERS: [Release[], CertKind][] = [
  [burnaAlbums, "Albums"],
  [burnaSingles, "Lead singles"],
  [burnaFeatures, "Featured appearances"],
];

const BURNA_CHART_LEDGERS: [ChartRelease[], CertKind][] = [
  [albumCharts, "Albums"],
  [singleCharts, "Lead singles"],
  [featureCharts, "Featured appearances"],
];

const formatOf = (kind: string): CertFormat => (kind === "Albums" ? "album" : "single");

// ---------------------------------------------------------------------------
// certifications.csv — one row per plaque, Burna Boy and the board
// ---------------------------------------------------------------------------

export const CERT_HEADER = [
  "artist",
  "release",
  "credit",
  "format",
  "kind",
  "country_code",
  "country",
  "certifying_body",
  "level",
  "multiplier",
  "certified_units",
  "units_note",
  "priced",
  "unpriced_reason",
  "register_url",
  "verified_on",
  "source",
  // Last, so every earlier column keeps its place: the lower tier awarded on
  // top of `level` in the same award — "Gold" on One Dance's Mexican 4×
  // Platinum, AMPROFON's "Platino & Oro, 4 & 1". Blank on every other row.
  // One plaque, not two; certified_units already includes it.
  "plus_level",
  // Last again, for the same reason: a US Diamond's Platinum count as the
  // RIAA prints it — 11 on Wait For U, "Diamond (11× Platinum)". Blank on
  // every other row. certified_units is priced at this count, not at one
  // Diamond.
  "platinum_count",
] as const;

interface PlaqueInput {
  artist: string;
  release: string;
  credit: string | null;
  kind: string;
  cert: { c: string; level: "Diamond" | "Platinum" | "Gold" | "Silver"; x?: number; plus?: "Diamond" | "Platinum" | "Gold" | "Silver"; platinums?: number; body?: string; source?: "label" | "announcement" };
  country: { name: string; body: string; url?: string };
  verifiedOn: string;
}

/** The notes /compare prints beside a priced figure, in its own headings and
 *  in the order its marks run († ‡ § ¶), joined "; ". Blank for a figure that
 *  needs none, and for an unpriced plaque, which has no figure to qualify. */
export function unitsNote(cert: PlaqueInput["cert"], format: CertFormat, country?: PlaqueInput["country"]): string | null {
  if (unitsForCert(cert, format).units === null) return null;
  const notes = plaqueNotes(cert, format);
  // On an ISSUER's row "This body" read as the label (certifying_body "Sony
  // Music Africa"), which publishes no thresholds; the units are the
  // register's (debug pass, 3 Oct 2026). Name it.
  const issuer = country && plaqueSource(cert, country) === "label" && cert.body && cert.body !== country.body;
  const labels = PLAQUE_NOTE_ORDER.filter((k) => notes[k]).map((k) =>
    k === "vintage" && issuer ? issuerVintageNote(country.body) : PLAQUE_NOTE_HEADINGS[k],
  );
  return labels.length ? labels.join("; ") : null;
}

/** The ‡ note on a label-issued plaque, priced at the register's levels:
 *  "Priced at RiSA's thresholds — RiSA raised its thresholds since 2015" —
 *  /compare's own heading, with the body it means named. */
export const issuerVintageNote = (registerBody: string): string =>
  `Priced at ${registerBody}'s thresholds — ${PLAQUE_NOTE_HEADINGS.vintage.replace(/^This body/, registerBody)}`;

/** The register a reader can check this plaque in. A per-cert `body` that is
 *  NOT a separately priced programme names a different ISSUER — Dai Dai's
 *  Colombian Gold is Sony Music Colombia's, not Pro Música's — and the
 *  country's register cannot show an award it never made, so the link is
 *  blank rather than a dead end. A programme (RIAA Latin) is the country
 *  body's own scheme and keeps its register.
 *
 *  A plaque the body ANNOUNCED but its register does not list (source
 *  "announcement" — Tyla's album 🇫🇷 Or, SNEP's own X post of 6 Apr 2026) is
 *  blank for the same reason: the register link would be a search that finds
 *  nothing.
 *
 *  And a `source: "label"` plaque is blank whatever its `body`: Turkey has no
 *  register, so the body COUNTRIES names there is the label itself (Sony Music
 *  Türkiye, 7 Oct 2026) and "Dai Dai"'s Diamond names the same issuer — the
 *  "different issuer" test above cannot see it, and the column would have
 *  offered the label's home page as a register. */
export function registerUrl(cert: PlaqueInput["cert"], country: PlaqueInput["country"]): string | null {
  if (cert.source === "announcement" || cert.source === "label") return null;
  const otherIssuer = cert.body !== undefined && cert.body !== country.body && !programOf(cert);
  return otherIssuer ? null : (country.url ?? null);
}

/** What the plaque was read from: "register" (a row in the body's own
 *  register — every plaque but a handful), "label" (a label-issued award or
 *  the label's own announcement of one: a `source: "label"` board plaque —
 *  Tyla's "Chanel" 🇿🇦 2× Platinum is Sony Music Africa's own Instagram post —
 *  or a per-cert
 *  `body` naming an issuer that is not a priced programme, as Dai Dai's
 *  Colombian Gold does) or
 *  "announcement" (the certifying body's own published announcement, absent
 *  from its register). The column a blank register_url used to be the only
 *  hint of (PR #400 review). */
export function plaqueSource(cert: PlaqueInput["cert"], country: PlaqueInput["country"]): "register" | "label" | "announcement" {
  if (cert.source) return cert.source;
  const otherIssuer = cert.body !== undefined && cert.body !== country.body && !programOf(cert);
  return otherIssuer ? "label" : "register";
}

function plaqueRow(p: PlaqueInput): Cell[] {
  const format = formatOf(p.kind);
  // The site's own pricing — the same call /compare makes, so a units figure
  // here is the one that page sums. A FLOOR: the release passed the body's
  // threshold for this tier, and could be anywhere above it.
  const { units, why } = unitsForCert(p.cert, format);
  return [
    p.artist,
    p.release,
    p.credit,
    format,
    p.kind,
    p.cert.c,
    p.country.name,
    // The per-cert programme wins over the country's default body, exactly as
    // /api/v1 resolves it: "Dai Dai" is RIAA Latin, not RIAA.
    p.cert.body ?? p.country.body,
    p.cert.level,
    p.cert.x ?? 1,
    units,
    // What the figure leans on, in /compare's words — the same plaqueNotes
    // call priceArtist makes, so the two can never disagree.
    unitsNote(p.cert, format, p.country),
    units !== null,
    units === null ? why : null,
    registerUrl(p.cert, p.country),
    p.verifiedOn,
    plaqueSource(p.cert, p.country),
    p.cert.plus ?? null,
    p.cert.platinums ?? null,
  ];
}

const burnaPlaques: Cell[][] = BURNA_CERT_LEDGERS.flatMap(([items, kind]) =>
  items.flatMap((r) =>
    r.certs.map((cert) =>
      plaqueRow({
        artist: BURNA.name,
        release: r.title,
        // /api/v1/certifications' own default, so the two agree row for row.
        credit: r.credit ?? BURNA.name,
        kind,
        cert,
        country: BURNA_COUNTRIES[cert.c] ?? { name: cert.c, body: cert.c },
        verifiedOn: CERTS_VERIFIED_ON,
      }),
    ),
  ),
);

// sweptArtists, the list /api/v1/afrobeats publishes: an artist whose register
// sweep is still scheduled has not been counted by the board's rule.
const boardPlaques: Cell[][] = sweptArtists.flatMap((a) =>
  a.releases.flatMap((r) =>
    r.certs.map((cert) =>
      plaqueRow({
        artist: a.name,
        release: r.title,
        // The board records no credit string for its releases; blank says so
        // rather than inventing one.
        credit: null,
        kind: r.kind,
        cert,
        country: countryMeta(cert.c),
        verifiedOn: a.verifiedOn,
      }),
    ),
  ),
);

export const certificationRows: Cell[][] = [...burnaPlaques, ...boardPlaques];

/** What the page prints beside the file — derived from the same counters the
 *  rest of the site uses, never from the rows above. */
export const certificationCounts = {
  burna: totalAwards(),
  board: sweptArtists.reduce((n, a) => n + certCount(a), 0),
  artists: 1 + sweptArtists.length,
};

// ---------------------------------------------------------------------------
// chart-peaks.csv — one row per official chart entry
// ---------------------------------------------------------------------------

export const CHART_HEADER = [
  "artist",
  "release",
  "credit",
  "format",
  "kind",
  "country_code",
  "country",
  "chart",
  "peak",
  "weeks_at_peak",
  "weeks_on_chart",
  "note",
] as const;

const burnaEntries: Cell[][] = BURNA_CHART_LEDGERS.flatMap(([items, kind]) =>
  items.flatMap((r) =>
    r.entries.map((e) => [
      BURNA.name,
      r.title,
      r.credit ?? BURNA.name,
      formatOf(kind),
      kind,
      e.c,
      CHART_COUNTRIES[e.c]?.name ?? e.c,
      CHART_COUNTRIES[e.c]?.body ?? null,
      e.peak,
      // Absent unless the chart body publishes it — blank, never 0.
      e.weeksAtPeak ?? null,
      e.weeks ?? null,
      // The caveat travels with the figure it qualifies, as it does in
      // /api/v1/charts: some runs are non-consecutive, some are floors.
      e.note ?? null,
    ]),
  ),
);

const boardEntries: Cell[][] = sweptArtists.flatMap((a) =>
  a.charts.flatMap((r) =>
    r.entries.map((e) => {
      // chartCountryMeta, not countryMeta: a chart row's body is the chart
      // compiler (GfK, Hitlisten), never the certifier (BVMI, IFPI Denmark).
      const meta = chartCountryMeta(e.c);
      return [
        a.name,
        r.title,
        null,
        formatOf(r.kind),
        r.kind,
        e.c,
        meta.name,
        meta.body,
        e.peak,
        e.weeksAtPeak ?? null,
        e.weeks ?? null,
        e.note ?? null,
      ];
    }),
  ),
);

export const chartPeakRows: Cell[][] = [...burnaEntries, ...boardEntries];

export const chartCounts = {
  burna: chartEntryCount,
  board: sweptArtists.reduce((n, a) => n + chartEntries(a), 0),
  artists: 1 + sweptArtists.length,
};

// ---------------------------------------------------------------------------
// awards.csv — Burna Boy's competitive nominations
// ---------------------------------------------------------------------------

export const AWARD_HEADER = ["ceremony", "year", "category", "work", "result"] as const;

/** won / pending / nominated — the awards pages' own words. "nominated" is a
 *  nomination he did not win, or one whose result was never published (awards.ts's
 *  `noResult`; the pages print "Nominated" beside both);
 *  "pending" is one whose result is not yet known. `won: false` alone cannot
 *  tell the two apart; pendingResults can, by the same test awards.ts uses for
 *  `pendingNominations`. */
export function nominationResult(ceremony: string, n: AwardNom): "won" | "pending" | "nominated" {
  if (n.won) return "won";
  return pendingResults.some((p) => p.ceremony === ceremony && p.year === n.year)
    ? "pending"
    : "nominated";
}

export const awardRows: Cell[][] = ceremonies.flatMap((c) =>
  c.noms.map((n) => [c.name, n.year, n.category, n.work ?? null, nominationResult(c.name, n)]),
);

// ---------------------------------------------------------------------------
// tours.csv — the Highest-grossing shows board, one row per reported gross
// ---------------------------------------------------------------------------
//
// The box-office board /records/tours/revenue ranks and /countries sums — every
// verified gross by an African artist, his and everyone else's — as
// /api/v1/tours publishes it (`highestGrossingShows`, `multiNightStands`):
// single nights in the board's own order, ranked, then the multi-night runs,
// which a body reported only as one combined figure and which the board never
// ranks (rank blank, never a place they did not earn). His tours, dates,
// festivals and concerts stay in the JSON; they carry no reported gross.
//
// No `source` column: the board's per-row sources are kept in the data and not
// published (owner's ruling; tests/revenueSources.test.ts), and some of them
// name the owner's own screenshots.

export const TOURS_HEADER = [
  "kind",
  "rank",
  "artist",
  "venue",
  "city",
  "country_code",
  "country",
  "tour",
  "year",
  "dates",
  "shows",
  "tickets",
  "gross_usd",
] as const;

/** "🇬🇧" → "GB": a flag is its two regional-indicator letters. */
export const isoOfFlag = (flag: string): string =>
  [...flag].map((ch) => String.fromCharCode((ch.codePointAt(0) ?? 0) - 0x1f1e6 + 65)).join("");

/** "58,973" → 58973; blank where no headcount was published. */
const ticketCount = (t: string | undefined): number | null => (t ? Number(t.replace(/,/g, "")) : null);

export const tourRows: Cell[][] = [
  ...revenueShows.map((r, i) => [
    "single show",
    i + 1,
    r.artist,
    r.venue,
    r.city,
    isoOfFlag(r.flag),
    countryOfFlag(r.flag).name,
    r.tour,
    r.year,
    // The board dates its single nights by year only.
    null,
    1,
    ticketCount(r.tickets),
    r.revenue,
  ]),
  ...revenueStands.map((r) => [
    "multi-night run",
    null,
    r.artist,
    r.venue,
    r.city,
    isoOfFlag(r.flag),
    countryOfFlag(r.flag).name,
    r.tour,
    // The year the run's dates end in, as the board files it.
    r.dates.match(/\d{4}/g)?.at(-1) ?? null,
    r.dates,
    r.shows,
    ticketCount(r.tickets),
    r.revenue,
  ]),
];

export const tourCounts = { shows: revenueShows.length, runs: revenueStands.length };

// ---------------------------------------------------------------------------
// The files, as the page, the /api docs and the routes see them
// ---------------------------------------------------------------------------

export type DownloadSlug = "certifications" | "chart-peaks" | "awards" | "tours";

export interface DataDownload {
  slug: DownloadSlug;
  /** The published path, e.g. /api/v1/certifications.csv. */
  path: string;
  header: readonly string[];
  rows: Cell[][];
  /** The headline row count, from the site's own counters. */
  count: number;
  countOf: string;
  /** One line on what the file holds. */
  what: string;
}

const csvPath = (slug: DownloadSlug) => `/api/${API_VERSION}/${slug}.csv`;

export const DATA_DOWNLOADS: DataDownload[] = [
  {
    slug: "certifications",
    path: csvPath("certifications"),
    header: CERT_HEADER,
    rows: certificationRows,
    count: certificationCounts.burna + certificationCounts.board,
    // One row per artist's plaque, so a record two artists share is two rows —
    // "artist certifications" ("artist plaques" until 8 Oct 2026: the site's
    // one noun is "certifications", design review B-10), beside /compare/in's
    // records-once total (F-03/C-08, 4 Oct 2026). /press and llms.txt print
    // this word.
    countOf: "artist certifications",
    what: `Every certification for Burna Boy and the ${sweptArtists.length} artists on the Afrobeats Board — body, level, multiplier (and any lower tier awarded on top, as Mexico's AMPROFON prints "Platino & Oro", or a US Diamond's own Platinum count), certified units with any note the figure leans on, and the register to check it in. ${kindRule}`,
  },
  {
    slug: "chart-peaks",
    path: csvPath("chart-peaks"),
    header: CHART_HEADER,
    rows: chartPeakRows,
    count: chartCounts.burna + chartCounts.board,
    countOf: "chart entries",
    what: `Every official chart entry for the same ${chartCounts.artists} artists — country, chart, peak, and weeks at peak and on chart where the body publishes them. Filter across artists on format (single or album): kind splits Burna Boy's singles into lead and featured (the same rule as the certifications file), which the board's chart data does not record.`,
  },
  {
    slug: "awards",
    path: csvPath("awards"),
    header: AWARD_HEADER,
    rows: awardRows,
    count: totalNominations,
    countOf: "nominations",
    what: "Burna Boy's competitive nominations — ceremony, year, category, work, and the result: won, nominated (not won, or its result was never published) or pending (no result yet).",
  },
  {
    slug: "tours",
    path: csvPath("tours"),
    header: TOURS_HEADER,
    rows: tourRows,
    count: tourCounts.shows + tourCounts.runs,
    countOf: "reported grosses",
    what: `The Highest-grossing shows board — every verified box-office gross by an African artist, his and everyone else's: ${tourCounts.shows} single shows, ranked by gross, then ${tourCounts.runs} multi-night runs, each reported only as one combined figure and never ranked. Artist, venue, city, country, tour, year (and a run's dates and nights), tickets and the gross in US dollars. His tours, tour dates and festival sets are in /api/${API_VERSION}/tours.`,
  },
];

export const downloadBySlug = (slug: DownloadSlug) => DATA_DOWNLOADS.find((d) => d.slug === slug)!;

/** The dated name the browser saves the file under. The date is the data's —
 *  the newest logged change, the same `updated` /api/v1 publishes — not the
 *  build's, so two downloads of unchanged data carry the same name. */
export const downloadFilename = (slug: DownloadSlug) => `burnaboystats-${slug}-${lastUpdated}.csv`;

/** The file itself, with the API's CORS, cache and licence headers. */
export function csvResponse(slug: DownloadSlug): Response {
  const d = downloadBySlug(slug);
  return new Response(toCsv(d.header, d.rows), {
    headers: {
      ...apiHeaders(),
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${downloadFilename(slug)}"`,
    },
  });
}

// ---------------------------------------------------------------------------
// How to cite
// ---------------------------------------------------------------------------

/** "23 September 2026" — the data date in the words a citation uses. */
export const dataDateLabel = new Date(`${lastUpdated}T12:00:00Z`).toLocaleDateString("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/** The citation line /press offers beside the downloads: the site's one
 *  credit line, dated (lib/credit.ts). Its date is the data's, filled in from
 *  the updates log on every build. */
export const DATASET_CITATION = creditLineDated(dataDateLabel);
