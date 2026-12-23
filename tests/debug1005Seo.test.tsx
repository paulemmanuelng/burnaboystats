import { describe, it, expect, vi } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), prefetch: vi.fn(), replace: vi.fn(), back: vi.fn() }),
  usePathname: () => "/",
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

import sitemap from "../app/sitemap";
import { siteUrl } from "../app/site";
import { afrobeatsArtists, pageStamp, chartPageStamp, AFROBEATS_LAST_CHART_SWEEP, BURNA, certCount } from "../app/data/afrobeats";
import { CERTS_STAMP, COUNTRIES } from "../app/data/certifications";
import pageDates from "../app/data/boardPageDates.json";
import { PAGE_WORDS_ON } from "../app/data/pageWordsOn";
import { CERT_THRESHOLDS } from "../app/data/certThresholds";
import { allPairs, pairSlug } from "../app/lib/comparePairs";
import { comparableArtists, unitsForCert } from "../app/lib/certUnits";
import { countryBoards } from "../app/lib/certCountry";
import { liveTitleRows } from "../app/lib/liveChartMeta";
import { longDate } from "../app/lib/searchSnippets";
import { LIVE_BOARDS } from "../app/data/liveBoards";
import { songCardStats, albumCardStats } from "../app/lib/musicCards";
import { cardSig } from "../app/lib/boardCards";
import { ANALYSIS_STAMP } from "../app/lib/analysisStamp";
import { searchDocs } from "../app/lib/searchIndex";
import { totalAwards } from "../app/data/certifications";
import ArtistPage, { generateMetadata as artistMetadata } from "../app/afrobeats/[artist]/page";
import ArtistChartsPage from "../app/afrobeats/[artist]/charts/page";
import { generateMetadata as liveMetadata } from "../app/afrobeats/[artist]/live/page";
import PairPage from "../app/compare/[pair]/page";
import AfrobeatsPage from "../app/afrobeats/page";
import AnalysisPage from "../app/analysis/page";
import UnmergePage from "../app/analysis/spotify-unmerge/page";
import MethodologyPage from "../app/methodology/page";
import { movedTo } from "../app/lib/faveiqMove";
import { lastModFor } from "../app/lib/routeStamps";

// The SEO, share-card and site-wide copy findings of the debug pass of
// 5 Oct 2026. Each negative control is what the live site served that day.

const read = (p: string) => readFileSync(join(process.cwd(), p), "utf8");
const ldOf = (html: string) =>
  [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]) as Record<string, unknown>);
const rows = sitemap();
const lastmod = (path: string) => {
  // Moved to FaveIQ on launch day (S2): no sitemap row here, so the date is
  // the stamp that row printed, which still dates FaveIQ's feeds (lastModFor).
  const r = movedTo(path) ? { lastModified: lastModFor(path) } : rows.find((x) => x.url === `${siteUrl}${path}`);
  return r?.lastModified ? new Date(r.lastModified).toISOString().slice(0, 10) : undefined;
};
const swept = afrobeatsArtists.filter((a) => a.swept);
const bySlug = (slug: string) => afrobeatsArtists.find((a) => a.slug === slug)!;

