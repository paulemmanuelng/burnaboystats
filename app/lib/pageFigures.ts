import { compareView, type CompareViewOut } from "./boardFeeds/compare";
import { certCountryCodes, countrySlug, priceCountry, type CountryRecord } from "./certCountry";
import { artistBySlug, comparableArtists, type ComparableArtist } from "./certUnits";
import { allPairs } from "./comparePairs";
import { comparisonKey } from "./pageDates";
import { answersFor, measuresOf, pairSideOf } from "./pairFaqs";

/**
 * THE RECIPE: which figures a comparison, a country page and an artist's
 * plaque list are fingerprinted by. scripts/build-page-dates.mjs hashes what
 * this returns into app/data/boardPageDates.json, and a page's day there moves
 * when its hash does. No page reads this file; the script and its test do.
 *
 * It takes figures and award titles, field by field, and nothing else:
 * - no sentence: words are dated by app/data/pageWordsOn.ts;
 * - no date: a register read that finds nothing changes no page;
 * - no count of the whole board ("the other eighteen", "30 countries checked"):
 *   one new country would date all 190 comparisons;
 * - no picture and no link;
 * - NOTHING THE STATS ROBOT WRITES: streams, listeners, live chart rows. It
 *   runs this suite four times a day before it publishes, and a figure it
 *   moves would stop it (.github/workflows/stats-live.yml).
 *
 * Every list is put in plain character order here, not the page's: two Node
 * versions may sort a title differently, and the hash has to be the same on
 * both. A pair is read with its two slugs in alphabetical order for the same
 * reason: the order in its address is not a figure.
 *
 * CHANGING THIS FILE changes the hashes though no page changed. Afterwards run
 *   npx tsx scripts/build-page-dates.mjs --recipe
 * which writes every row again and moves no day. Keep the whole recipe in this
 * file: a new recipe is told from changed figures by this file's own text.
 */

type Line = NonNullable<CompareViewOut["rows"][number]["a"]>;
type Side = NonNullable<CompareViewOut["sides"]["a"]>;
type Tier = { level: string; x?: number; plus?: string; platinums?: number; body?: string; source?: string };
type Levels = { silver: number | null; gold: number | null; platinum: number | null; diamond: number | null };

const byText = <T>(xs: readonly T[], text: (x: T) => string): T[] =>
  [...xs].sort((x, y) => (text(x) < text(y) ? -1 : text(x) > text(y) ? 1 : 0));

/** An award as the data holds it, not as the page words it ("3× Platinum"). */
const tier = (t: Tier) => [t.level, t.x ?? 1, t.plus ?? null, t.platinums ?? null, t.body ?? null, t.source ?? null];

/** An award beside its title on a comparison or a country page. They name the
 *  issuer where it is a label or a programme of its own, and don't say which
 *  awards are known from an announcement: the day a register lists one of
 *  those, neither page changes. */
const titled = ({ title, ...t }: Tier & { title: string }) => [title, ...tier({ ...t, source: t.source === "label" ? "label" : undefined })];

/** A record a country page lists: its award, its units, and its holders, each
 *  with whether the credit is a guest's. */
const record = ({ plaque, holders }: CountryRecord) => ({
  award: titled(plaque),
  format: plaque.format,
  units: plaque.units,
  holders: byText(holders, (h) => h.artist.name).map((h) => [h.artist.name, h.featured]),
});

const side = (s: Side) => ({
  units: s.total,
  priced: s.pricedPlaques,
  unpriced: s.excludedPlaques,
  countries: s.countries,
  nigeria: [s.nigeria.units, s.nigeria.plaques],
});

const line = (l: Line | null) =>
  l && {
    units: l.units,
    releases: l.releases,
    counted: l.counted,
    // Which of the footnotes † ‡ § ¶ the figure carries, not what they say.
    marks: [l.caveat, l.vintage, l.assumed, l.historic].map(Boolean),
    top: l.top && titled(l.top),
    notCounted: l.notCounted ? [l.notCounted.plaques, titled(l.notCounted.top)] : null,
  };

