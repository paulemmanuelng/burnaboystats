import { describe, it, expect } from "vitest";
import { exploreFor } from "../app/lib/links";
import { sectionLinks, DEFAULT_EXPLORE } from "../app/components/KeepExploring";

/**
 * The Keep exploring lists for the three pages about the site itself (design
 * response item 57, 30 Sep 2026). /curator and /press had no entry and fell
 * through to DEFAULT_EXPLORE; the correction keeps the list it already had.
 * Existing keys only: sectionLinks gains nothing.
 *
 * Awards and tours joined them on 23 Dec 2026: each sends the reader on to the
 * Afrobeats Board, on FaveIQ, where the other artists' records are.
 */

describe("Keep exploring lists (item 57)", () => {
  const WANT: Record<string, string[]> = {
    "/curator": ["methodology", "api", "share"],
    "/press": ["share", "api", "methodology"],
    "/analysis/spotify-unmerge": ["analysis", "by-the-numbers", "methodology"],
    "/records/awards": ["certifications", "afrobeats", "charts"],
    "/records/tours": ["records", "afrobeats", "certifications"],
  };

  it.each(Object.keys(WANT))("%s draws its own three", (path) => {
    expect(exploreFor[path]).toEqual(WANT[path]);
    for (const k of WANT[path]) expect(sectionLinks[k], k).toBeDefined();
  });

  it("the Board's card goes to FaveIQ, where the Board is", () => {
    expect(sectionLinks.afrobeats.href).toBe("https://faveiq.com/afrobeats");
    expect(sectionLinks.afrobeats.title).toBe("The Afrobeats Board");
  });

  it("negative control: /curator and /press fell through to the default list", () => {
    // What a page with no entry draws (KeepExploring: exploreFor[current] ||
    // DEFAULT_EXPLORE) — the list both pages shipped with.
    expect(DEFAULT_EXPLORE).toEqual(["music", "certifications", "records"]);
    expect(DEFAULT_EXPLORE).not.toEqual(WANT["/curator"]);
    expect(DEFAULT_EXPLORE).not.toEqual(WANT["/press"]);
  });
});

