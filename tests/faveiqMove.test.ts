// @vitest-environment node
import { describe, it, expect } from "vitest";
import { AsyncLocalStorage } from "node:async_hooks";
import nextConfig from "../next.config.mjs";
import { movedTo, siteHref } from "../app/lib/faveiqMove";
import { afrobeatsArtists } from "../app/data/afrobeats";
import { LIVE_BOARDS } from "../app/data/liveBoards";
import { allPairs, pairSlug } from "../app/lib/comparePairs";
import { certCountryCodes, countrySlug } from "../app/lib/certCountry";
import sitemap from "../app/sitemap";
import { GET as llms } from "../app/llms.txt/route";

// Next's server modules read AsyncLocalStorage off the global, which `next
// start` sets up and a test runner does not; set it before loading them.
(globalThis as { AsyncLocalStorage?: unknown }).AsyncLocalStorage ??= AsyncLocalStorage;
const { unstable_getResponseFromNextConfig } = await import("next/experimental/testing/server");

/**
 * Launch day (S2; handoff §8; FaveIQ's build plan §6, step 3): every page of
 * the Afrobeats Board that moved to faveiq.com/afrobeats answers exactly one
 * 308, to its exact FaveIQ twin, with the query string kept. Burna Boy's own
 * pages and his 24 pairs stay here, because the canonicals of FaveIQ's copies
 * point at them.
 *
 * These run Next's own reading of next.config.mjs, as
 * tests/strayUrlRedirects.test.ts does: its validation of every route, then
 * the first redirect that matches, in the file's order. The FaveIQ addresses
 * are typed here from the handoff, not taken from app/lib/faveiqMove.ts, so
 * the rules are held to the handoff rather than to themselves. faveiqMove.ts
 * is then held to the same answers, because every link a staying page draws
 * into the moved section comes from it.
 */

type Answer = { status: number; location: string | null };
async function answer(path: string): Promise<Answer> {
  const res = await unstable_getResponseFromNextConfig({ url: `https://burnaboystats.com${path}`, nextConfig });
  return { status: res.status, location: res.headers.get("location") };
}
const STAYS: Answer = { status: 200, location: null };

const FAVEIQ = "https://faveiq.com";
const BURNA = "burna-boy";
const to = (from: string, twin: string): [string, string] => [from, twin];
const pairs = allPairs().map(([a, b]) => ({ a: a.slug, b: b.slug, slug: pairSlug(a, b) }));
const burnaPairs = pairs.filter((p) => p.a === BURNA || p.b === BURNA);
const otherPairs = pairs.filter((p) => p.a !== BURNA && p.b !== BURNA);

/** Every moved address, from the lists that build the pages, with the twin the handoff gives it. */
const MOVED: [string, string][] = [
  to("/afrobeats", `${FAVEIQ}/afrobeats`),
  ...afrobeatsArtists.map((a) => to(`/afrobeats/${a.slug}`, `${FAVEIQ}/afrobeats/${a.slug}`)),
  ...afrobeatsArtists.filter((a) => a.charts.length > 0).map((a) => to(`/afrobeats/${a.slug}/charts`, `${FAVEIQ}/afrobeats/${a.slug}/charts`)),
  ...LIVE_BOARDS.map((b) => to(`/afrobeats/${b.slug}/live`, `${FAVEIQ}/afrobeats/${b.slug}/live`)),
  to("/compare", `${FAVEIQ}/afrobeats/compare`),
  ...otherPairs.map((p) => to(`/compare/${p.slug}`, `${FAVEIQ}/afrobeats/compare/${p.slug}`)),
  to("/compare/in", `${FAVEIQ}/afrobeats/compare/in`),
  ...certCountryCodes().map((c) => to(`/compare/in/${countrySlug(c)}`, `${FAVEIQ}/afrobeats/compare/in/${countrySlug(c)}`)),
  to("/records/tours/revenue/countries", `${FAVEIQ}/afrobeats/box-office/countries`),
];

