// @vitest-environment node
import { describe, it, expect } from "vitest";
import { AsyncLocalStorage } from "node:async_hooks";
import nextConfig from "../next.config.mjs";
import { BURNA_MOVED, movedTo, siteHref } from "../app/lib/faveiqMove";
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
 * 308, to its exact FaveIQ twin, with the query string kept. Since 27 Dec 2026
 * so do Burna Boy's 24 pairs and his pages whose records FaveIQ has (Paul, 26
 * Dec: everything about Burna Boy that FaveIQ has goes to FaveIQ, the rest
 * stays here).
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

/** Burna Boy's pages that moved on 27 Dec 2026, with the FaveIQ page the brief gives each. */
const BURNA_PAGES: [string, string][] = [
  to("/certifications", `${FAVEIQ}/afrobeats/burna-boy`),
  to("/records/charts", `${FAVEIQ}/afrobeats/burna-boy/charts`),
  to("/live-charts", `${FAVEIQ}/afrobeats/burna-boy/live`),
  to("/records", `${FAVEIQ}/afrobeats/burna-boy/career`),
  to("/records/awards", `${FAVEIQ}/afrobeats/burna-boy/career/awards`),
  to("/records/firsts", `${FAVEIQ}/afrobeats/burna-boy/career/firsts`),
  to("/records/tours", `${FAVEIQ}/afrobeats/burna-boy/career/tours`),
  to("/records/tours/festivals", `${FAVEIQ}/afrobeats/burna-boy/career/festivals`),
  to("/records/tours/map", `${FAVEIQ}/afrobeats/burna-boy/career/places`),
  to("/records/tours/revenue", `${FAVEIQ}/afrobeats/burna-boy/career/biggest-shows`),
  to("/records/film-tv-brands", `${FAVEIQ}/afrobeats/burna-boy/career/film-tv`),
  to("/timeline", `${FAVEIQ}/afrobeats/burna-boy/career/timeline`),
];

/** Every moved address, from the lists that build the pages, with the twin the handoff gives it. */
const MOVED: [string, string][] = [
  to("/afrobeats", `${FAVEIQ}/afrobeats`),
  ...afrobeatsArtists.map((a) => to(`/afrobeats/${a.slug}`, `${FAVEIQ}/afrobeats/${a.slug}`)),
  ...afrobeatsArtists.filter((a) => a.charts.length > 0).map((a) => to(`/afrobeats/${a.slug}/charts`, `${FAVEIQ}/afrobeats/${a.slug}/charts`)),
  ...LIVE_BOARDS.map((b) => to(`/afrobeats/${b.slug}/live`, `${FAVEIQ}/afrobeats/${b.slug}/live`)),
  to("/compare", `${FAVEIQ}/afrobeats/compare`),
  ...pairs.map((p) => to(`/compare/${p.slug}`, `${FAVEIQ}/afrobeats/compare/${p.slug}`)),
  to("/compare/in", `${FAVEIQ}/afrobeats/compare/in`),
  ...certCountryCodes().map((c) => to(`/compare/in/${countrySlug(c)}`, `${FAVEIQ}/afrobeats/compare/in/${countrySlug(c)}`)),
  to("/records/tours/revenue/countries", `${FAVEIQ}/afrobeats/box-office/countries`),
  ...BURNA_PAGES,
];

describe("launch day: every moved address answers one 308 to its FaveIQ twin", () => {
  // 283 until 17 Dec 2026: Central America's market page is the 284th, and
  // Finland's the 285th since 21 Dec 2026. 410 since 23 Dec 2026: five artists
  // join, with three pages each and 110 pairs, five of them Burna Boy's. 418
  // since 27 Dec 2026: Burna Boy's 24 pairs and his 12 pages join, three of
  // them at the addresses his three FaveIQ pages had here.
  it("covers the whole moved section: 528 FaveIQ pages, less the new box-office page, and Burna Boy's 12 pages for his three", () => {
    // 24 and 276 until 31 Dec 2026, when four artists joined: 28 of Burna Boy's and 378 others.
    expect(burnaPairs.length).toBe(28);
    expect(otherPairs.length).toBe(378);
    expect(new Set(MOVED.map(([from]) => from)).size).toBe(MOVED.length);
    expect(MOVED.length).toBe(528 - 1 - 3 + 12);
    // The list here is typed from the brief; faveiqMove.ts's is the same, page for page.
    expect(Object.entries(BURNA_MOVED).map(([from, page]) => [from, `${FAVEIQ}${page}`])).toEqual(BURNA_PAGES);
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
      ["/certifications?country=us", `${FAVEIQ}/afrobeats/burna-boy?country=us`],
      ["/compare/burna-boy-vs-wizkid?ng=1", `${FAVEIQ}/afrobeats/compare/burna-boy-vs-wizkid?ng=1`],
      ["/records/tours?year=2024", `${FAVEIQ}/afrobeats/burna-boy/career/tours?year=2024`],
    ];
    for (const [from, twin] of QUERIES) {
      expect(await answer(from), from).toEqual({ status: 308, location: twin });
      expect(movedTo(from), from).toBe(twin);
    }
  });

  it("a pair asked the other way round goes straight to FaveIQ's order, in one hop", async () => {
    for (const p of pairs)
      expect(await answer(`/compare/${p.b}-vs-${p.a}`), p.slug).toEqual({ status: 308, location: `${FAVEIQ}/afrobeats/compare/${p.slug}` });
  }, 30_000);

  it("a moved page's share picture is left to the proxy, which can drop the query (tests/movedPictures.test.ts)", async () => {
    const PAGES = ["/afrobeats", "/afrobeats/wizkid", "/afrobeats/wizkid/charts", "/afrobeats/wizkid/live", "/compare",
      "/compare/wizkid-vs-davido", "/compare/burna-boy-vs-wizkid", "/compare/in", "/compare/in/portugal", "/records/tours/revenue/countries",
      // Burna Boy's moved pages answer at their exact address only, so their own pictures are served here as before.
      ...BURNA_PAGES.map(([from]) => from)];
    for (const page of PAGES)
      for (const picture of ["/opengraph-image", "/opengraph-image/6ypyoi", "/opengraph-image/6ypyoi?8cf474df9b22a532"])
        expect(await answer(page + picture), page + picture).toEqual(STAYS);
    // Negative control: only a whole segment of that name is a picture.
    for (const near of ["/afrobeats/opengraph-images", "/afrobeats/wizkid/my-opengraph-image", "/compare/in/opengraph-image-x"])
      expect((await answer(near)).status, near).toBe(308);
  });
});

