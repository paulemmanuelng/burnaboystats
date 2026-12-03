import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), prefetch: vi.fn(), replace: vi.fn(), back: vi.fn() }),
  usePathname: () => "/methodology",
  useSearchParams: () => new URLSearchParams(),
}));
vi.mock("next/link", () => ({
  default: ({ href, children, ...rest }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

import MethodologyPage from "../app/methodology/page";
import { GET } from "../app/api/v1/methodology/route";
import { FEED_SCHEMAS, schemaErrors } from "../app/lib/boardFeeds/schema";
import { contentHashOf, FEED_SCHEMA } from "../app/lib/boardFeeds/envelope";
import { FEED_LINKS } from "../app/lib/boardFeeds/shared";
import { LIVE_CACHE_CONTROL } from "../app/lib/api";
import { CERT_THRESHOLDS } from "../app/data/certThresholds";

/**
 * GET /api/v1/methodology (feed S1c, for FaveIQ's "How it's counted" page):
 * the five sections' anchors and titles, and their facts as data, each held
 * to what /methodology itself prints. The threshold history is held to each
 * body's note both ways: every figure and date the feed sends is in the note
 * the page prints, and every number the note prints is in the feed. No prose,
 * and never the engine's threshold table (feed spec §1).
 */

type Any = any;
const res = GET();
const body = (await res.json()) as Any;
const d = body.data;
const html = renderToStaticMarkup(MethodologyPage());
const decode = (s: string) =>
  s.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const strip = (s: string) => decode(s.replace(/<[^>]+>/g, ""));
const text = strip(html);
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
const fmt = (n: number) => n.toLocaleString("en-GB");
const WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];

/** A figure as a note writes it: streams in millions, everything else grouped. */
const shown = (n: number, measure: string) => (measure === "streams" ? String(n / 1_000_000) : fmt(n));
/** The figure stands alone in the note: not part of a longer number. */
const hasFigure = (note: string, s: string) => new RegExp(`(?<![\\d.,])${esc(s)}(?!\\d|[.,]\\d)`).test(note);
/** Every number a note prints ("150:1" is the ratio 150). */
const numbersIn = (note: string) => note.replace(/(\d+):1\b/g, "$1").match(/\d+(?:[.,]\d+)*/g) ?? [];

// The threshold-history section as the page prints it: the ‡ list, then the ¶ list.
const historyHtml = html.slice(html.indexOf('id="threshold-history"'), html.indexOf('id="thresholds"'));
const paragraphAt = historyHtml.indexOf("Wherever a figure carries a");
const itemsOf = (part: string) => [...part.matchAll(/<li>([\s\S]*?)<\/li>/g)].map((m) => strip(m[1]));
const raisedItems = itemsOf(historyHtml.slice(0, paragraphAt));
const paragraphItems = itemsOf(historyHtml.slice(paragraphAt));
const headOf = (e: Any) => `${e.flag} ${e.body}`;
const noteOf = (items: string[], e: Any) => {
  const item = items.find((t) => t.startsWith(`${headOf(e)} — `));
  if (!item) throw new Error(`the page lists no note for ${headOf(e)}`);
  return item.slice(headOf(e).length + 3);
};

/** Every number the feed's record for a body accounts for, as its note writes it. */
function accountedFor(e: Any): Set<string> {
  const out = new Set<string>();
  const dateNumbers = (x: Any) => x && numbersIn(x.long).forEach((n) => out.add(n));
  for (const ch of e.changes ?? []) {
    dateNumbers(ch.on);
    for (const t of ch.tiers) for (const v of [t.from, t.to]) if (v !== null) out.add(shown(v, ch.measure));
    if (ch.streamsPerUnit !== null) out.add(String(ch.streamsPerUnit));
  }
  if (e.ratio) {
    [e.ratio.from, e.ratio.to].forEach((v: number) => out.add(String(v)));
    dateNumbers(e.ratio.on);
  }
  if (e.measureBefore) dateNumbers(e.measureBefore.until);
  if (e.lastPublished) {
    dateNumbers(e.lastPublished.on);
    for (const l of e.lastPublished.levels) for (const t of l.tiers) out.add(fmt(t.units));
  }
  if (e.rate) {
    out.add(String(e.rate.zlotyPerSingle));
    [e.rate.printedFrom, e.rate.printedUntil, e.rate.albumRate.on].forEach(dateNumbers);
    for (const t of e.rate.singleLevels) out.add(fmt(t.zloty));
    if (e.rate.goldSingleUnits !== null) out.add(fmt(e.rate.goldSingleUnits));
    [e.rate.albumRate.from, e.rate.albumRate.to].forEach((v: number) => out.add(String(v)));
  }
  return out;
}

/** Numbers a note prints that are not part of any change, by body, and why. */
const NOT_A_CHANGE: Record<string, string[]> = {
  // "albums first released 1 January 2003 to 29 June 2023" bounds the old
  // album band; "every German single here was released 2016 or later".
  DE: ["1", "2003", "29", "2016"],
  // "worth more units today than in 2025": a comparison, not a dated change.
  SK: ["2025"],
};

describe("the methodology feed", () => {
  it("answers in the board feeds' envelope, with their headers", () => {
    expect(res.status).toBe(200);
    expect(body.schema).toBe(FEED_SCHEMA);
    expect(body.endpoint).toBe("/api/v1/methodology");
    expect(body.contentHash).toBe(contentHashOf(d));
    expect(res.headers.get("ETag")).toBe(`"${body.contentHash}"`);
    expect(res.headers.get("Cache-Control")).toBe(LIVE_CACHE_CONTROL);
    expect(schemaErrors(FEED_SCHEMAS.methodology, body)).toEqual([]);
  });

  it("names the five sections by the envelope's link names, each titled and anchored as on the page", () => {
    expect(d.order).toEqual(["principles", "registers", "sources", "certified-units", "threshold-history"]);
    for (const id of d.order) {
      const s = d[id];
      expect(Object.keys(FEED_LINKS)).toContain(id);
      expect(s.href).toBe(FEED_LINKS[id]);
      // The page's heading with that id, and that title.
      expect(html, id).toMatch(new RegExp(`<h[23] id="${id}"[^>]*>${esc(s.title)}</h[23]>`));
    }
  });

  it("principles: the five rules, in the page's order", () => {
    expect(d.principles.rules.length).toBe(5);
    let at = 0;
    for (const r of d.principles.rules) {
      const i = text.indexOf(r.title, at);
      expect(i, r.title).toBeGreaterThan(-1);
      at = i;
    }
  });

  it("registers: every body the page lists, its address and its countries", () => {
    for (const b of d.registers.bodies) {
      expect(text, b.body).toContain(b.body);
      expect(text, b.body).toContain(b.countries.join(", "));
      if (b.url) expect(html, b.body).toContain(`href="${b.url.replace(/&/g, "&amp;")}"`);
    }
    const latin = d.registers.programmes[0];
    expect(text).toContain(`certifies a Platino at ${fmt(latin.platinoUnits)} units`);
    expect(text).toContain(`RIAA Platinum is ${fmt(latin.standardPlatinumUnits)}`);
  });

  it("sources: what each area's tag lists, and none of Burna Boy's own counts", () => {
    for (const a of d.sources.areas) {
      expect(text, a.area).toContain(a.area);
      // The tag, with or without a count before each label.
      expect(text, a.area).toMatch(new RegExp(a.labels.map((l: string) => `(?:\\d+ )?${esc(l)}`).join(" · ")));
      expect(Object.keys(a)).toEqual(["area", "labels"]);
    }
  });

  it("certified-units: the counts, names and ratios the section prints", () => {
    const c = d["certified-units"];
    expect(text).toContain(`${c.levelsMoved} of the ${c.bodies} bodies changed their levels`);
    expect(text).toContain(`${c.singlesPriced} can price a single: ${c.singlesInUnits} publish the threshold in sales-equivalent units`);
    expect(text).toContain(`and ${c.streams.bodies} publish it in streams`);
    expect(text).toContain(`${c.streams.ownRatio} of those`);
    // Each body's own download-equivalence, and the one ratio applied where a body publishes none.
    const own = c.streams.ratios.filter((r: Any) => !r.assumed);
    expect(own.length).toBe(c.streams.ownRatio);
    const clause = text.match(/converts with — (.+?)\. /)![1];
    expect(new Set(own.map((r: Any) => r.streamsPerUnit))).toEqual(new Set(clause.match(/\d+/g)!.map(Number)));
    for (const r of own) {
      const m = clause.match(new RegExp(`${esc(r.country)}\\D*?(\\d+)`));
      if (m) expect(Number(m[1]), r.country).toBe(r.streamsPerUnit);
    }
    for (const r of c.streams.ratios.filter((x: Any) => x.assumed)) {
      expect(text, r.country).toContain(`converted at ${r.streamsPerUnit} streams to a unit`);
      expect(c.streams.assumedRatio.map((x: Any) => x.code)).toContain(r.code);
    }
    for (const z of c.zloty) {
      expect(text).toContain(`divided by ${z.perSingle} zł a single`);
      expect(text).toContain(`Gold is ${fmt(z.goldZloty)} zł`);
      expect(text).toContain(`a Gold single is ${fmt(z.goldUnits)} units`);
    }
    for (const l of c.labelPriced) expect(text).toContain(`${l.country}, where no body certifies`);
    for (const u of c.unpricedSingles) expect(text).toContain(u.country);
    // Never the engine's table: no tier-by-tier unit levels in the feed.
    expect(JSON.stringify(d)).not.toMatch(/"(single|album)":\{"silver"/);
  });

  it("threshold-history: the page's two lists, body by body, in its order", () => {
    const h = d["threshold-history"];
    expect(raisedItems.map((t) => t.split(" — ")[0])).toEqual(h.raised.map(headOf));
    expect(paragraphItems.map((t) => t.split(" — ")[0])).toEqual(h.historic.map(headOf));
    for (const e of h.raised) expect(e.changes.length + (e.ratio ? 1 : 0), e.body).toBeGreaterThan(0);
    for (const e of h.historic) expect(Boolean(e.lastPublished || e.rate), e.body).toBe(true);
  });

  it("threshold-history: every figure and date the feed sends is in the body's note", () => {
    const h = d["threshold-history"];
    for (const e of h.raised) {
      const note = noteOf(raisedItems, e);
      for (const ch of e.changes) {
        if (ch.on) expect(note, e.body).toContain(ch.on.long);
        for (const t of ch.tiers)
          for (const v of [t.from, t.to])
            if (v !== null) expect(hasFigure(note, shown(v, ch.measure)), `${e.body} ${ch.format} ${t.tier} ${v}`).toBe(true);
        if (ch.measure === "streams") expect(note, e.body).toContain("million");
        if (ch.measure === "zloty") expect(note, e.body).toContain("zł");
        if (ch.steps > 1) expect(note, e.body).toContain(`${WORDS[ch.steps]} times`);
        if (ch.repertoire) expect(note, e.body).toContain(ch.repertoire);
        if (ch.byReleaseDate) expect(note, e.body).toMatch(/release/);
        if (ch.streamsPerUnit !== null) expect(hasFigure(note, String(ch.streamsPerUnit)), e.body).toBe(true);
      }
      if (e.ratio) {
        expect(note, e.body).toContain(`from ${e.ratio.from} to ${e.ratio.to}`);
        expect(note, e.body).toContain(e.ratio.on.long);
        if (e.ratio.revisionsBetween) expect(note, e.body).toContain(`${WORDS[e.ratio.revisionsBetween]} unarchived revisions`);
      }
      if (e.measureBefore) {
        expect(note, e.body).toContain(e.measureBefore.until.long);
        expect(note, e.body).toContain(e.measureBefore.measure);
      }
    }
    for (const e of h.historic) {
      const note = noteOf(paragraphItems, e);
      if (e.lastPublished) {
        expect(note).toContain(`${e.lastPublished.by}'s own ${e.lastPublished.list}`);
        expect(note).toContain(e.lastPublished.on.long);
        for (const l of e.lastPublished.levels) {
          if (l.repertoire) expect(note).toContain(`${l.repertoire}-repertoire albums`);
          for (const t of l.tiers) expect(note).toMatch(new RegExp(`${t.tier} ${esc(fmt(t.units))}`, "i"));
        }
      }
      if (e.rate) {
        expect(note).toContain(`${e.rate.zlotyPerSingle} zł a single`);
        expect(note).toContain(`from ${e.rate.printedFrom.long} to ${e.rate.printedUntil.long}`);
        for (const t of e.rate.singleLevels) expect(note).toMatch(new RegExp(`${t.tier} ${esc(fmt(t.zloty))} zł`, "i"));
        expect(note).toContain(`a Gold single is ${fmt(e.rate.goldSingleUnits)} units`);
        expect(note).toContain(`${e.rate.albumRate.on.long} rules raised the album rate from ${e.rate.albumRate.from} zł to ${e.rate.albumRate.to} zł`);
      }
    }
  });

  it("threshold-history: every number a note prints is in the feed", () => {
    const h = d["threshold-history"];
    const check = (items: string[], e: Any) => {
      const have = accountedFor(e);
      for (const n of numbersIn(noteOf(items, e)))
        expect(have.has(n) || (NOT_A_CHANGE[e.code] ?? []).includes(n), `${e.body} prints ${n}`).toBe(true);
    };
    for (const e of h.raised) check(raisedItems, e);
    for (const e of h.historic) check(paragraphItems, e);
  });

  it("carries no prose: no note's words, no sentence, no personal data", () => {
    const s = JSON.stringify(d);
    for (const c of Object.values(CERT_THRESHOLDS))
      for (const note of [c.vintage, c.historic, c.labelLevel]) if (note) expect(s, c.code).not.toContain(note.slice(0, 40));
    const strings: string[] = [];
    const walk = (x: unknown) => {
      if (typeof x === "string") strings.push(x);
      else if (x && typeof x === "object") Object.values(x).forEach(walk);
    };
    walk(d);
    for (const x of strings.filter((t) => !/^https?:\/\//.test(t))) {
      expect(x.length, x).toBeLessThanOrEqual(60);
      expect(x, x).not.toMatch(/[.;:] [A-Z]/);
    }
    expect(s).not.toMatch(/@[a-z0-9-]+\.[a-z]{2,}/i); // no email address
  });
});
