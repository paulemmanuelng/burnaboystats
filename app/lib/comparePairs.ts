import pairOrder from "../data/pairOrder.json";
import { SEARCHED_PAIRS } from "../data/searchedPairs";
import { comparableArtists, compare, type ComparableArtist } from "./certUnits";
import { pickerArtists, plaqueCount } from "./comparePicker";
import { HEAD_TO_HEAD } from "./headToHead";

/**
 * The pretty comparison routes: /compare/<a>-vs-<b>, one per unordered pair of
 * the roster's artists (n × (n − 1) / 2 pages). They exist for search — "burna boy vs
 * wizkid" is a query people actually type — and each one is the compare page
 * with both sides filled, canonical to itself, with its own title,
 * description and share card built from the live figures.
 *
 * ONE order per pair, so no two URLs carry the same comparison, and that order
 * NEVER CHANGES once the page is out: app/data/pairOrder.json holds every
 * address. The other order redirects here permanently.
 *
 * The first artist was whoever held more plaques, worked out afresh on every
 * build, so an award could turn a live address round and send its links and its
 * place in search through a redirect: omah-lay-vs-tyla on 19 Sep 2026,
 * bnxn-vs-tyla on 3 Oct, tems-vs-tyla on 18 Dec. That rule now only orders a
 * pair that has no address yet: scripts/build-compare-redirects.mjs adds it to
 * the file, and from then on the file decides.
 */

const ADDRESSES = new Set<string>(pairOrder);

const morePlaquesFirst = (x: ComparableArtist, y: ComparableArtist) =>
  plaqueCount(y) - plaqueCount(x) || x.name.localeCompare(y.name);

/** Canonical [first, second] for two distinct artists: the order their address
 *  is stored in. */
export function canonicalPair(x: ComparableArtist, y: ComparableArtist): [ComparableArtist, ComparableArtist] {
  if (ADDRESSES.has(`${x.slug}-vs-${y.slug}`)) return [x, y];
  if (ADDRESSES.has(`${y.slug}-vs-${x.slug}`)) return [y, x];
  return morePlaquesFirst(x, y) <= 0 ? [x, y] : [y, x];
}

export const pairSlug = (x: ComparableArtist, y: ComparableArtist) => {
  const [p, q] = canonicalPair(x, y);
  return `${p.slug}-vs-${q.slug}`;
};

/** Every canonical pair — the sitemap and the static params. The list runs in
 *  picker order (most plaques first), which awards may change; the two artists
 *  inside each pair stand as their address does. */
export function allPairs(): [ComparableArtist, ComparableArtist][] {
  const list = pickerArtists();
  const out: [ComparableArtist, ComparableArtist][] = [];
  for (let i = 0; i < list.length; i++)
    for (let j = i + 1; j < list.length; j++) out.push(canonicalPair(list[i], list[j]));
  return out;
}

/** The "Compare with…" list on an artist's own page: one link per pair page
 *  that artist is on, each to its CANONICAL URL, in picker order (E-10, Paul,
 *  24 Sep 2026). On 24 Sep 101 of the 120 pair pages had no direct internal
 *  link — the picker links to ?a=&b= query URLs, which canonicalise to the pair
 *  page but are not it — so a crawler reached them through the sitemap alone.
 *  Every board artist's page carries one per other artist, and Burna Boy's
 *  ledger his. */
export function compareWithLinks(slug: string): { slug: string; name: string; href: string }[] {
  const self = comparableArtists.find((x) => x.slug === slug);
  if (!self) return [];
  return pickerArtists(slug).map((x) => ({ slug: x.slug, name: x.name, href: `/compare/${pairSlug(self, x)}` }));
}

/** One side's list under a comparison: up to three of the pairs people look up
 *  (SEARCHED_PAIRS), then that artist's others in the Board's order, starting
 *  after the artist on the other side; then the rest, so the feed still sends
 *  every pair of theirs. The page draws the first six.
 *
 *  It was the first six of the Board's order on every page, so the artists who
 *  hold the most certifications took every place and many comparisons were
 *  offered on no other (23 Dec 2026). Starting after the other artist hands the
 *  last places round: page by page, each of the artist's others gets its turn. */
