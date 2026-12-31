import { CERTS_LAST_FULL_SWEEP, CERTS_VERIFIED_ON, TARGETED_REGISTER_READS } from "../data/certifications";
import {
  AFROBEATS_JOINED_SINCE_SWEEP,
  AFROBEATS_LAST_CHART_SWEEP,
  AFROBEATS_LAST_FULL_SWEEP,
  lastVerifiedOn,
  registersReadOn,
} from "../data/afrobeats";
import { owner } from "./plural";

const longDay = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/**
 * "7 October 2026": the day Burna Boy's certification registers were last
 * read (CERTS_VERIFIED_ON), as /certifications prints it ("Burna Boy's
 * registers last verified …"). The Afrobeats Board's cadence lines name this
 * day for him. They said "Burna Boy's figures update daily" until 15 Oct 2026
 * (live debug, cb-1), over plaque, country and No. 1 counts that no scheduled
 * job changes: the stats bot refreshes streams and the live boards, and the
 * registers are re-read by hand.
 */
export const BURNA_REGISTERS_VERIFIED_LONG = longDay(CERTS_VERIFIED_ON);

/** "2 October 2026": the board's last full sweep, for the lines with no page
 *  formatter of their own (llms.txt, /api/v1/afrobeats). */
export const BOARD_FULL_SWEEP_LONG = longDay(AFROBEATS_LAST_FULL_SWEEP);

/** The newest targeted register read (data/certifications
 *  TARGETED_REGISTER_READS), ISO, when one has followed both full sweeps;
 *  null otherwise. Derived: the newest entry in the log. */
export const LATEST_REGISTER_READ: string | null = (() => {
  const day = TARGETED_REGISTER_READS.map((r) => r.on).sort().at(-1);
  return day && day > CERTS_LAST_FULL_SWEEP && day > AFROBEATS_LAST_FULL_SWEEP ? day : null;
})();

/** One clause, unbreakable: its spaces become no-break spaces. */
export const nb = (clause: string) => clause.replace(/ /g, "\u00a0");

/**
 * ", then re-read on each register's publishing day (latest 14 October
 * 2026)": said after a line's full-sweep date ("registers read 2 October
 * 2026") on the pair pages and the /afrobeats hub (Paul, 15 Oct 2026,
 * question 2). Since 8 Oct each register is re-read on its own publishing
 * day, so the full-sweep date alone read staler every week. Empty when no
 * targeted read is newer than every date the line printed (`after`).
 * `apos` is the line's own apostrophe: the phone hub sets ’, the desktop
 * lines '.
 */
export function rereadClause(after: readonly string[], apos: "'" | "\u2019" = "'"): string {
  if (!LATEST_REGISTER_READ || after.some((d) => d >= LATEST_REGISTER_READ!)) return "";
  // "latest 14 October 2026" holds together: at 320 the date broke as "(latest
  // 14 / October 2026)" on the hub and left "2026)" alone on a pair page.
  return `, then re-read on each register${apos}s publishing day (${nb(`latest ${longDay(LATEST_REGISTER_READ)}`)})`;
}

const COUNT_WORDS = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];

/**
 * What follows the full sweep's date on the /afrobeats hub and in the Board's
 * feed: rereadClause, then the artists who joined since, whose registers were
 * read on the day they joined and not at that sweep. "…, then re-read on each
 * register's publishing day (latest 12 December 2026); the five who joined
 * since, on 23 December 2026" (23 Dec 2026).
 */
export const boardRereadClause = (apos: "'" | "\u2019" = "'"): string => rereadClause([AFROBEATS_LAST_FULL_SWEEP], apos) + joinedClause();

/** "; the five who joined since, on 23 December 2026", or nothing. `glue` keeps
 *  the date in one piece on a page; plain text takes it as it is. Artists who
 *  joined on different days are counted day by day, so no one's day is moved:
 *  "; the five who joined since, on 23 December 2026, and the four on 31
 *  December 2026" (31 Dec 2026, when four more joined). */
export function joinedClause(glue: (clause: string) => string = nb): string {
  const days = Object.values(AFROBEATS_JOINED_SINCE_SWEEP).sort();
  if (days.length === 0) return "";
  const word = (n: number) => COUNT_WORDS[n] ?? String(n);
  const groups = [...new Set(days)].map((d) => ({ n: days.filter((x) => x === d).length, day: glue(longDay(d)) }));
  const [first, ...later] = groups;
  const rest = later.map((g) => `the ${word(g.n)} on ${g.day}`);
  return `; the ${word(first.n)} who joined since, on ${first.day}` + (rest.length ? `, and ${rest.join(", and ")}` : "");
}

/** How many of the board's `all` artists the full sweep read: the rest joined
 *  since, and boardRereadClause names them apart. "All 20 artists' registers …
 *  read in full on 2 October 2026 …; the five who joined since, on …". */
export const sweptCount = (all: number) => all - Object.keys(AFROBEATS_JOINED_SINCE_SWEEP).length;

