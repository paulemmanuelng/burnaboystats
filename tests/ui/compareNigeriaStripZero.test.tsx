import { describe, it, expect } from "vitest";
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

import ComparePage, { CompareView } from "../../app/compare/page";
import { artistBySlug, comparableArtists, priceRelease } from "../../app/lib/certUnits";

/**
 * V-compareA-05, the full-site debug of 5 Oct 2026. Two records with no
 * Nigerian plaque between them still got the Nigeria strip: live at 1440 dark
 * and 390 light, /compare?mode=songs&a=burna-boy&b=wizkid&sa=Dai+Dai&sb=One+Dance
 * read "NIGERIA — SEPARATED. … DAI DAI — 0 PLAQUES · AT LEAST 0 ONE DANCE — 0
 * PLAQUES · AT LEAST 0 INCLUDE NIGERIA", and the action (ng=1) changed nothing
 * but the labels: 2,215,928 and 24,886,333 either way, the same 23 rows. Album
 * mode the same (African Giant vs Rave & Roses: 293,604 / 290,000, 8 rows).
 * The strip shows when a side on screen holds a Nigerian plaque.
 */

const norm = (s: string | null | undefined) => (s ?? "").replace(/ /g, " ").replace(/\s+/g, " ").trim();
const html = (el: React.ReactElement) => {
  const root = document.createElement("div");
  root.innerHTML = renderToStaticMarkup(el);
  return root;
};
const page = async (sp: Record<string, string>) => html(await ComparePage({ searchParams: Promise.resolve(sp) }));

function read(root: HTMLElement) {
  const strip = root.querySelector('section[aria-label="Nigeria"]');
  const sw = [...root.querySelectorAll("a")].find((x) => norm(x.textContent).startsWith("Nigeria: "));
  const head = root.querySelector("#result");
  return {
    strip: strip ? norm(strip.textContent) : null,
    switchLabel: sw ? norm(sw.textContent) : null,
    head: head ? [...head.children].map((c) => norm(c.querySelectorAll("p")[1]?.textContent)) : [],
    rows: root.querySelectorAll("table tbody tr").length,
    text: norm(root.textContent),
  };
}

const DAI_DAI = { mode: "songs", a: "burna-boy", b: "wizkid", sa: "Dai Dai", sb: "One Dance" };
const GIANT = { mode: "albums", a: "burna-boy", b: "rema", sa: "African Giant", sb: "Rave & Roses" };

