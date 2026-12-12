import { statBoxes, HIGHLIGHT, rankOf, isJointRank, asOfLabel, type BoardScope, type LeaderboardBox } from "../data/africasBiggest";
import { afrobeatsArtists } from "../data/afrobeats";
import { methodParts, type P2Spec } from "./provenance";
import { othersLead } from "./africaBoardFilter";
import { siteHref } from "./faveiqMove";

/**
 * Every board in app/data/africasBiggest.ts, shaped for mobile screen 16.
 *
 * From designs/mobile/Burna Boy Stats - Mobile Deep Pages.dc.html → `africa()`.
 * Two things there are worth stating, because both are decisions rather than
 * formatting:
 *
 *  - A **year board becomes one row per year**, naming that year's winner, with
 *    "1st" as the value and an em dash where the year isn't over. It is not a
 *    ranking of artists, so it never counts toward "he leads" — the desktop's
 *    `heLeads` is list-only — and it carries its own badge instead.
 *  - The **badge** states his standing on each board at a glance: LEADS when he
 *    tops it, otherwise his position, so a reader can scan every board
 *    without reading every list.
 *
 * Everything is derived from app/data/africasBiggest.ts.
 */

export interface BoardRow {
  rank: string;
  name: string;
  sub: string;
  value: string;
  /** His row — gold wherever it falls, which is the point of the page. */
  his: boolean;
  /** The artist's own page on the site, when there is one (artistPageHref). */
  href?: string;
  /** Printed beside the name, where the board carries it (the 500M board). */
  flag?: string;
}

/** One year of a year board, in full.
 *
 *  The phone collapsed each year to its winner — five rows, five names, and
 *  the ranking behind each one nowhere on the screen. The desktop's own
 *  version of this card has never done that: its "year" layout draws the
 *  ranked five for every year, with each one's figure. This carries the same
 *  detail to the phone (Paul, 23 Sep 2026: "this just shows summary but i want
 *  it to show the full details"). */
export interface BoardYear {
  label: string;
  inProgress: boolean;
  /** The day the running year's figures were read, already in the site's
   *  words ("22 September 2026") — printed, never implied. */
  asOf?: string;
  note?: string;
  /** He tops this year — a win on a closed year, a lead on the running one. */
  his: boolean;
  entries: { rank: string; name: string; flag: string; value?: string; his: boolean; href?: string }[];
}

export interface Board {
  id: string;
  title: string;
  meta: string;
  /** Who the board ranks, the tag above its title (J1-8, fix 22). */
  scope: BoardScope;
  /** The board's P2 (J1-9): its sources, and its own source text behind
   *  "Method ▾", split into sentences and never reworded. */
  p2: P2Spec;
  note?: string;
  rows: BoardRow[];
  /** Set on a year board only: every year's full ranking, newest first. */
  years?: BoardYear[];
  badge: string;
  /** LEADS reads as a win and takes the filled gold pill; a position doesn't. */
  leads: boolean;
  /** The 500M board's tier heads, stated order and Next to cross (J5-3),
   *  copied from its box so the phone prints what the desktop prints. */
  groups?: LeaderboardBox["groups"];
  order?: string;
  next?: LeaderboardBox["next"];
}

/**
 * Country flags aren't carried on the year boards, so they're borrowed from the
 * ranked boards, where every artist's `sub` already opens with one.
 *
 * That leaves a gap for an artist who wins a year without placing on any
 * ranked board: Ayra Starr is third in 2024 and appears on no list here, so
 * her row was the only one on the phone's year panels with no flag beside it
 * (Paul, 23 Sep 2026). The Afrobeats Board's own roster knows every board
 * artist's country, so it fills the gap — second, never first, so the flags
 * this page already shows are unchanged.
 */
function flagIndex(): Map<string, string> {
  const flags = new Map<string, string>();
  for (const box of statBoxes) {
    for (const e of box.entries ?? []) {
      // The 500M board carries its flag beside the name; the others open
      // their detail line on it.
      const flag = e.flag ?? /^(\p{RI}\p{RI})/u.exec(e.sub ?? "")?.[1];
      if (flag && !flags.has(e.name)) flags.set(e.name, flag);
    }
  }
  for (const a of afrobeatsArtists) if (a.flag && !flags.has(a.name)) flags.set(a.name, a.flag);
  return flags;
}

/** The board's P2, as the desktop StatBox builds it from the same box. */
const p2Of = (box: LeaderboardBox): P2Spec => ({ sources: box.sources, method: { parts: methodParts(box.source) } });

