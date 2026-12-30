import { describe, it, expect } from "vitest";
import {
  AFROBEATS_JOINED_SINCE_SWEEP,
  AFROBEATS_LAST_CHART_SWEEP,
  AFROBEATS_LAST_FULL_SWEEP,
  certCount,
  chartNo1s,
  countryCount,
} from "../app/data/afrobeats";
import { TARGETED_REGISTER_READS } from "../app/data/certifications";
import { artistFeed } from "../app/lib/boardFeeds/artist";
import { boardFeed } from "../app/lib/boardFeeds/board";
import { chartsFeed } from "../app/lib/boardFeeds/charts";
import { liveFeed } from "../app/lib/boardFeeds/live";
import { liveCountryInSentence } from "../app/lib/boardFeeds/pageFaqs";
import { boardArtists, liveBoardOf, longDay, peakMeta, type BoardArtist } from "../app/lib/boardFeeds/shared";
import { feedBody } from "../app/lib/boardFeeds/envelope";
import { FEED_SCHEMAS, schemaErrors } from "../app/lib/boardFeeds/schema";
import { onWorldwideChart } from "../app/lib/liveChartMeta";
import { catalogueTitle } from "../app/lib/liveChartTitles";
import { careerFor } from "../app/data/careers";
import { careerTotals } from "../app/lib/careerRecords";
import { listed, owner } from "../app/lib/plural";
import { countryInSentence } from "../app/lib/revenueByCountry";

/**
 * The questions on the Board, on every artist's charts page and on every live
 * page (lib/boardFeeds/pageFaqs), as FaveIQ's feeds send them. An assistant
 * quotes one answer at a time, so each has to be true and complete with nothing
 * around it (23 Dec 2026).
 *
 * Every figure is worked out again here from the rows themselves, so a new
 * certification, chart row or live snapshot moves the answers and these tests
 * together. No figure is typed: the live ones change several times a day. The
 * wordings only some artists need are in tests/boardPageFaqsForms.test.ts, on
 * artists made up for them.
 */

type Twin = { all: string; withoutBillboard: string };
type Row = { title: string; kind: "Albums" | "Singles"; c: string; peak: number };

const both = ["all", "withoutBillboard"] as const;
const board = boardFeed().data;
const boardAnswer = (q: RegExp): Twin => board.faqs.find((f) => q.test(f.q))!.a;
const every = boardArtists.map((a) => [a.name, a] as const);
const charted = boardArtists.filter((a) => a.charts.length > 0).map((a) => [a.name, a] as const);
const chartsOf = new Map(charted.map(([, a]) => [a.slug, chartsFeed(a.slug)!.data]));
const live = boardArtists.flatMap((a) => (liveBoardOf(a.slug) ? [[a.name, a] as const] : []));
const liveOf = new Map(live.map(([, a]) => [a.slug, liveFeed(a.slug)!.data]));

const sum = (xs: readonly number[]) => xs.reduce((n, x) => n + x, 0);
/** "A", "A and B", "A, B and C". */
const listed = (xs: readonly string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs.at(-1)}`);
const owner = (name: string) => `${name}'${name.endsWith("s") ? "" : "s"}`;
const times = (n: number) => (n === 1 ? "once" : n === 2 ? "twice" : `${n} times`);
const some = (n: number, one: string, many: string) => `${n.toLocaleString("en-US")} ${n === 1 ? one : many}`;
const titlesIn = (words: string) => [...words.matchAll(/“([^”]+)”/g)].map(([, t]) => t);

/** The artist without Billboard's rows, counted here and not by the feeds. */
const off = (a: BoardArtist): BoardArtist => ({
  ...a,
  charts: a.charts.map((r) => ({ ...r, entries: r.entries.filter((e) => !/\bBillboard\b/.test(e.body ?? peakMeta(a, e.c).body)) })).filter((r) => r.entries.length > 0),
});
const rowsOf = (a: BoardArtist): Row[] => a.charts.flatMap((r) => r.entries.map((e) => ({ title: r.title, kind: r.kind, c: e.c, peak: e.peak })));
const versions = (a: BoardArtist) => [
  ["all", a],
  ["withoutBillboard", off(a)],
] as const;