describe("launch day: every moved address answers one 308 to its FaveIQ twin", () => {
  // 283 until 17 Dec 2026: Central America's market page is the 284th, and
  // Finland's the 285th since 21 Dec 2026. 410 since 23 Dec 2026: five artists
  // join, with three pages each and 110 pairs, five of them Burna Boy's.
  it("covers the whole moved section: 410 FaveIQ pages, less Burna Boy's 27 and the new box-office page", () => {
    expect(burnaPairs.length).toBe(24);
    expect(otherPairs.length).toBe(276);
    expect(new Set(MOVED.map(([from]) => from)).size).toBe(MOVED.length);
    expect(MOVED.length).toBe(410 - 27 - 1);
  });

  it("each one: a 308 straight to its exact twin, which is on FaveIQ, so there is no second hop here", async () => {
    for (const [from, twin] of MOVED) {
      expect(await answer(from), from).toEqual({ status: 308, location: twin });
      // The links a staying page draws come from the same answer.
      expect(movedTo(from), from).toBe(twin);
    }
  }, 30_000);

  it("keeps the query string, on every kind of page", async () => {
    const QUERIES = [
      ["/compare?a=wizkid&b=davido&feat=0", `${FAVEIQ}/afrobeats/compare?a=wizkid&b=davido&feat=0`],
      ["/compare?mode=country&feat=0", `${FAVEIQ}/afrobeats/compare?mode=country&feat=0`],
      ["/compare?a=burna-boy&b=wizkid", `${FAVEIQ}/afrobeats/compare?a=burna-boy&b=wizkid`],
      ["/compare/wizkid-vs-davido?ng=1", `${FAVEIQ}/afrobeats/compare/wizkid-vs-davido?ng=1`],
      ["/compare/in/portugal?all=1", `${FAVEIQ}/afrobeats/compare/in/portugal?all=1`],
      ["/afrobeats/wizkid?view=country", `${FAVEIQ}/afrobeats/wizkid?view=country`],
      ["/records/tours/revenue/countries?continent=africa", `${FAVEIQ}/afrobeats/box-office/countries?continent=africa`],
    ];
    for (const [from, twin] of QUERIES) {
      expect(await answer(from), from).toEqual({ status: 308, location: twin });
      expect(movedTo(from), from).toBe(twin);
    }
  });

  it("a pair asked the other way round goes straight to FaveIQ's order, in one hop", async () => {
    for (const p of otherPairs)
      expect(await answer(`/compare/${p.b}-vs-${p.a}`), p.slug).toEqual({ status: 308, location: `${FAVEIQ}/afrobeats/compare/${p.slug}` });
  }, 30_000);

  it("a moved page's share picture is left to the proxy, which can drop the query (tests/movedPictures.test.ts)", async () => {
    const PAGES = ["/afrobeats", "/afrobeats/wizkid", "/afrobeats/wizkid/charts", "/afrobeats/wizkid/live", "/compare",
      "/compare/wizkid-vs-davido", "/compare/in", "/compare/in/portugal", "/records/tours/revenue/countries"];
    for (const page of PAGES)
      for (const picture of ["/opengraph-image", "/opengraph-image/6ypyoi", "/opengraph-image/6ypyoi?8cf474df9b22a532"])
        expect(await answer(page + picture), page + picture).toEqual(STAYS);
    // Negative control: only a whole segment of that name is a picture.
    for (const near of ["/afrobeats/opengraph-images", "/afrobeats/wizkid/my-opengraph-image", "/compare/in/opengraph-image-x"])
      expect((await answer(near)).status, near).toBe(308);
  });
});

