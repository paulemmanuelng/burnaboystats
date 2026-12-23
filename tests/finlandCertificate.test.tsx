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
  default: ({ href, children, prefetch: _p, scroll: _s, ...rest }: { href: string; children: React.ReactNode; prefetch?: boolean; scroll?: boolean }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

import ComparePage from "../app/compare/page";
import CountryPage from "../app/compare/in/[country]/page";
import { artistBySlug, BOARD_CERTIFIERS, certProvenance, chartCountryMeta, countryMeta, isCertificate } from "../app/data/afrobeats";
import { COUNTRIES, countryCount } from "../app/data/certifications";
import { CHART_COUNTRIES } from "../app/data/charts";
import { thresholdFor } from "../app/data/certThresholds";
import { certCountryCodes, countryCopy, emptyBoardWords, priceCountry } from "../app/lib/certCountry";

/**
 * Finland, the board's 30th market (21 Dec 2026). It holds one certification:
 * Wizkid's "One Dance" 2× Platinum, read on IFPI Finland's own certificate,
 * since the body's online archive ends with 2015. Two things about it were new
 * to the site. Burna Boy has charted there and is not certified there, so the
 * country was already on the chart map under its chart's compiler. And its one
 * certification is a featured appearance, so with features off its board is
 * empty, which no board had been.
 */

const text = (el: React.ReactElement) =>
  renderToStaticMarkup(el)
    .replace(/<[^>]+>/g, "")
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/\u00a0/g, " ")
    .replace(/\s+/g, " ");

const row = () => artistBySlug("wizkid")!.releases.find((r) => r.title === "One Dance")!.certs.filter((c) => c.c === "FI");

describe("Finland's certifier", () => {
  it("is IFPI Finland for a certification and the chart's compiler for a chart", () => {
    expect(countryMeta("FI")).toMatchObject({ name: "Finland", flag: "🇫🇮", body: "IFPI Finland" });
    expect(chartCountryMeta("FI").body).toBe("Suomen virallinen lista");
  });

  it("names only countries the chart map holds and Burna Boy's ledger does not", () => {
    for (const code of Object.keys(BOARD_CERTIFIERS)) {
      expect(CHART_COUNTRIES[code], code).toBeDefined();
      expect(COUNTRIES[code], code).toBeUndefined();
    }
    // His own country total is counted from that ledger, so it holds.
    expect(countryCount).toBe(27);
  });
});

describe("“One Dance” in Finland", () => {
  it("is one row, 2× Platinum, on the body's own certificate", () => {
    expect(row()).toEqual([{ c: "FI", level: "Platinum", x: 2, source: "announcement", announced: { via: "its own certificate", on: "2026-12-21" } }]);
    expect(isCertificate(row()[0])).toBe(true);
    expect(certProvenance(row()[0])).toContain("its own certificate, 21 Dec 2026");
    // Negative control: an announcement is not a certificate.
    expect(isCertificate({ announced: { via: "its own X account" } })).toBe(false);
  });

  it("is priced at IFPI Finland's own Platinum, twice", () => {
    expect(thresholdFor("FI", "single", "Platinum")).toBe(60_000);
    const board = priceCountry("FI", { includeNigeria: true, includeFeatures: true });
    expect([board.units, board.counted, board.plaques, board.artists]).toEqual([120_000, 1, 1, 1]);
  });
});

describe("a board that holds nothing: features off, where every certification is a feature", () => {
  const boards = (includeFeatures: boolean) => certCountryCodes().map((code) => priceCountry(code, { includeNigeria: true, includeFeatures }));

  it("is Finland's alone, and no board with a certification on it uses the words", () => {
    expect(boards(false).filter((b) => b.plaques === 0).map((b) => b.code)).toEqual(["FI"]);
    for (const b of [...boards(true), ...boards(false)]) expect(emptyBoardWords(b, "twenty-five") === null, b.code).toBe(b.plaques > 0);
  });

  it("says so on the page, and nothing that is false of IFPI Finland", async () => {
    const page = text(await ComparePage({ searchParams: Promise.resolve({ mode: "country", country: "finland", feat: "0" }) }));
    expect(page).toContain("Every certification the twenty-five artists hold in Finland is a featured appearance. Featured appearances are off here, so there is nothing to rank.");
    expect(page).toContain("no lead credits certified here");
    expect(page).toContain("No lead credit is certified in Finland. Every other market is one tap away.");
    // What the page printed before the words existed. Its body publishes its
    // levels, and the last sentence had lost its artist's name.
    for (const wrong of ["publishes no unit threshold", "none priceable", "0 certs held by 0 artists", "is the only one of the 20 certified in Finland"]) expect(page).not.toContain(wrong);
  });

  it("and in the feed's own title, description and share line", () => {
    const off = countryCopy(priceCountry("FI", { includeNigeria: true, includeFeatures: false }));
    expect(off.description).toBe("Every Afrobeats plaque awarded in Finland is a featured appearance, and featured appearances are off here.");
    expect(off.sub).toBe("no lead credits certified here");
    const on = countryCopy(priceCountry("FI", { includeNigeria: true, includeFeatures: true }));
    // Nothing to count with features off, so the title has no figure then.
    expect(off.title).toBe("Afrobeats Certifications in Finland");
    expect(on.title).toBe(`${off.title} — 1 Artist, 1 Plaque`);
    expect(on.description).toBe("Wizkid holds 1 certification in Finland, at least 120,000 certified units: the only one of the Board's 25 Afrobeats artists with one there.");
    expect(on.sub).toBe("1 artist · 1 plaque · at least 120,000 units");
  });

  it("with features on, the page counts it and names him", async () => {
    const page = text(await CountryPage({ params: Promise.resolve({ country: "finland" }) }));
    expect(page).toContain("120,000");
    expect(page).toContain("Wizkid is the only one of the 25 certified in Finland. Every other market is one tap away.");
    expect(page).not.toContain("nothing to rank");
  });

  it("an unpriced body keeps its own words", async () => {
    const page = text(await CountryPage({ params: Promise.resolve({ country: "colombia" }) }));
    expect(page).toContain("publishes no unit threshold");
    expect(page).not.toContain("nothing to rank");
  });
});