// ── afrobeatsB-04 ────────────────────────────────────────────────────────────
describe("a page that prints chart rows is dated no earlier than the chart sweep that wrote them", () => {
  it("chartPageStamp is the later of the plaque stamp and the last chart sweep", () => {
    for (const a of swept) expect(chartPageStamp(a), a.slug).toBe([pageStamp(a), AFROBEATS_LAST_CHART_SWEEP].sort().at(-1));
  });

  it("the sitemap dates both pages by it, and each by its own new words too, for every artist whose pages print chart rows", () => {
    for (const a of swept.filter((x) => x.charts.length > 0)) {
      // Both pages also answer questions: new words date them too, the artist's
      // since 22 Dec 2026 and the charts page since 23 Dec.
      expect(lastmod(`/afrobeats/${a.slug}/charts`), a.slug).toBe([chartPageStamp(a), PAGE_WORDS_ON.charts].sort().at(-1));
      expect(lastmod(`/afrobeats/${a.slug}`), a.slug).toBe([chartPageStamp(a), PAGE_WORDS_ON.artists].sort().at(-1));
      expect(chartPageStamp(a) >= AFROBEATS_LAST_CHART_SWEEP, a.slug).toBe(true);
    }
    // Seyi Vibez's routes served 6 Sep on 5 Oct 2026, his plaque stamp then.
    // The board-title edits of the same debug pass (#428) moved his pageStamp
    // past the chart sweep since; the negative control is the shipped date.
    expect(chartPageStamp(bySlug("seyi-vibez"))).not.toBe("2026-09-06");
  });

  // Asake was the case until 7 Oct 2026, when the Rule C refile (no register
  // read) moved his pageStamp past the chart sweep; Oxlade until 23 Dec 2026,
  // when the board's research gave him two new peaks. No artist's stamp predates
  // the sweep now, so the rule itself is read on one that would (his of 26 Sep),
  // and his pages on the day they do declare.
  it("a plaque stamp older than the chart sweep gives way to it, and Oxlade's pages declare the later day in their Dataset", async () => {
    const before = { slug: "no-one", verifiedOn: "2026-09-26" };
    expect(pageStamp(before)).toBe("2026-09-26");
    expect(chartPageStamp(before)).toBe(AFROBEATS_LAST_CHART_SWEEP);
    const oxlade = bySlug("oxlade");
    expect(pageStamp(oxlade) > AFROBEATS_LAST_CHART_SWEEP).toBe(true);
    const dated = async (el: Promise<React.ReactElement>) =>
      ldOf(renderToStaticMarkup(await el)).find((n) => n["@type"] === "Dataset")?.dateModified;
    expect(await dated(ArtistChartsPage({ params: Promise.resolve({ artist: "oxlade" }) }))).toBe(chartPageStamp(oxlade));
    expect(await dated(ArtistPage({ params: Promise.resolve({ artist: "oxlade" }) }))).toBe(chartPageStamp(oxlade));
    // Negative control: pageStamp alone, the date these routes carried.
    expect(chartPageStamp(before)).not.toBe(pageStamp(before));
    // A later edit made without a register read is kept (D-05): CKay's 3 Oct,
    // Olamide's 7 Oct (the Rule C refile).
    for (const slug of ["ckay", "olamide"]) {
      expect(pageStamp(bySlug(slug)) > AFROBEATS_LAST_CHART_SWEEP, slug).toBe(true);
      expect(chartPageStamp(bySlug(slug)), slug).toBe(pageStamp(bySlug(slug)));
    }
  });
});

// ── compareB-02 / compareA-10 ────────────────────────────────────────────────
describe("the /compare routes are dated by the same helper the sitemap uses", () => {
  it("a pair page's Dataset says what its sitemap row says — the 48 Tems, Olamide and CKay pairs included", async () => {
    // Olamide and CKay: both pages had been edited without a register read, so
    // the pair's Dataset, dated by the newer verifiedOn, was behind its row.
    const pair = allPairs().find(([a, b]) => new Set([a.slug, b.slug]).has("olamide") && new Set([a.slug, b.slug]).has("ckay"))!;
    const slug = pairSlug(pair[0], pair[1]);
    const html = renderToStaticMarkup(await PairPage({ params: Promise.resolve({ pair: slug }) }));
    const date = ldOf(html).find((n) => n["@type"] === "Dataset")?.dateModified;
    expect(date).toBe(lastmod(`/compare/${slug}`));
    // Since 22 Dec 2026 the day the pair's own figures last changed, or the day
    // every pair page got new words (app/lib/pageDates.ts), and no longer the
    // newest of the two artists' days and the register reads.
    expect(date).toBe([pageDates.comparisons["ckay-vs-olamide"].on, PAGE_WORDS_ON.comparisons].sort().at(-1));
  });

  it("the /compare index is dated by the newest plaque list it orders its chips by", () => {
    expect(lastmod("/compare")).toBe([...swept.map(pageStamp), CERTS_STAMP].sort().at(-1));
    expect(lastmod("/compare")! > "2026-09-23").toBe(true); // what the sitemap said on 5 Oct
  });

  it("the finished /naija66 page is not advertised as changing daily", () => {
    expect(rows.find((r) => r.url === `${siteUrl}/naija66`)?.changeFrequency).toBe("monthly");
  });
});