const liveTitle = (a: BoardArtist, title: string) => (a.slug === "burna-boy" ? catalogueTitle(title) : title);
/** Words with an artist's titles taken out. A title is somebody else's wording
 *  (Davido's "A Better Time"), and a live one may hold any character at all. */
const ours = (words: string, a?: BoardArtist) =>
  [...(a?.charts ?? []).map((r) => r.title), ...(a ? (liveBoardOf(a.slug)?.releases ?? []).map((r) => liveTitle(a, r.title)) : [])].reduce(
    (w, title) => w.replaceAll(`“${title}”`, "“A title”"),
    words,
  );

/** Every question and answer on these pages, with the page it is on and its own
 *  words, titles aside. */
const said: { page: string; q: string; a: string; own: string }[] = [
  ...board.faqs.flatMap((f) => both.map((v) => ({ page: `the Board, ${v}`, q: f.q, a: f.a[v], own: ours(f.a[v]) }))),
  ...charted.flatMap(([name, a]) => chartsOf.get(a.slug)!.faqs.flatMap((f) => both.map((v) => ({ page: `${name}'s charts, ${v}`, q: f.q, a: f.a[v], own: ours(f.a[v], a) })))),
  ...live.flatMap(([name, a]) => liveOf.get(a.slug)!.faqs.map((f) => ({ page: `${name}, live`, ...f, own: ours(f.a, a) }))),
].filter((f) => f.a !== "");

