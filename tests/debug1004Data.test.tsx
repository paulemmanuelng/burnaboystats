import { renderToStaticMarkup } from "react-dom/server";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";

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
import ArtistPage from "../app/afrobeats/[artist]/page";
import CertificationsPage from "../app/certifications/page";
import RecordsPage from "../app/records/page";
import { disputedCounts, daiDaiRegisterClauses, daiDaiUnpricedMarkets, DAI_DAI_FAN_LINES, DAI_DAI_FAN_MARKETS } from "../app/data/rejectedClaims";
import { allItems, COUNTRIES, CERTS_VERIFIED_ON, CERTS_EDITED_ON, CERTS_STAMP, announcedPlaques } from "../app/data/certifications";
import { artistBySlug, priceRelease } from "../app/lib/certUnits";
import { awardLabel } from "../app/lib/awardName";
import { CERT_HEADER, certificationRows, DATA_DOWNLOADS, plaqueSource, registerUrl } from "../app/lib/dataDownloads";
import { GET as certificationsJson } from "../app/api/v1/certifications/route";
import { GET as toursJson } from "../app/api/v1/tours/route";
import { GET as llmsTxt } from "../app/llms.txt/route";
import { EMBED_WIDGETS } from "../app/lib/embedWidgets";
import { onThisDayEvents, tourKey } from "../app/lib/onThisDay";
import { revenueShows, revenueStands } from "../app/data/tourRevenue";
import { REVENUE_BODY, REVENUE_EDITED_ON, REVENUE_READ_ON, REVENUE_STAMP, revenueRowBody } from "../app/lib/revenueSource";
import { getStatCards } from "../app/lib/statCards";
import { homeScoreboard } from "../app/lib/homeScoreboard";
import { tours, festivals, otherShows, concerts, upcomingShows, TOURS_EDITED_ON } from "../app/data/tours";
import { SHIPPED_OCTOBER, SHIPPED_ROLLING_LOUD_INDIA, SHIPPED_RLI_FESTIVAL_NOTE } from "./fixtures/shippedOctoberShows";
import { performedCountries } from "../app/data/performedCountries";
import shows13Dec from "./fixtures/shows-2026-12-13.json";
import { tourMapCountries } from "../app/lib/tourMapData";
import { searchDocs } from "../app/lib/searchIndex";
import { AFROBEATS_EDITED_ON, afrobeatsArtists, pageStamp } from "../app/data/afrobeats";
import { comparableArtists } from "../app/lib/certUnits";
import { tourDateNote } from "../app/lib/tourMeta";
import ToursExplorer from "../app/components/ToursExplorer";
import { provenanceTileSentence } from "../app/lib/offRegister";
import { generateImageMetadata as afrobeatsOgMetadata } from "../app/afrobeats/opengraph-image";
import { movedTo } from "../app/lib/faveiqMove";
import { lastModFor } from "../app/lib/routeStamps";

/**
 * The live-debug findings of 4–5 Oct 2026 on data and sourcing, one block per
 * finding id (~/burnaboy-work/debug-1004/findings.json). Each holds the fix to
 * the data, and carries the live string or value that shipped as its negative
 * control. C-01/D-01 live in tests/countrySharedRecords.test.tsx, C-02 in
 * tests/updatesSnapshots.test.ts and tests/cars.test.ts.
 */

const read = (f: string) => readFileSync(f, "utf8");
const text = (h: string) =>
  h.replace(/<[^>]+>/g, " ").replace(/&#x27;/g, "'").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/\s+/g, " ");
const json = async (r: Response) => JSON.parse(await r.text());
const fmt = (n: number) => n.toLocaleString("en-US");

// ── C-03: the Dai Dai rebuttal on /methodology ─────────────────────────────
describe("C-03: the 6,050,000 rebuttal says only what the registers say today", () => {
  const dd = priceRelease(artistBySlug("burna-boy")!, "Dai Dai")!;
  const bodyCountry = (body: string) => Object.entries(COUNTRIES).find(([, c]) => c.body === body)?.[0];

  /** What a paragraph claims about a body that the song's plaques contradict. */
  function contradictions(reason: string): string[] {
    const out: string[] = [];
    for (const m of reason.matchAll(/the ([A-Z][\w ]*?)'s (?:only (?:award|certification) is|(?:awards|certifications) are|is) (?:(?:its|the) (\w+) programme's )?([^,;]+), at least ([\d,]+)(?: units)?, not ([\d,]+)/g)) {
      const [, body, , award, floor, fan] = m;
      const c = bodyCountry(body);
      const lines = dd.byCountry.filter((l) => l.country === c && l.counted && l.top);
      const units = lines.reduce((n, l) => n + l.units, 0);
      const labels = lines.map((l) => awardLabel(l.top!));
      if (!labels.includes(award.trim())) out.push(`${body}: says ${award.trim()}, holds ${labels.join(" + ") || "none"}`);
      if (Number(floor.replace(/,/g, "")) !== units) out.push(`${body}: says at least ${floor}, prices ${fmt(units)}`);
      if (units >= Number(fan.replace(/,/g, ""))) out.push(`${body}: rebuts ${fan}, but prices ${fmt(units)} — at or above it`);
    }
    for (const m of reason.matchAll(/([A-Z][\w ]*?) and ([A-Z][\w ]*?) hold no award/g))
      for (const body of [m[1], m[2]]) {
        const c = bodyCountry(body.trim());
        if (dd.release.certs.some((x) => x.c === c)) out.push(`${body.trim()}: "holds no award", holds one`);
      }
    return out;
  }

  const reason = disputedCounts.find((c) => /6,050,000/.test(c.claim))!.reason;

  it("every body the paragraph names holds the tier and the floor it states", () => {
    expect(contradictions(reason)).toEqual([]);
    // Not vacuous: fed the US line as it stood at 6× (360,000, under the fan's
    // 935,000), the builder writes the RIAA clause the page printed until 7 Oct.
    const at6x = {
      ...dd,
      byCountry: dd.byCountry.map((l) => (l.country === "US" && l.top ? { ...l, units: 360_000, top: { ...l.top, level: "Platinum" as const, x: 6, platinums: undefined } } : l)),
    };
    expect(daiDaiRegisterClauses(at6x)).toEqual(["the RIAA's only certification is its Latin programme's 6× Platino, at least 360,000 units, not 935,000"]);
  });

  it("a fan line the register now meets or passes is not rebutted (the BPI's Gold, 400,000; the RIAA's 19× Platino, 1,140,000)", () => {
    const uk = dd.byCountry.filter((l) => l.country === "UK").reduce((n, l) => n + l.units, 0);
    expect(uk).toBeGreaterThanOrEqual(DAI_DAI_FAN_LINES.find((f) => f.c === "UK")!.units);
    expect(reason).not.toMatch(/BPI/);
    // 7 Oct 2026: RIAA's database lists the 19× Platino (award 454813), 19 ×
    // 60,000 = 1,140,000, past the fan line's 935,000 — so the RIAA clause
    // drops out the way the BPI's did, and with it the whole sentence.
    const us = dd.byCountry.filter((l) => l.country === "US").reduce((n, l) => n + l.units, 0);
    expect(us).toBe(1_140_000);
    expect(us).toBeGreaterThanOrEqual(DAI_DAI_FAN_LINES.find((f) => f.c === "US")!.units);
    expect(reason).not.toMatch(/RIAA/);
    expect(reason).not.toContain("Where a register does speak");
    expect(daiDaiRegisterClauses()).toEqual([]);
  });

  it("negative control: the RIAA clause as it shipped on 6 Oct 2026 (6× Platino) fails", () => {
    // daiDaiRegisterClauses()'s output on origin/main before the 19× landed,
    // verbatim from the rebuttal on /methodology.
    const shipped =
      "Where a register does speak, it says less: the RIAA's only award is its Latin programme's 6× Platino, at least 360,000 units, not 935,000.";
    expect(contradictions(shipped)).toEqual([
      "RIAA: says 6× Platino, holds Diamante (19× Platino)",
      "RIAA: says at least 360,000, prices 1,140,000",
      "RIAA: rebuts 935,000, but prices 1,140,000 — at or above it",
    ]);
  });

  it("negative control: the paragraph as it shipped on 4 Oct 2026 fails on every body", () => {
    const shipped =
      "Where a register does speak, it says less: the RIAA's only award is the Latin programme's 2× Platino, at least 120,000 units, not 935,000; the BPI's is Silver, at least 200,000, not 370,000; BVMI and Music Canada hold no award for the song.";
    expect(contradictions(shipped)).toEqual([
      "RIAA: says 2× Platino, holds Diamante (19× Platino)",
      "RIAA: says at least 120,000, prices 1,140,000",
      "RIAA: rebuts 935,000, but prices 1,140,000 — at or above it",
      "BPI: says Silver, holds Gold",
      "BPI: says at least 200,000, prices 400,000",
      "BPI: rebuts 370,000, but prices 400,000 — at or above it",
      'BVMI: "holds no award", holds one',
      'Music Canada: "holds no award", holds one',
    ]);
  });

  it("\"no register prices the song at all\" names only fan markets where the song holds no plaque", () => {
    const held = new Set(dd.release.certs.map((x) => x.c));
    const named = reason.match(/its lines for (.+?) sit where no register prices the song at all/)?.[1] ?? "";
    for (const m of DAI_DAI_FAN_MARKETS) {
      const certified = m.codes.some((c) => held.has(c));
      // A market the sentence names holds no plaque; one it leaves out holds one.
      expect(named.includes(m.name), m.name).toBe(!certified);
    }
    // Today: none of the four is certified, so the sentence names all four.
    expect(daiDaiUnpricedMarkets()).toEqual(["India", "MENA", "Brazil", "Mexico"]);
    expect(named).toBe("India, MENA, Brazil and Mexico");
    // Negative control: the typed sentence that shipped, against the song
    // with a Mexican plaque (AMPROFON) — the market drops out of the list, and
    // the shipped words still name it.
    const shipped = "its lines for India, MENA, Brazil and Mexico sit where no register prices the song at all";
    const withMx = [...dd.release.certs, { c: "MX" }];
    expect(daiDaiUnpricedMarkets(withMx)).toEqual(["India", "MENA", "Brazil"]);
    expect(shipped).toContain("Mexico");
    // Every market certified: the clause goes, not a list of none.
    expect(daiDaiUnpricedMarkets([{ c: "IN" }, { c: "AE" }, { c: "BR" }, { c: "MX" }])).toEqual([]);
  });
});