// ── compareA-13 ─────────────────────────────────────────────────────────────
describe("the /compare share cards claim only the pricing the data supports", () => {
  // The wording is the boards pass's (#428, compareIn-04): "priced country by
  // country" / "priced market by market", no "each" — Greece's plaques are
  // priced at IFPI's June 2013 level and Colombia's not at all.
  it("today two Colombian plaques cannot be priced, so neither card says 'each'", () => {
    const certs = comparableArtists.flatMap((a) => a.releases.flatMap((r) => r.certs.map((c) => ({ c, r }))));
    const priced = certs.filter(({ c, r }) => unitsForCert(c, r.format).units !== null).length;
    expect(certs.length - priced).toBeGreaterThan(0);
    const shipped = /each priced at its own body's threshold/;
    // Negative control: the /compare/in card's sub line as it shipped (main at
    // e6ebef4f); the /compare card's ended on the same clause.
    expect("  sub: `${certCountryCodes().length} markets · ${plaques.toLocaleString(\"en-US\")} plaques · each priced at its own body's threshold`,").toMatch(shipped);
    for (const f of ["app/compare/opengraph-image.tsx", "app/compare/in/opengraph-image.tsx"]) expect(read(f), f).not.toMatch(shipped);
    expect(read("app/compare/opengraph-image.tsx")).toContain("· priced country by country`");
    expect(read("app/compare/in/opengraph-image.tsx")).toContain("· priced market by market`");
    const boards = countryBoards();
    expect(boards.reduce((n, b) => n + b.counted, 0)).toBeLessThan(boards.reduce((n, b) => n + b.plaques, 0));
  });
});

