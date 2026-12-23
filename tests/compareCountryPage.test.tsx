import { renderToStaticMarkup } from "react-dom/server";
import { readFileSync } from "node:fs";
import { join } from "node:path";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), prefetch: vi.fn(), replace: vi.fn(), back: vi.fn() }),
  usePathname: () => "/compare",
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

import ComparePage from "../app/compare/page";
import styles from "../app/compare/compare.module.css";
import { certCountryCodes, countryLead, countrySlug, priceCountry } from "../app/lib/certCountry";
import { comparableArtists } from "../app/lib/certUnits";
import { numberWord } from "../app/lib/homeData";

/**
 * /compare in country mode, rendered off the query string the way the server
 * does it. Each case is a defect found on the live board while building it,
 * reproduced by URL — the assertions quote the page's own words.
 */
async function html(sp: Record<string, string>): Promise<string> {
  const tree = await ComparePage({ searchParams: Promise.resolve(sp) });
  return renderToStaticMarkup(tree);
}
const text = (h: string) => h.replace(/<[^>]+>/g, " ").replace(/&#x27;/g, "'").replace(/&amp;/g, "&").replace(/\s+/g, " ");
const hrefs = (h: string) => [...h.matchAll(/href="([^"]+)"/g)].map((m) => m[1].replace(/&amp;/g, "&"));
const fmt = (n: number) => n.toLocaleString("en-US");

describe("a country board", () => {
  it("ranks every artist certified there, and prints the engine's own figures", async () => {
    const board = priceCountry("CA");
    const h = await html({ mode: "country", country: "canada" });
    const t = text(h);
    expect(t).toContain("Afrobeats certifications in Canada");
    expect(t).toContain(fmt(board.units));
    for (const line of board.lines) {
      expect(t, line.artist.name).toContain(line.artist.name);
      expect(t, `${line.artist.name} units`).toContain(fmt(line.units));
    }
    // Ranked, and the ranking is the engine's: the leader prints first.
    expect(t.indexOf(board.lines[0].artist.name)).toBeLessThan(t.indexOf(board.lines[1].artist.name));
  });

  it("names the country the way it reads in a sentence — 'in the United States', not 'in United States'", async () => {
    const t = text(await html({ mode: "country", country: "united-states" }));
    expect(t).toContain("Afrobeats certifications in the United States");
    expect(t).not.toMatch(/\bin United States\b/);
    expect(t).not.toMatch(/\bin Netherlands\b/);
  });

  it("prints no figure where the body publishes no threshold, and does not quote it one", async () => {
    // Colombia: two real plaques, no published unit threshold. The first
    // version headlined "at least 0" and told the reader they were priced at
    // "Pro Musica Colombia's own published threshold".
    const h = await html({ mode: "country", country: "colombia" });
    const t = text(h);
    expect(t).toContain("publishes no unit threshold");
    expect(t).not.toContain("own published threshold");
    expect(t).toContain("none priceable");
    expect(t).toContain("not counted");
    // Its link promises a register, not levels it does not publish. Scoped to
    // the card: the programme note below names Sony's own levels, which are
    // real and are the reason that plaque cannot go on Colombia's scale.
    const card = t.slice(t.indexOf("What one certification is worth here"), t.indexOf("Artists ranked"));
    expect(card).toContain("Pro Música Colombia's register");
    expect(card).not.toContain("own levels");
  });

  it("labels Greece's levels link as what it opens: IFPI's June 2013 table, not IFPI Greece's own levels", async () => {
    // The live page's link read "IFPI Greece's own levels ↗" and opened IFPI's
    // international award-levels list of June 2013 (`pricedAt`, A-12).
    const linkTexts = (h: string, url: string) =>
      [...h.matchAll(/<a [^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)]
        .filter((m) => m[1].replace(/&amp;/g, "&") === url)
        .map((m) => text(m[2]).trim());
    const gr = priceCountry("GR").thresholds!;
    expect(gr.pricedAt).toBe("IFPI's last published level (June 2013)");
    const greek = linkTexts(await html({ mode: "country", country: "greece" }), gr.sourceUrl!);
    // The open card and the phone fold each carry it.
    expect(greek).toHaveLength(2);
    for (const l of greek) expect(l).toBe("IFPI's last published level (June 2013) ↗");
    expect(greek.join(" ")).not.toContain("IFPI Greece's own levels");
    // Only Greece is relabelled: a body priced at its own levels keeps the label.
    const ca = priceCountry("CA").thresholds!;
    expect(ca.pricedAt).toBeUndefined();
    for (const l of linkTexts(await html({ mode: "country", country: "canada" }), ca.sourceUrl!)) expect(l).toBe("Music Canada's own levels ↗");
  });

  it("honours the features switch, and says which it is on", async () => {
    const on = priceCountry("CA", { includeNigeria: true, includeFeatures: true });
    const off = priceCountry("CA", { includeNigeria: true, includeFeatures: false });
    expect(off.units).toBeLessThan(on.units);
    const h = await html({ mode: "country", country: "canada", feat: "0" });
    const t = text(h);
    expect(t).toContain("off · lead credits only");
    expect(t).toContain(fmt(off.units));
    expect(t).not.toContain(fmt(on.units));
  });

  it("has no Nigeria switch — there the country is the subject, not a term in a sum", async () => {
    const t = text(await html({ mode: "country", country: "nigeria" }));
    expect(t).not.toContain("Nigeria: ");
    expect(t).not.toContain("included · by default");
    // The provenance the separation exists for is still on the page.
    expect(t).toContain("A request-based register");
    expect(t).toContain("certifies on application");
  });

  it("bills a shared record to its lead act first, and only once", async () => {
    // "Bandana" (Fireboy DML with Asake). The biggest-plaques list is built
    // from both holders' ledgers and was printing the record twice. Since
    // 7 Oct 2026 it is a lead for both — the single is in both discographies
    // (Rule C) — so neither is marked featured, and the act billed first on it
    // (Fireboy DML: kworb lists him first) is named first, although Asake
    // outranks him on the board.
    const t = text(await html({ mode: "country", country: "nigeria" }));
    const list = t.slice(t.indexOf("Biggest certifications"));
    const bandana = list.indexOf("Bandana");
    expect(bandana).toBeGreaterThan(-1);
    expect(list.slice(bandana, bandana + 90)).toMatch(/Fireboy DML · Asake/);
    expect(list.slice(bandana, bandana + 90)).not.toContain("(featured)");
    expect(list.split("Bandana").length - 1).toBe(1);
    // Negative control: the Rule C build as reviewed printed the guest first.
    expect(list).not.toContain("Bandana Asake · Fireboy DML");
    // Lead credits still come first wherever a holder IS featured, however
    // the holders rank on the board: "Omo Ope" is Asake's lead, Olamide's
    // feature (Rule C), though Olamide comes first on the board.
    const records = priceCountry("NG").programs.flatMap((x) => x.records);
    const omoOpe = records.find((r) => r.plaque.title === "Omo Ope")!;
    expect(omoOpe.holders.map((h) => [h.artist.slug, h.featured])).toEqual([["asake", false], ["olamide", true]]);
    for (const r of records) {
      const flags = r.holders.map((h) => h.featured);
      expect(flags, r.plaque.title).toEqual([...flags].sort((x, y) => Number(x) - Number(y)));
    }
    // Among two leads, the act billed first leads the row: Bandana, and the
    // remixes Burna Boy is a lead on but billed second ("Second Sermon
    // (Remix)" is Black Sherif's, "Lenu (Remix)" BNXN's).
    const leadsOf = (title: string) =>
      records.find((r) => r.plaque.title === title)!.holders.filter((h) => !h.featured).map((h) => h.artist.slug);
    expect(leadsOf("Bandana")).toEqual(["fireboy-dml", "asake"]);
    expect(leadsOf("Second Sermon (Remix)")).toEqual(["black-sherif", "burna-boy"]);
    expect(leadsOf("Lenu (Remix)")).toEqual(["bnxn", "burna-boy"]);
  });

  it("links every market from the index, exactly once each", async () => {
    const h = await html({ mode: "country" });
    const links = hrefs(h).filter((x) => x.startsWith("/compare/in/"));
    const want = certCountryCodes().map((c) => `/compare/in/${countrySlug(c)}`).sort();
    expect([...new Set(links)].sort()).toEqual(want);
    expect(links.length).toBe(want.length);
  });

  it("is reachable from the rest of the page, and carries the fourth mode", async () => {
    const h = await html({});
    expect(hrefs(h)).toContain("/compare/in");
    expect(text(h)).toContain("By country");
  });
});

describe("country mode renders one page, not two", () => {
  // A hand-edited URL, or a link that predates the mode, can still carry a=
  // and b=. The first version rendered the whole Burna vs Wizkid comparison
  // UNDER the Canadian board: two headline cards, a second country-by-country
  // table and a second exit card.
  it("ignores stale artist params instead of stacking a comparison underneath", async () => {
    for (const sp of [
      { mode: "country", country: "canada", a: "burna-boy" },
      { mode: "country", country: "canada", a: "burna-boy", b: "wizkid" },
      { mode: "country", country: "canada", a: "burna-boy", b: "burna-boy" },
    ]) {
      const h = await html(sp);
      const t = text(h);
      const where = JSON.stringify(sp);
      expect(t, where).toContain("Afrobeats certifications in Canada");
      expect(t, where).not.toContain("leads by at least");
      expect(t, where).not.toContain("on both sides");
      expect(t, where).not.toContain("The country-by-country table appears");
      // one headline figure on the page: the country's. Counted above "How
      // this is counted", the page's last block, whose paragraph says what
      // "at least" means (J2-8) — prose, not a figure — and below any
      // comparison that might stack under the board. The intro is out of the
      // count: since 23 Dec 2026 it says who leads and who is next, with the
      // figures the table gives them.
      const page = document.createElement("div");
      page.innerHTML = h;
      const intros = page.querySelectorAll(`.${styles.lede}`);
      expect(intros.length, where).toBe(1);
      expect(intros[0].textContent, where).toContain(countryLead(priceCountry("CA"), numberWord(comparableArtists.length).toLowerCase())!);
      intros[0].remove();
      const rest = text(page.innerHTML);
      expect(rest.slice(0, rest.lastIndexOf("How this is counted")).match(/at least/g)?.length ?? 0, where).toBe(1);
      // and the mode's own control is still there
      expect(t, where).toContain("every cert held");
    }
  });

  it("switching modes from a market drops the market, the way it drops a chosen song", async () => {
    const h = await html({ mode: "country", country: "canada" });
    const switches = hrefs(h).filter((x) => /mode=(songs|albums|artists)/.test(x));
    expect(switches.length).toBeGreaterThan(0);
    for (const x of switches) expect(x, x).not.toMatch(/country=/);
  });
});

describe("the country pages' own trail", () => {
  it("lists By country between Compare and the market, in both the bar and the BreadcrumbList", async () => {
    const { CompareView } = await import("../app/compare/page");
    const tree = await CompareView({
      sp: { mode: "country", country: "canada" },
      path: "/compare/in/canada",
      leaf: "Canada",
    });
    const h = renderToStaticMarkup(tree);
    const nav = h.slice(h.indexOf('aria-label="Breadcrumb"'), h.indexOf("</nav>"));
    const visible = [...nav.matchAll(/>([^<>]+)<\/(?:a|span)>/g)].map((m) => m[1]).filter((x) => x.trim() !== "/");
    const ld = JSON.parse(
      h.match(/<script type="application\/ld\+json">(\{"@context":"https:\/\/schema.org","@type":"BreadcrumbList".*?)<\/script>/)![1],
    );
    expect(visible).toEqual(["Home", "Certifications", "Compare", "By country", "Canada"]);
    expect(ld.itemListElement.map((i: { name: string }) => i.name)).toEqual(visible);
  });
});

describe("the boards fit a phone", () => {
  const css = readFileSync(join(process.cwd(), "app/compare/compare.module.css"), "utf8");
  // The country boards' phone block: 760 until fix 49 moved it to 900.
  const phone = css.slice(css.lastIndexOf("@media (max-width: 900px)"));

  it("places every cell of both tables explicitly", () => {
    // A cell that spans columns pushes the auto-placed cells after it onto
    // rows of their own: the units landed under the coverage line, in the
    // country column, left-aligned.
    // The index row is three lines since J2-10 (8 Oct 2026): the country and
    // its Leads beside the units and their bar, then the coverage line.
    for (const rule of [
      /\.cbIndexTable \.cbUnitsCell \{[^}]*grid-area: 1 \/ 2 \/ 3 \/ 3/,
      /\.cbIndexTable \.cbLeadsCell \{[^}]*grid-area: 2 \/ 1;/,
      /\.cbIndexTable \.cbMetaCell \{[^}]*grid-area: 3 \/ 1 \/ auto \/ -1/,
      /\.cbBoardTable \.cbUnitsCell \{[^}]*grid-area: 1 \/ 3/,
      /\.cbBoardTable \.cbPlaqueCell \{[^}]*grid-area: 2 \/ 2 \/ auto \/ -1/,
    ]) {
      expect(phone, String(rule)).toMatch(rule);
    }
  });

  it("hides a header only where its column has moved, and never with display:none", () => {
    expect(phone).toMatch(/\.cbIndexTable thead th:nth-child\(2\),\s*\n?\s*\.cbIndexTable thead th:nth-child\(3\),\s*\n?\s*\.cbBoardTable thead th:nth-child\(3\) \{[^}]*clip: rect/);
    expect(phone).not.toMatch(/thead th:nth-child\(\d\)[^{]*\{[^}]*display: none/);
  });
});

describe("the compare section's own metadata fits the display limits", () => {
  // scripts/check-seo.mjs reads PRERENDERED html, and /compare is
  // server-rendered on demand — so nothing checked the hub's own title and
  // description until a sweep measured them off the dev server and found the
  // description at 179 characters, truncated in every result it appeared in.
  const LIMITS = { title: 60, description: 160 };

  it("holds every state /compare can render inside them", async () => {
    const { generateMetadata } = await import("../app/compare/page");
    const states: Record<string, string>[] = [
      {},
      { mode: "songs" },
      { mode: "albums" },
      { mode: "country" },
      { mode: "country", country: "canada" },
      { mode: "country", country: "united-states" },
      { mode: "country", country: "bogus" },
      { a: "burna-boy" },
      { a: "burna-boy", b: "wizkid" },
      { mode: "songs", a: "burna-boy", sa: "Ye", b: "wizkid", sb: "Essence" },
    ];
    const over: string[] = [];
    for (const sp of states) {
      const m = await generateMetadata({ searchParams: Promise.resolve(sp) });
      const title = String(m.title ?? "");
      const description = String(m.description ?? "");
      const where = JSON.stringify(sp);
      if (!title || title.length > LIMITS.title) over.push(`${where}: title ${title.length}`);
      if (!description || description.length > LIMITS.description) over.push(`${where}: description ${description.length}`);
    }
    expect(over).toEqual([]);
  });
});

describe("a lead shared three ways is named three ways (23 Sep 2026)", () => {
  // The 23 Sep sweep gave Tems and Rema Czech Gold and Slovak Platinum, each
  // level with Burna Boy's (11,261 and 7,834 units). The page said "Burna Boy
  // and Rema lead the Czech Republic" — the string that shipped in review —
  // and left out Tems on the same figure. Czechia's tie broke on 21 Oct 2026,
  // when ČNS IFPI's week-42 chart printed "Dai Dai" Platinový singl (22,522
  // units); Slovakia's still stands. The Czech page's sentence is below.
  it.each([["slovakia", "SK"]])("%s", async (slug, code) => {
    const board = priceCountry(code);
    const top = board.lines.filter((l) => l.units === board.lines[0].units);
    expect(top.length, "the three-way tie this guards").toBeGreaterThan(2);
    const t = text(await html({ mode: "country", country: slug }));
    const names = top.map((l) => l.artist.name);
    expect(t).toContain(`${names.slice(0, -1).join(", ")} and ${names[names.length - 1]} share the lead in ${board.inSentence}.`);
    expect(t).not.toContain(`${names[0]} and ${names[1]} lead ${board.inSentence}.`);
  });

  it("the Czech Republic, since Dai Dai's Platinum: one leader, two level second", async () => {
    // ČNS IFPI's levels: Platinový singl 5,000,000 and Zlatý singl 2,500,000
    // subscription streams, at 222 a download — 22,522 and 11,261 units.
    const board = priceCountry("CZ");
    expect(board.lines.map((l) => [l.artist.name, l.units])).toEqual([
      ["Burna Boy", 22_522],
      ["Rema", 11_261],
      ["Tems", 11_261],
    ]);
    const t = text(await html({ mode: "country", country: "czech-republic" }));
    expect(t).toContain("Burna Boy leads the Czech Republic; Rema and Tems share second.");
    // Negative control: the sentence the page printed while all three held Gold.
    expect(t).not.toContain("Burna Boy, Rema and Tems share the lead in the Czech Republic.");
  });

  it("a two-way lead still reads as before", async () => {
    const board = priceCountry("CA");
    expect(board.lines[0].units).not.toBe(board.lines[2]?.units);
    const t = text(await html({ mode: "country", country: "canada" }));
    expect(t).toContain(`${board.lines[0].artist.name} and ${board.lines[1].artist.name} lead ${board.inSentence}.`);
  });
});