describe("launch day: what is Burna Boy's stays here", () => {
  it("his 24 pairs answer here, and the other order comes here in one hop", async () => {
    for (const p of burnaPairs) {
      expect(p.slug.startsWith(`${BURNA}-vs-`), p.slug).toBe(true);
      expect(await answer(`/compare/${p.slug}`), p.slug).toEqual(STAYS);
      expect(await answer(`/compare/${p.slug}/opengraph-image`), p.slug).toEqual(STAYS);
      expect(await answer(`/compare/${p.b}-vs-${p.a}`), p.slug).toEqual({ status: 308, location: `https://burnaboystats.com/compare/${p.slug}` });
      expect(movedTo(`/compare/${p.slug}`), p.slug).toBeNull();
    }
  });

  it("his own pages, the reshaped box office and /methodology answer here", async () => {
    for (const path of ["/", "/certifications", "/records/charts", "/live-charts", "/records/tours", "/records/tours/revenue", "/methodology"]) {
      expect(await answer(path), path).toEqual(STAYS);
      expect(movedTo(path), path).toBeNull();
    }
  });

  it("negative control: the feeds FaveIQ reads, and near misses, are not caught", async () => {
    for (const path of ["/api/v1/board", "/api/v1/compare/view?a=wizkid&b=davido", "/api/v1/methodology", "/comparex", "/afrobeats-board", "/records/tours/revenue/countries-x"])
      expect(await answer(path), path).toEqual(STAYS);
  });

  it("no rule to FaveIQ ends in an optional catch-all, and each bare address has its own exact rule", async () => {
    // Vercel's production routing writes an empty :path* out as a trailing
    // slash. On 12 Dec, just after S2 merged, /afrobeats answered
    // https://faveiq.com/afrobeats/ and FaveIQ sent a second 308 to /afrobeats;
    // /records/tours/revenue/countries did the same. answer() runs Next's own
    // reading, which drops the empty segment and passed both, so the rules'
    // shape is held here as well.
    const optionalCatchAll = /:\w+\*/;
    const rules = ((await nextConfig.redirects?.()) ?? []).filter((r: { destination: string }) => r.destination.startsWith(`${FAVEIQ}/`));
    expect(rules.length, "the pair list and the four kinds of moved page").toBeGreaterThan(otherPairs.length);
    for (const r of rules) expect(r.destination, r.source).not.toMatch(optionalCatchAll);
    const bare: [string, string][] = [
      ["/afrobeats", `${FAVEIQ}/afrobeats`],
      ["/compare", `${FAVEIQ}/afrobeats/compare`],
      ["/records/tours/revenue/countries", `${FAVEIQ}/afrobeats/box-office/countries`],
    ];
    for (const [from, twin] of bare) expect(rules.find((r: { source: string }) => r.source === from)?.destination, from).toBe(twin);
    // Negative control: the two rules as #561 merged them.
    for (const merged of [`${FAVEIQ}/afrobeats/:path*`, `${FAVEIQ}/afrobeats/box-office/countries/:path*`]) expect(merged).toMatch(optionalCatchAll);
  });
});

describe("launch day: faveiqMove.ts answers a link the way the redirects do", () => {
  it("keeps a fragment, and leaves absolute and protocol-relative links alone", () => {
    expect(siteHref("/compare/in/portugal#table")).toBe(`${FAVEIQ}/afrobeats/compare/in/portugal#table`);
    expect(siteHref("/compare/burna-boy-vs-wizkid#result")).toBe("/compare/burna-boy-vs-wizkid#result");
    expect(siteHref("https://burnaboystats.com/afrobeats")).toBe("https://burnaboystats.com/afrobeats");
    expect(siteHref("//afrobeats")).toBe("//afrobeats");
    expect(siteHref("/certifications")).toBe("/certifications");
  });
});

describe("launch day: the sitemap and llms.txt list no moved address", () => {
  const urls = sitemap().map((e) => new URL(e.url).pathname);

  it("the sitemap keeps Burna Boy's pages and pairs, and nothing that moved", () => {
    expect(urls.filter((p) => movedTo(p) !== null)).toEqual([]);
    for (const p of burnaPairs) expect(urls, p.slug).toContain(`/compare/${p.slug}`);
    for (const p of ["/certifications", "/records/charts", "/live-charts", "/records/tours/revenue", "/methodology"]) expect(urls, p).toContain(p);
  });

  it("negative control: the check would see a moved address in the list", () => {
    expect([...urls, "/afrobeats/wizkid"].filter((p) => movedTo(p) !== null)).toEqual(["/afrobeats/wizkid"]);
  });

  it("llms.txt links no moved page", async () => {
    const text = await llms().text();
    const paths = [...text.matchAll(/https:\/\/burnaboystats\.com(\/[^\s)]*)/g)].map((m) => m[1]);
    expect(paths.length).toBeGreaterThan(10);
    expect(paths.filter((p) => movedTo(p) !== null)).toEqual([]);
    expect(text).not.toMatch(/\/afrobeats\b|\/compare\/in\b|\/records\/tours\/revenue\/countries/);
  });
});

