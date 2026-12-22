import pageDates from "../data/boardPageDates.json";
import { PAGE_WORDS_ON } from "../data/pageWordsOn";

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
 * Artist pages keep pageStamp (app/data/afrobeats.ts), a day moved by hand;
 * the file only checks that it moved with the plaques.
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