export function moreWithLinks(slug: string, other: string): { slug: string; name: string; href: string }[] {
  const all = compareWithLinks(slug).filter((l) => l.slug !== other);
  const searched = SEARCHED_PAIRS.filter((p) => p.includes(slug) && !p.includes(other))
    .map((p) => p.find((s) => s !== slug)!)
    .slice(0, 3);
  const order = pickerArtists().map((a) => a.slug);
  const at = order.indexOf(other);
  const turn = [...order.slice(at + 1), ...order.slice(0, at)].filter((s) => s !== slug && s !== "burna-boy" && !searched.includes(s));
  const first = [...searched, ...turn].slice(0, 6);
  return [...first.map((s) => all.find((l) => l.slug === s)!), ...all.filter((l) => !first.includes(l.slug))];
}

/** Parse "<a>-vs-<b>". Slugs contain hyphens, so split on the literal "-vs-".
 *  Returns the two artists (in the URL's order) or null. */
export function parsePair(pair: string): [ComparableArtist, ComparableArtist] | null {
  const i = pair.indexOf("-vs-");
  if (i <= 0) return null;
  const a = comparableArtists.find((x) => x.slug === pair.slice(0, i));
  const b = comparableArtists.find((x) => x.slug === pair.slice(i + 4));
  if (!a || !b || a.slug === b.slug) return null;
  return [a, b];
}

/** The board's curated head-to-heads, as canonical pairs, deduplicated — the
 *  arrival state's "popular comparisons", and the site search's docs. */
export function featuredPairs(): [ComparableArtist, ComparableArtist][] {
  const seen = new Set<string>();
  const out: [ComparableArtist, ComparableArtist][] = [];
  for (const [s, t] of Object.entries(HEAD_TO_HEAD)) {
    const x = comparableArtists.find((a) => a.slug === s);
    const y = comparableArtists.find((a) => a.slug === t);
    if (!x || !y || x.slug === y.slug) continue;
    const slug = pairSlug(x, y);
    if (seen.has(slug)) continue;
    seen.add(slug);
    out.push(canonicalPair(x, y));
  }
  return out;
}

const fmt = (n: number) => n.toLocaleString("en-US");

/** Title, description and share-card copy for one pair, from the live floors
 *  (default view: every plaque held, Nigeria by the page's own rule). Lengths sit
 *  inside Google's display limits for every name on the board — the post-build
 *  gate (scripts/check-seo.mjs) reads them off the rendered HTML. */
export function pairCopy(a: ComparableArtist, b: ComparableArtist) {
  const c = compare(a, b, { includeFeatures: true });
  // "outside Nigeria", not "international" (debug pass 3 Oct 2026, tyla-totals-2):
  // Nigeria is the only home split here, so a total that holds Tyla's South
  // African plaques must not be called international. Same words as the page.
  const scope = c.options.includeNigeria ? "Nigeria included" : "outside Nigeria";
  const lead = c.a.total >= c.b.total ? c.a : c.b;
  const trail = lead === c.a ? c.b : c.a;
  const title = `${a.name} vs ${b.name}: Certified Units Compared`;
  const sub = c.a.total === c.b.total
    ? `Level — both at least ${fmt(c.a.total)} certified units · ${scope}`
    : `${lead.artist.name} leads by at least ${fmt(lead.total - trail.total)} · ${fmt(c.a.total)} vs ${fmt(c.b.total)} certified units · ${scope}`;
  // Two lengths of description: the fuller one where it fits Google's 160,
  // the shorter one for the longest names on the board ("Fireboy DML" vs
  // "Black Sherif", Nigeria included). The post-build gate reads the rendered
  // HTML and refuses anything longer.
  const head = `${a.name} at least ${fmt(c.a.total)} certified units vs ${b.name} ${fmt(c.b.total)} (${scope})`;
  const full = `${head} — each plaque priced at its body's own threshold, country by country.`;
  const short = `${head}, each plaque priced at its body's own threshold.`;
  const description = full.length <= 160 ? full : short;
  return { title, description, sub, totals: [c.a.total, c.b.total] as const, scope };
}
