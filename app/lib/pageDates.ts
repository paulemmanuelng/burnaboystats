import pageDates from "../data/boardPageDates.json";
import { chartPageStamp } from "../data/afrobeats";
import { PAGE_WORDS_ON } from "../data/pageWordsOn";
import type { CareerPart } from "./careerRecords";

/**
 * The date a comparison or a country page carries: its sitemap <lastmod>, its
 * Dataset's dateModified and the date FaveIQ gives its copy. It is the later of
 * - the day the page's own figures last changed (app/data/boardPageDates.json,
 *   which scripts/build-page-dates.mjs writes from the figures themselves), and
 * - the day every page of its kind last got new words, links or markup
 *   (app/data/pageWordsOn.ts).
 *
 * Until 22 Dec 2026 a comparison took the newer of the two artists' own days
 * and the newest register read, whichever artist it was for. On 18 Dec that
 * gave 150 of FaveIQ's 171 comparisons a new date, and the figures had changed
 * on 45 of them. Search engines stop believing dates that move without the page.
 *
 * An artist's page takes the later of chartPageStamp (app/data/afrobeats.ts), a
 * day moved by hand which the file only checks moved with the plaques, and the
 * day of its words; a Career Records page, of the day the career was last read
 * and the day of its words. The Board, a charts page and a live page do the same
 * with the days their own figures carry.
 */
type Row = { on: string; figures: string };
export type PageDatesFile = {
  /** What the file is and when to write it again, for whoever opens it. */
  about: string;
  /** The recipe the fingerprints were made with: app/lib/pageFigures.ts. */
  recipe: string;
  comparisons: Record<string, Row>;
  countries: Record<string, Row>;
  artists: Record<string, Row>;
};
const file: PageDatesFile = pageDates;

/** A comparison's name in the file: the two slugs in alphabetical order, so the
 *  order its address is written in never matters. */
export const comparisonKey = (a: string, b: string): string => [a, b].sort().join("-vs-");

const later = (days: readonly (string | undefined)[]): string => days.filter((d): d is string => Boolean(d)).sort().at(-1)!;

// A page with no row yet takes the words' day alone. That lasts until the
// script runs: tests/boardPageDates.test.ts fails for every page without one.

/** The day a comparison last changed. Either order of the two slugs. */
export const comparisonDay = (a: string, b: string): string =>
  later([file.comparisons[comparisonKey(a, b)]?.on, PAGE_WORDS_ON.comparisons]);

/** The day a country's page last changed. */
export const countryDay = (code: string): string => later([file.countries[code]?.on, PAGE_WORDS_ON.countries]);

/** The day /compare/in last changed: it prints every country's totals and
 *  leader, so it changed when the newest of their figures did, or when it got
 *  new words of its own. New words on the countries' pages don't change it. */
export const countryIndexDay = (): string =>
  later([...Object.values(file.countries).map((r) => r.on), PAGE_WORDS_ON.countryIndex]);

/** The day an artist's page last changed. Their charts page prints the same
 *  chart rows and asks questions of its own, so new words on one don't date the
 *  other. */
export const artistDay = (a: { slug: string; verifiedOn: string }): string => later([chartPageStamp(a), PAGE_WORDS_ON.artists]);

/** The day an artist's charts page last changed. */
export const chartsDay = (a: { slug: string; verifiedOn: string }): string => later([chartPageStamp(a), PAGE_WORDS_ON.charts]);

/** When an artist's live page last changed. `built` is its snapshot's day, or
 *  the minute it was built ("2026-12-22T11:50Z"), which counts as later than the
 *  same day without one. */
export const liveDay = (built: string): string => later([built, PAGE_WORDS_ON.live]);

/** The day the Board last changed, from the newest of its figures' days. */
export const boardDay = (figures: string): string => later([figures, PAGE_WORDS_ON.board]);

/** The day a Career Records page last changed: the hub (`part` null) or a part. */
export const careerDay = (readOn: string, part: CareerPart | null): string =>
  later([readOn, (PAGE_WORDS_ON as Readonly<Record<string, string | undefined>>)[part ? `career/${part}` : "career"]]);
