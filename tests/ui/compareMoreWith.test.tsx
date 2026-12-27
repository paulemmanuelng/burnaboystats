import { readFileSync } from "node:fs";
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

import ComparePage from "../../app/compare/page";
import PairPage from "../../app/compare/[pair]/page";
import styles from "../../app/compare/compare.module.css";
import { SEARCHED_PAIRS } from "../../app/data/searchedPairs";
import { compareView } from "../../app/lib/boardFeeds/compare";
import { comparableArtists } from "../../app/lib/certUnits";
import { allPairs, pairSlug } from "../../app/lib/comparePairs";
import { pickerArtists } from "../../app/lib/comparePicker";
import { rules, winning } from "../fixtures/cssRules";
import { burnaHref } from "../../app/lib/faveiqMove";

/**
 * J2-7 with fixes 51 and 55f (design review 8 Oct 2026): above Next, one row
 * per side — "More with {X}", six of X's other pairs, then "All {n} pairs ↗"
 * (n = the roster less one) to X's own page, which carries the whole list.
 * Nothing folds. Every chip is a static pair page: no new query link (#464).
 *
 * Which six changed on 23 Dec 2026: at most three of the pairs people look up,
 * then X's others in turn round the Board's order. They were the first six of
 * that order, the same on every page, and many comparisons were on none.
 *
 * The six are rebuilt here from the list, the picker's order and the pair
 * pages' canonical slugs, not read off moreWithLinks.
 */
const sixFor = (x: string, other: string): string[] => {
  const six: string[] = [];
  for (const pair of SEARCHED_PAIRS) {
    if (six.length === 3) break;
    if (pair[0] === other || pair[1] === other) continue;
    if (pair[0] === x) six.push(pair[1]);
    if (pair[1] === x) six.push(pair[0]);
  }
  const board = pickerArtists().map((y) => y.slug);
  for (let i = board.indexOf(other) + 1; six.length < 6 && i < board.indexOf(other) + board.length; i++) {
    const next = board[i % board.length];
    if (next !== x && next !== "burna-boy" && !six.includes(next)) six.push(next);
  }
  return six;
};

const CSS = readFileSync("app/compare/compare.module.css", "utf8");
const root = (markup: string) => {
  const d = document.createElement("div");
  d.innerHTML = markup;
  return d;
};
const norm = (s: string | null | undefined) => (s ?? "").replace(/ /g, " ").replace(/\s+/g, " ").trim();
const pairPage = async (slug: string) => root(renderToStaticMarkup(await PairPage({ params: Promise.resolve({ pair: slug }) })));
const query = async (sp: Record<string, string>) => root(renderToStaticMarkup(await ComparePage({ searchParams: Promise.resolve(sp) })));
const at = (w: number) => (m: string | null) => m === null || (/max-width: 900px/.test(m) ? w <= 900 : /min-width: 901px/.test(m) ? w > 900 : false);

/** The row's link to all the pairs: the last one, after any link to the artist's certifications. */
const allPairsLink = (row: Element) => [...row.querySelectorAll(`a.${styles.allPairs}`)].find((a) => /^All \d+ pairs ↗$/.test(norm(a.textContent)))!;

