import { SEARCHED_PAIRS } from "../app/data/searchedPairs";
import { comparableArtists } from "../app/lib/certUnits";
import { allPairs, compareWithLinks, moreWithLinks, pairSlug } from "../app/lib/comparePairs";
import { pickerArtists } from "../app/lib/comparePicker";

/**
 * The links under a comparison ("More with {artist}"), 23 Dec 2026: six a side,
 * at most three of the pairs people look up and then the artist's others in
 * turn, so every comparison is linked from another one. The six were the first
 * six of the Board's order on every page, which left many comparisons linked
 * from none.
 */

const BURNA = "burna-boy";
const sides = allPairs().flatMap(([a, b]) => [
  { x: a.slug, other: b.slug },
  { x: b.slug, other: a.slug },
]);
const shown = (x: string, other: string) => moreWithLinks(x, other).slice(0, 6).map((l) => l.slug);

describe("the pairs people look up", () => {
  it("name two different artists on the Board each, and no pair is there twice, either way round", () => {
    const board = new Set(comparableArtists.map((a) => a.slug));
    for (const [x, y] of SEARCHED_PAIRS) {
      expect(board.has(x), x).toBe(true);
      expect(board.has(y), y).toBe(true);
      expect(x).not.toBe(y);
    }
    const keys = SEARCHED_PAIRS.map((p) => [...p].sort().join(" "));
    expect(new Set(keys).size).toBe(keys.length);
  });
});

describe("the links under a comparison", () => {
  it("six different artists a side, never the two on the page, with three looked-up pairs at most and those in the list's order", () => {
    for (const { x, other } of sides) {
      const six = shown(x, other);
      expect(new Set(six).size, `${x}, on its page with ${other}`).toBe(6);
      expect(six).not.toContain(x);
      expect(six).not.toContain(other);
      const wanted = SEARCHED_PAIRS.filter((p) => p.includes(x) && !p.includes(other)).map(([p, q]) => (p === x ? q : p));
      expect(six.slice(0, Math.min(3, wanted.length)), `${x}, on its page with ${other}`).toEqual(wanted.slice(0, 3));
    }
  });

  it("the places left go round the Board from the artist after the other one, and Burna Boy takes none of those", () => {
    const order = pickerArtists().map((a) => a.slug);
    for (const { x, other } of sides) {
      const looked = SEARCHED_PAIRS.filter((p) => p.includes(x) && !p.includes(other)).slice(0, 3).length;
      const turn = shown(x, other).slice(looked);
      expect(turn).not.toContain(BURNA);
      // Each is further round than the one before.
      const far = turn.map((s) => (order.indexOf(s) - order.indexOf(other) + order.length) % order.length);
      expect(far, `${x}, on its page with ${other}`).toEqual([...far].sort((p, q) => p - q));
    }
  });

  it("no pair is lost: the list is every other pair of the artist's, once each, at its own address", () => {
    for (const { x, other } of sides) {
      const list = moreWithLinks(x, other);
      const all = compareWithLinks(x).filter((l) => l.slug !== other);
      expect(list).toHaveLength(comparableArtists.length - 2);
      expect([...list].sort((p, q) => p.slug.localeCompare(q.slug))).toEqual([...all].sort((p, q) => p.slug.localeCompare(q.slug)));
    }
  });

  /** The comparisons without Burna Boy (his are burnaboystats' own) that no other one of them offers. */
  const unlinked = (six: (x: string, other: string) => string[]) => {
    const own = allPairs().filter(([a, b]) => a.slug !== BURNA && b.slug !== BURNA);
    const key = (x: string, y: string) => [x, y].sort().join(" ");
    const offered = new Set(own.flatMap(([a, b]) => [...six(a.slug, b.slug).map((s) => key(a.slug, s)), ...six(b.slug, a.slug).map((s) => key(b.slug, s))]));
    return own.filter(([a, b]) => !offered.has(key(a.slug, b.slug))).map(([a, b]) => pairSlug(a, b));
  };

  it("every comparison without Burna Boy is offered on another one", () => {
    expect(unlinked(shown)).toEqual([]);
  });

  it("negative control: the first six of the Board's order, the rule until 23 Dec 2026, offered many on none", () => {
    const before = (x: string, other: string) => compareWithLinks(x).filter((l) => l.slug !== other).slice(0, 6).map((l) => l.slug);
    expect(unlinked(before).length).toBeGreaterThan(20);
  });
});