// ── C-05 / D-02: Dai Dai's Danish Gold, the body's publication until its
// register listed it ─────────────────────────────────────────────────────────
// From 5 to 15 Oct 2026 the Gold stood on Hitlisten, IFPI Danmark's chart,
// marked `source: "announcement"` because the register had no row. On 15 Oct
// the register listed it ("29.09.2026. | Shakira, Burna Boy | Dai Dai | Sony
// Music | Track | Guld"), so it is a register row again and every copy that
// named the chart drops the clause by itself.
describe("C-05/D-02: the Danish Gold is a register row since IFPI Danmark listed it", () => {
  // The row /api/v1/certifications.csv served on 4 Oct, a "register" row while
  // the register held none — the C-05 defect.
  const SHIPPED_ROW =
    "Burna Boy,Dai Dai,Shakira & Burna Boy,single,Lead singles,DK,Denmark,IFPI Denmark,Gold,1,45000,,true,,http://ifpi.dk/certificeringer-0,2026-10-04,register,";
  const col = (r: unknown[], name: string) => r[CERT_HEADER.indexOf(name as (typeof CERT_HEADER)[number])];
  const dk = certificationRows.find((r) => r[0] === "Burna Boy" && r[1] === "Dai Dai" && col(r, "country_code") === "DK")!;

  it("the CSV row says register and links IFPI Danmark's register, read after the row appeared", () => {
    expect(col(dk, "source")).toBe("register");
    expect(col(dk, "register_url")).toBe(COUNTRIES.DK.url);
    expect(COUNTRIES.DK.url).toBe("http://ifpi.dk/certificeringer-0");
    // The 4 Oct row said the same, but on a read before the register listed
    // the Gold; this row's read is later than the register's 29.09.2026.
    const shipped = SHIPPED_ROW.split(",");
    expect(shipped[CERT_HEADER.indexOf("verified_on")]).toBe("2026-10-04");
    expect(col(dk, "verified_on")).toBe(CERTS_VERIFIED_ON);
    expect(CERTS_VERIFIED_ON > shipped[CERT_HEADER.indexOf("verified_on")]).toBe(true);
  });

  it("the JSON API gives it no `source`, as every register row, and its description drops the chart", async () => {
    const body = await json(certificationsJson());
    const dd = body.data.releases.find((r: { title: string }) => r.title === "Dai Dai");
    const cert = dd.certifications.find((c: { countryCode: string }) => c.countryCode === "DK");
    expect(cert.source).toBeUndefined();
    const us = dd.certifications.find((c: { countryCode: string }) => c.countryCode === "US");
    expect(us.source).toBeUndefined();
    // Negative control: the clause the description carried from 5 to 15 Oct.
    expect(body.description).not.toContain("the body's own published chart where its database has not yet listed the certification");
  });

  it("the helpers agree: no Burna Boy plaque is marked as the body's publication", () => {
    expect(announcedPlaques).toEqual([]);
    expect(allItems.flatMap((r) => r.certs.filter((c) => c.source === "announcement"))).toEqual([]);
    const cert = allItems.find((r) => r.title === "Dai Dai")!.certs.find((c) => c.c === "DK")!;
    expect(plaqueSource(cert, COUNTRIES.DK)).toBe("register");
    expect(registerUrl(cert, COUNTRIES.DK)).toBe(COUNTRIES.DK.url);
  });

  it("the embed's source line and /certifications' sources line drop the chart, keeping the label's plaque", () => {
    const certs = EMBED_WIDGETS.find((w) => w.slug === "certifications")!;
    // Since 5 Oct 2026 (core-12) it names the label's plaque, the route
    // "Dai Dai"'s Colombian and Turkish plaques and "All Eyes on Me"'s 19×
    // Platinum rest on.
    expect(certs.content.source).toMatch(/^each certifying body's own register — or, where it lists none, a label's own plaque — most recently read /);
    // Shipped: "each certifying body's own register, most recently read 4 October 2026",
    // then "… or published chart, …", then, 5–15 Oct, "… a label's own plaque
    // or the body's published chart — …".
    expect(certs.content.source).not.toMatch(/^each certifying body's own register or published chart, most recently read/);
    expect(certs.content.source).not.toMatch(/^each certifying body's own register, most recently read/);
    expect(certs.content.source).not.toContain("the body's published chart");
    const t = text(renderToStaticMarkup(<CertificationsPage />));
    // With, since 5 Oct 2026, the no-row label route (core-12).
    expect(t).toContain(
      "(or, in a market with no current public register, from the label's own plaque; where the register holds no row for the title, from the label's own plaque), most recently on",
    );
    expect(t).not.toContain("or from the body's own published chart where its register has not yet listed the certification");
  });
});

// ── C-06 / D-03 / E-12 / F-04: TouringData, where the row is TouringData's ──
describe("C-06/D-03/E-12/F-04: a figure from one box-office row names that row's publisher", () => {
  const top = [...revenueShows].sort((a, b) => b.revenue - a.revenue)[0];

  it("every grossed On This Day show names a body its row's source names", () => {
    const grossed = onThisDayEvents.filter((e) => e.kind === "show" && e.href === "/records/tours/revenue");
    expect(grossed.length).toBeGreaterThanOrEqual(30);
    const bad = grossed.filter((e) => {
      const row = revenueShows.find((r) => r.artist === "Burna Boy" && e.headline.includes(r.venue) && e.date.startsWith(r.year));
      return !row || !row.source.includes(e.body);
    });
    expect(bad.map((e) => `${e.id}: ${e.body}`)).toEqual([]);
    // Negative control: the body every one of them carried until 5 Oct 2026.
    expect(revenueShows.filter((r) => r.artist === "Burna Boy").some((r) => r.source.includes("Billboard Boxscore"))).toBe(false);
  });

  it("revenueRowBody reads the publisher a row names first, and a quoted body behind press", () => {
    expect(revenueRowBody(top.source)).toBe(REVENUE_BODY);
    expect(revenueRowBody("Billboard Boxscore, report of 1 Jan 2025")).toBe("Billboard Boxscore");
    expect(revenueRowBody("Afrobeats Intelligence, quoting Pollstar, 2 Feb 2025")).toBe("Pollstar");
    // Every row on the board leads with TouringData today.
    expect(new Set([...revenueShows, ...revenueStands].map((r) => revenueRowBody(r.source)))).toEqual(new Set([REVENUE_BODY]));
  });

  it("the concert stat card cites TouringData; the tour card keeps Boxscore and attributes the night", () => {
    const cards = getStatCards();
    const concert = cards.find((c) => c.id === "concert")!;
    const tour = cards.find((c) => c.id === "tour")!;
    expect(concert.source).toBe("TouringData");
    expect(concert.source).not.toBe("Billboard Boxscore"); // shipped
    expect(tour.source).toBe("Billboard Boxscore");
    expect(tour.detail).toContain(`from ${top.tickets} tickets, per TouringData — the biggest concert`);
  });

  it("the /records hero tile names TouringData, on both layouts", () => {
    const t = text(renderToStaticMarkup(<RecordsPage />));
    expect(t).toContain("Biggest African crowd in TouringData's box-office reports");
    expect(t).not.toContain("Biggest African crowd in Billboard's box-office figures");
  });

  it("the home scoreboard's tour gross links where tour totals are", () => {
    const tile = homeScoreboard.find((s) => s.label === "Highest tour gross")!;
    expect(tile.href).toBe("/records/tours");
    expect(tile.href).not.toBe("/records/tours/revenue"); // shipped
    expect(tile.source).toBe("Billboard Boxscore");
  });
});

// ── C-07: Ireland, and the Love, Damini run ────────────────────────────────
describe("C-07: a map line names no more nights than the card counts; Love, Damini is partial", () => {
  const MONTH = /\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b/g;

  /** A line that names months ("(Mar & Dec 2022)") against the tour dates the
   *  card counts in that country — more months than dates is the C-07 shape. */
  const overstated = (country: string, line: string, dates: number) => {
    const months = line.match(MONTH)?.length ?? 0;
    return months > dates ? [`${country}: "${line}" beside ${dates} tour date${dates === 1 ? "" : "s"}`] : [];
  };
  const datesIn = (country: string) => tours.flatMap((t) => t.dates ?? []).filter((d) => d.country === country).length;

  it("every country's lines", () => {
    const bad = performedCountries.flatMap((c) => c.events.flatMap((e) => overstated(c.name, e, datesIn(c.name))));
    expect(bad).toEqual([]);
    const ie = tourMapCountries.find((c) => c.name === "Ireland")!;
    expect(ie.documented).toBe("1 tour date · 1 city · 2022");
    expect(ie.events).toEqual(["3Arena, Dublin (2022)"]);
  });

  it("negative control: the Ireland line that shipped", () => {
    expect(overstated("Ireland", "3Arena, Dublin (Mar & Dec 2022)", datesIn("Ireland"))).toHaveLength(1);
  });

  it("the note under Love, Damini's dates keeps its count and capacities, and says only that the list is short", () => {
    const ld = tours.find((t) => t.name === "Love, Damini Tour")!;
    const want = `${ld.dates!.length} documented dates. ${ld.partialNote} Capacities are the venues’ standard listed capacities.`;
    expect(tourDateNote(ld)).toBe(want);
    // What live printed before it was marked partial, both sentences kept.
    expect(want).toContain(`${ld.dates!.length} documented dates.`);
    expect(want).toContain("Capacities are the venues’ standard listed capacities.");
    expect(ld.partialNote).toBe("Not every night of the run is listed here.");
    // Rendered: the desktop accordion opens the record tour by default, so the
    // run is passed as one to open it. The note sits under its date table.
    const html = renderToStaticMarkup(<ToursExplorer tours={[{ ...ld, record: true }]} />);
    expect(text(html)).toContain(want);
    expect(ld.dates!.filter((d) => d.cap).length).toBeGreaterThan(0); // the capacities sentence describes a column with values
    // Negative control: the note the PR's first push printed for it — false for
    // a publicly announced stadium tour — and the capacities sentence it dropped.
    const shipped = "Confirmed dates only — the full itinerary was never publicly documented.";
    expect(text(html)).not.toContain("the full itinerary was never publicly documented");
    expect(tourDateNote({ ...ld, partialNote: undefined })).toBe(shipped);
    // A partial run with no reason of its own keeps the stock note (Space Drift).
    expect(tourDateNote(tours.find((t) => t.name === "Space Drift World Tour")!)).toBe(shipped);
  });

  it("/api/v1/tours publishes Love, Damini as a partial run, with its own reason", async () => {
    const body = await json(toursJson());
    const ld = body.data.tours.find((t: { name: string }) => t.name === "Love, Damini Tour");
    expect(ld.partial).toBe(true); // false, beside its own definition, until 5 Oct 2026
    // The reason is the one printed under its dates, not the stock one.
    expect(ld.partialNote).toBe("Not every night of the run is listed here.");
    expect(tourDateNote(tours.find((t) => t.name === "Love, Damini Tour")!)).toContain(ld.partialNote);
    const sd = body.data.tours.find((t: { name: string }) => t.name === "Space Drift World Tour");
    expect(sd.partialNote).toBe(tourDateNote(tours.find((t) => t.name === "Space Drift World Tour")!));
    expect(body.data.tours.filter((t: { partial: boolean; partialNote: string | null }) => !t.partial && t.partialNote !== null)).toEqual([]);
    // Negative control: the description the PR's first push served, which
    // gave every partial run the untrue "never documented" reason.
    expect(body.description).not.toContain("because its full itinerary was never documented or its routing changed");
    expect(body.description).toContain("`partialNote` gives that run's own reason");
  });

  it("a gross joins only its own tour's night: every joined row names the tour the date is on", () => {
    let joined = 0;
    for (const e of onThisDayEvents.filter((x) => x.kind === "show" && x.href === "/records/tours/revenue")) {
      if (e.source.data !== "tours") continue;
      const { tour, index } = e.source;
      const d = tours.find((t) => t.name === tour)!.dates![index];
      const rows = revenueShows.filter((r) => r.artist === "Burna Boy" && r.venue === d.venue.replace(/\s*\(.*\)$/, "") && d.date.endsWith(r.year));
      expect(rows.filter((r) => tourKey(r.tour) === tourKey(tour)).length, e.id).toBe(1);
      joined++;
    }
    // The same 30 nights joined before the tour was part of the key; 41 since
    // No Sign of Weakness's eleven North American single nights joined the
    // board (13 Nov 2026). Toronto's two nights are a run, so they join none.
    // 42 since Love, Damini's Dallas night (12 Apr 2023) got its date (31 Dec
    // 2026).
    expect(joined).toBe(42);
    expect(tourKey("Space Drift World Tour")).toBe(tourKey("Space Drift Tour"));
    expect(tourKey("Love, Damini Tour")).not.toBe(tourKey("Space Drift Tour"));
  });
});

// ── D-04: lastmod for the routes whose content changed ─────────────────────
describe("D-04: /certifications, /records/tours and the map are dated by their data", () => {
  const rows = sitemap();
  const day = (path: string) => {
    // Moved to FaveIQ on launch day (S2): no sitemap row here, so the date is
    // the stamp that row printed, which still dates FaveIQ's feeds (lastModFor).
    const r = movedTo(path) ? { lastModified: lastModFor(path) } : rows.find((x) => x.url === `${siteUrl}${path}`);
    return r?.lastModified ? new Date(r.lastModified).toISOString().slice(0, 10) : undefined;
  };
  const later = (...ds: string[]) => ds.sort().at(-1)!;

  it("each route's lastmod is at least its data's date", () => {
    expect(day("/certifications")! >= CERTS_VERIFIED_ON).toBe(true);
    expect(day("/records/tours")! >= later(TOURS_EDITED_ON, REVENUE_READ_ON)).toBe(true);
    expect(day("/records/tours/map")! >= later(TOURS_EDITED_ON, REVENUE_READ_ON)).toBe(true);
    // Negative control: the lastmods the live sitemap served on 5 Oct 2026.
    expect("2026-09-30" >= CERTS_VERIFIED_ON).toBe(false);
    expect("2026-09-25" >= TOURS_EDITED_ON).toBe(false);
    expect("2026-08-15" >= TOURS_EDITED_ON).toBe(false);
  });

  it("the Datasets declare the same day", () => {
    const certs = read("app/certifications/page.tsx");
    expect(certs).toContain("dateModified: CERTS_STAMP,");
    expect(read("app/records/tours/map/page.tsx")).toContain("dateModified: [TOURS_EDITED_ON, REVENUE_STAMP].sort().at(-1)!,");
  });

  it("TOURS_EDITED_ON moves with the tour data: an edit to it without a new stamp fails here", () => {
    // Re-pin BOTH lines when the data changes, and move TOURS_EDITED_ON to the
    // day of the edit. Dublin's 3Arena night joined on 4 Oct 2026 and nothing
    // moved the routes' dates (D-04); this is what would have said so.
    const print = (data: unknown) => createHash("sha256").update(JSON.stringify(data)).digest("hex").slice(0, 16);
    const fingerprint = print({ tours, festivals, otherShows, concerts, upcomingShows, performedCountries });
    // The stamp is the day the edit LANDS: main already said 2026-10-05 (the
    // first 5 Oct merge) before the debug pass's edits below were committed on
    // 6 Oct, so leaving it there dated them a day early (review of that PR).
    // Re-pinned 6 Oct 2026 when the records lane's five "Sep" notes (core-19)
    // merged onto the tours lane's edits; the stamp was already that day.
    // Re-pinned again the same day when the owner's rulings merged: No Sign of
    // Weakness's note, "across its four shows" (tourscars-21).
    // Re-pinned 10 Oct 2026: the NFL halftime and Apple Music Hall nights
    // marked `noBoxOffice` (Paul, "defaults"); the stamp moved to that day.
    // Re-pinned 14 Oct 2026: Apple Music Hall's doors, 6 pm → 6:30 pm, as its
    // own page now prints them; the stamp moved to that day.
    // Re-pinned 15 Oct 2026: North Sea Jazz 2026 moved from the festivals
    // headlined to the other appearances (owner, #31); the stamp moved to
    // that day. Re-pinned again the same day: SummerJam 2025 listed with the
    // festivals as well as under I Told Them… (#32).
    // Re-pinned 16 Oct 2026: SummerJam 2025's note reads the festival's own
    // bill for the day (owner, "do your recommendation"); the stamp moved.
    // Re-pinned 21 Oct 2026: Rolling Loud India (12 Dec 2026) joined the
    // announced shows (owner, "burna headlining rolling loud in india"), and
    // Apple Music Hall's note took its page's on-sale line; the stamp moved.
    // Re-pinned 22 Oct 2026: Apple Music Hall sold out the day it went on sale
    // (DICE's own event page: "Join the wait list for tickets", status
    // "sold-out"); its note and short line say so; the stamp moved.
    // Re-pinned 4 Nov 2026: both October shows were played and left the
    // announced list — the Apple Music Hall night to `concerts`, the NFL
    // halftime show to the live moments (data/liveMoments.ts, outside this
    // fingerprint); the stamp moved. Re-pinned again the same day: Rolling Loud
    // India's note names the ground District now lists, Loud Park in
    // Kharghar, Navi Mumbai; the stamp was already that day.
    // Re-pinned 13 Nov 2026: No Sign of Weakness's tour total (TouringData's
    // 17/21 report of that day); the stamp moved.
    // Re-pinned 13 Dec 2026: Rolling Loud India (12 Dec 2026) was played and
    // left the announced list for the festivals headlined, and India joined
    // the countries he has performed in; the stamp moved. Re-pinned again the
    // same day: its festivals note names Gunna, not Skepta, beside Karan
    // Aujla at the top of the Sunday, as the festival's own page bills it;
    // the stamp was already that day.
    // Re-pinned 23 Dec 2026: the Board's research
    // (docs/sweeps/board-research-2026-12-23.md) added six tour nights and the
    // festivals, guest spots and concerts it found; the stamp moved. Re-pinned
    // again the same day: his two guest nights in Lagos, 19 and 22 December
    // 2026; the stamp was already that day.
    // Re-pinned 31 Dec 2026: Love, Damini's gross is its reported box office,
    // $8.11M from 95,476 tickets over 7 reported shows (TouringData's #Update
    // of 20 Dec 2023), not the press sum of $11.8M (owner, "for the tour gross
    // only box office counts"); the stamp moved.
    // Re-pinned again the same day: Love, Damini lists its Dallas night (12 Apr
    // 2023), and Space Drift carries its reported box office, $3.30M from
    // 36,255 tickets over 3 of its 14 shows (owner, "Fix both"); the stamp was
    // already that day.
    expect({ fingerprint, stamp: TOURS_EDITED_ON }).toEqual({ fingerprint: "de069f5219208d49", stamp: "2026-12-31" });
    // Negative control for that second edit: without the Dallas date and
    // Space Drift's gross, tickets, shows and note sentence, the data prints
    // the morning's fingerprint, so that edit alone moved it.
    const SD_SENTENCE = " Box office was reported for 3 of its 14 shows: $3.30M from 36,255 tickets.";
    const toursBeforeFixBoth = tours.map((t) => {
      if (t.name === "Love, Damini Tour") return { ...t, dates: t.dates?.filter((d) => d.venue !== "American Airlines Center") };
      if (t.name !== "Space Drift World Tour") return t;
      const sd: typeof t = { ...t, note: t.note?.replace(SD_SENTENCE, "") };
      delete sd.gross;
      delete sd.tickets;
      delete sd.shows;
      return sd;
    });
    expect(tours.find((t) => t.name === "Space Drift World Tour")!.note).toContain(SD_SENTENCE);
    expect(toursBeforeFixBoth.find((t) => t.name === "Love, Damini Tour")!.dates).toHaveLength(tours.find((t) => t.name === "Love, Damini Tour")!.dates!.length - 1);
    expect(toursBeforeFixBoth.filter((t, i) => t !== tours[i])).toHaveLength(2);
    expect(print({ tours: toursBeforeFixBoth, festivals, otherShows, concerts, upcomingShows, performedCountries })).toBe("1493c424767685cf");
    // Negative control for the 31 Dec edit: with Love, Damini's line as it
    // shipped from 1795df22 to e49c589d (the $11.8M press sum, the "Stadium
    // era" label, no tickets or shows, the note's "roughly $11.8M"), the data
    // prints the 23 Dec fingerprint, so that edit alone moved it.
    const LD_NOTE_SHIPPED =
      "The stadium-era run behind the album — off the back of his Madison Square Garden debut, it made him the first African artist to headline a UK stadium (London Stadium) and to sell out a US stadium (Citi Field). The tour grossed roughly $11.8M across its dates.";
    const toursAsShipped1223 = toursBeforeFixBoth.map((t) => {
      if (t.name !== "Love, Damini Tour") return t;
      const { name, years, partial, partialNote, dates } = t;
      return { name, years, gross: "$11.8M", meta: "Stadium era", partial, partialNote, note: LD_NOTE_SHIPPED, dates };
    });
    expect(toursAsShipped1223.filter((t, i) => t !== toursBeforeFixBoth[i])).toHaveLength(1);
    expect(print({ tours: toursAsShipped1223, festivals, otherShows, concerts, upcomingShows, performedCountries })).toBe("1e51fd3f53f54be4");
  });

  it("and every earlier edit alone moved it: the older controls, on the data of 13 Dec 2026", () => {
    const print = (data: unknown) => createHash("sha256").update(JSON.stringify(data)).digest("hex").slice(0, 16);
    type Lists = { tours: typeof import("../app/data/tours").tours; festivals: typeof import("../app/data/tours").festivals; otherShows: typeof import("../app/data/tours").otherShows; concerts: typeof import("../app/data/tours").concerts; upcomingShows: typeof import("../app/data/tours").upcomingShows; performedCountries: typeof import("../app/data/performedCountries").performedCountries };
    const { tours, festivals, otherShows, concerts, upcomingShows, performedCountries } = shows13Dec as unknown as Lists;
    const fingerprint = print({ tours, festivals, otherShows, concerts, upcomingShows, performedCountries });
    expect(fingerprint).toBe("6081f100ad5517bc");
    // Negative control for the Sunday edit: with the festivals note as #569
    // shipped it, the data prints the first 13 Dec fingerprint, so that edit
    // alone moved it.
    const festivalsAsShipped = festivals.map((f) => (f.name === "Rolling Loud India" ? { ...f, note: SHIPPED_RLI_FESTIVAL_NOTE } : f));
    expect(festivalsAsShipped.filter((f, i) => f !== festivals[i])).toHaveLength(1);
    expect(print({ tours, festivals: festivalsAsShipped, otherShows, concerts, upcomingShows, performedCountries })).toBe("8b0be8cbd8d49fbb");
    // Negative control for the 13 Dec edit: with the row back in the
    // announced list as it shipped (tests/fixtures/shippedOctoberShows.ts),
    // and neither the festival row nor India, the data prints the 13 Nov
    // fingerprint, so that edit alone moved it. The older controls below are
    // built on these lists.
    const festivals1213 = festivals.filter((f) => f.name !== "Rolling Loud India");
    const upcoming1213 = [SHIPPED_ROLLING_LOUD_INDIA, ...upcomingShows];
    const countries1213 = performedCountries.filter((c) => c.name !== "India");
    expect([festivals.length - festivals1213.length, performedCountries.length - countries1213.length]).toEqual([1, 1]);
    expect(print({ tours, festivals: festivals1213, otherShows, concerts, upcomingShows: upcoming1213, performedCountries: countries1213 })).toBe("75a80cb19e35ed09");
    // Negative control for the 13 Nov edit: without No Sign of Weakness's
    // gross, tickets and shows, the tours print as they did on 4 Nov, so that
    // edit alone moved them. The older controls below are built on this list.
    const toursBefore1113 = tours.map((t) => {
      if (t.name !== "No Sign of Weakness Tour") return t;
      const { gross, tickets, shows, ...rest } = t;
      return rest;
    });
    expect(print({ tours: toursBefore1113, festivals: festivals1213, otherShows, concerts, upcomingShows: upcoming1213, performedCountries: countries1213 })).toBe("5421816e0e04c348");
    // Negative control for the venue edit: with Rolling Loud India's note as
    // it shipped, the data prints the first 4 Nov fingerprint, so that edit
    // alone moved it.
    const RL_NOTE_SHIPPED =
      "Top of the opening day's bill, with Metro Boomin, at Rolling Loud's second Indian edition — Saturday 12 December, with Karan Aujla and Skepta heading the Sunday. It will be his first show in India. The venue is still to be announced.";
    const upcomingBeforeVenue = upcoming1213.map((u) => (u.venue === "Rolling Loud India" ? { ...u, note: RL_NOTE_SHIPPED } : u));
    expect(upcomingBeforeVenue.filter((u, i) => u !== upcoming1213[i])).toHaveLength(1);
    expect(print({ tours: toursBefore1113, festivals: festivals1213, otherShows, concerts, upcomingShows: upcomingBeforeVenue, performedCountries: countries1213 })).toBe("a4990f2e0f506b63");
    // Negative control for the 4 Nov edit: with the two rows back in the
    // announced list as they shipped, and no Apple Music Hall concert, the
    // data prints the 22 Oct fingerprint, so that edit alone moved it. The
    // older controls below are built on these lists.
    // tests/fixtures/shippedOctoberShows.ts holds the two rows as they shipped.
    const upcoming22 = [...SHIPPED_OCTOBER, ...upcomingBeforeVenue];
    const concerts22 = concerts.filter((c) => !c.location.startsWith("Apple Music Hall"));
    expect(concerts22.length).toBe(concerts.length - 1);
    expect(print({ tours: toursBefore1113, festivals: festivals1213, otherShows, concerts: concerts22, upcomingShows: upcoming22, performedCountries: countries1213 })).toBe("6abe0cc22295c042");
    // Negative control for the 22 Oct edit: with Apple Music Hall's note and
    // short line as main shipped them, the data prints the 21 Oct
    // fingerprint, so that edit alone moved it.
    const ON_SALE_21 = "Tickets on sale from 22 October, 10 am, through DICE.";
    const SOLD_OUT_22 = "Tickets went on sale through DICE on 22 October and sold out the same day; DICE now runs a wait list.";
    const SHORT_21 = "Apple's new Battersea venue, livestreamed worldwide on Apple Music.";
    const SHORT_22 = "Apple's new Battersea venue, sold out, livestreamed worldwide on Apple Music.";
    const upcoming21 = upcoming22.map((u) =>
      u.note.includes(SOLD_OUT_22) ? { ...u, note: u.note.replace(SOLD_OUT_22, ON_SALE_21), short: u.short.replace(SHORT_22, SHORT_21) } : u,
    );
    expect(upcoming21.filter((u) => u.note.includes(ON_SALE_21) && u.short === SHORT_21).length).toBe(1);
    expect(print({ tours: toursBefore1113, festivals: festivals1213, otherShows, concerts: concerts22, upcomingShows: upcoming21, performedCountries: countries1213 })).toBe("fddbd1b9191207ac");
    // Negative control for the 21 Oct edits: without the Rolling Loud India
    // row, and with Apple Music Hall's on-sale line as main shipped it, the
    // data prints the 16 Oct fingerprint, so those two edits alone moved it.
    // The older controls below are built on this list.
    const upcoming16 = upcoming21
      .filter((u) => u.venue !== "Rolling Loud India")
      .map((u) => (u.note.includes(ON_SALE_21) ? { ...u, note: u.note.replace(ON_SALE_21, "On-sale details are still to come.") } : u));
    expect(upcoming16.length).toBe(upcoming22.length - 1);
    expect(upcoming16.filter((u) => u.note.includes("On-sale details are still to come.")).length).toBe(1);
    expect(print({ tours: toursBefore1113, festivals: festivals1213, otherShows, concerts: concerts22, upcomingShows: upcoming16, performedCountries: countries1213 })).toBe("87210a699d0e9190");
    // Negative control for the 16 Oct edit: the note as main shipped it
    // prints the 15 Oct fingerprint, so that edit alone moved the data.
    const SJ_SHIPPED =
      "Billed to headline the final day (6 July 2025) — an I Told Them… Tour date, moved there that day from SparkassenPark Mönchengladbach, whose tickets were valid at the festival.";
    const festivals15 = festivals1213.map((f) => (f.tour ? { ...f, note: SJ_SHIPPED } : f));
    expect(print({ tours: toursBefore1113, festivals: festivals15, otherShows, concerts: concerts22, upcomingShows: upcoming16, performedCountries: countries1213 })).toBe("2363685aced73067");
    // Negative control for #32: without the SummerJam 2025 row, the lists
    // print #31's fingerprint, so that row alone moved it.
    const before32 = festivals1213.filter((f) => !f.tour);
    expect(before32.length).toBe(festivals1213.length - 1);
    expect(print({ tours: toursBefore1113, festivals: before32, otherShows, concerts: concerts22, upcomingShows: upcoming16, performedCountries: countries1213 })).toBe("644fc9c2ac4ee1dd");
    // Negative control for the 15 Oct edits: the festival lists as they stood
    // on 14 Oct print the 14 Oct fingerprint, so those edits alone moved it.
    // The older controls below are built on these lists.
    const NSJ = otherShows.find((f) => f.name === "North Sea Jazz Festival")!;
    const festivals14 = [...before32.slice(0, 3), NSJ, ...before32.slice(3)];
    const otherShows14 = otherShows.filter((f) => f !== NSJ);
    expect(print({ tours: toursBefore1113, festivals: festivals14, otherShows: otherShows14, concerts: concerts22, upcomingShows: upcoming16, performedCountries: countries1213 })).toBe("983f3d472a6f1190");
    // Negative control for the 14 Oct edit: the note as it shipped ("doors 6
    // pm") prints the 10 Oct fingerprint, so the doors edit alone moves it.
    const doorsAsShipped = upcoming16.map((u) =>
      u.venue === "Apple Music Hall" ? { ...u, note: u.note.replace("doors 6:30 pm", "doors 6 pm") } : u,
    );
    expect(print({ tours: toursBefore1113, festivals: festivals14, otherShows: otherShows14, concerts: concerts22, upcomingShows: doorsAsShipped, performedCountries: countries1213 })).toBe("f78f00e2acc897d0");
    // Negative control for the 10 Oct edit: the upcoming rows as they shipped
    // before it, with no `noBoxOffice`, print the 6 Oct fingerprint, so that
    // edit alone moved the data and the stamp had to move with it.
    expect(upcoming16.filter((s) => s.noBoxOffice).map((s) => s.venue)).toEqual(["Stade de France", "Apple Music Hall"]);
    // Built on the 14 Oct doors revert, so it is the rows exactly as of 6 Oct.
    const upcomingAsShipped = doorsAsShipped.map((s) => {
      const row = { ...s };
      delete row.noBoxOffice;
      return row;
    });
    expect(upcomingAsShipped).not.toEqual(upcomingShows);
    expect(print({ tours: toursBefore1113, festivals: festivals14, otherShows: otherShows14, concerts: concerts22, upcomingShows: upcomingAsShipped, performedCountries: countries1213 })).toBe("149269fa92f5e646");
    // Negative control for core-19: the notes' "Sept" as it shipped is another
    // fingerprint.
    const septAsShipped = (rows: typeof festivals) => rows.map((r) => ({ ...r, note: r.note.replace(/\b(\d{1,2} )?Sep\b/g, "$1Sept") }));
    expect(
      print({ tours: toursBefore1113, festivals: septAsShipped(festivals), otherShows: septAsShipped(otherShows), concerts: septAsShipped(concerts), upcomingShows, performedCountries }),
    ).not.toBe(fingerprint);
    // Negative control for the 5 Oct debug pass's edits: the Fillmore back
    // under Washington, D.C., as it shipped, is another fingerprint.
    const fillmoreAsShipped = tours.map((t) => ({
      ...t,
      dates: t.dates?.map((d) => (d.venue === "The Fillmore" && d.city === "Silver Spring, MD" ? { ...d, venue: "The Fillmore Silver Spring", city: "Washington, D.C." } : d)),
    }));
    expect(print({ tours: fillmoreAsShipped, festivals, otherShows, concerts, upcomingShows, performedCountries })).not.toBe(fingerprint);
    // Negative control for tourscars-21: the note's "four arena shows", as it
    // shipped, is another fingerprint.
    const arenaAsShipped = tours.map((t) =>
      t.name === "No Sign of Weakness Tour" ? { ...t, note: t.note.replace("across its four shows", "across four arena shows") } : t,
    );
    expect(arenaAsShipped).not.toEqual(tours);
    expect(print({ tours: arenaAsShipped, festivals, otherShows, concerts, upcomingShows, performedCountries })).not.toBe(fingerprint);
    // Negative control: the data before this PR's edits (Love, Damini not
    // partial and with no reason of its own; Ireland's "(Mar & Dec 2022)")
    // prints another fingerprint, so an edit that leaves the stamp behind
    // cannot pass.
    const before = {
      tours: tours.map((t) => (t.name === "Love, Damini Tour" ? { ...t, partial: undefined, partialNote: undefined } : t)),
      festivals,
      otherShows,
      concerts,
      upcomingShows,
      performedCountries: performedCountries.map((c) => (c.name === "Ireland" ? { ...c, events: ["3Arena, Dublin (Mar & Dec 2022)"] } : c)),
    };
    expect(print(before)).not.toBe(fingerprint);
  });
});

// ── D-04, review: the routes still dated behind their content ──────────────
describe("D-04 (review): /methodology, /afrobeats and the box-office routes are dated by their data", () => {
  const rows = sitemap();
  const day = (path: string) => {
    // Moved to FaveIQ on launch day (S2): no sitemap row here, so the date is
    // the stamp that row printed, which still dates FaveIQ's feeds (lastModFor).
    const r = movedTo(path) ? { lastModified: lastModFor(path) } : rows.find((x) => x.url === `${siteUrl}${path}`);
    return r?.lastModified ? new Date(r.lastModified).toISOString().slice(0, 10) : undefined;
  };
  const print = (data: unknown) => createHash("sha256").update(JSON.stringify(data)).digest("hex").slice(0, 16);
  const boardNewest = afrobeatsArtists.filter((a) => a.swept).map(pageStamp).sort().at(-1)!;

  it("/methodology and /afrobeats: at least the plaques they print, Burna Boy's and the board's", () => {
    for (const path of ["/methodology", "/afrobeats"]) {
      expect(day(path)! >= CERTS_STAMP, path).toBe(true);
      expect(day(path)! >= boardNewest, path).toBe(true);
    }
    // What they print that moved on 5 Oct: the board's off-register count.
    expect(provenanceTileSentence()).toContain(`of the board's certifications`);
    // Negative controls: the lastmods the PR's preview served.
    expect("2026-09-14" >= CERTS_STAMP).toBe(false); // /methodology
    expect("2026-10-04" >= CERTS_STAMP).toBe(false); // /afrobeats, max(verifiedOn)
  });

  it("the box-office routes: the read, or a later edit to the rows", () => {
    expect(REVENUE_STAMP).toBe([REVENUE_READ_ON, REVENUE_EDITED_ON].sort().at(-1));
    for (const path of ["/records/tours/revenue", "/records/tours/revenue/countries", "/records/tours", "/records/tours/map", "/records"])
      expect(day(path)! >= REVENUE_STAMP, path).toBe(true);
    // /records prints the board's rows and the crowd tile's publisher, read
    // off its row; the preview served 2026-10-03 for it, as it did for the
    // board itself (negative control below).
    expect(read("app/records/tours/revenue/page.tsx")).toContain("dateModified: REVENUE_STAMP,");
    // Negative control: the preview's /records/tours/revenue, while it printed
    // 5 Oct's "Bell Centre".
    expect("2026-10-03" >= REVENUE_STAMP).toBe(false);
  });

  it("REVENUE_EDITED_ON moves with the board's rows: an edit without a new stamp fails here", () => {
    // Re-pin BOTH when a row changes, and move REVENUE_EDITED_ON (or, for a
    // re-read at the bodies, REVENUE_READ_ON) to the day of the edit.
    const fingerprint = print({ revenueShows, revenueStands });
    // 2026-10-06: the day Space Drift's rename landed; main already said
    // 2026-10-05 for the Bell Centre edit before it (review of the 5 Oct PR).
    // Re-pinned 13 Nov 2026: No Sign of Weakness's North America (eleven
    // nights and the Toronto run), a read at TouringData, so REVENUE_READ_ON
    // moved and the stamp with it.
    expect({ fingerprint, stamp: REVENUE_STAMP }).toEqual({ fingerprint: "453fefca0dc9556d", stamp: "2026-11-13" });
    // Negative control: the rows with Montreal's arena as it shipped.
    const before = { revenueShows, revenueStands: revenueStands.map((r) => (r.venue === "Bell Centre" ? { ...r, venue: "Centre Bell" } : r)) };
    expect(print(before)).not.toBe(fingerprint);
    // And with Space Drift's board name as it shipped until the 5 Oct debug pass.
    const spaceDriftAsShipped = { revenueShows: revenueShows.map((r) => (r.tour === "Space Drift World Tour" ? { ...r, tour: "Space Drift Tour" } : r)), revenueStands };
    expect(print(spaceDriftAsShipped)).not.toBe(fingerprint);
  });

  it("CERTS_EDITED_ON moves with the plaques' provenance: an edit without a new stamp fails here", () => {
    // The fields an edit without a register read changes: who issued it, where
    // it was published, what it was read from — and each country's body as the
    // routes print it (/certifications, /compare/in, /methodology, the CSV).
    // Re-pin BOTH when one changes, and move CERTS_EDITED_ON (or
    // CERTS_VERIFIED_ON, for a read).
    const provenance = (items: typeof allItems) =>
      items.flatMap((r) =>
        r.certs.filter((c) => c.source || c.announced || c.body || c.provenance).map((c) => ({ title: r.title, ...c })),
      );
    const bodies = (countries: typeof COUNTRIES) => Object.entries(countries).map(([code, c]) => [code, c.body]);
    const fingerprint = print({ plaques: provenance(allItems), bodies: bodies(COUNTRIES) });
    // 2026-10-06: core-08's two body names (IFPI Switzerland, Pro Música
    // Colombia) landed then, after main already said 2026-10-05 for the Danish
    // Gold; the bodies were outside this fingerprint, so nothing caught it
    // (review of the 5 Oct debug PR).
    // 2026-10-07: Turkey (COUNTRIES.TR, Sony Music Türkiye) and "Dai Dai"'s two
    // label plaques — the Turkish Diamond and the Colombian Platinum, now Sony
    // Music's — on the owner's ruling, no register read.
    // 2026-10-07 again: "Dai Dai"'s RIAA Latin plaque, 6× → 19× and moved to
    // the end of its list — a register read, so CERTS_VERIFIED_ON moved.
    // 2026-10-15: IFPI Danmark's register lists "Dai Dai"'s Danish Gold
    // (29.09.2026), so its `source: "announcement"` and `announced` go — a
    // register read, so CERTS_VERIFIED_ON moved.
    // 2026-10-21: ČNS IFPI's week-42 chart prints "Dai Dai"'s Czech Platinum —
    // a register read, so CERTS_VERIFIED_ON moved; the plaque carries no
    // provenance field, so the fingerprint holds.
    // 2026-10-22: ZPAV's platynowe płyty list carries "Dai Dai"'s Polish
    // Platinum (21.10.2026) — a register read, so CERTS_VERIFIED_ON moved; no
    // provenance field, so the fingerprint holds.
    // 2026-11-04: the targeted sweep of eighteen registers found no new plaque
    // of his (docs/sweeps/targeted-sweep-2026-11-04.md) — a register read, so
    // CERTS_VERIFIED_ON moved; nothing of his changed, so the fingerprint holds.
    // 2026-11-11: the targeted sweep of nineteen registers found no new plaque
    // of his either (docs/sweeps/targeted-sweep-2026-11-11.md; "Dai Dai" stays
    // 2× Platino in Spain), so only the stamp moves.
    // 2026-11-13: the BPI card read by Paul by hand adds "Sekkle Down"'s UK
    // Silver (docs/sweeps/targeted-sweep-2026-11-13.md) — a register read, so
    // CERTS_VERIFIED_ON moved; no provenance field, so the fingerprint holds.
    // 2026-11-14: TurnTable's register and news articles read for every board
    // artist (docs/sweeps/targeted-sweep-2026-11-14.md) — a register read, so
    // CERTS_VERIFIED_ON moved; nothing of his changed, so the fingerprint holds.
    // 2026-11-15: ARIA's year-to-date lists, downloaded by the owner
    // (docs/sweeps/targeted-sweep-2026-11-15.md), and 2026-11-18: RMNZ's
    // register, which adds "Dai Dai"'s New Zealand Gold
    // (docs/sweeps/targeted-sweep-2026-11-18.md) — register reads, so
    // CERTS_VERIFIED_ON moved; no provenance field, so the fingerprint holds.
    // 2026-11-20: the Thursday set of eleven registers, where Music Canada
    // lists "Ginger" at Platinum (docs/sweeps/targeted-sweep-2026-11-20.md) — a
    // register read, so CERTS_VERIFIED_ON moved; no provenance field, so the
    // fingerprint holds.
    // 2026-11-21: the BPI read by Paul's hand (UK, the 20.11.2026 batch) — a
    // register read, so CERTS_VERIFIED_ON moved; the fingerprint holds.
    // 2026-11-21 again: "Last Last"'s South African Platinum taken off on the
    // owner's word until he finds a source — no read, so CERTS_EDITED_ON moved
    // too; the plaque carried no provenance field, so the fingerprint holds.
    // 2026-11-23: Music Canada's register read for the board (Wizkid's "Joro"
    // and "Brown Skin Girl" at Platinum) and Audiogest's emailed reply relayed
    // by Paul, which adds "On the Low"'s Portuguese Gold and "For My Hand"'s
    // Platinum and dates "Last Last"'s (docs/sweeps/targeted-sweep-2026-11-23.md)
    // — a read, so CERTS_VERIFIED_ON moved; no provenance field, so the
    // fingerprint holds.
    // 2026-11-25: Audiogest's full list for Burna Boy, relayed by Paul ("Gbona"
    // and "Location" up to Platinum and 2x Platinum in Portugal, "On the Low"
    // re-dated to 2021; docs/sweeps/targeted-sweep-2026-11-25.md) — a read, so
    // CERTS_VERIFIED_ON moved; no provenance field, so the fingerprint holds.
    // IFPI Danmark the same day, for the board (Rema's "Calm Down" at 2x
    // Platinum): nothing of his in the batch, so neither stamp moves again.
    // 2026-12-09: RMNZ's register read in full since 18 Nov ("Bank On It"
    // New Zealand Gold) and Ultratop's "Dai dai" row by Paul's hand (Belgium
    // Gold -> Platinum; docs/sweeps/targeted-sweep-2026-12-09.md) — a read, so
    // CERTS_VERIFIED_ON moved; no provenance field, so the fingerprint holds.
    // 2026-12-12: seventeen registers read for what each had published since
    // its last logged read (docs/sweeps/targeted-sweep-2026-12-12.md). Nothing
    // of his changed, so only the stamp moves.
    // 2026-12-16: IFPI Danmark's register read for the board ("Essence" Danish
    // Gold, Wizkid's and Tems's; docs/sweeps/targeted-sweep-2026-12-16.md).
    // Nothing of his changed, so only the stamp moves.
    // 2026-12-16 again: "Dai Dai"'s RIAA Latin plaque prints as Diamante (19×
    // Platino) on Paul's ruling — no read, the same award, so CERTS_EDITED_ON
    // moved (to the read's own day) and the fingerprint with it.
    expect({ fingerprint, stamp: CERTS_STAMP }).toEqual({
      // The board's research read his registers on 22 Dec 2026 and found nothing new. On
      // 23 Dec the owner ruled that Sony Music's plaque counts for "Dai Dai" in South
      // Africa: no read, a label's plaque added, so CERTS_EDITED_ON and the fingerprint moved.
      // 2 Jan 2027: RMNZ's register adds "Play Play"'s New Zealand Gold (J Hus ft. Burna
      // Boy; docs/sweeps/targeted-sweep-2027-01-02.md) — a register read, so
      // CERTS_VERIFIED_ON moved; no provenance field, so the fingerprint holds.
      fingerprint: "e2bc76b586ee2856",
      stamp: "2027-01-02",
    });
    expect(CERTS_STAMP).toBe([CERTS_VERIFIED_ON, CERTS_EDITED_ON].sort().at(-1));
    // Negative control: the Danish Gold as it stood from 5 to 15 Oct 2026,
    // marked as the body's own chart (and the US plaque as it was stored then, and
    // without the South African one of 23 Dec).
    const before = allItems.map((r) =>
      r.title === "Dai Dai"
        ? {
            ...r,
            certs: r.certs.filter((c) => c.c !== "ZA").map((c) =>
              c.c === "DK"
                ? { c: c.c, level: c.level, source: "announcement" as const, announced: { via: "Hitlisten, its official chart, in week 38 of 2026" } }
                : c.c === "US"
                  ? { c: c.c, level: "Platinum" as const, x: 19, body: "RIAA Latin" }
                  : c,
            ),
          }
        : r,
    );
    // It prints main's fingerprint before this edit, so the Danish row alone moved it.
    expect(print({ plaques: provenance(before), bodies: bodies(COUNTRIES) })).toBe("d961b13e34be7753");
    expect(print({ plaques: provenance(before), bodies: bodies(COUNTRIES) })).not.toBe(fingerprint);
    // And the two bodies as they shipped until the 5 Oct debug pass.
    const bodiesAsShipped = {
      ...COUNTRIES,
      CH: { ...COUNTRIES.CH, body: "IFPI" },
      CO: { ...COUNTRIES.CO, body: "Pro Musica Colombia" },
    };
    expect(print({ plaques: provenance(allItems), bodies: bodies(bodiesAsShipped) })).not.toBe(fingerprint);
  });
});

// ── D-05: one stamp for the page and the sitemap ───────────────────────────
describe("D-05: a board artist page's Dataset dateModified is the sitemap's lastmod", () => {
  const datasetDate = async (slug: string) => {
    const h = renderToStaticMarkup(await ArtistPage({ params: Promise.resolve({ artist: slug }) }));
    const nodes = [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
    return nodes.find((n) => n["@type"] === "Dataset")?.dateModified as string | undefined;
  };

  it("CKay and Olamide declare 3 Oct, as their sitemap rows do", async () => {
    for (const slug of ["ckay", "olamide"]) {
      const a = afrobeatsArtists.find((x) => x.slug === slug)!;
      expect(await datasetDate(slug), slug).toBe(pageStamp(a));
      expect(pageStamp(a)).toBe(AFROBEATS_EDITED_ON[slug]);
    }
    // Negative controls: the dateModified the live pages served (verifiedOn).
    expect(await datasetDate("ckay")).not.toBe("2026-09-18");
    expect(await datasetDate("olamide")).not.toBe("2026-09-06");
  });

  it("every swept artist: page and sitemap agree", () => {
    const rows = sitemap();
    for (const a of afrobeatsArtists.filter((x) => x.swept)) {
      // Moved to FaveIQ on launch day (S2): no sitemap row here, so the date is
      // the stamp that row printed, which still dates FaveIQ's feeds (lastModFor).
      const r = { lastModified: lastModFor(`/afrobeats/${a.slug}`) };
      expect(new Date(r.lastModified!).toISOString().slice(0, 10) >= pageStamp(a), a.slug).toBe(true);
    }
    expect(comparableArtists.length).toBeGreaterThan(afrobeatsArtists.filter((x) => x.swept).length - 1);
  });
});

// ── D-06: the labels the 4 Oct PRs introduced find their pages ────────────
describe("D-06: search finds the shows board, its runs and the Dublin night", () => {
  it("biggest shows → Highest-Grossing Shows", () => {
    expect(searchDocs("biggest shows")[0]?.path).toBe("/records/tours/revenue");
    // Live on 4 Oct: Tours & Live and Dai Dai, not the board.
    expect(searchDocs("biggest shows")[0]?.path).not.toBe("/records/tours");
  });

  it("multi-night → the board that holds the runs", () => {
    expect(searchDocs("multi-night").map((d) => d.path)).toContain("/records/tours/revenue");
    expect(searchDocs("multi-night runs")[0]?.path).toBe("/records/tours/revenue");
  });

  it("dublin and 3arena → the day he played there", () => {
    for (const q of ["dublin", "3arena"]) expect(searchDocs(q).map((d) => d.path), q).toContain("/on-this-day/17-march");
  });
});

// ── D-07: one arena, one spelling ──────────────────────────────────────────
describe("D-07: Montreal's arena is the Bell Centre everywhere", () => {
  it("no board row spells it Centre Bell", () => {
    const venues = [...revenueShows, ...revenueStands].filter((r) => r.city === "Montreal").map((r) => r.venue);
    expect(venues).toContain("Bell Centre");
    expect(venues).not.toContain("Centre Bell");
    expect(tours.flatMap((t) => t.dates ?? []).filter((d) => d.city === "Montreal" && /Bell/.test(d.venue)).map((d) => d.venue)).toEqual(
      expect.arrayContaining(["Bell Centre"]),
    );
  });

  it("every venue the board and the tour dates share in a city is spelled one way", async () => {
    const body = await json(toursJson());
    const dated = new Set(tours.flatMap((t) => t.dates ?? []).map((d) => `${d.city}|${d.venue}`));
    const fold = (v: string) => v.toLowerCase().split(/\s+/).sort().join(" ");
    const foldedDated = new Map([...dated].map((k) => [`${k.split("|")[0]}|${fold(k.split("|")[1])}`, k]));
    const rows = [...body.data.highestGrossingShows, ...body.data.multiNightStands] as { city: string; venue: string }[];
    const split = rows.filter((r) => {
      const twin = foldedDated.get(`${r.city}|${fold(r.venue)}`);
      return twin && twin !== `${r.city}|${r.venue}`;
    });
    expect(split.map((r) => `${r.city}: ${r.venue}`)).toEqual([]);
    // Negative control: the stand as it shipped, "Centre Bell", is caught.
    expect(foldedDated.get(`Montreal|${fold("Centre Bell")}`)).toBe("Montreal|Bell Centre");
  });
});

// ── F-03 / C-08: the per-artist total says it is one ───────────────────────
describe("F-03/C-08: the per-artist total is worded \"artist certifications\" (\"artist plaques\" on the share cards)", () => {
  const perArtist = comparableArtists.reduce((n, a) => n + a.releases.reduce((m, r) => m + r.certs.length, 0), 0);

  it("the CSV download, /press and llms.txt say artist certifications (the one noun, B-10)", async () => {
    const d = DATA_DOWNLOADS.find((x) => x.slug === "certifications")!;
    expect(d.countOf).toBe("artist certifications");
    expect(d.count).toBe(perArtist);
    const llms = await (await llmsTxt()).text();
    expect(llms).toContain(`/api/v1/certifications.csv (${d.count} artist certifications)`);
    expect(llms).not.toContain(`(${d.count} plaques)`); // shipped
    expect(llms).not.toContain(`(${d.count} artist plaques)`); // shipped 5–8 Oct 2026
  });

  it("both share cards: the /compare card and the /afrobeats card", () => {
    expect(read("app/compare/opengraph-image.tsx")).toContain('plaques.toLocaleString("en-US")} artist plaques across ${bodies} countries');
    expect(read("app/afrobeats/opengraph-image.tsx")).toContain('toLocaleString("en-US")} artist plaques, each read from the body or label that issued it');
    // The comment's stale "1,212" is gone (the total was 1,338 on 4 Oct).
    expect(read("app/compare/opengraph-image.tsx")).not.toContain("1,212");
  });

  it("the /afrobeats card re-versions with its footer wording, so its URL moves", () => {
    // Faces, read date and total are unchanged, so only the version key moves
    // the id; without it a cached "1,338 plaques" card stays up (review, C-08).
    const [meta] = afrobeatsOgMetadata();
    expect(read("app/afrobeats/opengraph-image.tsx")).toContain("const sig = `v5|");
    // Negative control: the og:image id live served on 5 Oct 2026, which the
    // PR's first push (key still v4) reproduced.
    expect(meta.id).not.toBe("1pez3cv");
  });
});

// ── A-05 (comment only): the money form the countries page prints ──────────
describe("A-05: revenueByCountry.ts no longer says the desktop prints full dollars", () => {
  it("the leaderLine comment matches RevenueCountries' one money form", () => {
    expect(read("app/lib/revenueByCountry.ts")).not.toContain("The desktop prints full dollars, the\n * phone the short form");
    expect(read("app/components/RevenueCountries.tsx")).toContain("usdM");
  });
});

// The rows the C-05 helpers read must stay Burna Boy's own: allItems is his.
it("Burna Boy's ledger is the one announcedPlaques reads", () => {
  expect(announcedPlaques.every((x) => allItems.includes(x.release))).toBe(true);
});