// ── seo-03, seo-15, afrobeatsB-05, seo-19 (live) ────────────────────────────
describe("a live page's description and share card read the same rows", () => {
  const description = async (slug: string) => String((await liveMetadata({ params: Promise.resolve({ artist: slug }) })).description);

  // It held Seyi Vibez's alone until 22 Dec 2026. The lead's best place and its
  // charts, then the lead itself, give way when a title is too long for the
  // line, so each is held wherever it is said and must be said wherever it fits.
  it("every description's lead, best position and charts are the card's first row", async () => {
    let named = 0;
    for (const b of LIVE_BOARDS) {
      const charting = liveTitleRows(b.releases);
      const [top] = charting;
      if (!top) continue;
      const d = await description(b.slug);
      // Alone, a release leads nothing: the placements are "with" it.
      const by = charting.length > 1 ? ", led by “" : ", with “";
      const lead = `${by}${top.title}”`;
      const figures = `: best No. ${top.best}, on ${top.reach.toLocaleString("en-US")} chart${top.reach === 1 ? "" : "s"}.`;
      const head = d.split(by)[0].replace(/\.$/, "");
      // The day ends the first half, so a lead worded another way is not passed over.
      expect(head.endsWith(` on ${longDate(b.updated)}`), `${b.slug}: ${d}`).toBe(true);
      if (`${head}${lead}${figures}`.length <= 155) {
        expect(d, b.slug).toContain(`${lead}${figures}`);
        named += 1;
      } else expect(d, b.slug).toBe(`${head}${`${head}${lead}.`.length <= 155 ? lead : ""}.`);
    }
    expect(named).toBeGreaterThan(0);
  });

  it("ties go to the better position on both, so Ruger's lead is the card's first row", () => {
    const rows = [
      { title: "POE", platforms: [{ entries: Array.from({ length: 7 }, (_, i) => ({ position: 104 + i })) }] },
      { title: "RnB", platforms: [{ entries: Array.from({ length: 7 }, (_, i) => ({ position: 68 + i })) }] },
    ];
    // In the data's order, POE first — what the card printed on 5 Oct 2026.
    expect(liveTitleRows(rows).map((r) => r.title)).toEqual(["RnB", "POE"]);
  });

  it("merges a title track's song and album into one row", () => {
    const rows = liveTitleRows([
      { title: "SWAGUU", platforms: [{ entries: [{ position: 3 }, { position: 9 }] }] },
      { title: "SWAGUU", platforms: [{ entries: [{ position: 1 }] }] },
      { title: "GTA", platforms: [{ entries: [{ position: 2 }] }] },
    ]);
    expect(rows).toEqual([
      { title: "SWAGUU", reach: 3, best: 1 },
      { title: "GTA", reach: 1, best: 2 },
    ]);
  });

  // And as the snapshot's own day has them, in the past: a result can show the
  // line weeks after the snapshot, so "right now" beside its figures went.
  it("every description counts placements as placements, on the snapshot's day, inside 155 characters", async () => {
    const wrong = /is on \d+ platform charts|right now/;
    for (const b of LIVE_BOARDS) {
      const d = await description(b.slug);
      expect(d.length, b.slug).toBeLessThanOrEqual(155);
      expect(d, b.slug).not.toMatch(wrong);
      expect(d, b.slug).toMatch(b.placements === 0 ? /had no placement on a platform chart on / : /had [\d,]+ placements? on platform charts /);
      if (b.placements > 0) expect(d, b.slug).toContain(` had ${b.placements.toLocaleString("en-US")} placement`);
      expect(d, b.slug).toContain(` on ${longDate(b.updated)}`);
    }
    // Negative controls: Wizkid's description as it read on 5 Oct 2026, and on
    // 21 Dec 2026.
    expect("Wizkid is on 281 platform charts in 64 countries").toMatch(wrong);
    expect("Wizkid has 336 placements on platform charts in 62 countries right now").toMatch(wrong);
  });

  it("the live card draws three title rows, not four", () => {
    expect(read("app/afrobeats/[artist]/live/opengraph-image.tsx")).toMatch(/const LIVE_CARD_ROWS = 3;/);
    expect(read("app/afrobeats/[artist]/live/opengraph-image.tsx")).not.toMatch(/\.slice\(0, 4\)/);
  });

  it("the charts card holds its chips to two rows", () => {
    // Two rows of chips held at 64px, 12px apart: 140px (B-20 holds each
    // chip's height; tests/boardChartCardChips.test.tsx reads the pixels).
    const src = read("app/afrobeats/[artist]/charts/opengraph-image.tsx");
    expect(src).toContain("maxHeight: 2 * CHIP_H + CHIP_GAP, overflow: \"hidden\"");
    expect(src).toMatch(/const CHIP_H = 64;\s*const CHIP_GAP = 12;/);
  });
});

// ── seo-05 ───────────────────────────────────────────────────────────────────
describe("share-card stat labels go singular at one", () => {
  // The board's artist and charts cards: artistCardStats / chartsCardStats
  // (app/lib/boardCards.ts), held at one and at many in
  // tests/debug1005Boards.test.ts (afrobeatsB-08). The song and album cards
  // build on the same CardStat shape and cardSig.
  it("the song and album tiles, at one and at many", () => {
    expect(songCardStats("#3", 1, 1).map((t) => t.l)).toEqual(["Best peak", "Country", "Cert"]);
    expect(songCardStats("No. 1", 2, 5).map((t) => t.l)).toEqual(["Best peak", "Countries", "Certs"]);
    expect(albumCardStats(null, 1, 1, 14).map((t) => t.l)).toEqual(["Country", "Cert", "Tracks"]);
    expect(albumCardStats(null, 2, 2, 1).map((t) => t.l)).toEqual(["Countries", "Certs", "Track"]);
  });

  it("the live card's three tiles each have a singular", () => {
    const src = read("app/afrobeats/[artist]/live/opengraph-image.tsx");
    for (const [n, one, many] of [
      ["placements", "Placement", "Placements"],
      ["countries", "Country", "Countries"],
      ["services", "Platform", "Platforms"],
    ]) {
      expect(src, many).toContain(`l: b.${n} === 1 ? "${one}" : "${many}"`);
    }
  });

  it("the labels join each card's image id, so a scraped preview re-fetches", () => {
    expect(cardSig(songCardStats("#3", 1, 1))).not.toBe(cardSig([
      { v: "#3", l: "Best peak" },
      { v: "1", l: "Countries" },
      { v: "1", l: "Certs" },
    ]));
    for (const f of [
      "app/music/[song]/opengraph-image.tsx",
      "app/music/albums/[album]/opengraph-image.tsx",
      "app/afrobeats/[artist]/opengraph-image.tsx",
      "app/afrobeats/[artist]/charts/opengraph-image.tsx",
      "app/afrobeats/[artist]/live/opengraph-image.tsx",
    ]) {
      const src = read(f);
      // The live card's labels follow from the figures its id already folds
      // (placements, countries, services); the others fold cardSig.
      if (f.includes("/live/")) expect(src, f).toMatch(/\|\$\{b\.placements\}\|\$\{b\.countries\}\|\$\{b\.numberOnes\}\|\$\{b\.services\}\|/);
      else expect(src, f).toContain("cardSig(");
      // No hard-coded plural label left behind.
      expect(src, f).not.toMatch(/l: "(Countries|Certs|Territories|No\. 1 peaks|Certifications|Chart entries|Placements|Platforms)"/);
      expect(src, f).not.toMatch(/\{t\.reach\} charts/);
    }
  });
});

