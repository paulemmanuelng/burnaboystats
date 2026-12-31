// @vitest-environment node
import { describe, it, expect } from "vitest";
import { AsyncLocalStorage } from "node:async_hooks";
import { NextRequest } from "next/server";
import nextConfig from "../next.config.mjs";
import { config, proxy } from "../proxy";
import { movedPicture, movedTo } from "../app/lib/faveiqMove";
import { afrobeatsArtists } from "../app/data/afrobeats";
import { LIVE_BOARDS } from "../app/data/liveBoards";
import { allPairs, pairSlug } from "../app/lib/comparePairs";
import { certCountryCodes, countrySlug } from "../app/lib/certCountry";

// Next's server modules read AsyncLocalStorage off the global, which `next
// start` sets up and a test runner does not; set it before loading them.
(globalThis as { AsyncLocalStorage?: unknown }).AsyncLocalStorage ??= AsyncLocalStorage;
const { unstable_doesMiddlewareMatch, unstable_getResponseFromNextConfig } = await import("next/experimental/testing/server");

/**
 * The share pictures of the pages that moved to FaveIQ (Paul, 16 Dec 2026,
 * asked whether to point the old picture addresses to FaveIQ's cards: "Fix
 * them"). X still asks for them, for links posted before the move: 608 of its
 * 1,330 picture requests in 23 hours. The pages' redirects sent each to the
 * same path on FaveIQ, a 404 there.
 *
 * A request is read the way the site reads one: next.config.mjs's redirects
 * first, then the proxy, if its matcher takes the path.
 */
const SITE = "https://burnaboystats.com";
const FAVEIQ = "https://faveiq.com";
// Any client may have a picture: X asks for them as a plain desktop Chrome.
const X_PICTURES = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

type Answer = { by: "config" | "proxy" | "site"; status: number; location: string | null };
async function ask(path: string, ua: string = X_PICTURES): Promise<Answer> {
  const url = SITE + path;
  const first = await unstable_getResponseFromNextConfig({ url, nextConfig });
  if (first.status !== 200) return { by: "config", status: first.status, location: first.headers.get("location") };
  if (!unstable_doesMiddlewareMatch({ config, nextConfig, url })) return { by: "site", status: 200, location: null };
  const res = proxy(new NextRequest(url, { headers: { "user-agent": ua } }));
  const location = res.headers.get("location");
  return location ? { by: "proxy", status: res.status, location } : { by: "site", status: res.status, location: null };
}
const toCard = (card: string): Answer => ({ by: "proxy", status: 308, location: `${FAVEIQ}/api/og/afrobeats${card}/og.png` });
const STAYS: Answer = { by: "site", status: 200, location: null };

