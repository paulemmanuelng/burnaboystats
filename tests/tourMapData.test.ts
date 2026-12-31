import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import {
  tourMapCountries,
  tourMapTotals,
  tourMapCities,
  rowsRepeatingATourDate,
  ROW_PLACE,
  MOMENT_PLACE,
  VIEWS,
} from "../app/lib/tourMapData";
import { festivals, otherShows, concerts } from "../app/data/tours";
import { liveMoments } from "../app/data/liveMoments";
import { performedCountries } from "../app/data/performedCountries";
import { siteHref } from "../app/lib/faveiqMove";

/**
 * The tour map's figures, derived from the data files under the brief's
 * counting rules (docs/design/tour-map-and-phone-screens/README.md §3.3).
 *
 * The expected values are research/countries.md, made on 30 Sep 2026 by the
 * reference implementation (research/tour-map-method/card_counts.py and
 * country_links.py) — an outside anchor, not this module's own output copied
 * back. The eight cases are the ones the design draws; if a data change moves
 * one, re-run the reference and update both.
 */

const countriesMd = readFileSync("docs/design/tour-map-and-phone-screens/research/countries.md", "utf8");
/** A country's row in research/countries.md: [documented, biggest, peak, plaques, board]. */
const mdRow = (name: string) => {
  const line = countriesMd.split("\n").find((l) => l.split("|")[2]?.trim() === name);
  if (!line) throw new Error(`no row for ${name} in countries.md`);
  const cells = line.split("|").map((s) => s.trim());
  return { documented: cells[3], biggest: cells[4], peak: cells[5], plaques: cells[6], board: cells[7] };
};
const get = (name: string) => tourMapCountries.find((c) => c.name === name)!;
const EIGHT = ["United States", "United Kingdom", "Canada", "Nigeria", "Benin", "Mexico", "Barbados", "Kosovo"];

describe("every row is placed, so nothing is counted in the wrong country", () => {
  it("each festival, one-off and concert location has a place", () => {
    const unplaced = [...festivals, ...otherShows, ...concerts].map((f) => f.location).filter((l) => !(l in ROW_PLACE));
    expect(unplaced).toEqual([]);
  });
  it("each live moment is placed or marked as naming no place", () => {
    expect(liveMoments.map((m) => m.title).filter((t) => !(t in MOMENT_PLACE))).toEqual([]);
  });
  it("every place names a country on the map", () => {
    const names = new Set(performedCountries.map((c) => c.name));
    const places = [...Object.values(ROW_PLACE), ...Object.values(MOMENT_PLACE).flatMap((p) => (p ? [p] : []))];
    expect(places.filter((p) => !names.has(p.country)).map((p) => p.country)).toEqual([]);
  });
  it("no row repeats a tour date but the one the owner ruled in (the Lagos Live Experience left the concerts list, 5 Oct 2026)", () => {
    // It was the Space Drift date of 27 Dec 2021 AND a concerts row, so the
    // map counted it once while /records/tours and /festivals counted 59
    // appearances (debug pass 5 Oct 2026). Now every list counts it once.
    expect(concerts.map((c) => c.name)).not.toContain("Burna Boy: The Live Experience");
    // SummerJam 2025 is an I Told Them… Tour date that Festivals & Shows lists
    // as well (owner, 15 Oct 2026, #32), marked `tour`: the map counts that
    // night once, as the tour date. Any other repeat is an accident.
    const marked = [...festivals, ...otherShows, ...concerts].filter((f) => f.tour);
    expect(marked.map((f) => `${f.name} ${f.year}`)).toEqual(["SummerJam Festival 2025"]);
    expect(rowsRepeatingATourDate).toEqual(marked.map((f) => f.name));
    expect(festivals.length + otherShows.length + concerts.length - marked.length).toBe(tourMapTotals.appearances);
  });
});