// ── seo-08 ───────────────────────────────────────────────────────────────────
describe("board artist titles count plaques as plaques", () => {
  it("'Plaques in', like Burna Boy's own certifications title, within 60 characters", async () => {
    for (const a of swept) {
      const t = String((await artistMetadata({ params: Promise.resolve({ artist: a.slug }) })).title);
      expect(t, a.slug).toMatch(/Certifications — \d+ Plaques? in \d+ Countr(y|ies)$/);
      expect(t, a.slug).not.toContain("Awards");
      expect(t.length, a.slug).toBeLessThanOrEqual(60);
    }
    expect("Wizkid Certifications — 159 Awards in 21 Countries").toContain("Awards");
  });
});

// ── seo-09 ───────────────────────────────────────────────────────────────────
describe("the root layout leaves the X card's title and description to openGraph", () => {
  it("sets no twitter title or description of its own", () => {
    const src = read("app/layout.tsx");
    const block = /twitter: \{([\s\S]*?)\n {2}\},/.exec(src)![1];
    expect(block).not.toMatch(/\btitle:|\bdescription:/);
    expect(block).toContain("card:");
    expect(src).not.toContain("Certifications, discography and milestones of the African Giant.\",\n    // The pages");
    expect(src).not.toMatch(/title: "Burna Boy Stats",\n/);
  });
});

// ── seo-10 ───────────────────────────────────────────────────────────────────
describe("the /afrobeats ItemList opens with the board's first row, Burna Boy", () => {
  it("lists him first, the board after him, in descending plaque order", () => {
    const list = ldOf(renderToStaticMarkup(AfrobeatsPage())).map((n) => n.mainEntity as Record<string, unknown> | undefined).find((m) => m?.["@type"] === "ItemList")!;
    const items = list.itemListElement as { position: number; name: string; url: string }[];
    expect(items[0]).toMatchObject({ position: 1, name: "Burna Boy", url: `https://burnaboystats.com${BURNA.href}` });
    expect(list.numberOfItems).toBe(items.length);
    // Every artist on the board, swept or pending, after him.
    expect(items.length).toBe(afrobeatsArtists.length + 1);
    // His count leads every board count, so "Descending" stays true.
    expect(swept.every((a) => certCount(a) < totalAwards())).toBe(true);
    // Negative control: the list opened on Wizkid.
    expect(items[0].name).not.toBe("Wizkid");
  });
});

