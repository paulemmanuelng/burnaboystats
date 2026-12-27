// @vitest-environment node
import { describe, it, expect } from "vitest";
import { AsyncLocalStorage } from "node:async_hooks";
import nextConfig from "../next.config.mjs";
import movedAddresses from "../app/data/movedAddresses.json";
import burnaMovedAddresses from "../app/data/burnaMovedAddresses.json";
import { GET, dynamic } from "../app/sitemap-moved.xml/route";
import { GET as llms } from "../app/llms.txt/route";
import robots from "../app/robots";
import sitemap from "../app/sitemap";
import { botVerdict } from "../app/lib/botBlock";
import { boardIndex } from "../app/lib/boardFeeds/board";
import { buildSearchDocs } from "../app/lib/buildSearchDocs";
import { movedTo } from "../app/lib/faveiqMove";
import { siteUrl } from "../app/site";

// Next's server modules read AsyncLocalStorage off the global, as in
// tests/faveiqMove.test.ts; set it before loading them.
(globalThis as { AsyncLocalStorage?: unknown }).AsyncLocalStorage ??= AsyncLocalStorage;
const { unstable_doesMiddlewareMatch, unstable_getResponseFromNextConfig } = await import("next/experimental/testing/server");
const { config } = await import("../proxy");

/**
 * /sitemap-moved.xml: the addresses the Afrobeats Board's pages had here until
 * 12 Dec 2026, listed for search engines that still hold them, so they come
 * back, meet the redirect and learn the FaveIQ address.
 */

const PATH = "/sitemap-moved.xml";
const paths: string[] = movedAddresses;
const answer = async (path: string) => {
  const res = await unstable_getResponseFromNextConfig({ url: `https://burnaboystats.com${path}`, nextConfig });
  return { status: res.status, location: res.headers.get("location"), robots: res.headers.get("x-robots-tag") };
};

describe("the list: every page that moved on launch day, at the address it had", () => {
  it("260 of them: 171 comparisons, 28 countries, 19 artists' three pages each, and four more", () => {
    const comparisons = paths.filter((p) => /^\/compare\/[a-z-]+-vs-[a-z-]+$/.test(p));
    const countries = paths.filter((p) => /^\/compare\/in\/[a-z-]+$/.test(p));
    const artists = paths.filter((p) => /^\/afrobeats\/[a-z-]+$/.test(p));
    expect(comparisons).toHaveLength(171);
    expect(countries).toHaveLength(28);
    expect(artists).toHaveLength(19);
    const rest = ["/afrobeats", "/compare", "/compare/in", "/records/tours/revenue/countries"];
    expect([...paths].sort()).toEqual([...comparisons, ...countries, ...artists.flatMap((a) => [a, `${a}/charts`, `${a}/live`]), ...rest].sort());
    expect(new Set(paths).size).toBe(260);
    // That day's address, not today's: an award turned this one round on 18 Dec.
    expect(paths).toContain("/compare/tems-vs-tyla");
    // Two countries whose first award came later never had a page here.
    expect(paths).not.toContain("/compare/in/central-america");
    expect(paths).not.toContain("/compare/in/finland");
  });

  it("each answers one 308, to a page FaveIQ has today", async () => {
    const pages = new Set(boardIndex().data.pages.map((p) => `https://faveiq.com${p.path}`));
    for (const path of paths) {
      expect(movedTo(path), path).not.toBeNull();
      const { status, location } = await answer(path);
      expect(status, path).toBe(308);
      expect(pages.has(location!), `${path} goes to ${location}`).toBe(true);
    }
    expect((await answer("/compare/tems-vs-tyla")).location).toBe("https://faveiq.com/afrobeats/compare/tyla-vs-tems");
    // The whole redirect table, 260 times over: seconds, on a busy machine.
  }, 30000);

  it("none is Burna Boy's, and none is still in the sitemap", () => {
    expect(paths.filter((p) => p.includes("burna-boy"))).toEqual([]);
    const live = new Set(sitemap().map((r) => r.url));
    expect(live.size).toBeGreaterThan(100);
    expect(paths.filter((p) => live.has(`${siteUrl}${p}`))).toEqual([]);
  });
});

