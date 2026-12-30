/**
 * The small rules of the career records (data/careers.ts) that more than one
 * reader needs: how a date as exact as its source is written, how a run's
 * nights are written, what an artist's rows add up to, which parts of the page
 * they fill, and where a big show's figures come from.
 */

import { revenueShows, revenueStands } from "../data/tourRevenue";
import type { Career, CareerBigShow, CareerDate, CareerShow } from "../data/careers";
import { careerStreams } from "../data/careerStreams";
import { usdFull } from "./revenueByCountry";
import { standDays } from "./multiNightRuns";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const split = (d: CareerDate) => {
  const m = /^(\d{4})(?:-(0[1-9]|1[0-2])(?:-(0[1-9]|[12]\d|3[01]))?)?$/.exec(d);
  if (!m) throw new Error(`careerRecords: ${d} is not a day, a month or a year`);
  return { year: m[1], month: m[2] ? MONTHS[Number(m[2]) - 1] : null, day: m[3] ? Number(m[3]) : null };
};

/** "29 Jul 2023", "Sep 2022" or "2016", beside the ISO form it came from. */
export function careerDate(d: CareerDate): { iso: string; short: string } {
  const { year, month, day } = split(d);
  return { iso: d, short: [day, month, year].filter((x) => x !== null).join(" ") };
}

/** A run's nights, in the order they were played: "28 and 29 Nov, 1 Dec
 *  2021"; one night reads as its own date. */
export function runWhen(dates: readonly CareerDate[]): string {
  if (dates.length === 1) return careerDate(dates[0]).short;
  const days = dates.map(split);
  const groups: { year: string; month: string; days: number[] }[] = [];
  for (const { year, month, day } of days) {
    if (month === null || day === null) throw new Error(`careerRecords: a run needs its days, not ${dates.join(", ")}`);
    const last = groups.at(-1);
    if (last && last.year === year && last.month === month) last.days.push(day);
    else groups.push({ year, month, days: [day] });
  }
  const words = (n: number[]) => (n.length < 2 ? `${n[0]}` : `${n.slice(0, -1).join(", ")} and ${n.at(-1)}`);
  return groups.map((g, i) => `${words(g.days)} ${g.month}${groups[i + 1]?.year === g.year ? "" : ` ${g.year}`}`).join(", ");
}

/** The parts of an artist's Career Records page, in the order their tiles
 *  stand (On the road, Awards and firsts, The music, Off stage); each is also
 *  the last segment of its page's address. */
export const CAREER_PARTS = [
  "tours",
  "biggest-shows",
  "places",
  "festivals",
  "awards",
  "firsts",
  "albums",
  "collaborations",
  "streaming",
  "timeline",
  "film-tv",
  "brands-honours",
] as const;
export type CareerPart = (typeof CAREER_PARTS)[number];

/** Whether a listed show was played: everything else on the list (called off,
 *  moved, missed, unconfirmed, still to come) is shown and never counted. */
export const wasPlayed = (s: CareerShow): boolean => s.status === undefined;

/** The shows that count as the artist's own: played, and not a guest spot on
 *  somebody else's night. Every total of shows, countries and cities starts
 *  here. */
export const ownShows = (c: Career): CareerShow[] => c.shows.filter((s) => wasPlayed(s) && s.kind !== "guest");

/** A festival's name without its year. Some rows give the edition and some
 *  don't ("Wireless Festival 2024", "Wireless Festival"), and both are one
 *  festival. */
export const festivalName = (event: string): string => event.replace(/^(?:19|20)\d{2} | (?:19|20)\d{2}$/g, "");

/** What an artist's records add up to: the figures more than one page prints. */
export function careerTotals(c: Career) {
  const results = c.awards.flatMap((a) => a.results);
  const awardsWon = results.filter((r) => r.won).length;
  return {
    awardsWon,
    /** Nominations that were not won: one whose ceremony is still to come
     *  isn't among them. */
    awardsNominated: results.filter((r) => !r.won && !r.pending).length,
    /** Countries played in the artist's own right, whatever the show. */
    countries: new Set(ownShows(c).map((s) => s.c)).size,
    firsts: c.firsts.length,
  };
}

/** The awards an artist has won and the honours they have been given, and the
 *  two together, each counted once as the Career page lists it: the wins on
 *  Awards, the honours under Brands and honours. Nominations and brand deals
 *  aren't among them (Paul, 30 Dec 2026: "a total of his awards and honors"). */
export function awardsAndHonours(c: Career): { won: number; honours: number; total: number } {
  const won = careerTotals(c).awardsWon;
  const honours = c.honours?.length ?? 0;
  return { won, honours, total: won + honours };
}

/** The rows of the timeline: the moments no other list holds, every first and
 *  record, and each album's release (but for one a first already tells, the
 *  same day and the same title). */
export function timelineOf(c: Career): { date: CareerDate; claim: string; source: Career["firsts"][number]["source"] }[] {
  const released = (c.albums ?? [])
    .filter((al) => !c.firsts.some((f) => f.date === al.date && f.claim.includes(`“${al.title}”`)))
    .map((al) => ({ date: al.date, claim: `${al.kind === "ep" ? "EP" : "Album"} released: “${al.title}”${al.with ? `, with ${al.with}` : ""}`, source: al.source }));
  return [...(c.moments ?? []), ...c.firsts.map(({ date, claim, source }) => ({ date, claim, source })), ...released];
}

/** The parts an artist has rows for: the only ones with a tile and a page. */
export function careerPartsOf(c: Career): CareerPart[] {
  const own = ownShows(c);
  const rows: Record<CareerPart, number> = {
    tours: own.filter((s) => s.kind === "headline").length,
    "biggest-shows": c.biggest.length,
    places: own.length,
    festivals: own.filter((s) => s.kind === "festival").length,
    awards: c.awards.reduce((n, a) => n + a.results.length, 0),
    firsts: c.firsts.length,
    albums: c.albums?.length ?? 0,
    collaborations: c.songs?.length ?? 0,
    streaming: careerStreams[c.slug]?.songs.length ?? 0,
    // A list of firsts alone is the Firsts page again, not a timeline.
    timeline: c.moments?.length ?? 0,
    "film-tv": c.screen?.length ?? 0,
    "brands-honours": (c.deals?.length ?? 0) + (c.honours?.length ?? 0),
  };
  return CAREER_PARTS.filter((part) => rows[part] > 0);
}

/** The reported box office of a big show: the box office board's own row for
 *  the night or the run, or null where no body reported one. */
export function bigShowFigures(artist: string, b: CareerBigShow): { tickets: string; revenue: { value: number; full: string } } | null {
  const row =
    b.dates.length > 1
      ? revenueStands.find((s) => s.artist === artist && s.venue === b.venue && standDays(s.dates).join() === b.dates.join())
      : revenueShows.find((s) => s.artist === artist && s.venue === b.venue && s.year === b.dates[0].slice(0, 4));
  return row?.tickets ? { tickets: row.tickets, revenue: { value: row.revenue, full: usdFull(row.revenue) } } : null;
}