describe("a moved page's share picture goes to FaveIQ's card for the same page", () => {
  // Addresses X asked for on 15 and 16 Dec 2026, one of each kind of page, with
  // the query every picture address carries. The cards are typed from FaveIQ's
  // own rule (a page's path under /api/og, then og.png), not from faveiqMove.ts.
  const ASKED: [string, string][] = [
    ["/afrobeats/opengraph-image/1twwwcr", ""],
    ["/afrobeats/wizkid/opengraph-image/6ypyoi", "/wizkid"],
    ["/afrobeats/wizkid/charts/opengraph-image/sh58ib", "/wizkid/charts"],
    ["/afrobeats/wizkid/live/opengraph-image/1axeaoc", "/wizkid/live"],
    ["/compare/opengraph-image/8l5d5o", "/compare"],
    ["/compare/wizkid-vs-davido/opengraph-image/1pxr6sv", "/compare/wizkid-vs-davido"],
    ["/compare/in/opengraph-image/1j43i9j", "/compare/in"],
    ["/compare/in/denmark/opengraph-image/5zd5qn", "/compare/in/denmark"],
    ["/records/tours/revenue/countries/opengraph-image/10p21yj", "/box-office/countries"],
  ];

  it("each kind: one 308, with the query dropped", async () => {
    for (const [asked, card] of ASKED)
      for (const query of ["", "?8cf474df9b22a532", "?8cf474df9b22a532&utm_source=x"])
        expect(await ask(asked + query), asked + query).toEqual(toCard(card));
  });

  it("whatever the picture's id, which changes with the card's figures, and with none", async () => {
    for (const end of ["", "/1847ptt", "/an-older-id"]) expect(await ask(`/afrobeats/davido/opengraph-image${end}`), end).toEqual(toCard("/davido"));
  });

  it("every moved page has one", async () => {
    const pages = [
      "/afrobeats",
      ...afrobeatsArtists.map((a) => `/afrobeats/${a.slug}`),
      ...afrobeatsArtists.filter((a) => a.charts.length > 0).map((a) => `/afrobeats/${a.slug}/charts`),
      ...LIVE_BOARDS.map((b) => `/afrobeats/${b.slug}/live`),
      "/compare",
      ...allPairs().map(([a, b]) => pairSlug(a, b)).map((slug) => `/compare/${slug}`),
      "/compare/in",
      ...certCountryCodes().map((c) => `/compare/in/${countrySlug(c)}`),
      "/records/tours/revenue/countries",
    ];
    // Burna Boy's 24 pairs since 27 Dec 2026, 28 since 31 Dec 2026; his other moved pages keep their pictures (below).
    expect(pages.length, "the moved section, as tests/faveiqMove.test.ts counts it, less his 12 pages").toBe(528 - 3 - 1);
    for (const page of pages) {
      const twin = new URL(movedTo(page) ?? "").pathname;
      expect(await ask(`${page}/opengraph-image/x1?y2`), page).toEqual({ by: "proxy", status: 308, location: `${FAVEIQ}/api/og${twin}/og.png` });
    }
    // The whole redirect table, once per page: the 406 pages took 3.9 s on GitHub's
    // runner (main, 31 Dec 2026), and the 524 since the four who joined that day
    // took 6.0 s, past vitest's 5 s default.
  }, 30_000);

  it("for anyone who asks, a preview fetcher or a script", async () => {
    for (const ua of ["Twitterbot/1.0", "WhatsApp/2.23.20.0 A", "curl/8.7.1", ""]) expect(await ask("/afrobeats/tems/opengraph-image/104qvv4?x", ua), ua).toEqual(toCard("/tems"));
  });
});

describe("what stays here keeps its own picture", () => {
  it("the pages that stay, and Burna Boy's pages that moved by their exact address", async () => {
    const pages = ["", "/certifications", "/dai-dai", "/records", "/records/tours/revenue", "/timeline", "/records/cars/mclaren-senna", "/api"];
    for (const page of pages) {
      expect(await ask(`${page}/opengraph-image/x1?y2`), page).toEqual(STAYS);
      expect(movedPicture(`${page}/opengraph-image/x1`), page).toBeNull();
    }
  });

  it("the moved pages themselves still go to their own FaveIQ page, query kept", async () => {
    expect(await ask("/afrobeats/wizkid?view=country")).toEqual({ by: "config", status: 308, location: `${FAVEIQ}/afrobeats/wizkid?view=country` });
    for (const page of ["/afrobeats/wizkid", "/compare/in/denmark", "/opengraph-image/x1", "/faveiq/opengraph-image/x1"]) expect(movedPicture(page), page).toBeNull();
  });

  it("negative control: the page rules alone would keep the query, which FaveIQ's cards refuse", async () => {
    // The rule as it was until 16 Dec 2026, the picture included.
    const before = { ...nextConfig, redirects: async () => [{ source: "/afrobeats/:path+", destination: `${FAVEIQ}/api/og/afrobeats/:path+`, permanent: true }] };
    const res = await unstable_getResponseFromNextConfig({ url: `${SITE}/afrobeats/wizkid/og.png?8cf474df9b22a532`, nextConfig: before });
    expect(new URL(res.headers.get("location") ?? "").search).toMatch(/^\?8cf474df9b22a532/);
  });
});
