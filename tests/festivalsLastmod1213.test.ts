import { describe, it, expect, vi } from "vitest";

/**
 * /records/tours/festivals and its sitemap date (13 Dec 2026). The page's hero
 * prints "Updated" with the tour data's edit day (festivalsP1), but the route
 * had no content stamp, so the sitemap fell back to its newest /updates entry
 * and dated it 17 Sep 2026 while the page said 13 Dec.
 *
 * The feed's festivals entries are taken away here, so the only thing that can
 * date the route is its own stamp: without one, lastModFor has nothing, which
 * is the bug. The live feed now has an entry for the page too (the 12 Dec
 * night in India), and that alone would have hidden it.
 */
vi.mock("../app/data/updates", async (importOriginal) => {
  const real = await importOriginal<typeof import("../app/data/updates")>();
  return { ...real, updates: real.updates.filter((u) => !u.href.startsWith("/records/tours/festivals")) };
});

import { updates } from "../app/data/updates";
import { lastModFor } from "../app/lib/routeStamps";
import { festivalsP1 } from "../app/lib/provenanceSpecs";

const ROUTE = "/records/tours/festivals";
const hero = festivalsP1().date;
/** The day the page's hero prints after "Updated". */
const printed = "day" in hero ? hero.day : "";
const behind = (lastmod: string | undefined, page: string) => lastmod === undefined || lastmod < page;

describe("/records/tours/festivals is dated by the day its hero prints", () => {
  it("runs with the page's feed entries removed, and the hero prints a day", () => {
    expect(updates.length).toBeGreaterThan(300);
    expect(updates.filter((u) => u.href.startsWith(ROUTE))).toEqual([]);
    expect(hero).toMatchObject({ label: "Updated" });
    expect(printed).toMatch(/^\d{4}-\d\d-\d\d$/);
  });

  it("its own stamp dates it, never older than that day", () => {
    const said = lastModFor(ROUTE)?.toISOString().slice(0, 10);
    expect(behind(said, printed), `sitemap says ${said}, the page says ${printed}`).toBe(false);
  });

  it("negative control: the lastmod that shipped", () => {
    // The live sitemap's <lastmod> for the page on 13 Dec 2026.
    expect(behind("2026-09-17", printed)).toBe(true);
  });
});
