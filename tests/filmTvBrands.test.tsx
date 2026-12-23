import { renderToStaticMarkup } from "react-dom/server";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), prefetch: vi.fn(), replace: vi.fn(), back: vi.fn() }),
  usePathname: () => "/records/film-tv-brands",
  useSearchParams: () => new URLSearchParams(),
}));

import FilmTvBrandsPage, { metadata } from "../app/records/film-tv-brands/page";
import styles from "../app/records/firsts/firsts.module.css";
import phone from "../app/components/mobileFirsts.module.css";
import { screenGroups, brandRows, brands, ambassadorBrands, screenCount, onScreenCount, screenFaqs, screenYear, type ScreenRow } from "../app/data/filmTvBrands";

/**
 * /records/film-tv-brands (Paul, 23 Dec 2026): Burna Boy's films, television,
 * games, sessions and brands, each with the page it was read on.
 */

const every = screenGroups.flatMap((g) => g.rows);
const text = (el: Element | null | undefined) => (el?.textContent ?? "").replace(/\s+/g, " ").trim();
const doc = document.createElement("div");
doc.innerHTML = renderToStaticMarkup(<FilmTvBrandsPage />);
const LAYOUTS = [
  { name: "computer", tree: doc.querySelector(`.${styles.desktopOnly}`)!, id: (id: string) => id },
  { name: "phone", tree: doc.querySelector(`.${phone.screen}`)!, id: (id: string) => `m-${id}` },
];

/** What is wrong with a list of rows; empty when nothing is. */
function faults(rows: readonly ScreenRow[]): string[] {
  const out: string[] = [];
  const seen = new Set<string>();
  rows.forEach((r, i) => {
    if (!/^20\d\d(-\d\d){0,2}$/.test(r.date)) out.push(`${r.title}: the date ${r.date}`);
    if (!/^https:\/\/[^/]+\/.+/.test(r.source.url) || !r.source.name) out.push(`${r.title}: no page behind it`);
    const key = `${r.date} ${r.title}`;
    if (seen.has(key)) out.push(`${key}: twice`);
    seen.add(key);
    if (i > 0 && screenYear(rows[i - 1]) < screenYear(r)) out.push(`${r.title}: out of order`);
    if (!r.text.endsWith(".")) out.push(`${r.title}: not a sentence`);
  });
  return out;
}

describe("the rows", () => {
  it.each(screenGroups.map((g) => [g.label, g.rows] as const))("%s: dated, sourced, once each and newest first", (_, rows) => {
    expect(faults(rows)).toEqual([]);
  });

  it("the check catches a row with no page, a double and a wrong order", () => {
    const [a, b] = [screenGroups[0].rows[0], screenGroups[0].rows.at(-1)!];
    expect(faults([{ ...a, source: { name: "", url: "https://x" as `https://${string}` } }])).toHaveLength(1);
    expect(faults([a, a])).toHaveLength(1);
    expect(faults([b, a])).toHaveLength(1);
  });

  it("counts every row once, and Pepsi's two deals as one brand", () => {
    expect(screenCount).toBe(every.length);
    expect(onScreenCount + brandRows.length).toBe(screenCount);
    expect(brandRows.filter((r) => r.brand === "Pepsi")).toHaveLength(2);
    expect(brands).toHaveLength(brandRows.length - 1);
  });

  it("calls him an ambassador only where the row's own words do", () => {
    for (const r of brandRows) expect(/ambassador/i.test(r.text), r.title).toBe(r.ambassador === true);
  });
});

describe.each(LAYOUTS)("the page on a $name", ({ tree, id }) => {
  it("prints every row under its group, with a link to its source", () => {
    for (const g of screenGroups) {
      const section = tree.querySelector(`#${id(g.id)}`)!;
      expect(text(section.querySelector("h2")), g.label).toContain(g.label);
      for (const r of g.rows) expect(text(section), r.title).toContain(r.text.replace(/\s+/g, " "));
      expect([...section.querySelectorAll<HTMLAnchorElement>('a[target="_blank"]')].map((a) => a.getAttribute("href"))).toEqual(g.rows.map((r) => r.source.url));
    }
  });

  it("answers its questions in view, in the words search engines are given", () => {
    const sent = JSON.parse([...doc.querySelectorAll('script[type="application/ld+json"]')].map((s) => s.textContent!).find((s) => s.includes("FAQPage"))!);
    expect(sent.mainEntity.map((q: { name: string; acceptedAnswer: { text: string } }) => [q.name, q.acceptedAnswer.text])).toEqual(screenFaqs.map((f) => [f.q, f.a]));
    for (const f of screenFaqs) {
      expect(text(tree)).toContain(f.q);
      expect(text(tree)).toContain(f.a);
    }
  });

  it("has one heading of the first level", () => {
    expect(tree.querySelectorAll("h1")).toHaveLength(1);
    expect(text(tree.querySelector("h1")).toLowerCase()).toBe("film, tv & brands");
  });
});

describe("the answers", () => {
  it("name every brand and every ambassadorship", () => {
    const a = screenFaqs[0].a;
    for (const b of brands) expect(a).toContain(b);
    expect(a.split(": ").at(-1)!.replace(/\.$/, "").split(/, | and /)).toEqual(ambassadorBrands);
  });

  it("give the years of the shows from the rows", () => {
    expect(screenFaqs[2].a).toContain("The Daily Show with Trevor Noah (2019 and 2022)");
    expect(screenFaqs[2].a).toContain("The Tonight Show Starring Jimmy Fallon (2019, 2020, 2022 and 2025)");
  });
});

describe("award nights and big events", () => {
  const rows = (id: string) => screenGroups.find((g) => g.id === id)!.rows;

  it("the answer names every award show he performed at, with its year", () => {
    const a = screenFaqs.find((f) => f.q.includes("award shows"))!.a;
    for (const r of rows("award-nights")) expect(a).toContain(`the ${r.title} in ${screenYear(r)}`);
    expect(a).toMatch(/^On record: the Grammy Awards in 2024, .* and the BRIT Awards in 2020\.$/);
  });

  it("the answer on sports events leaves out the World Cup's song, which is no performance", () => {
    const a = screenFaqs.find((f) => f.q.includes("sports events"))!.a;
    expect(a.match(/\(20\d\d\)/g)).toHaveLength(rows("big-games").length - 1);
    expect(a).toContain("the FIFA World Cup final (2026), the FIFA World Cup opening ceremony (2026)");
    expect(a).toMatch(/^The NFL Paris Game \(2026\)/);
  });
});

it("the title and description fit a search result", () => {
  const t = metadata.title as string | { absolute?: string; default?: string };
  const title = typeof t === "string" ? t : (t.absolute ?? t.default ?? "");
  expect(title.length).toBeLessThanOrEqual(60);
  expect((metadata.description ?? "").length).toBeLessThanOrEqual(160);
  expect(metadata.description).toContain(`${onScreenCount} appearances and ${brands.length} brands`);
});
