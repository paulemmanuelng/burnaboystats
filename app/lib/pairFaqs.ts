import { AFROBEATS_LAST_CHART_SWEEP } from "../data/afrobeats";
import { careerFor } from "../data/careers";
import { careerStreams } from "../data/careerStreams";
import { streamsAnchors } from "../data/careerStreamsAnchors";
import { clearMeasureLeader } from "./biggestArtist";
import { chartsJoinedOn, rereadClause } from "./boardCadence";
import { heldWords, homeWords, outsideNigeriaWords } from "./boardFaqs";
import { hubRowOf } from "./boardFeeds/board";
import { streamsShown } from "./boardFeeds/career";
import { boardArtistBySlug, careerHref, chartsHref, isBurna, longDay, withoutBillboard, type BB, type BoardArtist } from "./boardFeeds/shared";
import { careerPartsOf, careerTotals } from "./careerRecords";
import { compare, priceArtist, type ComparableArtist } from "./certUnits";
import { outsideNigeria, type OutsideNigeria } from "./headToHead";
import { listed, owner } from "./plural";
import { BOARD_DESCRIPTION_MAX, TITLE_MAX, counted, firstThatFits } from "./searchSnippets";

/**
 * "Who is bigger, Rema or Asake?" and "Who has more certifications?": the two
 * questions a comparison answers on FaveIQ, and the title and description that
 * promise the first answer (23 Dec 2026).
 *
 * A comparison ranked its artists by certified units and said "bigger" nowhere.
 * No one figure settles that, so the answer reads six, always the same ones in
 * the same order, so that none is picked for the artist it flatters. The title,
 * the description and the answer all read measuresOf: the title's "5 of 6" is
 * the answer's.
 *
 * Certified units in Nigeria are no measure of their own: TCSN certifies on
 * application, so a lead there can come down to who applied. They get a
 * sentence of their own.
 *
 * Only a comparison's own address asks (boardFeeds/compare.ts): with a switch
 * thrown its table shows other figures than these. Burna Boy's comparisons
 * don't ask at all: they are read on this site, where they keep their titles.
 */

/** What the answers read of one artist, each figure from the helper the
 *  artist's own pages print it with. */
export type PairSide = {
  name: string;
  /** Certifications held, in every country. */
  certs: number;
  outside: OutsideNigeria & { units: number };
  nigeria: { certs: number; units: number };
  no1s: number;
  chartEntries: number;
  /** Null while the artist has no awards page: no wins on it is not no wins. */
  awardWins: number | null;
  /** `by`: whose count it is. ChartMasters' has every song an artist is credited
   *  on, kworb's has fewer (data/careerStreamsAnchors.ts): they are never set side by side. */
  streams: { total: number; readOn: string; by: "ChartMasters" | "Kworb" } | null;
  /** The day every one of their registers was last read. */
  registersReadOn: string;
  /** The day their chart rows were read, for an artist who joined the board after its last chart sweep. */
  chartsReadOn?: string;
};

/** The career of an artist who has an awards page. */
const awardedCareer = (slug: string) => {
  const career = careerFor(slug);
  return career && careerPartsOf(career).includes("awards") ? career : null;
};

/** One artist's figures, over the chart rows `board` holds: all of them, or
 *  those left with Billboard's off. */
export function pairSideOf(x: ComparableArtist, board: BoardArtist = boardArtistBySlug(x.slug)!): PairSide {
  const row = hubRowOf(board);
  const priced = priceArtist(x, { includeNigeria: false, includeFeatures: true });
  const awarded = awardedCareer(x.slug);
  const read = careerFor(x.slug) ? careerStreams[x.slug] : undefined;
  const streams = read?.songs.length ? streamsShown(read, streamsAnchors[x.slug], x.name) : null;
  return {
    name: x.name,
    certs: row.certs,
    outside: { ...outsideNigeria(board), units: priced.total },
    nigeria: { certs: priced.nigeria.plaques, units: priced.nigeria.units },
    no1s: row.no1s,
    chartEntries: row.chartEntries,
    awardWins: awarded && careerTotals(awarded).awardsWon,
    streams: streams && { total: streams.total, readOn: streams.updated, by: streamsAnchors[x.slug] ? "ChartMasters" : "Kworb" },
    registersReadOn: x.registersReadOn,
    chartsReadOn: chartsJoinedOn(x),
  };
}

// ── The measures ────────────────────────────────────────────────────────────