describe("/faveiq, the address Grok gave FaveIQ, lands on faveiq.com in one hop", () => {
  // Paul, 13 Dec 2026: "What does grok reference the website this way? To a
  // 404 page ? Fix that should be faveiq.com". Grok, asked about Davido's
  // certifications, credited FaveIQ's figures to "burnaboystats.com/faveiq"
  // and linked it; no page was ever there. The answers are typed from his
  // words, not taken from faveiqMove.ts.
  const GROK: [string, string][] = [
    ["/faveiq", `${FAVEIQ}/`],
    ["/faveiq?utm_source=grok.com", `${FAVEIQ}/?utm_source=grok.com`],
    ["/faveiq/afrobeats", `${FAVEIQ}/afrobeats`],
    ["/faveiq/afrobeats/davido", `${FAVEIQ}/afrobeats/davido`],
  ];

  it("each one: a 308 straight to FaveIQ, query kept, and faveiqMove.ts gives the same answer", async () => {
    for (const [from, twin] of GROK) {
      expect(await answer(from), from).toEqual({ status: 308, location: twin });
      expect(movedTo(from), from).toBe(twin);
    }
  });

  it("in any letter case, read the way `next start` builds the rules", async () => {
    // Next matches config sources without regard to case (the note at the top
    // of next.config.mjs). Its test helper, which answer() runs, compares the
    // exact letters, so this builds the redirects as the server does, with the
    // config's case setting, and takes the first that matches for this host,
    // as tests/embedHeaders.test.ts does for the framing rules.
    const { default: loadCustomRoutes } = await import("next/dist/lib/load-custom-routes");
    const { normalizeConfig } = await import("next/dist/server/config-shared");
    const { buildCustomRoute } = await import("next/dist/server/lib/router-utils/filesystem");
    const { matchHas } = await import("next/dist/shared/lib/router/utils/prepare-destination");
    const resolved = await normalizeConfig("phase-production-build", nextConfig);
    const { redirects } = await loadCustomRoutes(resolved);
    const req = { headers: { host: "burnaboystats.com" } } as unknown as Parameters<typeof matchHas>[0];
    const firstRule = (path: string, caseSensitive: boolean | undefined) =>
      redirects
        .map((r) => buildCustomRoute("redirect", r, "", caseSensitive))
        .find((r) => r.match(path) !== false && ((!r.has && !r.missing) || matchHas(req, {}, r.has, r.missing) !== false));
    const asServed = resolved.experimental?.caseSensitiveRoutes;
    expect(asServed, "caseSensitiveRoutes is off").toBeFalsy();
    for (const from of ["/faveiq", "/FaveIQ", "/FAVEIQ", "/Faveiq"]) expect(firstRule(from, asServed)?.source, from).toBe("/faveiq");
    for (const from of ["/FaveIQ/afrobeats", "/FAVEIQ/afrobeats/davido"]) expect(firstRule(from, asServed)?.source, from).toBe("/faveiq/:path+");
    // Negative control: read letter for letter, as the helper reads them, the
    // capitals miss every rule, and the lower-case address still finds its own.
    expect(firstRule("/FaveIQ", true)).toBeUndefined();
    expect(firstRule("/faveiq", true)?.source).toBe("/faveiq");
  });

  it("negative control: near misses stay, and without the two rules /faveiq is not caught", async () => {
    for (const path of ["/faveiqx", "/fave-iq", "/records/faveiq", "/api/v1/faveiq"]) {
      expect(await answer(path), path).toEqual(STAYS);
      expect(movedTo(path), path).toBeNull();
    }
    const all = (await nextConfig.redirects?.()) ?? [];
    const without = { ...nextConfig, redirects: async () => all.filter((r: { source: string }) => !r.source.startsWith("/faveiq")) };
    expect(all.length - (await without.redirects()).length, "the two /faveiq rules").toBe(2);
    const res = await unstable_getResponseFromNextConfig({ url: "https://burnaboystats.com/faveiq", nextConfig: without });
    expect({ status: res.status, location: res.headers.get("location") }).toEqual(STAYS);
  });
});