describe("the answers stand alone", () => {
  it("covers the Board, every charts page and every live page", () => {
    expect(board.faqs).toHaveLength(4);
    expect(charted.length).toBeGreaterThan(15);
    expect(live.length).toBeGreaterThan(15);
    for (const [name, a] of charted) expect(chartsOf.get(a.slug)!.faqs.length, name).toBeGreaterThan(0);
    for (const [name, a] of live) expect(liveOf.get(a.slug)!.faqs.length > 0, name).toBe(liveBoardOf(a.slug)!.placements > 0);
  });

  it("no answer points at the page around it, or uses a word these pages don't use of an artist", () => {
    for (const { page, q, own } of said) {
      const at = `${page}: ${q}`;
      expect(q, at).toMatch(/\?$/);
      expect(own, at).toMatch(/\.$/);
      expect(`${q} ${own}`, at).not.toMatch(/\bthis (?:page|list|site|board)\b|\bhere\b|\bright now\b|\bcurrently\b|\bour\b/i);
      // The Board's artists are Afrobeats artists, never "African" ones; the Central African Republic is a country.
      expect(`${q} ${own}`, at).not.toMatch(/\b(?:better|richer|winner|unofficial|fan-made|African(?! Republic)|live board)\b|burnaboystats/i);
      expect(own, at).not.toMatch(/undefined|null|NaN|\s{2}|\u00a0|,,|\(\)|\.\.|"/);
      expect(own, at).not.toMatch(/\b1 (?:songs|albums|countries|placements|times|releases)\b/);
      expect(own.replaceAll("“A title”", ""), at).not.toMatch(/[“”]/);
      // A name that ends in s takes the apostrophe alone: "Tems'".
      expect(`${q} ${own}`, at).not.toMatch(/s['’]s\b/);
    }
  });

  it("an artist's answers name the artist, and so do the questions", () => {
    for (const [name, a] of charted) for (const f of chartsOf.get(a.slug)!.faqs) expect(`${f.q} ${f.a.all}`.split(name).length, f.q).toBeGreaterThan(2);
    for (const [name, a] of live) for (const f of liveOf.get(a.slug)!.faqs) expect(`${f.q} ${f.a}`.split(name).length, f.q).toBeGreaterThan(2);
  });

  it("FaveIQ is named once on the Board, in its first answer, and on no charts or live page", () => {
    for (const v of both) expect(board.faqs.map((f) => (f.a[v].match(/FaveIQ/g) ?? []).length)).toEqual([1, 0, 0, 0]);
    expect(said.filter((f) => !f.page.startsWith("the Board")).filter((f) => /FaveIQ/.test(`${f.q} ${f.a}`))).toEqual([]);
  });

  it("no question is asked twice across an artist's pages", () => {
    const asked = [...charted.flatMap(([, a]) => chartsOf.get(a.slug)!.faqs), ...live.flatMap(([, a]) => liveOf.get(a.slug)!.faqs), ...boardArtists.flatMap((a) => artistFeed(a.slug)!.data.faqs), ...board.faqs].map((f) => f.q);
    expect(asked.filter((q, i) => asked.indexOf(q) !== i)).toEqual([]);
  });

  it("the feeds' schema wants the questions: a body without them, or with the wrong shape, is refused", () => {
    const [, a] = live[0];
    for (const [endpoint, data] of [
      ["board", board],
      ["artist-charts", chartsOf.get(a.slug)!],
      ["artist-live", liveOf.get(a.slug)!],
    ] as const) {
      const errors = (d: object) => schemaErrors(FEED_SCHEMAS[endpoint], JSON.parse(JSON.stringify(feedBody(endpoint, "2026-12-23", d))));
      expect(errors(data), endpoint).toEqual([]);
      expect(errors({ ...data, faqs: [] }), endpoint).toEqual([]);
      expect(errors({ ...data, faqs: undefined }), endpoint).toEqual(['$.data: missing "faqs"']);
      expect(errors({ ...data, faqs: [{ q: "What?" }] }), endpoint).toEqual(['$.data.faqs[0]: missing "a"']);
      // The live answers come once, the others in two versions.
      expect(errors({ ...data, faqs: [{ q: "What?", a: endpoint === "artist-live" ? { all: "It.", withoutBillboard: "It." } : "It." }] }), endpoint).toHaveLength(1);
    }
  });
});

describe("the Board's answers", () => {
  const counted = boardArtists.filter((a) => a.swept);
  /** Each artist's figure, from their own certifications and chart rows. */
  const figures = (value: (a: BoardArtist) => number) => counted.map((a) => ({ name: a.name, n: value(a) })).sort((x, y) => y.n - x.n);
  const of = ` of the ${counted.length} artists on `;

  /** "Next are Wizkid (164), Seyi Vibez (102)…" */
  const nextIn = (words: string) =>
    [...(/ Next (?:is|are) (.+?\))\. /.exec(words)?.[1] ?? "").matchAll(/(?:^|, | and )(.+?) \((\d+)\)/g)].map(([, name, n]) => ({ name, n: Number(n) }));

  /** Who leads, and who is named next, against the figures counted here. */
  const checkStandings = (words: string, ranked: { name: string; n: number }[]) => {
    const top = ranked.filter((r) => r.n === ranked[0].n);
    const lead = words.split(of)[0];
    for (const { name } of ranked) expect(lead.includes(name), `${name} at the head of: ${words}`).toBe(top.some((r) => r.name === name));
    expect(words).toContain(of);
    const next = nextIn(words);
    const rest = ranked.slice(top.length).filter((r) => r.n > 0);
    expect(next.length).toBeGreaterThan(0);
    for (const r of next) expect(rest).toContainEqual(r);
    // In order, nobody left out who has as many as the last one named.
    expect(next.map((r) => r.n)).toEqual([...next.map((r) => r.n)].sort((x, y) => y - x));
    expect(rest.filter((r) => r.n >= next.at(-1)!.n)).toHaveLength(next.length);
  };

  it("the most awarded: everyone's awards and honours, counted from their Career rows, the leader's split after the total, and the deals and the nominations left out (Paul, 30 Dec 2026)", () => {
    // A result marked won, and a row of honours, each once. Deals are a list of their own, and a nomination isn't a win.
    const tallyOf = (a: BoardArtist) => {
      const c = careerFor(a.slug);
      return { won: c ? c.awards.flatMap((x) => x.results).filter((r) => r.won).length : 0, honours: c?.honours?.length ?? 0, deals: c?.deals?.length ?? 0 };
    };
    const tallies = new Map(counted.map((a) => [a.name, tallyOf(a)]));
    const ranked = figures((a) => tallyOf(a).won + tallyOf(a).honours);
    const { all, withoutBillboard } = boardAnswer(/^Who is the most awarded Afrobeats artist\?$/);
    expect(withoutBillboard).toBe(all);
    checkStandings(all, ranked);
    const top = ranked.filter((r) => r.n === ranked[0].n);
    const split = (name: string) => {
      const { won, honours } = tallies.get(name)!;
      return `${won > 0 ? some(won, "win", "wins") : "no wins"} and ${honours > 0 ? some(honours, "honour", "honours") : "no honours"}`;
    };
    const total = some(top[0].n, "award or honour", "awards and honours");
    expect(all.split(of)[0]).toBe(top.length === 1 ? `${top[0].name}, with ${total} (${split(top[0].name)}),` : `${listed(top.map((r) => `${r.name} (${split(r.name)})`))}, with ${total} each,`);
    expect(all).toContain(" artists on the Afrobeats Board. ");
    expect(all).toMatch(/ Every award an artist has won and every honour they have been given counts once, as their Career page lists them; nominations and brand deals are left out\.$/);
    // The wins are the Career page's own count, and the deals were there to leave out: counted in, they move the figures.
    for (const r of top) expect(tallies.get(r.name)!.won).toBe(careerTotals(careerFor(counted.find((a) => a.name === r.name)!.slug)!).awardsWon);
    expect(counted.some((a) => tallyOf(a).deals > 0 && tallyOf(a).won + tallyOf(a).honours > 0)).toBe(true);
  });

  it("the most certified artist: everyone's count, out of the artists on the Board and nobody else", () => {
    const { all, withoutBillboard } = boardAnswer(/^Who is the most certified Afrobeats artist\?$/);
    expect(withoutBillboard).toBe(all);
    checkStandings(all, figures(certCount));
    const leader = boardArtists.find((a) => a.name === figures(certCount)[0].name)!;
    if (figures(certCount).filter((r) => r.n === certCount(leader)).length === 1)
      expect(all).toContain(`${leader.name}, with ${certCount(leader)} certifications across ${countryCount(leader)} countries, of the `);
    expect(all).toContain(" artists on FaveIQ's Afrobeats Board. ");
    expect(all).toContain(" Each title counts once per country at its current level.");
  });

  it("the artist certified in the most countries", () => {
    const { all, withoutBillboard } = boardAnswer(/^Which Afrobeats artist is certified in the most countries\?$/);
    expect(withoutBillboard).toBe(all);
    checkStandings(all, figures(countryCount));
    expect(all).toContain(` certified in ${figures(countryCount)[0].n} countries, of the `);
  });

  it("both say when the registers were read: the last full sweep, and the newest day one was read again", () => {
    const newest = TARGETED_REGISTER_READS.map((r) => r.on).sort().at(-1)!;
    const when = ` Registers read ${longDay(AFROBEATS_LAST_FULL_SWEEP)}, then re-read on each register's publishing day${newest > AFROBEATS_LAST_FULL_SWEEP ? ` (latest ${longDay(newest)})` : ""}.`;
    for (const q of [/most certified/, /most countries/]) expect(boardAnswer(q).all.endsWith(when), boardAnswer(q).all).toBe(true);
  });

  it("the most No. 1s, with Billboard's rows and without them", () => {
    const { all, withoutBillboard } = boardAnswer(/^Which Afrobeats artist has the most No\. 1s\?$/);
    checkStandings(all, figures(chartNo1s));
    checkStandings(withoutBillboard, figures((a) => chartNo1s(off(a))));
    for (const words of [all, withoutBillboard]) {
      expect(words).not.toMatch(/Billboard/);
      expect(words).toMatch(/ on official charts, of the .* A No\. 1 counts each time a release tops an official chart, so one song can count more than once\.$/);
    }
    expect(all).toContain(`, with ${figures(chartNo1s)[0].n} No. 1s`);
    expect(withoutBillboard).toContain(`, with ${figures((a) => chartNo1s(off(a)))[0].n} No. 1s`);
  });

  it("they agree with the figures the Board prints beside each name, and with how many artists it says it has", () => {
    expect(board.count).toBe(counted.length);
    for (const v of both)
      for (const [q, printed] of [
        [/most certified/, (r: (typeof board.rows)[number]) => r.certs],
        [/most countries/, (r: (typeof board.rows)[number]) => r.countries],
        [/most No\. 1s/, (r: (typeof board.rows)[number]) => r.no1s[v]],
      ] as const)
        for (const { name, n } of nextIn(boardAnswer(q)[v])) expect(printed(board.rows.find((r) => r.artist.name === name)!), `${name}, ${q}, ${v}`).toBe(n);
  });
});

describe("the charts pages' answers", () => {
  const answer = (a: BoardArtist, q: RegExp) => chartsOf.get(a.slug)!.faqs.find((f) => q.test(f.q))?.a;

  it.each(charted)("%s: the highest position, how often, where and by which releases", (name, a) => {
    for (const [v, x] of versions(a)) {
      const words = answer(a, /highest chart position\?$/)![v];
      const rows = rowsOf(x);
      if (rows.length === 0) {
        expect(words, v).toBe("");
        continue;
      }
      const best = Math.min(...rows.map((r) => r.peak));
      const at = rows.filter((r) => r.peak === best);
      const [, position, reached] = /^.+? highest official chart position is No\. (\d+), reached (.+?)\. (?=The release that did it is|\d+ releases have done it)/.exec(words)!;
      expect(words.startsWith(`${owner(name)} highest official chart position is No. ${best}, `), words).toBe(true);
      expect(Number(position)).toBe(best);

      // Countries and Billboard's two world charts are counted apart.
      const national = at.filter((r) => !["GLB", "GLBX"].includes(r.c));
      const world = at.filter((r) => ["GLB", "GLBX"].includes(r.c));
      const [abroad, onWorld] = reached.includes(" national chart") ? /^(.+?)(?:, and ((?:once|twice|\d+ times) on .*Billboard.*))?$/.exec(reached)!.slice(1) : ["", reached];
      expect(Boolean(abroad), reached).toBe(national.length > 0);
      expect(Boolean(onWorld), reached).toBe(world.length > 0);
      if (national.length > 0) {
        expect(reached.startsWith(`${times(national.length)} on ${national.length === 1 ? "a national chart" : "national charts"}`), reached).toBe(true);
        const lands = new Map<string, number>();
        for (const r of national) lands.set(countryInSentence(peakMeta(a, r.c).name), (lands.get(countryInSentence(peakMeta(a, r.c).name)) ?? 0) + 1);
        const more = Number(/ (\d+) more countries/.exec(abroad)?.[1] ?? 0);
        const named = [...lands].filter(([land]) => new RegExp(`(?:in|,|and) ${land.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?: \\(|,| and |$)`).test(abroad));
        expect(named.length + more, abroad).toBe(lands.size);
        if (lands.size > 1) for (const [land, n] of named) expect(abroad.includes(`${land} (${n})`), `${land} in: ${abroad}`).toBe(n > 1);
        // Whoever isn't named has no more than whoever is.
        const least = Math.min(...named.map(([, n]) => n));
        for (const [land, n] of lands) if (!named.some(([l]) => l === land)) expect(n, land).toBeLessThanOrEqual(least);
      }
      const [glb, glbx] = ["GLB", "GLBX"].map((c) => world.filter((r) => r.c === c).length);
      if (world.length > 0)
        expect(onWorld).toBe(
          glb === glbx
            ? `${times(glb)} on each of Billboard's global charts`
            : listed([...(glb ? [`${times(glb)} on Billboard's Global 200`] : []), ...(glbx ? [`${times(glbx)} on ${glb ? "its" : "Billboard's"} Global 200 Excl. US`] : [])]),
        );

      // The releases that did it, and the ones on the most charts.
      const did = x.charts.filter((r) => r.entries.some((e) => e.peak === best));
      const sentence = did.length === 1 ? / The release that did it is ([^.]*?“.+?”.*?)\. /.exec(words)![1] : new RegExp(` ${did.length} releases have done it(?:, among them |: )(.+?”(?: \\(the (?:album|song)\\))?)\\. `).exec(words)![1];
      const names = titlesIn(sentence);
      expect(names).toHaveLength(Math.min(3, did.length));
      for (const t of names) expect(did.map((r) => r.title)).toContain(t);
      const most = Math.max(...x.charts.map((r) => r.entries.length));
      const widest = x.charts.filter((r) => r.entries.length === most).map((r) => r.title);
      const told = / on the most official charts (?:is|are) (.+?), on (\d+)/.exec(words);
      if (words.includes("which is also the one on the most official charts")) {
        expect(widest).toEqual(did.map((r) => r.title));
        expect(words).toContain(`, which is also the one on the most official charts (${most}).`);
      } else if (most > 1 && widest.length <= 3) {
        expect(titlesIn(told![1])).toEqual(widest);
        expect(Number(told![2])).toBe(most);
      } else expect(told).toBeNull();
      if (v === "withoutBillboard") expect(words).not.toMatch(/Billboard|Global 200/);
    }
  });

  it.each(charted)("%s: Billboard's history lists every song on the Hot 100 and every album on the Billboard 200, and isn't there with Billboard off", (name, a) => {
    const rows = rowsOf(a).filter((r) => r.c === "US");
    const twin = answer(a, /Billboard chart history\?$/);
    expect(twin !== undefined).toBe(rows.length > 0);
    if (!twin) return;
    expect(twin.withoutBillboard).toBe("");
    const words = twin.all;
    expect(words.startsWith(`${name} has had `), words).toBe(true);
    const numbers = rows.length + ["GLB", "GLBX"].filter((c) => rowsOf(a).some((r) => r.c === c)).length;
    expect(words).toMatch(/, by the Afrobeats Board's count\. The /);
    expect(words.endsWith(numbers === 1 ? "). That is the highest position it reached." : ". Each number is the highest position reached."), words).toBe(true);
    for (const [kind, chart, one, many] of [
      ["Singles", "Billboard Hot 100", "song", "songs"],
      ["Albums", "Billboard 200", "album", "albums"],
    ] as const) {
      const held = rows.filter((r) => r.kind === kind);
      if (held.length === 0) {
        expect(words).not.toContain(`on the ${chart}`);
        continue;
      }
      expect(words).toContain(`${some(held.length, one, many)} on the ${chart}`);
      const list = new RegExp(` The ${held.length === 1 ? `${one} is` : `${many} are`} (.+?\\)(?: and \\d+ more)?)\\.`).exec(words)![1];
      const told = [...list.matchAll(/“([^”]+)” \(No\. (\d+)\)/g)].map(([, title, peak]) => ({ title, peak: Number(peak) }));
      const more = Number(/ and (\d+) more$/.exec(list)?.[1] ?? 0);
      expect(told.length + more).toBe(held.length);
      for (const t of told) expect(held.some((r) => r.title === t.title && r.peak === t.peak), `${t.title}, ${t.peak}`).toBe(true);
      expect(told.map((t) => t.peak)).toEqual([...held.map((r) => r.peak)].sort((p, q) => p - q).slice(0, told.length));
    }
    // Billboard's two world charts: the highest on each.
    for (const [code, chart] of [
      ["GLB", /Global 200(?! Excl)/],
      ["GLBX", /Global 200 Excl\. US/],
    ] as const) {
      const on = rowsOf(a).filter((r) => r.c === code);
      expect(chart.test(words), code).toBe(on.length > 0);
      if (on.length === 0) continue;
      const peak = Math.min(...on.map((r) => r.peak));
      const world = words.slice(words.search(/ On Billboard's (?:global charts|Global 200)/));
      for (const r of on.filter((o) => o.peak === peak)) expect(world, r.title).toContain(`“${r.title}”`);
      expect(world).toContain(`No. ${peak}`);
    }
  });

  it("the Billboard question is asked of some artists and not of others", () => {
    const asked = charted.filter(([, a]) => answer(a, /Billboard/)).length;
    expect(asked).toBeGreaterThan(0);
    expect(asked).toBeLessThan(charted.length);
  });

  it.each(charted)("%s: the day the charts were last re-read is the board's own chart sweep, or the day the artist joined after it, on the page and in the answer", (_, a) => {
    // One sweep read every artist's rows. Burna Boy's page gave 11 November,
    // the day two rows of his were read again, as the day of that sweep.
    const { chartSweep, chartsReadOn, sourceNote } = chartsOf.get(a.slug)!;
    expect(chartSweep).toEqual({ iso: AFROBEATS_LAST_CHART_SWEEP, long: longDay(AFROBEATS_LAST_CHART_SWEEP) });
    // The five of 23 Dec 2026 joined after that sweep: it never read their rows.
    const joined = AFROBEATS_JOINED_SINCE_SWEEP[a.slug];
    expect(chartsReadOn).toEqual(joined ? { iso: joined, long: longDay(joined) } : undefined);
    for (const v of both) {
      expect(sourceNote[v].endsWith(joined ? ` publishes no other. Read on ${longDay(joined)}.` : ` Last re-read in the board's chart sweep of ${chartSweep.long}.`), sourceNote[v]).toBe(true);
      const words = answer(a, /highest chart position\?$/)![v];
      const closing = joined ? ` ${owner(a.name)} charts were read on ${longDay(joined)}.` : ` The Afrobeats Board's charts were last re-read in its chart sweep of ${chartSweep.long}.`;
      if (words) expect(words.endsWith(closing), words).toBe(true);
    }
  });
});

describe("the live pages' answers", () => {
  const answer = (a: BoardArtist, q: RegExp) => liveOf.get(a.slug)!.faqs.find((f) => q.test(f.q))?.a;
  /** Spotify's songs and its albums are one service. */
  const service = (platform: string) => platform.replace(/ Albums$/, "");
  const placementsIn = (a: BoardArtist) =>
    liveBoardOf(a.slug)!.releases.flatMap((r) =>
      r.platforms.flatMap((p) => p.entries.map((e) => ({ title: liveTitle(a, r.title), kind: r.kind, service: service(p.platform), ...e }))),
    );

  it.each(live)("%s: the snapshot's own day, every placement, and where the most were", (name, a) => {
    const all = placementsIn(a);
    const words = answer(a, /^How many live chart placements does .+ have\?$/);
    if (all.length === 0) {
      expect(liveOf.get(a.slug)!.faqs).toEqual([]);
      return;
    }
    const day = longDay(liveBoardOf(a.slug)!.updated);
    expect(liveOf.get(a.slug)!.updated.long).toBe(day);
    expect(words!.startsWith(`On ${day} ${name} had ${some(all.length, "placement", "placements")} on `), words).toBe(true);
    if (all.length === 1) return; // One placement has its own sentence, held in the forms' tests.

    // The services write Britain both "UK" and "GB".
    const countries = new Set(all.filter((p) => !onWorldwideChart([p])).map((p) => (p.country === "UK" ? "GB" : p.country))).size;
    const worldwide = onWorldwideChart(all);
    expect(words).toContain(` on platform charts ${listed([...(countries ? [`in ${some(countries, "country", "countries")}`] : []), ...(worldwide ? ["worldwide"] : [])])}, from `);
    const [songs, albums] = (["song", "album"] as const).map((kind) => liveBoardOf(a.slug)!.releases.filter((r) => r.kind === kind).length);
    expect(words).toContain(`, from ${songs > 1 && albums > 1 ? `${songs + albums} songs and albums` : listed([...(songs ? [some(songs, "song", "songs")] : []), ...(albums ? [some(albums, "album", "albums")] : [])])}. `);
    const ones = all.filter((p) => p.position === 1).length;
    const two = all.length === 2;
    expect(words).toContain(`. ${ones === 0 ? (two ? "Neither was" : "None was") : ones === 1 ? "One was" : two ? "Both were" : `${ones.toLocaleString("en-US")} were`} at No. 1. `);

    const by = new Map<string, number>();
    for (const p of all) by.set(p.service, (by.get(p.service) ?? 0) + 1);
    if (by.size === 1) expect(words).toContain(` ${two ? "Both" : "All"} were on ${[...by.keys()][0]}. `);
    else {
      const told = [...by].filter(([s]) => words!.includes(` ${s} (`));
      expect(told.length).toBeGreaterThan(0);
      for (const [s, n] of told) expect(words).toContain(` ${s} (${n.toLocaleString("en-US")})`);
      // No service left out had as many as one that is named.
      const least = Math.min(...told.map(([, n]) => n));
      expect([...by].filter(([s, n]) => n >= least && !told.some(([t]) => t === s))).toEqual([]);
      expect(words).toContain(by.size === 2 ? " They were on " : " The most were on ");
    }
    expect(words!.endsWith(` These are the services' own ${listed([...(countries ? ["country"] : []), ...(worldwide ? ["worldwide"] : [])])} charts, not official national charts.`), words).toBe(true);
  });

  it.each(live)("%s: the biggest song, or the songs level with it, and the best place it held", (name, a) => {
    const songs = placementsIn(a).filter((p) => p.kind === "song");
    const reach = new Map<string, number>();
    for (const p of songs) reach.set(p.title, (reach.get(p.title) ?? 0) + 1);
    const most = Math.max(0, ...reach.values());
    const level = [...reach].filter(([, n]) => n === most).map(([t]) => t);
    const words = answer(a, /biggest song on the live charts\?$/);
    expect(words !== undefined).toBe(most > 1 && level.length <= 3);
    if (!words) return;
    const day = longDay(liveBoardOf(a.slug)!.updated);
    const charts = `${most.toLocaleString("en-US")} platform charts on ${day}`;
    const rest = level.length > 1 ? `, which were each on ${charts}, more than any other ${name} song.` : `, which was on ${charts}, `;
    expect(words).toContain(rest);
    const head = words.split(rest)[0];
    for (const t of level) expect(head).toContain(`“${t}”`);
    expect(head).toHaveLength(listed(level.map((t) => `“${t}”`)).length);
    if (level.length > 1) return;
    const its = songs.filter((p) => p.title === level[0]);
    const best = Math.min(...its.map((p) => p.position));
    const at = its.filter((p) => p.position === best);
    const [, position, where] = / Its best position was No\. (\d+), (.+)\.$/.exec(words)!;
    expect(Number(position)).toBe(best);
    // Two charts say what they share once: the country, or the service.
    const place = (p: (typeof at)[number]) => (onWorldwideChart([p]) ? "worldwide" : `in ${liveCountryInSentence(p.name)}`);
    const [p, r] = at;
    if (at.length > 2) expect(where).toBe(`on ${at.length} of them`);
    else if (!r) expect(where).toBe(`on ${p.service} ${place(p)}`);
    else if (place(p) === place(r)) expect(where).toBe(`on ${p.service} and ${r.service} ${place(p)}`);
    else if (p.service === r.service && !onWorldwideChart(at)) expect(where).toBe(`on ${p.service} ${place(p)} and ${place(r).replace(/^in /, "")}`);
    else expect(where).toBe(`on ${p.service} ${place(p)} and on ${r.service} ${place(r)}`);
  });

  it("the figures' day stays the snapshot's in the page's data", () => {
    for (const [name, a] of live) expect(liveOf.get(a.slug)!.seo.dataset!.dateModified, name).toBe(liveBoardOf(a.slug)!.updated);
  });
});

it("an artist's page still asks its own questions, and none of these", () => {
  for (const [name, a] of every) for (const f of artistFeed(a.slug)!.data.faqs) expect(f.q, name).not.toMatch(/highest chart position|Billboard chart history|live chart/);
});