/** Each measure's name in an answer, then in a description, then in one where
 *  the full names don't fit. */
const LABELS = {
  certs: ["certifications", "certifications", "certifications"],
  units: ["certified units outside Nigeria", "certified units outside Nigeria", "units outside Nigeria"],
  no1s: ["No. 1s on official charts", "No. 1s", "No. 1s"],
  entries: ["official chart entries", "chart entries", "chart entries"],
  awards: ["award wins", "award wins", "awards"],
  streams: ["Spotify streams", "Spotify streams", "streams"],
} as const;

export type PairMeasure = {
  id: keyof typeof LABELS;
  a: number;
  b: number;
  /** "162 to 139", the leader's figure first; "17 each" where they are level. */
  figures: string;
  /** The day a figure that moves daily was read. */
  read?: string;
  /** "162 chart entries to 139", for a description. Null for certified units,
   *  whose figures are the longest here: the page has them. */
  fact: string | null;
};

/** "certifications, No. 1s and chart entries". */
const named = (measures: readonly PairMeasure[], length: 0 | 1 | 2) => listed(measures.map((m) => LABELS[m.id][length]));

const fmt = (n: number) => n.toLocaleString("en-US");

/** 7,133,690,083 is "7.13 billion", 980,400,000 "980 million". Always rounded
 *  down: rounded to the nearest, a count can pass one that was never reached. */
const short = (n: number) => (n >= 1e9 ? `${(Math.floor(n / 1e7) / 100).toFixed(2)} billion` : n >= 1e6 ? `${fmt(Math.floor(n / 1e6))} million` : fmt(n));

/** Both counts short, unless they round to the same words: then in full, or
 *  the one who leads would read as level. */
const streamsPair = (x: number, y: number): [string, string] => (x !== y && short(x) === short(y) ? [fmt(x), fmt(y)] : [short(x), short(y)]);

/** "20 December 2026", or both days where two artists' streams were read on
 *  different ones: "17 and 20 December 2026". */
const days = (x: string, y: string) => {
  const [first, last] = [x, y].sort();
  if (first === last) return longDay(last);
  return first.slice(0, 7) === last.slice(0, 7) ? `${Number(first.slice(8))} and ${longDay(last)}` : `${longDay(first)} and ${longDay(last)}`;
};

const some = (n: number) => (n === 0 ? "none" : fmt(n));

/** The six, less any that neither artist has something in, and any that the
 *  Board holds for only one of them: streams count as held for both only where
 *  both are by the same count. */
export function measuresOf(a: PairSide, b: PairSide): PairMeasure[] {
  const plain = (id: PairMeasure["id"], x: number, y: number, one: string, many: string): PairMeasure => {
    const [more, fewer] = [Math.max(x, y), Math.min(x, y)];
    return { id, a: x, b: y, figures: x === y ? `${fmt(x)} each` : `${fmt(more)} to ${some(fewer)}`, fact: `${counted(more, one, many)} to ${some(fewer)}` };
  };
  const units = (): PairMeasure => {
    const [more, fewer] = a.outside.units >= b.outside.units ? [a.outside, b.outside] : [b.outside, a.outside];
    // An award with no published level has no units: an artist who holds only
    // those has "0" that can be counted, not none.
    const less = fewer.units === 0 && fewer.total === 0 ? "none" : fmt(fewer.units);
    return { id: "units", a: a.outside.units, b: b.outside.units, figures: more.units === fewer.units ? `at least ${fmt(more.units)} each` : `at least ${fmt(more.units)} to ${less}`, fact: null };
  };
  const streams = (x: NonNullable<PairSide["streams"]>, y: NonNullable<PairSide["streams"]>): PairMeasure => {
    const [more, fewer] = streamsPair(Math.max(x.total, y.total), Math.min(x.total, y.total));
    return { id: "streams", a: x.total, b: y.total, figures: x.total === y.total ? `${more} each` : `${more} to ${fewer}`, read: days(x.readOn, y.readOn), fact: `${more} Spotify streams to ${fewer}` };
  };
  return [
    plain("certs", a.certs, b.certs, "certification", "certifications"),
    units(),
    plain("no1s", a.no1s, b.no1s, "No. 1", "No. 1s"),
    plain("entries", a.chartEntries, b.chartEntries, "chart entry", "chart entries"),
    ...(a.awardWins !== null && b.awardWins !== null ? [plain("awards", a.awardWins, b.awardWins, "award", "awards")] : []),
    ...(a.streams && b.streams && a.streams.by === b.streams.by ? [streams(a.streams, b.streams)] : []),
  ].filter((m) => m.a > 0 || m.b > 0);
}

