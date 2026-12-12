import type { ReactElement, ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";

/**
 * Launch day (S2, handoff §8): no page that stays on burnaboystats links into
 * the moved section. Its links go straight to FaveIQ (app/lib/faveiqMove.ts),
 * never through a 308. Each page renders as a visit draws it: the page with
 * the layout's link-bearing chrome around it (as
 * tests/compareNoPrefetch.test.tsx renders them). Every href and form action
 * is read off the markup.
 *
 * /methodology is left out on purpose: the brief leaves it as it is, so its
 * one link to /compare still reaches FaveIQ through the move's single 308.
 */

const ORIGIN = "https://burnaboystats.com";
const state = vi.hoisted(() => ({ path: "/", query: "" }));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), prefetch: vi.fn(), replace: vi.fn(), back: vi.fn() }),
  usePathname: () => state.path,
  useSearchParams: () => new URLSearchParams(state.query),
  notFound: () => {
    throw new Error("notFound()");
  },
}));

vi.mock("next/link", () => ({
  default: (props: { href: string | { pathname?: string; search?: string }; children?: ReactNode; prefetch?: unknown }) => {
    const { href, children, prefetch: _prefetch, ...rest } = props;
    const h = typeof href === "string" ? href : `${href.pathname ?? ""}${href.search ?? ""}`;
    return (
      <a href={h} {...(rest as object)}>
        {children}
      </a>
    );
  },
}));

import { FAVEIQ_BOX_OFFICE, FAVEIQ_ORIGIN, movedTo } from "../app/lib/faveiqMove";
import HomePage from "../app/page";
import CertificationsPage from "../app/certifications/page";
import PressPage from "../app/press/page";
import UpdatesPage from "../app/updates/page";
import RecordsPage from "../app/records/page";
import ToursPage from "../app/records/tours/page";
import AfricasBiggestPage from "../app/records/africas-biggest/page";
import RevenuePage from "../app/records/tours/revenue/page";
import PairPage from "../app/compare/[pair]/page";
import Nav from "../app/components/Nav";
import MobileNavSheet from "../app/components/MobileNavSheet";
import MobileTabBar from "../app/components/MobileTabBar";
import FooterNav from "../app/components/FooterNav";
import { navGroups, navSearchHint, navUpdated, searchPlaceholder } from "../app/lib/navGroups";
import { suggestedSearchDocs } from "../app/lib/searchSuggested";
import { revenueShows } from "../app/data/tourRevenue";

const chrome = () => (
  <>
    <Nav suggested={suggestedSearchDocs()} searchPlaceholder={searchPlaceholder} />
    <MobileNavSheet groups={navGroups} updated={navUpdated} searchHint={navSearchHint} />
    <MobileTabBar />
    <FooterNav />
  </>
);

type Page = { path: string; render: () => unknown };
const PAGES: Page[] = [
  { path: "/", render: () => HomePage() },
  { path: "/certifications", render: () => CertificationsPage() },
  { path: "/press", render: () => PressPage() },
  { path: "/updates", render: () => UpdatesPage() },
  { path: "/records", render: () => RecordsPage() },
  { path: "/records/tours", render: () => ToursPage() },
  { path: "/records/africas-biggest", render: () => AfricasBiggestPage() },
  { path: "/records/tours/revenue", render: () => RevenuePage() },
  { path: "/compare/burna-boy-vs-wizkid", render: () => PairPage({ params: Promise.resolve({ pair: "burna-boy-vs-wizkid" }) }) },
  { path: "/compare/burna-boy-vs-tems", render: () => PairPage({ params: Promise.resolve({ pair: "burna-boy-vs-tems" }) }) },
];

async function markupOf(page: Page): Promise<string> {
  const u = new URL(page.path, ORIGIN);
  state.path = u.pathname;
  state.query = u.search;
  const body = (await page.render()) as ReactElement;
  return renderToStaticMarkup(
    <>
      {body}
      {chrome()}
    </>,
  );
}

/** Every href and form action in the markup, as written. */
const targetsIn = (html: string) =>
  [...html.matchAll(/\s(?:href|action)="([^"]*)"/g)].map((m) => m[1].replace(/&amp;/g, "&"));

/** A target that points at a page of this site that moved: a 308 waiting to happen. */
const intoMoved = (target: string, page: string) => {
  const u = new URL(target, ORIGIN + page);
  return u.origin === ORIGIN && movedTo(`${u.pathname}${u.search}`) !== null;
};

describe("launch day: no page that stays links into the moved section", () => {
  it.each(PAGES.map((p) => [p.path, p] as const))("%s", async (path, page) => {
    const targets = targetsIn(await markupOf(page));
    expect(targets.length, path).toBeGreaterThan(10);
    expect(targets.filter((t) => intoMoved(t, path)), path).toEqual([]);
  });

  it("the nav, the phone menu and the footer send the board and the tool to FaveIQ", async () => {
    const targets = targetsIn(renderToStaticMarkup(chrome()));
    expect(targets).toContain(`${FAVEIQ_ORIGIN}/afrobeats`);
    expect(targets).toContain(`${FAVEIQ_ORIGIN}/afrobeats/compare`);
  });

  it("Burna Boy's pair page keeps his other pairs here and sends the rest to FaveIQ", async () => {
    const targets = targetsIn(await markupOf(PAGES.find((p) => p.path === "/compare/burna-boy-vs-wizkid")!));
    expect(targets.some((t) => t.startsWith("/compare/burna-boy-vs-"))).toBe(true);
    expect(targets.filter((t) => t.startsWith(`${FAVEIQ_ORIGIN}/afrobeats/compare`)).length).toBeGreaterThan(3);
  });

  it("negative control: the check catches a link the move left behind", () => {
    expect(targetsIn(`<a href="/afrobeats/wizkid">x</a><form action="/compare#pick-a"></form>`).filter((t) => intoMoved(t, "/"))).toEqual([
      "/afrobeats/wizkid",
      "/compare#pick-a",
    ]);
    expect(intoMoved("/compare/burna-boy-vs-wizkid", "/")).toBe(false);
  });
});

describe("launch day: /records/tours/revenue is his own box office", () => {
  const his = revenueShows.filter((s) => s.artist === "Burna Boy");

  it("lists his shows only, links to FaveIQ's full list on both layouts, and keeps the overview", async () => {
    const html = await markupOf(PAGES.find((p) => p.path === "/records/tours/revenue")!);
    const list = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
      .map((m) => JSON.parse(m[1]) as { "@type": string; numberOfItems?: number; itemListElement?: { name: string }[] })
      .find((n) => n["@type"] === "ItemList")!;
    expect(his.length).toBeGreaterThan(40);
    expect(his.length).toBeLessThan(revenueShows.length);
    expect(list.numberOfItems).toBe(his.length);
    expect(list.itemListElement!.every((i) => i.name.startsWith("Burna Boy — "))).toBe(true);
    expect(targetsIn(html).filter((t) => t === FAVEIQ_BOX_OFFICE).length).toBeGreaterThanOrEqual(2);
    expect(html).toContain("Share of every African artist’s gross");
    // Every other African artist's night is off this page now, and on FaveIQ's list.
    const other = revenueShows.find((s) => s.artist !== "Burna Boy")!;
    expect(html).not.toContain(`${other.artist} — ${other.venue}`);
  });

  it("negative control: the board as it was listed every African artist's nights", () => {
    expect(revenueShows.some((s) => s.artist !== "Burna Boy")).toBe(true);
  });
});
