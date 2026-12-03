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

/**
 * GET /api/v1/methodology (feed S1c, for FaveIQ's "How it's counted" page):
 * the five sections' anchors and titles, and their facts as data, each held
 * to what /methodology itself prints. No prose, and never the engine's
 * threshold table (feed spec §1).
 */

type Any = any;
const res = GET();
const body = (await res.json()) as Any;
const d = body.data;
const html = renderToStaticMarkup(MethodologyPage());
const text = html.replace(/<[^>]+>/g, "").replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&");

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
      expect(html, id).toMatch(new RegExp(`<h[23] id="${id}"[^>]*>${s.title.replace(/[/]/g, "\\/")}</h[23]>`));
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
    expect(text).toContain(`certifies a Platino at ${latin.platinoUnits.toLocaleString("en-GB")} units`);
    expect(text).toContain(`RIAA Platinum is ${latin.standardPlatinumUnits.toLocaleString("en-GB")}`);
  });

  it("sources: each area's count and tag as the page prints them", () => {
    for (const a of d.sources.areas) {
      expect(text, a.area).toContain(a.tag);
      expect(text, a.area).toContain(a.area);
    }
  });

  it("certified-units: the counts the section prints", () => {
    const c = d["certified-units"];
    expect(text).toContain(`${c.levelsMoved} of the ${c.bodies} bodies changed their levels`);
    expect(text).toContain(`${c.singlesPriced} can price a single`);
    expect(text).toContain(`and ${c.streams.bodies} publish it in streams`);
    for (const z of c.zloty) expect(text).toContain(`divided by ${z.perSingle} zł a single`);
    for (const l of c.labelLevels) expect(text).toContain(l.country);
    for (const u of c.unpricedSingles) expect(text).toContain(u.country);
    // Never the engine's table: no tier-by-tier unit levels in the feed.
    expect(JSON.stringify(d)).not.toMatch(/"(single|album)":\{"silver"/);
  });

  it("threshold-history: every dated note, by its body, as the page lists them", () => {
    const h = d["threshold-history"];
    expect(h.raised.length).toBeGreaterThan(0);
    for (const r of [...h.raised, ...h.historic]) {
      expect(text, r.body).toContain(`${r.flag} ${r.body}`);
      expect(text, r.body).toContain(r.note);
    }
  });

  it("carries no personal data and no prose paragraphs", () => {
    const s = JSON.stringify(d);
    expect(s).not.toMatch(/@[a-z0-9-]+\.[a-z]{2,}/i); // no email address
    expect(s).not.toMatch(/\bI (have|checked|read)\b/); // no first-person page prose
  });
});