/** What a comparison's answers count: certifications, units, No. 1s, chart
 *  entries and award wins, for both artists. Not their streams, which move
 *  every day. Nothing for a comparison that answers nothing. */
const answered = (a: string, b: string) => {
  const [x, y] = [artistBySlug(a)!, artistBySlug(b)!];
  if (!answersFor(x, y)) return {};
  const counts = measuresOf(pairSideOf(x), pairSideOf(y)).filter((m) => m.id !== "streams");
  return { answered: counts.map((m) => [m.id, m.a, m.b]) };
};

/** What /compare/<a>-vs-<b> prints: both totals, Nigeria's line, every row of
 *  the table, what is folded under it, and what its answers count. */
export function comparisonFigures(a: string, b: string) {
  const [first, second] = [a, b].sort();
  const view = compareView({ a: first, b: second });
  return {
    ...answered(first, second),
    nigeriaCounted: view.state.includeNigeria,
    a: side(view.sides.a!),
    b: side(view.sides.b!),
    rows: byText(view.rows, (r) => `${r.country}|${r.program ?? ""}`).map((r) => ({
      country: r.country,
      program: r.program ?? null,
      a: line(r.a),
      b: line(r.b),
    })),
    folded: view.collapsed.map((t) => [t.side, t.countries, t.units, t.notCounted]),
  };
}

/** What /compare/in/<country> prints: its totals, what a certification is worth
 *  there, every artist's line and the records it lists by name. */
export function countryFigures(code: string) {
  const { country: board } = compareView({ mode: "country", country: countrySlug(code) });
  if (board?.kind !== "board") throw new Error(`no country page for ${code}`);
  const levels = (l: Levels | null) => l && [l.silver, l.gold, l.platinum, l.diamond];
  // The page lists up to ten records, each with its holders, its award and its
  // issuer, then only names any others level with the tenth. Which of the level
  // ones make the ten is alphabetical, so all of them are read in full. A new
  // issuer or guest credit on one it only names dates the page too, though it
  // prints neither: rare, and safer than missing a listed one's. Where nothing
  // is priced (Colombia) it lists none, and no award is worth Infinity.
  const least = Math.min(...board.biggest.map((r) => r.units));
  const records = priceCountry(code, { includeNigeria: true, includeFeatures: true })
    .programs.flatMap((p) => p.records)
    .filter((r) => r.plaque.units !== null && r.plaque.units >= least);
  return {
    units: board.units,
    counted: board.counted,
    notCounted: board.notCounted,
    plaques: board.plaques,
    shared: board.shared,
    artists: board.artists,
    programs: board.programs.map((p) => ({
      program: p.program ?? null,
      units: p.units,
      counted: p.counted,
      plaques: p.plaques,
      single: levels(p.single),
      album: levels(p.album),
      lines: byText(p.lines, (l) => l.artist.slug).map((l) => ({
        artist: l.artist.slug,
        units: l.units,
        counted: l.counted,
        notCounted: l.notCounted,
        plaques: l.plaques,
        top: l.top && titled(l.top),
      })),
    })),
    marks: board.words.thresholdNotes.map((n) => n.mark),
    records: byText(records.map(record), (r) => JSON.stringify(r)),
  };
}

/** An artist's plaque list: every release, how it is filed, and its awards. */
export const plaqueFigures = (artist: ComparableArtist) =>
  byText(artist.releases, (r) => `${r.title}|${r.format}`).map((r) => ({
    title: r.title,
    format: r.format,
    featured: r.isFeature,
    awards: byText(r.certs.map((c) => [c.c, ...tier(c)]), (c) => JSON.stringify(c)),
  }));

/** Every page the file keeps a row for, with the figures it prints today. */
export const pageFigures = () => ({
  comparisons: Object.fromEntries(allPairs().map(([a, b]) => [comparisonKey(a.slug, b.slug), comparisonFigures(a.slug, b.slug)])),
  countries: Object.fromEntries(certCountryCodes().map((code) => [code, countryFigures(code)])),
  artists: Object.fromEntries(comparableArtists.map((a) => [a.slug, plaqueFigures(a)])),
});