describe("More with {A} and More with {B}, above Next", () => {
  it("Burna Boy vs Wizkid: six each, the pairs people look up first, then All {n} pairs ↗ to each artist's page", async () => {
    const page = await pairPage("burna-boy-vs-wizkid");
    const rows = [...page.querySelectorAll(`nav.${styles.moreWith}`)];
    expect(rows.map((r) => r.getAttribute("aria-label"))).toEqual(["More pairs with Burna Boy", "More pairs with Wizkid"]);
    expect(rows.map((r) => norm(r.querySelector("h2")?.textContent))).toEqual(["More with Burna Boy", "More with Wizkid"]);
    // Read off the list on 23 Dec 2026: two of his pairs people look up, his pair with Wizkid out; three of Wizkid's.
    const chips = rows.map((r) => [...r.querySelectorAll(`li a`)].map((a) => norm(a.textContent)));
    expect(chips.map((c) => c.length)).toEqual([6, 6]);
    expect(chips[0].slice(0, 2)).toEqual(["vs Rema", "vs Asake"]);
    expect(chips[1].slice(0, 3)).toEqual(["vs Davido", "vs Rema", "vs Seyi Vibez"]);
    // The rest take turns down the Board from the artist after the other side: Burna Boy's row never names him, nor does Wizkid's.
    const name = (slug: string) => comparableArtists.find((x) => x.slug === slug)!.name;
    expect(chips).toEqual([sixFor("burna-boy", "wizkid"), sixFor("wizkid", "burna-boy")].map((six) => six.map((slug) => `vs ${name(slug)}`)));
    const all = rows.map(allPairsLink);
    expect(all.map((a) => norm(a.textContent))).toEqual([`All ${comparableArtists.length - 1} pairs ↗`, `All ${comparableArtists.length - 1} pairs ↗`]);
    // The pair moved to FaveIQ on 27 Dec 2026, so its page keeps its links as
    // they were: Wizkid's board page, which moved on launch day (S2), as its
    // old path. His certifications moved that day too, and every link to them
    // goes to FaveIQ (burnaHref, which SiteLink applies).
    expect(all.map((a) => a.getAttribute("href"))).toEqual(["https://faveiq.com/afrobeats/burna-boy", "/afrobeats/wizkid"]);
    // After "How this is counted", before Next.
    const how = page.querySelector(`section.${styles.how}`)!;
    const next = page.querySelector('section[aria-label="Next"]')!;
    for (const r of rows) {
      expect(how.compareDocumentPosition(r) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
      expect(r.compareDocumentPosition(next) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    }
  });

  it("on every 10th pair: three looked-up pairs at most, then the rest in turn, each a static pair page, none the pair on screen; the feed sends the same six first", async () => {
    const pairs = allPairs().filter((_, i) => i % 10 === 0);
    for (const [a, b] of pairs) {
      const slug = pairSlug(a, b);
      const page = await pairPage(slug);
      const rows = [...page.querySelectorAll(`nav.${styles.moreWith}`)];
      expect(rows.length, slug).toBe(2);
      for (const [x, other, row] of [[a, b, rows[0]], [b, a, rows[1]]] as const) {
        const six = sixFor(x.slug, other.slug);
        const want = six
          .map((y) => comparableArtists.find((z) => z.slug === y)!)
          // Every pair page has moved (Burna Boy's on 27 Dec 2026), so each
          // keeps its links, but a link to one of his pairs goes to FaveIQ.
          .map((y) => burnaHref(`/compare/${pairSlug(x, y)}`));
        const got = [...row.querySelectorAll("li a")].map((l) => l.getAttribute("href"));
        expect(got, `${slug} · ${x.name}`).toEqual(want);
        expect(got, slug).not.toContain(`/compare/${slug}`);
        for (const h of got) expect(h, slug).not.toContain("?");
        // FaveIQ draws the first six the feed sends; the feed still sends every other pair of theirs, once.
        const sent = compareView({ a: a.slug, b: b.slug }, { path: `/compare/${slug}` }).more![x.slug === a.slug ? "a" : "b"];
        expect(sent.links.slice(0, 6).map((l) => l.slug), `${slug} · ${x.name}`).toEqual(six);
        expect(sent.links.map((l) => l.slug).sort(), `${slug} · ${x.name}`).toEqual(pickerArtists(x.slug).map((y) => y.slug).filter((y) => y !== other.slug).sort());
        expect(sent.total, slug).toBe(comparableArtists.length - 1);
        const allLink = allPairsLink(row);
        expect(allLink.getAttribute("href"), slug).toBe(burnaHref(x.href));
        expect(norm(allLink.textContent), slug).toBe(`All ${pickerArtists(x.slug).length} pairs ↗`);
        expect(pickerArtists(x.slug).length).toBe(comparableArtists.length - 1);
      }
    }
  }, 60000);

  it("each of Burna Boy's pairs, moved to FaveIQ on 27 Dec 2026, keeps the one link a moved pair has: All {n} pairs ↗", async () => {
    const his = allPairs().filter((p) => p.some((x) => x.slug === "burna-boy"));
    expect(his.length).toBe(comparableArtists.length - 1);
    for (const [a, b] of his) {
      const slug = pairSlug(a, b);
      const page = await pairPage(slug);
      const rows = [...page.querySelectorAll(`nav.${styles.moreWith}`)];
      for (const [x, row] of [[a, rows[0]], [b, rows[1]]] as const) {
        const drawn = [...row.querySelectorAll(`a.${styles.allPairs}`)];
        // One box holds them, so on a narrow laptop both go to the next line, never the last one alone under the label.
        for (const link of drawn) expect(link.parentElement!.className, `${slug} · ${x.name}`).toBe(styles.moreLinks);
        // Its page is FaveIQ's: the other artist's certifications link, which a
        // page that stayed here drew, is gone. His own page is on FaveIQ too.
        expect(
          drawn.map((l) => [norm(l.textContent), l.getAttribute("href")]),
          `${slug} · ${x.name}`,
        ).toEqual([[`All ${comparableArtists.length - 1} pairs ↗`, burnaHref(x.href)]]);
      }
      expect(page.textContent, slug).not.toMatch(/All \S.* certifications/);
    }
    // The same as a pair that moved on launch day.
    const moved = await pairPage("wizkid-vs-davido");
    expect(moved.querySelectorAll(`nav.${styles.moreWith} a.${styles.allPairs}`).length).toBe(2);
    expect(moved.textContent).not.toMatch(/All \S.* certifications/);
  }, 60000);

  it("only a pair view carries them", async () => {
    for (const page of [
      await query({}),
      await query({ a: "burna-boy" }),
      await query({ mode: "songs", a: "burna-boy", b: "wizkid", sa: "Last Last", sb: "Essence" }),
      await query({ mode: "country" }),
    ])
      expect(page.querySelector(`.${styles.moreWith}`)).toBeNull();
    // A toggle of the pair is the same view.
    expect((await query({ a: "burna-boy", b: "wizkid", feat: "0" })).querySelectorAll(`.${styles.moreWith}`).length).toBe(2);
  });

  it("the label is muted, never gold; the link is the action colour; the chips meet the phone's 44px floor", () => {
    for (const w of [390, 1440]) {
      expect(winning(CSS, ".moreWithHead", "color", at(w)), `${w}`).toBe("var(--text-muted)");
      expect(winning(CSS, ".allPairs", "color", at(w)), `${w}`).toBe("var(--gold)");
    }
    for (const r of rules(CSS).filter((x) => /\.(moreWith|moreWithHead|moreChips)\b/.test(x.selector))) expect(r.body, r.selector).not.toMatch(/--gold/);
    expect(parseFloat(winning(CSS, ".chip", "min-height", at(390)) ?? "0")).toBeGreaterThanOrEqual(44);
    expect(parseFloat(winning(CSS, ".allPairs", "min-height", at(390)) ?? "0")).toBeGreaterThanOrEqual(44);
    // Two links side by side on the phone, whose row is a plain block: the first keeps the row's own gap from the second.
    expect(winning(CSS, ".moreWith", "display", at(390))).toBe("block");
    expect(winning(CSS, ".allPairs:not(:last-child)", "margin-right", at(390))).toBe("16px");
    expect(winning(CSS, ".moreWith", "gap", at(1440))).toBe("10px 16px");
    // On a computer they move as one, with that same gap; the phone's row places each link itself.
    expect(winning(CSS, ".moreLinks", "display", at(1440))).toBe("flex");
    expect(winning(CSS, ".moreLinks", "gap", at(1440))).toBe("16px");
    expect(winning(CSS, ".moreLinks", "display", at(390))).toBe("contents");
  });
});

describe("negative control: the shipped pair page", () => {
  it("offered no onward pair: its only link after the notes was the board", () => {
    // live/pair.html (burnaboystats.com, 8 Oct 2026): the Next strip, verbatim.
    const live =
      '<h2 class="compare-module__-ZWgpW__exitKicker">Next</h2><p class="compare-module__-ZWgpW__exitLead">Two artists priced against each other — the other <!-- -->eighteen<!-- --> are one tap away, each with a ledger you can bring back here.</p><a class="btn btnPrimary" href="/afrobeats">The Afrobeats Board <span aria-hidden="true">↗</span></a>';
    const d = root(live);
    expect([...d.querySelectorAll("a")].map((a) => a.getAttribute("href"))).toEqual(["/afrobeats"]);
    expect(d.textContent).not.toContain("More with");
  });
});