/** How far ahead an artist has to be to be named. By one measure, the name
 *  could change with the list of measures; by two it doesn't. */
const MARGIN = 2;

/** The artist the measures single out: ahead on more of them than the other
 *  artist's leads and the level ones together, by MARGIN or more. */
export function pairLeader(a: string, b: string, measures: readonly PairMeasure[]): { side: "a" | "b"; leads: number; of: number } | null {
  const lead = clearMeasureLeader(measures.map((m) => ({ id: m.id, label: LABELS[m.id][0], leaders: m.a === m.b ? [a, b] : [m.a > m.b ? a : b] })));
  if (!lead || lead.leads - (lead.of - lead.leads) < MARGIN) return null;
  return { side: lead.name === a ? "a" : "b", leads: lead.leads, of: lead.of };
}

/** The two artists and what each leads on, the one who leads on more first. */
function sorted(a: PairSide, b: PairSide, measures: readonly PairMeasure[]) {
  const [forA, forB] = [measures.filter((m) => m.a > m.b), measures.filter((m) => m.b > m.a)];
  const level = measures.filter((m) => m.a === m.b);
  return forB.length > forA.length ? { top: b, other: a, mine: forB, theirs: forA, level } : { top: a, other: b, mine: forA, theirs: forB, level };
}

// ── The title and the description ───────────────────────────────────────────

/** "all 6", or "each of the 2", where "all" would be one too many. */
const every = (of: number) => (of === 2 ? "each of the 2" : `all ${of}`);

/** Every title fits, however long the two names: the last is the question
 *  alone. A title names only what the answer counts, and a description names
 *  everything each artist leads on or, where that can't fit, how many. */
export function biggerCopy(a: PairSide, b: PairSide, measures: readonly PairMeasure[]): { title: string; description: string } {
  const lead = pairLeader(a.name, b.name, measures);
  const { top, other, mine, theirs, level } = sorted(a, b, measures);
  const has = (id: PairMeasure["id"]) => measures.some((m) => m.id === id);
  const q = `${a.name} vs ${b.name}: Who Is Bigger?`;
  const title = firstThatFits(
    [
      ...(lead ? [`${q} ${top.name} Leads ${lead.leads} of ${lead.of} Measures`, `${q} ${top.name} Leads ${lead.leads} of ${lead.of}`] : []),
      ...(has("awards") ? [`${q} Plaques, Charts & Awards`] : has("no1s") ? [`${q} Plaques, Charts & No. 1s`] : []),
      `${q} Charts & Plaques`,
      q,
    ],
    TITLE_MAX,
  );

  /** What they are level on: by name, by a shorter one, or how many. */
  const levels = level.length === 0 ? [""] : [named(level, 1), named(level, 2), ...(level.length > 1 ? [`the other ${level.length}`] : [])].map((said) => ` They are level on ${said}.`);

  if (lead) {
    const head = `${top.name} leads ${other.name} on ${lead.leads === lead.of ? every(lead.of) : `${lead.leads} of ${lead.of}`} measures`;
    const facts = mine.flatMap((m) => m.fact ?? []);
    const [first, ...more] = theirs;
    const others = first ? [...(more.length === 0 ? [`${named([first], 1)}, ${first.figures}`] : []), named(theirs, 1), named(theirs, 2)].map((said) => ` ${other.name} leads on ${said}.`) : [""];
    const tails = [...levels, ""].flatMap((also) => others.map((said) => `${said}${also}`));
    return {
      title,
      // With as many of the leader's figures as fit, the first of them if no more.
      description: firstThatFits([...tails, ""].flatMap((tail) => facts.map((_, i) => `${head}: ${facts.slice(0, facts.length - i).join(", ")}.${tail}`)).concat(`${head}.`), BOARD_DESCRIPTION_MAX),
    };
  }

  const ask = `${a.name} or ${b.name}?`;
  if (mine.length === 0) return { title, description: `${ask} They are level on ${every(measures.length)} measures.` };
  const open = `${ask} It depends on the measure`;
  /** "Rema leads on X and Y, Davido on Z", with a semicolon once a list has commas of its own. */
  const leads = (said: (ms: readonly PairMeasure[]) => string) =>
    `${top.name} leads on ${said(mine)}${theirs.length > 0 ? `${Math.max(mine.length, theirs.length) > 2 ? ";" : ","} ${other.name} on ${said(theirs)}` : ""}.`;
  const [figures, full, brief] = [leads((ms) => listed(ms.map((m) => `${LABELS[m.id][1]} (${m.figures})`))), leads((ms) => named(ms, 1)), leads((ms) => named(ms, 2))];
  const forms = (also: string) => [figures, full, brief].map((said) => `${open}: ${said}${also}`);
  return {
    title,
    description: firstThatFits(
      [
        ...levels.flatMap(forms),
        // Told only what one artist leads on, a reader would give the other the rest.
        ...(theirs.length === 0 ? levels.map((also) => `${ask} ${brief}${also}`) : []),
        ...forms(""),
        `${ask} ${brief}`,
        `${open}: ${top.name} leads on ${mine.length} of ${measures.length}, ${other.name} on ${theirs.length}.`,
        `${open}.`,
      ],
      BOARD_DESCRIPTION_MAX,
    ),
  };
}