type Read = { slug: string; name: string };
const joinedOn = (a: Read) => AFROBEATS_JOINED_SINCE_SWEEP[a.slug];
const FULL_SWEEP = `the last full board sweep re-read every register on ${longDay(AFROBEATS_LAST_FULL_SWEEP)}`;

/** When this artist's registers were all read, as the clause that follows
 *  Burna Boy's own day in the head-to-head note. */
export const everyRegisterRead = (a: Read) =>
  joinedOn(a) ? `every register was read for ${a.name} on ${longDay(joinedOn(a))}` : FULL_SWEEP;

/** The day the chart rows of an artist who joined after the board's chart sweep
 *  were read, or nothing: the sweep's day is true of everyone else only. */
export const chartsJoinedOn = (a: { slug: string }): string | undefined => {
  const day = AFROBEATS_JOINED_SINCE_SWEEP[a.slug];
  return day && day > AFROBEATS_LAST_CHART_SWEEP ? day : undefined;
};

/** When this artist's chart rows were read, as the sentence that closes an
 *  answer about them (23 Dec 2026). */
export function chartsRead(a: Read): string {
  const day = chartsJoinedOn(a);
  return day
    ? `${owner(a.name)} charts were read on ${longDay(day)}.`
    : `The Afrobeats Board's charts were last re-read in its chart sweep of ${longDay(AFROBEATS_LAST_CHART_SWEEP)}.`;
}

/** The head-to-head note of two board artists. The full sweep's day is true of
 *  the artists who were on the board that day; one who joined since has a day of
 *  their own (23 Dec 2026). */
export function bothRead(a: Read, rival: Read): string {
  const [x, y] = [registersReadOn(a.slug), registersReadOn(rival.slug)];
  if (!joinedOn(a) && !joinedOn(rival)) return `Both are read at source; ${FULL_SWEEP}.`;
  if (x === y) return `Both are read at source, every register on ${longDay(x)}.`;
  return `Both are read at source: every register on ${longDay(x)} for ${a.name}, and on ${longDay(y)} for ${rival.name}.`;
}

/** The stamp of the /afrobeats hub, which prints rereadClause, and of the
 *  board's feeds: the newest of their own `dates` and LATEST_REGISTER_READ, so
 *  the hub's sitemap lastmod is never older than the "(latest 14 October
 *  2026)" it prints. Reviewer of question 2, 15 Oct 2026: it still said
 *  7 October beside it. The pair pages print the clause too and took the same
 *  stamp until 22 Dec 2026. The read of 12 Dec 2026, which found nothing, had
 *  dated all 190 of them afresh; a pair's date is now the day its own figures
 *  changed (lib/pageDates). */
export const withLatestRead = (dates: readonly string[]): string =>
  [...dates, ...(LATEST_REGISTER_READ ? [LATEST_REGISTER_READ] : [])].sort().at(-1)!;

/** What the lines below read of a board artist: the name, the day their own
 *  registers were last verified, and each certification's country. */
type OnRegisters = {
  name: string;
  verifiedOn: string;
  releases: readonly { certs: readonly { c: string; source?: string }[] }[];
};

/**
 * The newest logged read (TARGETED_REGISTER_READS) of a register the artist is
 * in, when it is later than their own day (lastVerifiedOn); null when none is.
 *
 * An artist's own day moves only when a read changes one of their
 * certifications, so Seyi Vibez's page still said 2 October 2026 after
 * TurnTable's register had been read again, for him with the rest, on
 * 14 November. The log says which registers were read on each day, and only
 * the artist's own count: Denmark's alone was read on 16 December, which says
 * nothing about an artist certified in Nigeria and the United Kingdom.
 *
 * "In a register" means a certification read from it. An award with a `source`
 * is a label's or the body's own announcement, which the register doesn't hold,
 * so it puts nobody in one.
 */
export function laterRegisterRead(a: OnRegisters): string | null {
  const registers = new Set(a.releases.flatMap((r) => r.certs.filter((c) => !c.source).map((c) => c.c)));
  const day = TARGETED_REGISTER_READS.filter((read) => read.codes.some((code) => registers.has(code)))
    .map((read) => read.on)
    .sort()
    .at(-1);
  return day && day > lastVerifiedOn(a) ? day : null;
}

/** "2 October 2026, then re-read (latest 14 November 2026)": what follows "last
 *  verified" for one artist's registers; the first day alone when no later
 *  read is logged. `together` holds the bracket on one line, for a line drawn
 *  on its own (rereadClause's rule); a sentence inside an answer breaks where
 *  it likes. */
export function verifiedDays(a: OnRegisters, { together = false } = {}): string {
  const later = laterRegisterRead(a);
  if (!later) return longDay(lastVerifiedOn(a));
  const latest = `(latest ${longDay(later)})`;
  return `${longDay(lastVerifiedOn(a))}, then re-read ${together ? nb(latest) : latest}`;
}

/** "Olamide's registers last verified 2 October 2026, then re-read (latest
 *  21 November 2026)": the line an artist's certifications page draws, and its
 *  feed. */
export const registersVerifiedOf = (a: OnRegisters): string => `${owner(a.name)} registers last verified ${verifiedDays(a, { together: true })}`;
