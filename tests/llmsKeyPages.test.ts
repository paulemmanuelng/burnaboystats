import { describe, it, expect } from "vitest";
import { GET } from "../app/llms.txt/route";
import { faqs } from "../app/data/faqs";
import { albums } from "../app/data/albums";
import { revenueShows, revenueStands } from "../app/data/tourRevenue";

/**
 * /llms.txt is the site's map for answer engines, and its "Key pages" list is
 * the part that decides which page a model opens first. It shipped listing the
 * ledgers only — /certifications, /records/charts, /live-charts, /records,
 * /records/africas-biggest, /methodology, /analysis, /dai-dai — and omitting
 * every page that actually holds a quotable ANSWER:
 *
 *   /faq                     one self-contained answer per question, the most
 *                            liftable content on the site
 *   /about                   answers "burna boy real name", the site's single
 *                            biggest search query
 *   /records/by-the-numbers  the headline figures, each linked to its proof
 *   /music                   the discography — nothing pointed at it at all
 *
 * A model asked "how many albums does Burna Boy have" was handed a map to raw
 * chart tables and no route to the sentence that answers it.
 *
 * This test pins the whole list rather than just the four additions: a page
 * dropped from the map is exactly as invisible as one never added, and it is
 * the kind of edit that leaves every other test green.
 */
const body = () => GET().text();

const KEY_PAGES = [
  "/faq",
  "/about",
  "/music",
  "/dai-dai",
  "/records/by-the-numbers",
  "/methodology",
  "/analysis",
];

/** Burna Boy's key pages that moved to FaveIQ on 27 Dec 2026, linked at their home there. */
const KEY_PAGES_ON_FAVEIQ: Record<string, string> = {
  "/certifications": "https://faveiq.com/afrobeats/burna-boy",
  "/records/charts": "https://faveiq.com/afrobeats/burna-boy/charts",
  "/live-charts": "https://faveiq.com/afrobeats/burna-boy/live",
  "/records": "https://faveiq.com/afrobeats/burna-boy/career",
  // The box-office board (sw-6, debug pass 3 Oct 2026: it wasn't listed).
  "/records/tours/revenue": "https://faveiq.com/afrobeats/burna-boy/career/biggest-shows",
};

/** The "## Key pages" section only, so a mention elsewhere doesn't count. */
async function keyPagesSection() {
  const text = await body();
  const start = text.indexOf("## Key pages");
  expect(start, "llms.txt has no '## Key pages' section").toBeGreaterThan(-1);
  const end = text.indexOf("\n## ", start + 1);
  return text.slice(start, end === -1 ? undefined : end);
}

describe("llms.txt key pages", () => {
  it("links every page an answer engine would quote from", async () => {
    const section = await keyPagesSection();
    const missing = KEY_PAGES.filter(
      // Match the markdown link target exactly — "(https://…/faq)" — so that
      // "/records" is not satisfied by the "/records/charts" line above it,
      // and a bare prose mention is not mistaken for a link.
      (p) => !section.includes(`(https://burnaboystats.com${p})`)
    );
    expect(missing, `llms.txt Key pages no longer links: ${missing.join(", ")}`).toEqual([]);
    const moved = Object.entries(KEY_PAGES_ON_FAVEIQ).filter(([old, home]) => !section.includes(`(${home})`) || section.includes(`(https://burnaboystats.com${old})`));
    expect(moved.map(([old]) => old), "llms.txt links these at their old address, or not at all").toEqual([]);
  });
  it("links Africa's Biggest at its home on FaveIQ, never its old address here (23 Dec 2026)", async () => {
    const section = await keyPagesSection();
    expect(section).toContain("(https://faveiq.com/africas-biggest)");
    expect(section).not.toContain("(https://burnaboystats.com/records/africas-biggest)");
  });

  it("derives the FAQ and album counts rather than typing them", async () => {
    const section = await keyPagesSection();
    // The counts are the reason a model trusts the map. Typed literals go
    // stale silently — llms.txt already carries that warning for the figures
    // in "How the headline figures are counted"; the same rule applies here.
    expect(section).toContain(`${faqs.length} questions`);
    expect(section).toContain(`${albums.length} studio albums`);
  });

  it("derives the box-office boards' counts too", async () => {
    const section = await keyPagesSection();
    const his = revenueShows.filter((s) => s.artist === "Burna Boy").length;
    // Launch day (S2): the page is his own box office, and the by-country
    // board moved to FaveIQ with the rest of the board.
    const hisRuns = revenueStands.filter((s) => s.artist === "Burna Boy").length;
    expect(section).toContain(`${his} shows ranked by gross, with his share of every verified African show`);
    expect(section).toContain(`${hisRuns} multi-night runs`);
    // Named by its page name, never the old "revenue per show".
    expect(section).toContain("[Highest-grossing shows]");
    expect(section).not.toContain("[Highest-Grossing Artists by Country]");
  });
});