describe("the Nigeria strip needs a Nigerian plaque on screen", () => {
  for (const [name, sp, figures, rows] of [
    // 2,290,928 and 24 rows since 7 Oct 2026: + Dai Dai's Turkish Diamond, Sony Music Türkiye's 75,000.
    // 3,070,928 the same day: its RIAA Latin 6× → 19× Platino, + 780,000 (19 × 60,000 less 6 × 60,000).
    // 3,082,189 on 21 Oct 2026: its Czech Gold → Platinum on ČNS IFPI's week-42 chart,
    // + 11,261 (22,522 less 11,261: 5,000,000 and 2,500,000 streams at 222 a download).
    // 3,144,689 on 22 Oct 2026: its Polish Gold → Platinum on ZPAV's platynowe płyty
    // list (21.10.2026), + 62,500 (125,000 less 62,500: 250,000 and 125,000 zł at 2 zł a single).
    // 3,169,689 on 4 Nov 2026: its Portuguese 2× → 3× Platinum on AFP's week-44 TOP
    // ("3PL"), + 25,000 (75,000 less 50,000: 3 and 2 × 25,000).
    // 3,184,689 on 18 Nov 2026: its New Zealand Gold in RMNZ's register
    // (2026-10-22), + 15,000 (RMNZ's single Gold). One Dance already had a New
    // Zealand row, so the table keeps its 24 rows.
    // 25,886,333 on 21 Oct 2026: One Dance's US Diamond -> 11× Platinum as RIAA
    // prints it (Paul's ruling), + 1,000,000 (11 × 1,000,000 less 10,000,000).
    // 29,886,333 on 23 Oct 2026: RIAA certified it 15× Platinum (row
    // default_455530), + 4,000,000 by RIAA's rule (15 × 1,000,000 less 11 × 1,000,000).
    // 3,204,689 on 9 Dec 2026: Dai Dai's Belgian Gold -> Platinum (Ultratop,
    // 24/11/2026), + 20,000 (BRMA's Platinum 40,000 less its Gold 20,000).
    // 3,304,689 later on 9 Dec 2026: its Italian Gold -> Platinum (FIMI, week
    // 49/2026), + 100,000 (FIMI's single Platinum 200,000 less its Gold 100,000).
    // 3,384,689 on 23 Dec 2026: its South African 2× Platinum, on Sony Music's own plaque
    // (owner's ruling), + 80,000 (2 × RiSA's single Platinum of 40,000).
    // 30,006,333 on 21 Dec 2026: One Dance's Finnish 2× Platinum (IFPI Finland's own
    // certificate), + 120,000 (2 × its single Platinum of 60,000). Neither record
    // had a Finnish row before, so the table goes from 24 rows to 25, and to 26 on 23 Dec
    // 2026, for neither had a South African one.
    ["Dai Dai vs One Dance", DAI_DAI, ["3,384,689", (25_886_333 + (15 - 11) * 1_000_000 + 2 * 60_000).toLocaleString("en-US")], 26],
    ["African Giant vs Rave & Roses", GIANT, ["293,604", "290,000"], 8],
  ] as const) {
    it(`${name}: no strip of zeros, either way round`, async () => {
      const off = read(await page(sp));
      const on = read(await page({ ...sp, ng: "1" }));

      // The comparison itself renders, with its figures and table.
      expect(off.head).toEqual(figures);
      expect(off.rows).toBe(rows);

      expect(off.strip).toBeNull();
      expect(on.strip).toBeNull();
      // Negative control: what the live page printed.
      expect(off.text).not.toContain(`${sp.sa} — 0 plaques · at least 0`);
      expect(off.text).not.toContain(`${sp.sa} — 0 certs · at least 0`);
      expect(off.text).not.toContain("Include Nigeria");
      expect(on.text).not.toContain("Separate Nigeria");

      // The premise: including Nigeria moves nothing here.
      expect(on.head).toEqual(off.head);
      expect(on.rows).toBe(off.rows);

      // The setting itself stays, so it carries to the next pick.
      expect(off.switchLabel).toBe("Nigeria: separated");
      expect(on.switchLabel).toBe("Nigeria: included");
    });
  }

  it("one side with a Nigerian plaque keeps the strip and its action", async () => {
    const sp = { ...DAI_DAI, sa: "Last Last" };
    const off = read(await page(sp));
    expect(off.strip).toContain("Last Last — 1 cert · at least 500,000");
    expect(off.strip).toContain("One Dance — 0 certs · at least 0");
    expect(off.strip).toContain("Include Nigeria");
    const on = read(await page({ ...sp, ng: "1" }));
    // +25,000 each since 21 Nov 2026: "Last Last" Portugal Platinum (AFP's
    // single Platinum, Audiogest's card of October's Platinum awards). It had
    // read 3,763,333 and 3,263,333. −40,000 each the same day: its South
    // African Platinum (RiSA's single Platinum) taken off on the owner's word
    // until he finds a source; it had read 3,788,333 and 3,288,333.
    expect(on.head[0]).toBe("3,748,333");
    expect(off.head[0]).toBe("3,248,333");
    expect([on.head[0], off.head[0]]).not.toContain("3,788,333");
    expect([on.head[0], off.head[0]]).not.toContain("3,288,333");
  });

  it("artist totals keep the strip on every pair page", async () => {
    for (const [a, b] of [["burna-boy", "wizkid"], ["tyla", "tems"], ["tyla", "oxlade"]]) {
      const A = artistBySlug(a)!;
      const B = artistBySlug(b)!;
      for (const feat of ["1", "0"]) {
        const sp = feat === "0" ? { a, b, feat } : { a, b };
        const root = html(await CompareView({ sp, path: `/compare/${a}-vs-${b}`, leaf: `${A.name} vs ${B.name}`, pairTitle: `${A.name} vs ${B.name}` }));
        expect(read(root).strip, `${a} vs ${b} feat=${feat}`).toMatch(/^🇳🇬 Nigeria — (separated|included)\./);
      }
    }
  });

  it("wherever a record holds no Nigerian plaque, the switch moves no figure", () => {
    // The rule above hides the strip exactly where its action is inert; this
    // holds it to the data, every record on the board.
    let checked = 0;
    for (const artist of comparableArtists) {
      for (const r of artist.releases) {
        const off = priceRelease(artist, r.title, { includeNigeria: false, includeFeatures: true })!;
        if (off.nigeria.plaques > 0) continue;
        const on = priceRelease(artist, r.title, { includeNigeria: true, includeFeatures: true })!;
        expect([on.total, on.byCountry.length, on.listed.length], `${artist.slug} · ${r.title}`).toEqual([off.total, off.byCountry.length, off.listed.length]);
        checked++;
      }
    }
    expect(checked).toBeGreaterThan(50);
  });
});