// ── seo-12 ───────────────────────────────────────────────────────────────────
describe("a page's JSON-LD date is the page's own, not the newest feed date anywhere", () => {
  it("/analysis declares the stamp its sitemap row reports", () => {
    const art = ldOf(renderToStaticMarkup(AnalysisPage())).find((n) => n["@type"] === "Article")!;
    expect(String(art.dateModified).slice(0, 10)).toBe(ANALYSIS_STAMP);
    expect(lastmod("/analysis")).toBe(ANALYSIS_STAMP);
  });

  it("/api, /press and /curator, which the sitemap leaves undated by design, declare no dateModified", () => {
    for (const f of ["app/api/page.tsx", "app/press/page.tsx", "app/curator/page.tsx"]) expect(read(f), f).not.toMatch(/^\s+dateModified:/m);
    for (const p of ["/api", "/press", "/curator"]) expect(lastmod(p), p).toBeUndefined();
  });

  it("/analysis/spotify-unmerge, whose live career figure has no as-of date, declares no dateModified", async () => {
    // It declared lastUpdated — the newest feed date anywhere (10-04 on 5 Oct)
    // — beside a sitemap row on its own feed entries (09-17): two dates for one
    // page (review of the 5 Oct debug PR). The figure that moves is the stats
    // bot's daily career total, which carries no date of its own, so neither
    // value is the page's. datePublished stays.
    const nodes = ldOf(renderToStaticMarkup(await UnmergePage()));
    for (const n of nodes) expect(n.dateModified, String(n["@type"])).toBeUndefined();
    const article = nodes.find((n) => n["@type"] === "Article")!;
    expect(article.datePublished).toBe("2026-08-21");
    expect(read("app/analysis/spotify-unmerge/page.tsx")).not.toMatch(/^\s+dateModified:/m);
  });
});

// ── core-08 ──────────────────────────────────────────────────────────────────
describe("one name per certifying body", () => {
  it("Switzerland is IFPI Switzerland and Colombia's body keeps its accent", () => {
    expect(COUNTRIES.CH.body).toBe("IFPI Switzerland");
    expect(COUNTRIES.CO.body).toBe("Pro Música Colombia");
    // Bare "IFPI" names the umbrella body the Greek levels come from.
    expect(Object.values(COUNTRIES).map((c) => c.body)).not.toContain("IFPI");
  });

  it("the methodology's lists and table use the registers list's names", () => {
    const t = renderToStaticMarkup(<MethodologyPage />).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
    // As the ‡/¶ lists and the threshold table printed them (flag, then name).
    // The dated "Checks that changed our own figures" record keeps its own
    // wording, as the feed's log lines do.
    for (const shipped of ["🇨🇭 IFPI Schweiz", "🇳🇴 IFPI Norge AS", "🇳🇬 TurnTable Certification System of Nigeria", "🇨🇴 PRO MÚSICA", "🇧🇪 BRMA", "🇵🇹 Audiogest"]) {
      expect(t, shipped).not.toContain(shipped);
    }
    expect(t).toContain("🇨🇭 IFPI Switzerland");
    expect(t).toContain("🇵🇹 AFP — AFP/Audiogest raised");
    // Portugal's ‡ note names the certifier its hero names.
    expect(CERT_THRESHOLDS.PT.vintage).toMatch(/^AFP\/Audiogest raised/);
    // The § notes name the Danish and Norwegian bodies as their boards do.
    const notes = JSON.stringify(CERT_THRESHOLDS);
    expect(notes).not.toContain("the ratio IFPI Danmark and IFPI Norge publish");
    expect(notes).toContain("the ratio IFPI Denmark and IFPI Norway publish");
  });

  it("search still finds Colombia's board typed without the accent", () => {
    // Colombia's board moved to FaveIQ on launch day (S2), and its doc with it;
    // the accent still folds, so both spellings find the same things here.
    expect(searchDocs("pro musica colombia").map((d) => d.path)).not.toContain("/compare/in/colombia");
    expect(searchDocs("pro musica colombia")).toEqual(searchDocs("pro música colombia"));
  });
});

// ── core-14 ──────────────────────────────────────────────────────────────────
describe("the About share card spells the genre as every page does", () => {
  it("Afro-fusion, not Afro-Fusion", () => {
    expect(read("app/about/opengraph-image.tsx")).toContain("Afro-fusion pioneer");
    expect(read("app/about/opengraph-image.tsx")).not.toContain("Afro-Fusion");
  });
});