describe("the eight drawn cases match research/countries.md", () => {
  for (const name of EIGHT) {
    it(name, () => {
      const c = get(name);
      const md = mdRow(name);
      // Documented line: the md cell reads "none (no row: event lines only)" for Benin.
      expect(c.documented || "none (no row: event lines only)").toBe(md.documented);
      // Biggest line: "—" where there is none.
      expect(c.big ? `${c.big.label} · ${c.big.line}` : "—").toBe(md.biggest);
      // Chart peak: "No. 1 · Official Charts Company · …" or "none".
      const peak = c.links.find((l) => l.peak !== undefined);
      expect(peak ? `No. ${peak.peak} · ${peak.sub}` : "none").toBe(md.peak === "none" ? "none" : md.peak.split(" · ").slice(0, 2).join(" · "));
      // Board: linked only where Burna Boy holds a plaque there.
      const cert = c.links.find((l) => l.label.startsWith("Certifications in"));
      const board = md.board === "none" || md.plaques === "0" ? undefined : md.board.replace(/`/g, "");
      // The boards moved to FaveIQ on launch day (S2); the map links them there.
      expect(cert?.href).toBe(board && siteHref(board));
    });
  }

  it("the link rows, in order, as the brief lists them for the eight", () => {
    const rows = (name: string) => get(name).links.map((l) => (l.peak !== undefined ? `${l.label} No. ${l.peak}` : l.label));
    expect(rows("United States")).toEqual(["Tour dates on the Tours page", "Festivals & shows", "Certifications in the US", "Chart peak here: No. 14"]);
    expect(rows("United Kingdom")).toEqual(["Tour dates on the Tours page", "Festivals & shows", "Certifications in the UK", "Chart peak here: No. 1"]);
    expect(rows("Canada")).toEqual(["Tour dates on the Tours page", "Certifications in Canada", "Chart peak here: No. 3"]);
    expect(rows("Nigeria")).toEqual(["Tour dates on the Tours page", "Festivals & shows", "Certifications in Nigeria", "Chart peak here: No. 1"]);
    // WeLovEya, December 2025, joined the lists on 23 Dec 2026.
    expect(rows("Benin")).toEqual(["Festivals & shows"]);
    expect(rows("Mexico")).toEqual([]);
    expect(rows("Barbados")).toEqual(["Tour dates on the Tours page"]);
    expect(rows("Kosovo")).toEqual(["Festivals & shows"]);
    expect(get("United States").links.map((l) => l.href)).toEqual([
      // The country's first night on the Tours page, its tour open (T-13,
      // 8 Oct 2026); it was a bare "/records/tours".
      "/records/tours#tour=no-sign-of-weakness-tour&date=2025-11-12",
      "/records/tours/festivals",
      "https://faveiq.com/afrobeats/compare/in/united-states",
      "/records/charts",
    ]);
  });

  it("the screen-reader lines read as the response writes them", () => {
    expect(get("Nigeria").say).toBe("Nigeria, Africa: 1 tour date, 73 festival and one-off appearances, 6 cities, 2010 to 2026.");
    expect(get("Benin").say).toBe("Benin, Africa: 1 festival or one-off appearance, 1 city, 2025.");
  });

  it("negative control: the shipped card for Nigeria had no documented line, only its events and 'and more'", () => {
    // PerformanceMap.tsx's aria-label on 30 Sep 2026, verbatim for Nigeria.
    const shipped = "Nigeria: The Live Experience, Lagos (2021); NATIVELAND Festival, Lagos (2016) and more";
    expect(shipped).not.toContain(get("Nigeria").documented);
    expect(shipped).not.toMatch(/\d+ tour dates?/);
  });
});

describe("Canada's biggest line follows the design rule (3 Oct 2026)", () => {
  // The rule (research/countries.md): the single night with the most reported
  // tickets; a stand only where a country has no single night. Canada gained
  // single nights (Vancouver, Edmonton) when the box-office board was extended,
  // so its card names the night — a stand's combined headcount never competes
  // with one night's.
  it("names the biggest single night, not the Toronto stand", () => {
    const big = get("Canada").big!;
    expect(big.label).toBe("Biggest reported night");
    expect(big.line).toBe("Rogers Arena, Vancouver · 7 Nov 2023 · 7,198 tickets");
  });
});

describe("Ireland's biggest line follows the same rule (3 Oct 2026)", () => {
  // His 3Arena night of March 2022 (Space Drift, TouringData's own post of
  // 27 May 2022) joined tourRevenue.ts on 3 Oct, when Ireland had no tour date
  // in tours.ts, so by rule 6 the line carried the year alone. On 4 Oct 2026
  // the night itself — 17 Mar 2022, 3Arena — joined the Space Drift dates (the
  // owner's ruling on bo-08): exactly one date matches venue and year now, so
  // the same rule gives the day.
  it("names the 3Arena night, dated by its tour date", () => {
    expect(get("Ireland").big?.line).toBe("3Arena, Dublin · 17 Mar 2022 · 7,504 tickets");
  });

  it("negative control: the line as it shipped on 3 Oct is no longer what the rule gives", () => {
    expect(get("Ireland").big?.line).not.toBe("3Arena, Dublin · 2022 · 7,504 tickets");
  });

  it("Ireland now has a documented line: one tour date", () => {
    expect(get("Ireland").documented).toBe("1 tour date · 1 city · 2022");
  });
});

describe("all 58 match research/countries.md", () => {
  it("documented lines and biggest lines, every country", () => {
    const off = tourMapCountries.flatMap((c) => {
      const md = mdRow(c.name);
      const doc = c.documented || "none (no row: event lines only)";
      const big = c.big ? `${c.big.label} · ${c.big.line}` : "—";
      return doc === md.documented && big === md.biggest ? [] : [`${c.name}: "${doc}" / "${big}"`];
    });
    expect(off).toEqual([]);
  });

  // The "Card links, in order" column. Ireland's row kept only its chart-peak
  // link after its 17 Mar 2022 tour date shipped (review of #412, 4 Oct 2026),
  // while the card itself opened with "Tour dates on the Tours page".
  const mdLinks = (name: string) => {
    const line = countriesMd.split("\n").find((l) => l.split("|")[2]?.trim() === name)!;
    const cell = line.split("|")[8].trim();
    return cell === "none" ? [] : cell.split("<br>").map((s) => s.split(" → ")[0].trim());
  };
  const cardLinks = (name: string) =>
    get(name).links.map((l) => (l.peak !== undefined ? `${l.label} No. ${l.peak}` : l.label));
  it("card links, in order, every country", () => {
    const off = tourMapCountries.flatMap((c) =>
      JSON.stringify(cardLinks(c.name)) === JSON.stringify(mdLinks(c.name)) ? [] : [`${c.name}: ${cardLinks(c.name).join(" / ")}`],
    );
    expect(off).toEqual([]);
  });
  it("negative control: Ireland's row as it shipped in #412 does not match its card", () => {
    expect(cardLinks("Ireland")).toEqual(["Tour dates on the Tours page", "Chart peak here: No. 2"]);
    expect(cardLinks("Ireland")).not.toEqual(["Chart peak here: No. 2"]);
  });

  // 21 -> 22 plaque countries on 7 Oct 2026: Turkey ("Dai Dai"'s label-issued Diamond).
  // 28 -> 29 chart peaks on 13 Dec 2026: India joined with Dai Dai's No. 1 on
  // the IMI International Top 20, and no plaque.
  it("the totals line: 29 chart peaks, 22 plaque countries, 22 boards linked", () => {
    const m = /\*\*Totals:\*\* (\d+) countries · (\d+) with a Burna Boy chart peak · (\d+) with at least one Burna Boy plaque/.exec(countriesMd)!;
    expect(tourMapCountries.length).toBe(Number(m[1]));
    expect(tourMapCountries.filter((c) => c.links.some((l) => l.peak !== undefined)).length).toBe(Number(m[2]));
    expect(tourMapCountries.filter((c) => c.links.some((l) => l.label.startsWith("Certifications in"))).length).toBe(Number(m[3]));
    // Six countries are known only from the map's event lines — nine until
    // 4 Oct 2026, when Ireland's 3Arena night became a Space Drift tour date,
    // and eight until 23 Dec 2026, when Benin's WeLovEya set and Botswana's
    // Diamond City Concert joined the lists.
    expect(tourMapCountries.filter((c) => !c.documented).map((c) => c.name)).toEqual([
      "Cameroon", "Tanzania", "Zambia", "Austria", "Haiti", "Antigua & Barbuda",
    ]);
  });
});

describe("the headline figures", () => {
  // The brief's §3.3 totals were 98 tour dates, 156 shows and 96 cities; the
  // Dublin night (17 Mar 2022, 3Arena) added one of each on 4 Oct 2026 —
  // research/tour-map-method/card-counts.md says so beside each figure. On
  // 5 Oct 2026 the Fillmore (15 Sep 2019) was filed under Silver Spring, MD,
  // its own town, and the World Cup Final halftime show was placed at MetLife
  // Stadium, East Rutherford: two cities and one milestone more. On 4 Nov
  // 2026 the two October shows left the announced list: the Apple Music Hall
  // night (London, a city already counted) joined the concerts, one appearance
  // and one show more, and the NFL Paris Game halftime show joined the live
  // moments at the Stade de France (Paris, counted), one milestone more. On
  // 13 Dec 2026 Rolling Loud India (12 Dec 2026, Loud Park, Kharghar, Navi
  // Mumbai) left the announced list for the festivals: one appearance, one
  // show, one city (Navi Mumbai) and one country (India) more.
  // 23 Dec 2026: the Board's research added his older Nigerian shows, guest
  // spots and festival sets; every figure here is card_counts.py's own. The
  // same day his two guest nights in Lagos (19 and 22 December 2026): two
  // appearances and two shows more.
  // 268 shows and 106 tour dates since Love, Damini listed its Dallas night
  // (12 Apr 2023) on 31 Dec 2026.
  it("268 documented shows, 117 cities, 2010–2026, London Stadium 58,973", () => {
    expect(tourMapTotals).toMatchObject({
      countries: 58,
      regions: 7,
      continents: 6,
      tourDates: 106,
      appearances: 162,
      documentedShows: 268,
      milestones: 8,
      cities: 117,
      years: "2010–2026",
      itinerariesFrom: 2018,
      biggestNight: { venue: "London Stadium", city: "London", when: "29 Jun 2024", tickets: "58,973" },
      dots: 8,
      caribbeanDots: 6,
      otherDotNames: ["Mauritius", "Kosovo"],
    });
  });

  it("the shows figure is the tour dates plus every appearance row, each night once", () => {
    // Before 5 Oct 2026 the map was right only because it de-duplicated the
    // Lagos row; the lists themselves now hold it once, so the sum is plain —
    // but for the one set marked as a tour date (SummerJam 2025, owner,
    // 15 Oct 2026, #32), which is counted as that tour date.
    const asTourDates = [...festivals, ...otherShows, ...concerts].filter((f) => f.tour).length;
    expect(asTourDates).toBe(1);
    expect(tourMapTotals.documentedShows).toBe(tourMapTotals.tourDates + festivals.length + otherShows.length + concerts.length - asTourDates);
  });

  it("the United States card counts the World Cup Final at MetLife and files the Fillmore under Silver Spring", () => {
    const us = get("United States");
    expect(us.documented).toBe("52 tour dates · 14 festival and one-off appearances · 3 live milestones · 34 cities · 2017–2026");
    // Negative control: the card as it read on 5 Oct 2026.
    expect(us.documented).not.toBe("50 tour dates · 7 festival and one-off appearances · 2 live milestones · 30 cities · 2018–2025");
    expect(MOMENT_PLACE["FIFA World Cup Final halftime show"]).toEqual({ country: "United States", city: "East Rutherford", repeats: false });
    expect(tourMapCities.find((c) => c.city === "Washington, D.C.")?.line).toBe("4 documented tour dates · 1 festival or one-off appearance");
    expect(tourMapCities.find((c) => c.city === "Silver Spring, MD")?.line).toBe("1 documented tour date");
  });

  it("the map's event lines spell places and festivals the way the records do", () => {
    // Zürich beside "Hallenstadion, Zurich" in one card; Montréal, the long
    // form of One Africa Music Fest and a short Tipsy Beach Party — 5 Oct 2026.
    const lines = performedCountries.flatMap((c) => c.events).join("\n");
    expect(lines).not.toMatch(/Zürich|Montréal|One Africa Music Festival|Tipsy Beach Party/);
    expect(lines).toContain("Hallenstadion, Zurich (2022 & 2026)");
    expect(lines).toContain("One Africa Music Fest, Dubai (2019)");
    expect(otherShows.some((f) => f.name === "One Africa Music Fest")).toBe(true);
  });

  it("Toronto, for the find box: 5 documented tour dates", () => {
    expect(tourMapCities.find((c) => c.city === "Toronto")).toEqual({ city: "Toronto", country: "Canada", line: "5 documented tour dates" });
  });
});

describe("the views are the response's boxes, in the site's map units", () => {
  it("projected from the lon/lat boxes with the site's own Equal Earth", () => {
    // Design response §2, "Map units (x, y, w, h)". Within 0.15 of a unit:
    // lib/equalEarth.ts rounds each projected point to 0.1, the response's
    // script did not (Africa's width comes out 191.8 against its 191.9).
    const near = (got: number[], want: number[]) => got.forEach((v, i) => expect(Math.abs(v - want[i])).toBeLessThan(0.15));
    near(VIEWS.europe, [423.2, 31.0, 129.7, 92.4]);
    near(VIEWS.africa, [403.3, 112.7, 191.9, 237.7]);
    near(VIEWS.caribbean, [248.1, 143.7, 52.7, 59.4]);
    expect(VIEWS.world).toEqual([0, 10, 900, 405]);
  });

  it("home views: Europe, Africa or Caribbean for those regions, World for the rest", () => {
    expect(get("United Kingdom").home).toBe("europe");
    expect(get("United Arab Emirates").home).toBe("world");
    expect(get("Barbados").home).toBe("caribbean");
    expect(get("Guyana").home).toBe("world");
  });

  it("deep-link codes come from the flags; Kosovo takes XK", () => {
    expect(get("United Kingdom").a2).toBe("gb");
    expect(get("Kosovo").a2).toBe("xk");
    expect(new Set(tourMapCountries.map((c) => c.a2)).size).toBe(58);
    expect(tourMapCountries.every((c) => /^[a-z]{2}$/.test(c.a2))).toBe(true);
  });
});
