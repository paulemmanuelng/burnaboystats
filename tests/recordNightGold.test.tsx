import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), prefetch: vi.fn(), replace: vi.fn(), back: vi.fn() }),
  usePathname: () => "/records/tours/revenue",
  useSearchParams: () => new URLSearchParams(),
}));
// The share card is rendered for real, short of the PNG: ImageResponse keeps
// the element tree it was handed, so the test reads the colour Satori would draw.
vi.mock("next/og", () => ({
  ImageResponse: class {
    constructor(
      public element: React.ReactElement,
      public options: unknown,
    ) {}
  },
}));
vi.mock("next/link", () => ({
  default: ({ href, children, ...rest }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

/**
 * N6 (the owner, 4 Oct 2026): the record-night figure is gold only while that
 * night is his. The canvas (GXShowsDesk, GXShowsPhone, GXOG) drew it
 * `var(--gold)` / #ffb627 whoever held No. 1. Today the night is his, so the
 * live board cannot show the other half of the rule: this file puts another
 * artist's night at the top of the board — a copy of Fally Ipupa's La Défense
 * Arena row, a dollar above his London Stadium — and renders every place the
 * record figure prints.
 */

const BIGGER = vi.hoisted(() => ({ value: 0 }));
vi.mock("../app/data/tourRevenue", async (orig) => {
  const m = await orig<typeof import("../app/data/tourRevenue")>();
  const fally = m.revenueShows.find((s) => s.artist === "Fally Ipupa")!;
  BIGGER.value = m.revenueShows[0].revenue + 1;
  return { ...m, revenueShows: [{ ...fally, revenue: BIGGER.value }, ...m.revenueShows] };
});

import RevenuePage from "../app/records/tours/revenue/FullBoard";
import { showsBoard } from "../app/lib/showsBoard";
import { trees } from "./fixtures/phoneTrees";
import * as og from "../app/records/tours/revenue/FullBoardCard";
import { ogLadder } from "../app/lib/og-image";
import { metadata } from "../app/records/tours/revenue/FullBoard";
import { showsBoardDescription } from "../app/lib/showsTitle";

type El = { props?: { style?: Record<string, unknown>; children?: unknown } };
/** Every element in a tree whose style matches, depth first. */
const find = (node: unknown, hit: (st: Record<string, unknown>) => boolean, out: El[] = []): El[] => {
  if (Array.isArray(node)) node.forEach((n) => find(n, hit, out));
  else if (node && typeof node === "object" && "props" in node) {
    const el = node as El;
    if (el.props?.style && hit(el.props.style)) out.push(el);
    find(el.props?.children, hit, out);
  }
  return out;
};
const GOLD = "#ffb627";
/** The big record figure on a ladder card: the one 76px Anton line. */
const bigFigure = (res: unknown) => {
  const hits = find((res as { element: unknown }).element, (st) => st.fontSize === 76);
  expect(hits.length, "the card has exactly one big figure").toBe(1);
  return hits[0].props!;
};

/** Every JSON-LD object a page prints. */
const ldOf = (html: string): Record<string, unknown>[] =>
  [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));

describe("N6: another artist at No. 1 — the record figure prints in ink", () => {
  const b = showsBoard();
  /** Whether a line names an artist with a night on the board. */
  const named = (line: string) => b.artists.some((a) => line.includes(a.artist));
  const page = trees(renderToStaticMarkup(<RevenuePage />));

  it("the board's No. 1 is not his here, so the rule is exercised", () => {
    expect(b.top.artist).toBe("Fally Ipupa");
    expect(b.top.his).toBe(false);
  });

  it("desktop card: no gold class on the figure", () => {
    const fig = page.desktop!.querySelector('[aria-label="The biggest night on the board"] [class*="recordFigure"]')!;
    expect(fig).not.toBeNull();
    expect(fig.className).not.toMatch(/recordFigureHis/);
  });

  it("phone card: no gold class on the figure", () => {
    const fig = page.phone!.querySelector('[aria-label="The biggest night on the board"] [class*="recordFigure"]')!;
    expect(fig).not.toBeNull();
    expect(fig.className).not.toMatch(/recordFigureHis/);
  });

  it("the share card: the record figure is drawn in ink, captioned with her night", () => {
    expect(og.generateImageMetadata().length).toBe(1);
    const card = og.default();
    const big = bigFigure(card);
    expect(big.style!.color).not.toBe(GOLD);
    expect(big.style!.color).toBe("#f5f4f0");
    const caps = find((card as unknown as { element: unknown }).element, (st) => st.maxWidth !== undefined);
    expect(caps.map((c) => String(c.props!.children)).join(" ")).toMatch(/^Fally Ipupa · La Défense Arena/);
  });

  it("the share card's caption keeps \"No. 1\" on one line (a no-break space)", () => {
    const cap = (c: string) => /No\.\u00a01 of \d+$/.test(c);
    const caps = find((og.default() as unknown as { element: unknown }).element, (st) => st.maxWidth !== undefined);
    expect(cap(String(caps[0].props!.children))).toBe(true);
    // Negative control: the caption as #413 first shipped it (151396b7), which
    // the 220px column broke between "No." and "1 of 82".
    expect(cap("Burna Boy · London Stadium · 2024 — No. 1 of 82")).toBe(false);
  });

  it("the share card's big figure never shrinks under its caption", () => {
    // Widening the caption to the canvas's 260px let Satori shrink the figure,
    // and the caption printed over "$6,147,209" (seen in the re-shot card).
    const fig = bigFigure(og.default());
    expect(fig.style!.flexShrink).toBe(0);
    // Negative control: the figure's style as 151396b7 shipped it, verbatim.
    const shipped: Record<string, unknown> = { display: "flex", fontFamily: "Anton", fontSize: 76, lineHeight: 0.9, color: "#ffb627" };
    expect(shipped.flexShrink).not.toBe(0);
  });

  it("the meta description and the Dataset name no artist, whoever holds No. 1 (30 Dec 2026)", () => {
    expect(metadata.description).toBe(showsBoardDescription(b.count, b.artists.length));
    expect(named(String(metadata.description))).toBe(false);
    const dataset = ldOf(renderToStaticMarkup(<RevenuePage />)).find((ld) => ld["@type"] === "Dataset");
    expect(dataset, "the page's Dataset").toBeTruthy();
    expect(named(String(dataset!.description))).toBe(false);
    expect(named((dataset!.keywords as string[]).join(" "))).toBe(false);
  });

  it("negative control: the share card's walker sees the gold when the figure is his", () => {
    const res = ogLadder({
      kicker: "k", title: "t", big: "$6,147,209", bigHis: true, bigCap: "c",
      graphTitle: "g", rows: [], path: "/records/tours/revenue", foot: "f",
    });
    expect(bigFigure(res).style!.color).toBe(GOLD);
  });

  it("negative control: the meta lines that shipped name an artist, so the check catches them", () => {
    for (const shipped of [
      // page.tsx at 0ec4cbe2, with the figure filled in as it printed.
      "Every verified single-show gross by an African artist — 82 shows, ranked by box-office gross and led by Burna Boy's $6.15M London Stadium concert.",
      // The feed's until 30 Dec 2026, the No. 1 derived, as it printed.
      "Every verified single-show gross by an African artist — 93 shows, ranked by box-office gross and led by Burna Boy's $6.15M London Stadium concert.",
    ]) {
      expect(named(shipped), shipped).toBe(true);
    }
  });

  it("negative control: with his night back on top the gold returns (the live board)", async () => {
    const { showsBoard: live } = await vi.importActual<typeof import("../app/lib/showsBoard")>("../app/lib/showsBoard");
    const { revenueShows: real } = await vi.importActual<typeof import("../app/data/tourRevenue")>("../app/data/tourRevenue");
    expect(live(real).top.his).toBe(true);
  });
});