// ── The answers ─────────────────────────────────────────────────────────────

/** Certified units in Nigeria, or with Nigeria in: whichever the comparison's
 *  own totals leave the reader to ask. `totals` are those the page opens on. */
function nigeriaSentence(a: PairSide, b: PairSide, totals: { includeNigeria: boolean; a: number; b: number }): string {
  const said = (where: string, x: number, y: number) => {
    if (x === y) return x === 0 ? "" : ` ${where}, they are level: at least ${fmt(x)} certified units each.`;
    return ` ${where}, ${x > y ? a.name : b.name} leads: at least ${fmt(Math.max(x, y))} certified units to ${some(Math.min(x, y))}.`;
  };
  if (a.outside.total === 0 && b.outside.total === 0) return said("In Nigeria, where all their certifications were awarded", a.nigeria.units, b.nigeria.units);
  if (totals.includeNigeria) return said("With Nigeria included", totals.a, totals.b);
  return said("In Nigeria, counted on its own line", a.nigeria.units, b.nigeria.units);
}

/** "Registers read 2 October 2026, then re-read on each register's publishing
 *  day (latest 16 December 2026); chart peaks last re-read in the board's chart
 *  sweep of 2 October 2026.": the days the figures were read, as the
 *  comparison's own line and the artists' charts pages give them. An edit moves
 *  neither. Not "re-read in full": that sweep left the charts no script may
 *  open for a check by hand (docs/sweeps/charts-sweep-2026-10-02.md). An artist
 *  who joined after it has a day of their own: "chart peaks last re-read in the
 *  board's chart sweep of 2 October 2026 (Rema) and read 23 December 2026
 *  (MOLIY)." */
function readSentence(a: PairSide, b: PairSide): string {
  const registers = a.registersReadOn === b.registersReadOn ? longDay(a.registersReadOn) : `${longDay(a.registersReadOn)} (${a.name}) and ${longDay(b.registersReadOn)} (${b.name})`;
  // The page holds "(latest 16 December 2026)" on one line; inside an answer it breaks where it likes.
  const again = rereadClause([a.registersReadOn, b.registersReadOn]).replace(/\u00a0/g, " ");
  const charts = (x: PairSide) => (x.chartsReadOn ? `read ${longDay(x.chartsReadOn)}` : `last re-read in the board's chart sweep of ${longDay(AFROBEATS_LAST_CHART_SWEEP)}`);
  return ` Registers read ${registers}${again}; chart peaks ${charts(a) === charts(b) ? charts(a) : `${charts(a)} (${a.name}) and ${charts(b)} (${b.name})`}.`;
}

export function biggerAnswer(a: PairSide, b: PairSide, totals: { includeNigeria: boolean; a: number; b: number }): string {
  const measures = measuresOf(a, b);
  const lead = pairLeader(a.name, b.name, measures);
  const { top, other, mine, theirs, level } = sorted(a, b, measures);
  const list = (ms: readonly PairMeasure[]) => listed(ms.map((m) => `${LABELS[m.id][0]} (${m.figures}${m.read ? `, read ${m.read}` : ""})`));
  const board = "measures FaveIQ's Afrobeats Board holds for both";
  const all = measures.length;
  const who = lead
    ? `${top.name} leads ${other.name} on ${lead.leads === lead.of ? every(all) : `${lead.leads} of the ${all}`} ${board}: ${list(mine)}.${theirs.length > 0 ? ` ${other.name} leads on ${list(theirs)}.` : ""}`
    : mine.length === 0
      ? `They are level on ${every(all)} ${board}: ${list(level)}.`
      : `It depends on what you count. Of the ${all} ${board}, ${top.name} leads on ${mine.length}: ${list(mine)}.${theirs.length > 0 ? ` ${other.name} leads on ${theirs.length}: ${list(theirs)}.` : ""}`;
  return `${who}${mine.length > 0 && level.length > 0 ? ` They are level on ${list(level)}.` : ""}${nigeriaSentence(a, b, totals)}${readSentence(a, b)}`;
}

