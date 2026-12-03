import { updates, type Update } from "../data/updates";
import { siteHref } from "./faveiqMove";

/**
 * The live band's headline — whatever moved last, in the band's own words.
 *
 * The band and the "Today's number" panel sat 300px apart stating the SAME
 * fact: the band read "“Dai Dai” — No. 1 in 31 countries on streaming charts"
 * and the panel read "31 / countries at No. 1 on today's streaming charts",
 * both off the same `liveHeadline()` call. Two surfaces, one sentence, in the
 * most valuable space on the site. The design brief's finding 5.3 asks the band
 * to carry a DIFFERENT live fact; the streaming figure stays in the panel,
 * where it has its figure, caption and provenance.
 *
 * WHY THE UPDATES FEED AND NOT certifications.ts. The design's mock shows a
 * certification — "NEW CERTIFICATION — “LAST LAST” · PLATINUM · BPI" — and the
 * brief says to derive it from the newest plaque, falling back to the newest
 * updates entry if that is more recent. `certHistory` cannot answer "newest":
 * its rows carry a `year` and no day, and the array is not in date order — rows
 * dated 2020 sit six from the end, between rows dated 2026. Picking its head or
 * its tail would be picking an arbitrary row and calling it new.
 *
 * `updates` can. Its entries carry an ISO date, the file's own rule is that a
 * new entry goes to the TOP, and a certification lands there the day it is
 * confirmed — so the feed answers the mock's question and the fallback's with
 * the same read. It is also the honest reading of what the band is for: not
 * "the newest plaque" specifically, but whatever moved last.
 *
 * Nothing here is typed. The headline is the entry's own opening clause, so the
 * band rewrites itself the moment a new fact is logged.
 */

/** How much of an entry's opening clause the band will show before it trims. */
const MAX = 72;

/**
 * The first clause of an updates entry — its headline, as written.
 *
 * Every entry in the feed opens with one, by house rule: "Lead with the number,
 * the song, or the milestone." That clause ends at the first colon, full stop or
 * em-dash, whichever comes first — "Nine weeks at No. 1 in France.", "Back on
 * top on YouTube:", "Billboard's summer recaps put “Dai Dai” top of the world
 * outside America:". Taking it rather than writing a second copy is what keeps
 * the band and the feed from drifting apart.
 */
/**
 * Abbreviations whose full stop does NOT end a sentence.
 *
 * Two hand-written lookbehinds ("No", "U.S") shipped first and were not enough.
 * "Excl." is the single most-repeated abbreviation in this feed — Billboard's
 * Global Excl. U.S. chart — and seven entries already contain it; they survived
 * only because a colon happened to come earlier in each. The next entry that
 * opens with it would have published "A 10th week on Billboard's Global Excl."
 * at the top of every page, which is the exact shape of the "Nine weeks at No"
 * bug this function was written to fix.
 */
export const ABBREV = ["No", "Vol", "St", "Mr", "Mrs", "Ms", "Dr", "Jr", "Sr", "Excl", "Feat", "ft", "Est", "Inc", "Ltd", "U\\.S", "U\\.K"];

/**
 * The shortest a headline may be before we conclude the cut was wrong.
 *
 * An entry opening with an initial — "J. Cole joins him on the remix: …" —
 * cut to "J". So did a numbered lead ("1. The Shakira collaboration…"). One
 * character is not a headline, and nothing in the suite could see it: the only
 * length check asserts a maximum.
 */
export const MIN = 12;

/**
 * Every candidate boundary, so a bad first one can be stepped over: a colon,
 * a full stop that ends a sentence (not one of ABBREV's, and followed by a
 * capital or an opening quote) and, for the band, a spaced em dash.
 */
const cutPattern = (dash: boolean) =>
  new RegExp(`(?::\\s|${dash ? "\\s—\\s|" : ""}(?<!\\b(?:${ABBREV.join("|")}))\\.\\s(?=[A-Z“]))`, "g");
const CUT = cutPattern(true);
const CUT_NO_DASH = cutPattern(false);

/**
 * Where an entry's first clause ends: the index of its first boundary that
 * leaves a real headline behind it, or null when it has none.
 *
 * The site's ONE clause rule (Job 4 · J4-8): the band's headline
 * (openingClause), the /updates rows' weight-500 lead (lib/updateClause.ts)
 * and the /updates link preview's headline all cut here, so the three can
 * never disagree about where an entry's first clause ends. `dash: false` cuts
 * at the first colon or full stop only — the /updates boundary ("up to its
 * first colon or full stop", fix 125); the band also cuts at a spaced em dash.
 *
 * A cut that leaves under MIN characters is a cut in the wrong place — an
 * initial, an ordinal, an abbreviation the list does not know — so it steps
 * over it and tries the next rather than giving up.
 */
