import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), prefetch: vi.fn(), replace: vi.fn(), back: vi.fn() }),
  usePathname: () => "/compare",
  useSearchParams: () => new URLSearchParams(),
  notFound: () => {
    throw new Error("notFound()");
  },
}));
vi.mock("next/link", () => ({
  default: ({ href, children, ...rest }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

import ComparePage, { generateMetadata as compareMeta } from "../app/compare/page";
import PairPage, { generateMetadata as pairMeta } from "../app/compare/[pair]/page";
import InPage, { metadata as inMeta } from "../app/compare/in/page";
import CountryPage, { generateMetadata as countryMeta } from "../app/compare/in/[country]/page";
import { GET as viewRoute } from "../app/api/v1/compare/view/route";
import { GET as pairRoute } from "../app/api/v1/compare/[pair]/route";
import { GET as inRoute } from "../app/api/v1/compare/in/route";
import { GET as countryRoute } from "../app/api/v1/compare/in/[country]/route";
import { allPairs, pairCopy, pairSlug, parsePair } from "../app/lib/comparePairs";
import { certCountryCodes, countrySlug } from "../app/lib/certCountry";
import { comparableArtists } from "../app/lib/certUnits";
import { comparisonFigures, countryFigures, plaqueFigures } from "../app/lib/pageFigures";
import { compareView, ENGINE_CACHE_CONTROL, normalise } from "../app/lib/boardFeeds/compare";
import { FEED_SCHEMAS, schemaErrors } from "../app/lib/boardFeeds/schema";
import { contentHashOf } from "../app/lib/boardFeeds/envelope";
import { LIVE_CACHE_CONTROL } from "../app/lib/api";
import { lastModFor } from "../app/lib/routeStamps";

/**
 * The compare engine API (FaveIQ feed spec §5) and its three static feeds
 * (4.6): the same numbers and words as burnaboystats' own compare pages for
 * the same state — every pair, every market, the index and a spread of query
 * states, each held to the rendered page (§5.4, §8).
 */

type Any = any;
const req = (path: string) => new Request(`https://burnaboystats.com${path}`);
const read = async (res: Response) => ({ status: res.status, headers: res.headers, body: (await res.json()) as Any });

/** The page's text as a reader gets it, its note marks (FaveIQ's to place) out. */
const text = (el: React.ReactElement) =>
  renderToStaticMarkup(el)
    .replace(/<[^>]+>/g, "")
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/ ?[¹†‡§¶]/g, "");

const PAIRS = allPairs().map(([a, b]) => pairSlug(a, b));
const COUNTRIES = certCountryCodes().map(countrySlug);

/** Every place a view prints a figure or a sentence the page prints too. */
function expectWordsOnPage(view: Any, page: string, label: string) {
  const w = view.words;
  expect(page, `${label} h1`).toContain(w.h1);
  if (w.pairLine) expect(page, `${label} pairLine`).toContain(w.pairLine);
  if (w.lede) expect(page, `${label} lede`).toContain(`${w.lede.before}${w.lede.em ?? ""}${w.lede.after}`);
  if (w.leadLine) expect(page, `${label} leadLine`).toContain(`${w.leadLine.strong}${w.leadLine.rest}`);
  if (w.waiting) expect(page, `${label} waiting`).toContain(w.waiting);
  if (w.nextLead) expect(page, `${label} nextLead`).toContain(w.nextLead);
  if (w.refusal) expect(page, `${label} refusal`).toContain(`${w.refusal.strong}${w.refusal.rest}`);
  if (w.empty) expect(page, `${label} empty`).toContain(w.empty);
  if (view.state.ready || view.state.partial) expect(page, `${label} coverage`).toContain(w.coverage);
  if (view.summary?.lead) expect(page, `${label} summary`).toContain(`${view.summary.lead}${view.summary.rest}`);
  for (const side of ["a", "b"] as const)
    if (view.sides[side]) expect(page, `${label} side ${side}`).toContain(view.sides[side].total.toLocaleString("en-US"));
  for (const r of view.rows) expect(page, `${label} row ${r.country}`).toContain(r.name);
  for (const t of view.collapsed) expect(page, `${label} fold`).toContain(`where only ${t.artist} is certified`);
  if (view.notes.caveats) expect(page, `${label} caveats`).toContain(view.notes.caveats);
  const c = view.country;
  if (c?.kind === "index") {
    expect(page, `${label} index lede`).toContain(c.lede);
    for (const e of c.entries) expect(page, `${label} ${e.name}`).toContain(e.name);
  }
  if (c?.kind === "board") {
    expect(page, `${label} figureMeta`).toContain(c.words.figureMeta);
    expect(page, `${label} next`).toContain(c.words.next.lead);
    if (c.words.sharedLine) expect(page, `${label} shared`).toContain(c.words.sharedLine);
    if (c.moreAtCut) expect(page, `${label} more at cut`).toContain(`+ ${c.moreAtCut.count} more at ${c.moreAtCut.units.toLocaleString("en-US")} units: ${c.moreAtCut.titles.join(", ")}.`);
    for (const n of c.words.notes) expect(page, `${label} note ${n.key}`).toContain(n.text);
    for (const p of c.programs) for (const l of p.lines) expect(page, `${label} ${l.artist.name}`).toContain(l.artist.name);
  }
}

/** What only a comparison's own address sends (23 Dec 2026): its two questions,
 *  their links and a second title. No other state asks anything. */
const questionsOf = (view: Any) => [view.faqs, view.faqLinks, view.seo.withoutBillboard];
const NONE = [[], undefined, undefined];

/** A comparison's answers give the units its own table does, and Nigeria's as
 *  the page counts them: apart, or in both totals. Burna Boy's asks nothing. */
function expectAnswersMatchTable(view: Any, pair: string) {
  const [a, b] = parsePair(pair)!;
  const copy = pairCopy(a, b);
  // The share card, its words and the Dataset still speak of certified units alone.
  expect([view.seo.shareTitle, view.seo.shareDescription, view.seo.dataset.description, view.share.title], pair).toEqual([copy.title, copy.sub, copy.description, copy.title]);
  if ([a.slug, b.slug].includes("burna-boy")) {
    expect(questionsOf(view), pair).toEqual(NONE);
    expect(view.seo.title, pair).toBe(copy.title);
    return;
  }
  expect(view.faqs.map((f: Any) => f.q), pair).toEqual([`Who is bigger, ${a.name} or ${b.name}?`, `Who has more certifications, ${a.name} or ${b.name}?`]);
  expect(view.seo.title.startsWith(`${a.name} vs ${b.name}: Who Is Bigger?`), view.seo.title).toBe(true);
  expect(view.seo.withoutBillboard.title.startsWith(`${a.name} vs ${b.name}: Who Is Bigger?`), pair).toBe(true);
  const [x, y] = [view.sides.a, view.sides.b];
  const fmt = (n: number) => n.toLocaleString("en-US");
  const figures = (p: number, q: number) => [Math.max(p, q), Math.min(p, q)].map((n) => (n === 0 ? "none" : fmt(n)));
  const said = (p: number, q: number) => (p === q ? `they are level: at least ${figures(p, q)[0]} certified units each.` : `${(p > q ? a : b).name} leads: at least ${figures(p, q).join(" certified units to ")}.`);
  // Outside Nigeria, "none" is for an artist with no certification there. One whose certifications there have no
  // published level holds some, and has 0 units.
  const [more, fewer] = x.total >= y.total ? [x, y] : [y, x];
  const outside = more.total === fewer.total ? `${fmt(more.total)} each` : `${fmt(more.total)} to ${fewer.plaquesHeld === 0 ? "none" : fmt(fewer.total)}`;
  for (const who of Object.values(view.faqs[0].a) as string[]) {
    if (view.state.includeNigeria) {
      expect(who, pair).toContain(said(x.total, y.total));
      expect(who, pair).not.toContain("counted on its own line");
    } else {
      if (more.total === 0) expect(who, pair).not.toContain("certified units outside Nigeria");
      else expect(who, pair).toContain(`certified units outside Nigeria (at least ${outside})`);
      if (x.nigeria.units === 0 && y.nigeria.units === 0) expect(who, pair).not.toContain("In Nigeria");
      else expect(who, pair).toContain(`In Nigeria, counted on its own line, ${said(x.nigeria.units, y.nigeria.units)}`);
    }
  }
}

describe("normalising (spec 5.1)", () => {
  it("drops unknown keys, unknown artists, bad values and anything over 200 characters", () => {
    const { query } = normalise(
      new URLSearchParams({ a: "wizkid", b: "nobody", mode: "nonsense", feat: "yes", ng: "maybe", utm_source: "x", qa: "x".repeat(201) }),
    );
    expect(query).toEqual([["a", "wizkid"]]);
  });

  it("collapses equal states to one key, in one order", () => {
    const one = normalise(new URLSearchParams("b=davido&a=wizkid&mode=artists&country=ghana&sa=Essence")).query;
    const two = normalise(new URLSearchParams("a=wizkid&b=davido")).query;
    expect(one).toEqual(two);
    expect(two).toEqual([["a", "wizkid"], ["b", "davido"]]);
  });

  it("keeps a release only in its own format, and a search only while its side is unpicked", () => {
    const songs = normalise(new URLSearchParams("mode=songs&a=wizkid&sa=Essence&qa=ess&b=tems&qb=free")).query;
    expect(songs).toEqual([["mode", "songs"], ["a", "wizkid"], ["b", "tems"], ["sa", "Essence"], ["qb", "free"]]);
    const albums = normalise(new URLSearchParams("mode=albums&a=wizkid&sa=Essence")).query;
    expect(albums).toEqual([["mode", "albums"], ["a", "wizkid"]]);
  });

  it("reads a market by its name or its code, and nothing else in country mode", () => {
    expect(normalise(new URLSearchParams("mode=country&country=UK&a=wizkid&ng=1&all=1")).query).toEqual([["mode", "country"], ["country", "united-kingdom"]]);
    expect(normalise(new URLSearchParams("mode=country&country=atlantis")).query).toEqual([["mode", "country"]]);
  });
});

describe("the engine API route (spec §5)", () => {
  it("never answers 400: junk is dropped and the state echoed", async () => {
    const { status, headers, body } = await read(viewRoute(req("/api/v1/compare/view?a=wizkid&b=%3Cscript%3E&mode=x&ng=2")));
    expect(status).toBe(200);
    expect(headers.get("Cache-Control")).toBe(ENGINE_CACHE_CONTROL);
    expect(headers.get("ETag")).toBe(`"${body.contentHash}"`);
    expect(body.contentHash).toBe(contentHashOf(body.data));
    expect(body.data.query).toEqual([["a", "wizkid"]]);
    expect(schemaErrors(FEED_SCHEMAS.compare, body)).toEqual([]);
  });

  it("answers a reversed pair and an unknown market with the JSON 404", async () => {
    const [x, y] = PAIRS[0].split("-vs-");
    const rev = await read(await pairRoute(req(`/api/v1/compare/${y}-vs-${x}`), { params: Promise.resolve({ pair: `${y}-vs-${x}` }) }));
    expect(rev.status).toBe(404);
    expect(rev.body.error).toBe("not-found");
    const nowhere = await read(await countryRoute(req("/api/v1/compare/in/atlantis"), { params: Promise.resolve({ country: "atlantis" }) }));
    expect(nowhere.status).toBe(404);
  });
});

describe("the static compare feeds equal the pages (spec 4.6, 5.4)", () => {
  it.each(PAIRS)("/compare/%s", async (pair) => {
    const { status, headers, body } = await read(await pairRoute(req(`/api/v1/compare/${pair}`), { params: Promise.resolve({ pair }) }));
    expect(status).toBe(200);
    expect(headers.get("Cache-Control")).toBe(LIVE_CACHE_CONTROL);
    expect(schemaErrors(FEED_SCHEMAS.compare, body), pair).toEqual([]);
    const view = body.data;
    expect(view.state.pairView).toBe(true);
    expect(view.state.ready).toBe(true);
    const meta = await pairMeta({ params: Promise.resolve({ pair }) });
    expect(view.seo.title).toBe(meta.title);
    expect(view.seo.description).toBe(meta.description);
    // A Burna Boy pair canonicals to its burnaboystats page; every other to
    // its FaveIQ twin.
    expect(view.canonical).toBe(pair.includes("burna-boy") ? `https://burnaboystats.com/compare/${pair}` : `/afrobeats/compare/${pair}`);
    // The line under the name and the verdict say so when Nigeria is out of
    // their counts, and only then (23 Dec 2026).
    expect(view.words.pairLine.startsWith("Outside Nigeria, "), view.words.pairLine).toBe(!view.state.includeNigeria);
    expect(view.words.leadLine.rest.includes(" certified units outside Nigeria"), view.words.leadLine.rest).toBe(!view.state.includeNigeria);
    expectAnswersMatchTable(view, pair);
    expectWordsOnPage(view, text(await PairPage({ params: Promise.resolve({ pair }) })), pair);
  });

  it("/compare/in", async () => {
    const { body } = await read(inRoute());
    expect(schemaErrors(FEED_SCHEMAS.compare, body)).toEqual([]);
    expect(body.data.seo.title).toBe(inMeta.title);
    expect(body.data.country.entries.length).toBe(30); // Central America since 17 Dec 2026, Finland since 21 Dec
    expect(questionsOf(body.data)).toEqual(NONE);
    expectWordsOnPage(body.data, text(await InPage()), "/compare/in");
  });

  it.each(COUNTRIES)("/compare/in/%s", async (country) => {
    const { status, body } = await read(await countryRoute(req(`/api/v1/compare/in/${country}`), { params: Promise.resolve({ country }) }));
    expect(status).toBe(200);
    expect(schemaErrors(FEED_SCHEMAS.compare, body), country).toEqual([]);
    const meta = await countryMeta({ params: Promise.resolve({ country }) });
    expect(body.data.seo.title).toBe(meta.title);
    expect(body.data.seo.description).toBe(meta.description);
    expect(questionsOf(body.data), country).toEqual(NONE);
    expectWordsOnPage(body.data, text(await CountryPage({ params: Promise.resolve({ country }) })), country);
  });
});

describe("each country page is sent as a dataset (22 Dec 2026)", () => {
  const params = (country: string) => ({ params: Promise.resolve({ country }) });
  /** The day the sitemap gives a page. */
  const dayOf = (path: string) => lastModFor(path)!.toISOString().slice(0, 10);
  const datasetOf = async (query: string) => (await read(viewRoute(req(`/api/v1/compare/view?${query}`)))).body.data.seo.dataset;

  it.each(COUNTRIES)("/compare/in/%s says what the page shows, and the day it last changed", async (country) => {
    const { body } = await read(await countryRoute(req(`/api/v1/compare/in/${country}`), params(country)));
    const { seo, country: board } = body.data;
    const page = text(await CountryPage(params(country)));
    // Whether anything there has a price, and the country's name in a sentence,
    // as the page itself prints them.
    const priced = !page.includes("publishes no unit threshold, so these certifications are listed here and never summed");
    const [, where] = page.match(/Every certification the [a-z-]+ artists hold in (.+?)(?:, priced at|\. )/)!;
    expect(where.replace(/^the /, "")).toBe(board.name);
    expect(seo.dataset).toEqual({
      name: `${priced ? "Certified units" : "Certifications"} in ${where}, by Afrobeats artist`,
      description: (await countryMeta(params(country))).description,
      keywords: priced ? [board.name, "certified units", "certifications", "Afrobeats"] : [board.name, "certifications", "Afrobeats"],
      variableMeasured: priced
        ? ["Certified units (floor) per artist", "Certifications per artist", "Highest certification per artist"]
        : ["Certifications per artist", "Highest certification per artist"],
      dateModified: dayOf(`/compare/in/${country}`),
      about: [],
    });
    expect(body.dataAsOf).toBe(seo.dataset.dateModified);
    // The page had no Dataset before that day, so no earlier day is true of it.
    expect(seo.dataset.dateModified >= "2026-12-22", `${country}: ${seo.dataset.dateModified}`).toBe(true);
    if (!priced) expect([seo.dataset.name, ...seo.dataset.keywords, ...seo.dataset.variableMeasured].join(" ")).not.toMatch(/unit/i);
  });

  it("Colombia, where nothing is priced, promises no units; the United Kingdom does", async () => {
    expect((await datasetOf("mode=country&country=colombia")).name).toBe("Certifications in Colombia, by Afrobeats artist");
    expect((await datasetOf("mode=country&country=united-kingdom")).name).toBe("Certified units in the United Kingdom, by Afrobeats artist");
  });

  it("no other country view is one: the index, and a table without featured appearances", async () => {
    // Finland's one award is a feature, so without features its table is empty.
    for (const query of ["mode=country", "mode=country&feat=0", "mode=country&country=nigeria&feat=0", "mode=country&country=finland&feat=0"])
      expect(await datasetOf(query), query).toBeUndefined();
    const index = (await read(inRoute())).body;
    expect(index.data.seo.dataset).toBeUndefined();
    // The index carries its own page's day too.
    expect(index.dataAsOf).toBe(dayOf("/compare/in"));
  });
});

describe("an award known from an announcement (22 Dec 2026)", () => {
  it("neither page says so, and neither is dated the day a register lists it; the artist's own list is", async () => {
    const [a, b] = allPairs()[0];
    const artist = comparableArtists.find((x) => x.slug === a.slug)!;
    const awards = artist.releases.flatMap((r) => r.certs as Any[]).filter((c) => !c.source);
    const codes = [...new Set(awards.map((c) => c.c as string))].slice(0, 3);
    const site = async () => ({
      pages: [
        renderToStaticMarkup(await PairPage({ params: Promise.resolve({ pair: pairSlug(a, b) }) })),
        ...(await Promise.all(codes.map((c) => CountryPage({ params: Promise.resolve({ country: countrySlug(c) }) })))).map((el) => renderToStaticMarkup(el)),
      ],
      figures: JSON.stringify([comparisonFigures(a.slug, b.slug), codes.map(countryFigures)]),
    });
    const [was, own] = [await site(), JSON.stringify(plaqueFigures(artist))];
    for (const c of awards) c.source = "announcement";
    try {
      expect(await site()).toEqual(was);
      expect(JSON.stringify(plaqueFigures(artist))).not.toBe(own);
    } finally {
      for (const c of awards) delete c.source;
    }
  });
});

/** A spread of the tool's other states: arrival, one side either way, the
 *  refusals, both record modes, the switches, and Show all. */
const STATES = [
  "",
  "a=wizkid",
  "b=tems",
  "a=davido&b=davido",
  "a=wizkid&b=davido&ng=0",
  "a=seyi-vibez&b=asake&ng=1",
  "a=burna-boy&b=wizkid&feat=0",
  "a=burna-boy&b=wizkid&all=1",
  "a=tyla&b=ayra-starr&all=1&feat=0",
  "mode=songs",
  "mode=songs&a=wizkid",
  "mode=songs&a=wizkid&sa=Essence",
  "mode=songs&a=wizkid&sa=Essence&b=tems",
  "mode=songs&a=wizkid&sa=Essence&b=tems&sb=Essence",
  "mode=songs&a=rema&sa=Calm%20Down&b=burna-boy&sb=Last%20Last",
  "mode=albums&a=burna-boy&b=wizkid",
  "mode=albums&a=burna-boy&sa=Love%2C%20Damini&b=wizkid&sb=Made%20in%20Lagos",
  "mode=country&feat=0",
  "mode=country&country=nigeria&feat=0",
  // Certified on a feature alone, so this board is empty (21 Dec 2026).
  "mode=country&country=finland&feat=0",
];

describe("the engine API equals the tool, state by state (spec 5.4)", () => {
  it.each(STATES)("/compare?%s", async (qs) => {
    const { body } = await read(viewRoute(req(`/api/v1/compare/view?${qs}`)));
    expect(schemaErrors(FEED_SCHEMAS.compare, body), qs).toEqual([]);
    const sp = Object.fromEntries(body.data.query);
    const meta = await compareMeta({ searchParams: Promise.resolve(sp) });
    // The tool's own title names Burna Boy first; FaveIQ's is neutral.
    if (meta.title !== "Compare Certified Units — Burna Boy vs Wizkid & More") expect(body.data.seo.title, qs).toBe(meta.title);
    else expect(body.data.seo.title).toBe("Compare Certified Units — Afrobeats Artists Head to Head");
    expect(body.data.seo.description, qs).toBe(meta.description);
    expect(questionsOf(body.data), qs).toEqual(NONE);
    expectWordsOnPage(body.data, text(await ComparePage({ searchParams: Promise.resolve(sp) })), qs || "arrival");
  });

  it("a comparison with a switch thrown shows other figures than its answers give: it asks nothing and keeps the tool's title", async () => {
    for (const also of ["", "&feat=0", "&ng=1", "&ng=0", "&all=1"]) {
      const { body } = await read(viewRoute(req(`/api/v1/compare/view?a=rema&b=asake${also}`)));
      expect(questionsOf(body.data), also).toEqual(NONE);
      expect(body.data.seo.title, also).toBe("Rema vs Asake: Certified Units Compared");
    }
  });

  it("the view is the static feed's for the same state", () => {
    const pair = PAIRS[5];
    const [a, b] = pair.split("-vs-");
    const view = compareView({ a, b });
    expect(view.rows).toEqual(compareView({ a, b }, { path: `/compare/${pair}` }).rows);
  });
});

describe("the compare feeds: neutral and FaveIQ's paths (spec §1, §8)", () => {
  it("no field singles one artist out, and every link in the section is a FaveIQ path", async () => {
    const bodies: Any[] = [];
    for (const qs of STATES) bodies.push((await read(viewRoute(req(`/api/v1/compare/view?${qs}`)))).body);
    for (const pair of PAIRS.slice(0, 25)) bodies.push((await read(await pairRoute(req(""), { params: Promise.resolve({ pair }) }))).body);
    for (const country of COUNTRIES) bodies.push((await read(await countryRoute(req(""), { params: Promise.resolve({ country }) }))).body);
    const walk = function* (v: unknown, path = "$"): Generator<[string, string, unknown]> {
      if (Array.isArray(v)) for (let i = 0; i < v.length; i++) yield* walk(v[i], `${path}[${i}]`);
      else if (v && typeof v === "object")
        for (const [k, x] of Object.entries(v)) {
          yield [path, k, x];
          yield* walk(x, `${path}.${k}`);
        }
    };
    for (const body of bodies)
      for (const [path, key, value] of walk(body.data)) {
        expect(/^(his|isBurna)$|^his[A-Z]/.test(key), `${body.endpoint} ${path}.${key}`).toBe(false);
        // `gold` as a flag is the "this is him" highlight; as a threshold
        // (a programme's Gold level) it is a number.
        if (key === "gold") expect(typeof value, `${body.endpoint} ${path}.gold`).not.toBe("boolean");
        if (typeof value !== "string" || key === "endpoint") continue;
        if (value.startsWith("/")) expect(value.startsWith("/afrobeats"), `${body.endpoint} ${path}.${key} = ${value}`).toBe(true);
        if (/^https:\/\/burnaboystats\.com/.test(value) && key !== "canonical")
          expect(value, `${body.endpoint} ${path}.${key}`).toMatch(/^https:\/\/burnaboystats\.com\/(methodology|api\/|#)/);
      }
  });
});
