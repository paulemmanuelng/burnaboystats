/**
 * The day every page of a kind last got new words, links or markup.
 *
 * A comparison's or a country page's date (app/lib/pageDates.ts) is the later
 * of two days: the day its own figures last changed, which
 * app/data/boardPageDates.json keeps, and the day below. Move a day here, by
 * hand, in the pull request that changes what every page of that kind says,
 * links to or marks up, to the day it goes live. Leave it alone for a new
 * title or description: nobody reads those on the page.
 *
 * - comparisons, 12 Dec 2026: they went live on FaveIQ, and the links on Burna
 *   Boy's 19, which stay here, turned to it.
 * - countries, 22 Dec 2026: every country's page gained a Dataset in its
 *   structured data, which Google's sitemap guide counts as an update.
 * - countryIndex, 12 Dec 2026: the list of those pages (/compare/in) went live
 *   on FaveIQ. It has no Dataset, so the day above isn't its day.
 */
export const PAGE_WORDS_ON = { comparisons: "2026-12-12", countries: "2026-12-22", countryIndex: "2026-12-12" } as const;