export function clauseCut(text: string, { dash }: { dash: boolean }): number | null {
  for (const m of text.matchAll(dash ? CUT : CUT_NO_DASH)) {
    if (m.index !== undefined && text.slice(0, m.index).trim().length >= MIN) return m.index;
  }
  return null;
}

/** An entry's first clause, without its closing colon or full stop: the whole entry when it has no cut. */
export function firstClause(text: string, { dash }: { dash: boolean }): string {
  const cut = clauseCut(text, { dash });
  return (cut === null ? text : text.slice(0, cut)).trim();
}

export function openingClause(text: string): string {
  const clause = firstClause(text, { dash: true });
  if (clause.length <= MAX) return balanceQuotes(clause);
  // Trim on a word boundary rather than mid-word, and never leave a dangling
  // separator before the ellipsis.
  const slice = clause.slice(0, MAX);
  const cutAt = slice.lastIndexOf(" ");
  const trimmed = (cutAt > 0 ? slice.slice(0, cutAt) : slice).replace(/[\s,;·—-]+$/, "");
  return `${balanceQuotes(trimmed)}…`;
}

/**
 * Close a curly quote the cut left open.
 *
 * Both the clause cut and the length trim can land inside a “quoted song
 * title”, and this feed puts one in almost every entry. An unclosed “ at the
 * top of the page reads as a rendering fault rather than as an abbreviation.
 */
function balanceQuotes(s: string): string {
  const opens = (s.match(/“/g) || []).length;
  const closes = (s.match(/”/g) || []).length;
  if (opens <= closes) return s;
  // Drop the dangling opener and anything after it, rather than inventing a
  // closing quote around a fragment of a title.
  return s.slice(0, s.lastIndexOf("“")).replace(/[\s,;·—-]+$/, "");
}

export interface BandFact {
  /** Mono kicker — the entry's own category. */
  kicker: string;
  /** Anton headline — the entry's opening clause. */
  headline: string;
  /** ISO date of the entry, for the dateTime attribute. */
  date: string;
  /** Where the fact is written up in full. */
  href: string;
}

/** How far back from the newest entry the band looks for a headliner. */
export const BAND_HEADLINER_DAYS = 7;

/**
 * The entry the band leads with: the week's headliner, else the newest entry.
 *
 * Until 10 Oct 2026 this was simply the newest entry. That day three ordinary
 * lines (a Kids' Choice nomination, Germany's Q3 No. 1, Forbes Africa's Icons)
 * landed on top of the Grand Theft Auto VI story, which is marked `big` as the
 * week's headliner, and pushed it off the band. Paul: "fix" — so the band now
 * leads with the newest `big` entry dated within BAND_HEADLINER_DAYS of the
 * newest entry, and falls back to the newest entry when the week has none.
 * `big` already means "the one entry per story a reader who sees nothing else
 * should see" (the digest's rule), so the band reads the same mark.
 *
 * `updates` is maintained newest-first, and `liveClaims.test.ts` and the feed
 * page both rely on that; this walks it in that order rather than re-sorting,
 * so a broken order surfaces there rather than being papered over here.
 */
export function bandEntry(list: readonly Update[] = updates): Update | null {
  const newest = list[0];
  if (!newest) return null;
  const floor = new Date(`${newest.date}T12:00:00Z`);
  floor.setUTCDate(floor.getUTCDate() - BAND_HEADLINER_DAYS);
  const since = floor.toISOString().slice(0, 10);
  return list.find((u) => u.big && u.date >= since) ?? newest;
}

/**
 * The word the phone home's Latest row opens with (J1-3): "Latest" when the
 * band's entry is the feed's newest, else that entry's own category, the word
 * the desktop band prints beside it. The row shows the band's entry, and since
 * #469 that can be the week's headliner with newer lines above it: "Latest"
 * would then be false (review, 14 Oct 2026). It reads bandEntry, so the pick
 * stays in one place.
 */
export function latestKicker(list: readonly Update[] = updates): string | null {
  const entry = bandEntry(list);
  if (!entry) return null;
  return entry === list[0] ? "Latest" : entry.category;
}

/** The band's entry, as the band renders it. */
export function bandFact(): BandFact | null {
  const entry = bandEntry();
  if (!entry) return null;
  return {
    kicker: entry.category,
    headline: openingClause(entry.text),
    date: entry.date,
    // An entry's href is kept as written, so its RSS guid holds; where it points into a page that moved to FaveIQ (S2), it is drawn as FaveIQ's address (app/lib/faveiqMove.ts).
    href: siteHref(entry.href),
  };
}