describe("27 Dec 2026: Burna Boy's pairs and pages go to FaveIQ, and the rest of his stays here", () => {
  it("his 24 pairs, asked either way round, go in one hop to FaveIQ's order, which is his name first", async () => {
    for (const p of burnaPairs) {
      expect(p.slug.startsWith(`${BURNA}-vs-`), p.slug).toBe(true);
      const twin = `${FAVEIQ}/afrobeats/compare/${p.slug}`;
      expect(await answer(`/compare/${p.slug}`), p.slug).toEqual({ status: 308, location: twin });
      expect(await answer(`/compare/${p.b}-vs-${p.a}`), p.slug).toEqual({ status: 308, location: twin });
      expect(movedTo(`/compare/${p.slug}`), p.slug).toBe(twin);
    }
  });

  it("his pages that FaveIQ has no page for, and the rest of the site, answer here", async () => {
    for (const path of ["/", "/music", "/music/listeners", "/records/by-the-numbers", "/records/cars", "/records/visualized", "/analysis", "/on-this-day", "/dai-dai", "/updates", "/methodology"]) {
      expect(await answer(path), path).toEqual(STAYS);
      expect(movedTo(path), path).toBeNull();
    }
    // Negative control: near misses of the moved addresses are not caught.
    for (const path of ["/records/award", "/timelines", "/records/tours/festivals-2025", "/certification", "/live-chart"]) {
      expect(await answer(path), path).toEqual(STAYS);
      expect(movedTo(path), path).toBeNull();
    }
  });

  it("the old tour addresses go to his tours on FaveIQ in one hop", async () => {
    for (const path of ["/tour", "/records/tours/shows"]) expect(await answer(path), path).toEqual({ status: 308, location: `${FAVEIQ}/afrobeats/burna-boy/career/tours` });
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
      ...BURNA_PAGES,
    ];
    for (const [from, twin] of bare) expect(rules.find((r: { source: string }) => r.source === from)?.destination, from).toBe(twin);
    // Negative control: the two rules as #561 merged them.
    for (const merged of [`${FAVEIQ}/afrobeats/:path*`, `${FAVEIQ}/afrobeats/box-office/countries/:path*`]) expect(merged).toMatch(optionalCatchAll);
  });
});

describe("launch day: faveiqMove.ts answers a link the way the redirects do", () => {
  it("keeps a fragment, and leaves absolute and protocol-relative links alone", () => {
    expect(siteHref("/compare/in/portugal#table")).toBe(`${FAVEIQ}/afrobeats/compare/in/portugal#table`);
    expect(siteHref("/compare/burna-boy-vs-wizkid#result")).toBe(`${FAVEIQ}/afrobeats/compare/burna-boy-vs-wizkid#result`);
    expect(siteHref("https://burnaboystats.com/afrobeats")).toBe("https://burnaboystats.com/afrobeats");
    expect(siteHref("//afrobeats")).toBe("//afrobeats");
    expect(siteHref("/certifications#country=us")).toBe(`${FAVEIQ}/afrobeats/burna-boy#country=us`);
    expect(siteHref("/records/by-the-numbers")).toBe("/records/by-the-numbers");
  });
});

describe("launch day: the sitemap and llms.txt list no moved address", () => {
  const urls = sitemap().map((e) => new URL(e.url).pathname);

  it("the sitemap keeps what stays, and nothing that moved", () => {
    expect(urls.filter((p) => movedTo(p) !== null)).toEqual([]);
    expect(urls.filter((p) => p.startsWith("/compare"))).toEqual([]);
    for (const p of ["/music", "/records/by-the-numbers", "/records/cars", "/records/visualized", "/methodology"]) expect(urls, p).toContain(p);
  });

  it("negative control: the check would see a moved address in the list", () => {
    expect([...urls, "/afrobeats/wizkid"].filter((p) => movedTo(p) !== null)).toEqual(["/afrobeats/wizkid"]);
  });

  it("llms.txt links no moved page", async () => {
    const text = await llms().text();
    const paths = [...text.matchAll(/https:\/\/burnaboystats\.com(\/[^\s)]*)/g)].map((m) => m[1]);
    expect(paths.length).toBeGreaterThan(10);
    expect(paths.filter((p) => movedTo(p) !== null)).toEqual([]);
    expect(text).not.toMatch(/burnaboystats\.com\/(?:afrobeats|compare|certifications|live-charts|timeline)\b|\/records\/tours\/revenue\/countries/);
    // Burna Boy's moved pages are named at their FaveIQ addresses.
    expect(text).toContain(`${FAVEIQ}/afrobeats/burna-boy/career`);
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