describe("the second list: Burna Boy's pages and pairs that moved on 27 Dec 2026", () => {
  const burna: string[] = burnaMovedAddresses;

  it("36 of them: his 12 pages whose records FaveIQ has, and his 24 pairs at their canonical order", () => {
    const pairs = burna.filter((p) => p.startsWith("/compare/"));
    expect(pairs).toHaveLength(24);
    expect(pairs.every((p) => /^\/compare\/burna-boy-vs-[a-z0-9-]+$/.test(p))).toBe(true);
    expect(burna.filter((p) => !p.startsWith("/compare/")).sort()).toEqual(
      ["/certifications", "/live-charts", "/records", "/records/awards", "/records/charts", "/records/film-tv-brands", "/records/firsts", "/records/tours", "/records/tours/festivals", "/records/tours/map", "/records/tours/revenue", "/timeline"],
    );
    expect(new Set([...paths, ...burna]).size).toBe(paths.length + burna.length);
  });

  it("each answers one 308, to a page FaveIQ has today, and none is still in the sitemap", async () => {
    const index = boardIndex().data;
    const pages = new Set([...index.pages, ...index.careerPages].map((p) => `https://faveiq.com${p.path}`));
    for (const path of burna) {
      const { status, location } = await answer(path);
      expect(status, path).toBe(308);
      expect(pages.has(location!), `${path} goes to ${location}`).toBe(true);
      expect(movedTo(path), path).toBe(location);
    }
    const live = new Set(sitemap().map((r) => r.url));
    expect(burna.filter((p) => live.has(`${siteUrl}${p}`))).toEqual([]);
  });
});

describe("the file", () => {
  it("is a plain sitemap: XML, one row an address, each dated the day it moved", async () => {
    const res = GET();
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toBe("application/xml");
    const row = (on: string) => (p: string) => `  <url><loc>https://burnaboystats.com${p}</loc><lastmod>${on}</lastmod></url>\n`;
    const rows = [...paths.map(row("2026-12-12")), ...(burnaMovedAddresses as string[]).map(row("2026-12-27"))].join("");
    expect(await res.text()).toBe(
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows}</urlset>\n`,
    );
    // Written once, at build: nothing in it changes.
    expect(dynamic).toBe("force-static");
    // No address needs escaping in XML.
    expect([...paths, ...burnaMovedAddresses].filter((p) => !/^(?:\/[a-z0-9-]+)+$/.test(p))).toEqual([]);
  });

  it("nothing turns a crawler away from it", async () => {
    expect(await answer(PATH)).toEqual({ status: 200, location: null, robots: null });
    expect(unstable_doesMiddlewareMatch({ config, nextConfig, url: PATH })).toBe(false);
    for (const ua of ["Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)", "Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)", "curl/8.7.1", ""])
      expect(botVerdict(ua, PATH, ""), ua).toBe("pass");
    // robots.txt closes no path that starts the same way.
    const rules = [robots().rules].flat();
    for (const r of rules) for (const d of [r.disallow ?? []].flat()) if (d !== "/") expect(PATH.startsWith(d), d).toBe(false);
  });

  it("nothing lists it, and it asks not to be a search result itself", async () => {
    expect(GET().headers.get("x-robots-tag")).toBe("noindex");
    expect(robots().sitemap).toBe(`${siteUrl}/sitemap.xml`);
    expect(sitemap().filter((r) => r.url.includes("sitemap"))).toEqual([]);
    expect(await llms().text()).not.toContain("sitemap-moved");
    expect(JSON.stringify(buildSearchDocs())).not.toContain("sitemap-moved");
  });
});