/** Always both totals, outside Nigeria and in it: on many comparisons the
 *  leader changes with Nigeria out. */
export function certsAnswer(a: PairSide, b: PairSide): string {
  const rule = "counting one per title per country at its current level";
  const [top, other] = b.certs > a.certs ? [b, a] : [a, b];
  if (top.certs === 0) return "Neither has one on the Afrobeats Board.";
  const total =
    a.certs === b.certs
      ? `They are level on ${a.certs} each, ${rule}.`
      : other.certs === 0
        ? `${top.name}, with ${top.certs}, ${rule}; ${other.name} has none.`
        : `${top.name}, with ${top.certs} to ${owner(other.name)} ${other.certs}, ${rule}.`;
  if (a.outside.total === 0 && b.outside.total === 0) return `${total} All of them were awarded in Nigeria.`;
  if (a.nigeria.certs === 0 && b.nigeria.certs === 0) return `${total} All of them were awarded outside Nigeria${homeWords([top, other])}.`;
  // One artist ahead in both is named once.
  const [out, home] = [a.outside.total - b.outside.total, a.nigeria.certs - b.nigeria.certs];
  if (out * home > 0 && Math.min(a.outside.total, b.outside.total, a.nigeria.certs, b.nigeria.certs) > 0)
    return `${total} ${outsideNigeriaWords(a, b)}, and in Nigeria ${Math.max(a.nigeria.certs, b.nigeria.certs)} to ${Math.min(a.nigeria.certs, b.nigeria.certs)}.`;
  return `${total} ${outsideNigeriaWords(a, b)}; in Nigeria ${heldWords({ name: a.name, total: a.nigeria.certs }, { name: b.name, total: b.nigeria.certs })}.`;
}

// ── A comparison's page ─────────────────────────────────────────────────────

export type PairWords = {
  title: string;
  description: string;
  /** The same two over the charts left with Billboard's off. */
  withoutBillboard: { title: string; description: string };
  faqs: { q: string; a: BB<string> }[];
  /** The pages the answers' figures come from. */
  faqLinks: { label: string; href: string }[];
};

/** Whether a comparison asks: Burna Boy's don't, which are read on this site. */
export const answersFor = (a: ComparableArtist, b: ComparableArtist) => !isBurna(a) && !isBurna(b);

/** The words of the comparison at /compare/<a>-vs-<b>, its names in the order
 *  of its address, or null where it doesn't ask. */
export function pairWords(a: ComparableArtist, b: ComparableArtist): PairWords | null {
  if (!answersFor(a, b)) return null;
  const { options, a: x, b: y } = compare(a, b, { includeFeatures: true });
  const totals = { includeNigeria: options.includeNigeria, a: x.total, b: y.total };
  const over = (cut: (artist: BoardArtist) => BoardArtist) => {
    const [first, second] = [a, b].map((artist) => pairSideOf(artist, cut(boardArtistBySlug(artist.slug)!)));
    return { ...biggerCopy(first, second, measuresOf(first, second)), bigger: biggerAnswer(first, second, totals), certs: certsAnswer(first, second) };
  };
  const [all, off] = [over((artist) => artist), over(withoutBillboard)];
  return {
    title: all.title,
    description: all.description,
    withoutBillboard: { title: off.title, description: off.description },
    faqs: [
      { q: `Who is bigger, ${a.name} or ${b.name}?`, a: { all: all.bigger, withoutBillboard: off.bigger } },
      { q: `Who has more certifications, ${a.name} or ${b.name}?`, a: { all: all.certs, withoutBillboard: off.certs } },
    ],
    faqLinks: [
      ...[a, b].map(({ slug, name }) => ({ label: `${owner(name)} chart positions`, href: chartsHref(slug) })),
      ...[a, b].filter(({ slug }) => awardedCareer(slug)).map(({ slug, name }) => ({ label: `${owner(name)} awards`, href: careerHref(slug, "awards") })),
    ],
  };
}