function yearBoard(box: LeaderboardBox, flags: Map<string, string>): Board {
  const years = box.rows ?? [];
  const rows: BoardRow[] = years.map((r, i) => {
    const winner = r.entries[0];
    // The leading GROUP, not just the top row: the data marks a row `tie: true`
    // when it sits within the count's resolution of the row above, and the
    // desktop reads that as "joint first". The phone used to name entries[0]
    // alone — Tems, on a 2026 row the same file calls a three-way tie — so it
    // called a lead the data had refused to call.
    const group = winner ? [winner] : [];
    for (const e of r.entries.slice(1)) {
      if (!e.tie) break;
      group.push(e);
    }
    const joint = group.length > 1;
    const names = group.map((e) => e.name);
    const name = joint
      ? `${names.slice(0, -1).join(", ")} & ${names[names.length - 1]}`
      : (winner?.name ?? "—");
    // One flag per country, not per name: three Nigerians share one 🇳🇬.
    const flag = [...new Set(names.map((n) => flags.get(n) ?? "").filter(Boolean))].join("");
    const streams = winner?.value ? ` · ${winner.value} streams` : "";
    return {
      rank: String(i + 1).padStart(2, "0"),
      name,
      sub: `${flag} ${r.label ?? ""}${
        r.inProgress ? `${winner?.value ? ` · ${winner.value} so far` : ""} · in progress` : streams
      }${joint ? " · joint" : ""}`.trim(),
      // A running year has a leader, not a winner: "Leads" while it runs,
      // "1st" once it is closed. (This was an em dash until 17 Sep 2026, when
      // the phone showed "01 Burna Boy … —" the day the count put him on
      // top; Paul asked for the lead to be called.)
      value: r.inProgress ? "Leads" : "1st",
      his: winner?.name === HIGHLIGHT,
    };
  });
  // Years WON — the badge counts closed years only; a lead in the running
  // year is gold on its row but not a year in the bag.
  // The denominator is closed years too: "3 of 5 yrs" set three closed wins
  // against five years, one of them still running (24 Sep 2026).
  const closed = years.filter((r) => !r.inProgress);
  const won = closed.filter((r) => r.entries[0]?.name === HIGHLIGHT).length;
  // The same years, uncollapsed. `rows` stays: it is the summary the year
  // pills still carry, and two tests read it.
  const detail: BoardYear[] = years.map((r) => ({
    label: r.label ?? "",
    inProgress: Boolean(r.inProgress),
    asOf: r.asOf ? asOfLabel(r.asOf) : undefined,
    note: r.note,
    his: r.entries[0]?.name === HIGHLIGHT,
    entries: r.entries.map((e, i) => ({
      rank: String(i + 1).padStart(2, "0"),
      name: e.name,
      flag: flags.get(e.name) ?? "",
      value: e.value,
      his: e.name === HIGHLIGHT,
      ...(artistPageHref(e.name) ? { href: artistPageHref(e.name) } : {}),
    })),
  }));

  return {
    id: box.id,
    title: box.title,
    meta: box.meta,
    scope: box.scope,
    p2: p2Of(box),
    note: box.note,
    rows,
    years: detail,
    badge: `${won} of ${closed.length} yrs`,
    leads: false,
  };
}

function listBoard(box: LeaderboardBox): Board {
  const entries = box.entries ?? [];
  const pos = entries.findIndex((e) => e.name === HIGHLIGHT);
  const leads = pos === 0;
  return {
    id: box.id,
    title: box.title,
    meta: box.meta,
    scope: box.scope,
    p2: p2Of(box),
    note: box.note,
    rows: entries.map((e, i) => ({
      // "=2" on every tied row of a board that marks joint ranks (fix 100),
      // unpadded; a lone rank keeps its "01".
      rank: box.jointMarks && isJointRank(entries, i) ? `=${rankOf(entries, i)}` : String(rankOf(entries, i)).padStart(2, "0"),
      name: e.name,
      sub: e.sub ?? "",
      value: e.value ?? "",
      his: e.name === HIGHLIGHT,
      ...((e.href ?? artistPageHref(e.name)) ? { href: e.href ?? artistPageHref(e.name) } : {}),
      ...(e.flag ? { flag: e.flag } : {}),
    })),
    badge: leads ? "Leads" : pos < 0 ? "—" : `No. ${rankOf(entries, pos)}`,
    leads,
    ...(box.groups ? { groups: box.groups } : {}),
    ...(box.order ? { order: box.order } : {}),
    ...(box.next ? { next: box.next } : {}),
  };
}

/**
 * An artist's own page on the site, for a name on any board: a board artist's
 * is /afrobeats/<slug>, and Burna Boy's is the home page, the site's page
 * about him. Any other name stays plain text.
 *
 * Only the 500M board linked its names (its data carried the href), so the
 * same artists were plain text on the other 19 boards (design review R-12,
 * 8 Oct 2026). Both layouts read this, the desktop StatBox and this file's
 * phone boards, so a name links on every board or on none.
 */
export function artistPageHref(name: string): string | undefined {
  if (name === HIGHLIGHT) return "/";
  const artist = afrobeatsArtists.find((a) => a.name === name);
  // The board pages moved to FaveIQ on launch day (S2, app/lib/faveiqMove.ts).
  return artist ? siteHref(`/afrobeats/${artist.slug}`) : undefined;
}

export const africaBoards: Board[] = statBoxes.map((box) => {
  const flags = flagIndex();
  return box.layout === "year" ? yearBoard(box, flags) : listBoard(box);
});

/** Boards he tops. Year boards are excluded by design — see the note above. */
export const boardsHeLeads = africaBoards.filter((b) => b.leads).length;

/**
 * Boards another artist tops. Not simply `total - leads`: a year board has no
 * single leader, so it belongs to neither side — which is exactly why the
 * design's footer sentence names all three groups.
 */
export const boardsOthersLead = africaBoards.filter(othersLead).length;

/** His position on the worldwide YouTube-audience board, e.g. "7th". */
export const youtubeWorldRank = (() => {
  const board = africaBoards.find((b) => b.id === "youtube-audience-world");
  const i = board?.rows.findIndex((r) => r.his) ?? -1;
  if (i < 0) return "—";
  const n = i + 1;
  const suffix = n % 10 === 1 && n % 100 !== 11 ? "st"
    : n % 10 === 2 && n % 100 !== 12 ? "nd"
      : n % 10 === 3 && n % 100 !== 13 ? "rd"
        : "th";
  return `${n}${suffix}`;
})();
