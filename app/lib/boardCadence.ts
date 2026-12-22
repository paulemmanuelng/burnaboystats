import { CERTS_LAST_FULL_SWEEP, CERTS_VERIFIED_ON, TARGETED_REGISTER_READS } from "../data/certifications";
import { AFROBEATS_LAST_FULL_SWEEP, lastVerifiedOn } from "../data/afrobeats";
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
