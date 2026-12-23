/**
 * The day every page of a kind last got new words, links or markup.
 *
 * A page's date (app/lib/pageDates.ts) is the later of two days: the day its
 * own figures last changed, and the day below. For a comparison or a country
 * page app/data/boardPageDates.json keeps the first. An artist's page and their
 * charts page take it from chartPageStamp, a live page from its snapshot, the
 * Board from the newest of its artists' days, a Career Records page from the day
 * the career was last read. Move a day here, by hand, in the pull request that
 * changes what every page of that kind says, links to or marks up, to the day it
 * goes live. Leave it alone for a new title or description: nobody reads those
 * on the page.
 *
 * - comparisons, 12 Dec 2026: they went live on FaveIQ, and the links on Burna
 *   Boy's 19, which stay here, turned to it.
 * - countries, 22 Dec 2026: every country's page gained a Dataset in its
 *   structured data, which Google's sitemap guide counts as an update.
 * - countryIndex, 12 Dec 2026: the list of those pages (/compare/in) went live
 *   on FaveIQ. It has no Dataset, so the day above isn't its day.
 * - artists and the career rows, 22 Dec 2026: the questions on every one of
 *   these pages were answered afresh, and some are new. "career" is the hub,
 *   the rest its parts. A part with no row has not had new words on every
 *   artist's page: only three artists' firsts ask anything, for one.
 * - board, charts and live, 23 Dec 2026: the Board and every artist's charts and
 *   live pages were given questions and answers, their first.
 */
export const PAGE_WORDS_ON = {
  comparisons: "2026-12-12",
  countries: "2026-12-22",
  countryIndex: "2026-12-12",
  artists: "2026-12-22",
  board: "2026-12-23",
  charts: "2026-12-23",
  live: "2026-12-23",
  career: "2026-12-22",
  "career/tours": "2026-12-22",
  "career/places": "2026-12-22",
  "career/festivals": "2026-12-22",
  "career/awards": "2026-12-22",
  "career/collaborations": "2026-12-22",
  "career/streaming": "2026-12-22",
  "career/timeline": "2026-12-22",
} as const;
