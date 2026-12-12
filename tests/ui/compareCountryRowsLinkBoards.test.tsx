import { renderToStaticMarkup } from "react-dom/server";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), prefetch: vi.fn(), replace: vi.fn(), back: vi.fn() }),
  usePathname: () => "/compare/burna-boy-vs-wizkid",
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

import PairPage from "../../app/compare/[pair]/page";
import styles from "../../app/compare/compare.module.css";
import { countryBoardLinks } from "../../app/lib/certCountry";
import { allPairs, pairSlug } from "../../app/lib/comparePairs";
import { pairStays } from "../../app/lib/faveiqMove";

/**
 * CC-09 (design review, 8 Oct 2026): a pair page's country table named 23
 * markets and linked none of them; its only /compare/in/ link was the "By
 * country" mode tab. Each country name now opens that country's board.
 *
 * The expected board is read off countryBoardLinks (the list /certifications
 * prints), by the name the row shows, so a row and the board it names cannot
 * drift apart.
 */

const parse = (html: string) => new DOMParser().parseFromString(html, "text/html");
const boardByName = new Map(countryBoardLinks().map((b) => [b.name, b.href]));

/** Each country row whose name does not open its board, in words. */
// Launch day (S2): the boards moved to FaveIQ, and countryBoardLinks gives
// their FaveIQ addresses. A pair page that stays here (Burna Boy's) links
// them there; a moved pair's page keeps the links it had (it is never served,
// and stays the feeds' reference), so `staysHere` false wants the old path.
function rowProblems(table: ParentNode, staysHere = true): string[] {
  const out: string[] = [];
  // By class here, or by the served page's hashed form
  // ("compare-module__-ZWgpW__countryName"), so the shipped markup reads the same.
  for (const name of table.querySelectorAll(`tbody .${styles.countryName}, tbody [class$="__countryName"]`)) {
    const label = name.textContent ?? "";
    const board = boardByName.get(label);
    const want = board && !staysHere ? board.replace(/^https:\/\/faveiq\.com\/afrobeats/, "") : board;
    // The link is the underlined name (fix 51, J2-4): its text is the
    // country's name, and the flag and code sit beside it. On a phone the
    // name shows and the row is the target (the link's ::after spans the
    // positioned row; compareButterflyWinner pins that rule).
    const a = name.closest("a");
    const got = a?.getAttribute("href") ?? null;
    if (a && (a.textContent ?? "").trim() !== label) out.push(`${label}: the link's text is not the country's name`);
    if (want !== got) out.push(`${label}: want ${want ?? "no board"}, got ${got ?? "no link"}`);
  }
  return out;
}

async function table(pair: string) {
  const tree = await PairPage({ params: Promise.resolve({ pair }) });
  return parse(renderToStaticMarkup(tree)).querySelector("table")!;
}

describe("CC-09: a pair page's country rows link to that country's board", () => {
  it("Burna Boy vs Wizkid: every country row opens its board", async () => {
    const t = await table("burna-boy-vs-wizkid");
    const names = t.querySelectorAll(`tbody .${styles.countryName}`);
    expect(names.length, "the premise: the table has its country rows").toBeGreaterThan(10);
    expect(rowProblems(t)).toEqual([]);
    // A programme row (RIAA Latin) is the United States' line: it opens the US board.
    expect(t.querySelector('a[href="https://faveiq.com/afrobeats/compare/in/united-states"]')).not.toBeNull();
  });

  it("every pair page's rows link the same way", async () => {
    const pairs = allPairs().map(([a, b]) => pairSlug(a, b));
    expect(pairs.length).toBeGreaterThan(100);
    const wrong: string[] = [];
    for (const p of pairs.filter((_, i) => i % 10 === 0)) wrong.push(...rowProblems(await table(p), pairStays(p)).map((w) => `${p}: ${w}`));
    expect(wrong).toEqual([]);
  });

  // Verbatim from https://burnaboystats.com/compare/burna-boy-vs-wizkid (live 8 Oct 2026).
  it("negative control: the shipped row, a plain country name, is caught", () => {
    const shipped = parse(
      `<table><tbody><tr role="row"><td role="cell"><span class="compare-module__-ZWgpW__country"><span class="compare-module__-ZWgpW__flag" aria-hidden="true">🇺🇸</span><span class="compare-module__-ZWgpW__countryName">United States</span><span class="compare-module__-ZWgpW__countryCode">US</span></span></td></tr></tbody></table>`,
    );
    expect(rowProblems(shipped)).toEqual(["United States: want https://faveiq.com/afrobeats/compare/in/united-states, got no link"]);
  });
});
