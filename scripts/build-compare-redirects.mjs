// Writes two files, both checked in and held by tests/comparePage.test.tsx.
//
// app/data/pairOrder.json: every comparison's address, "<a>-vs-<b>". A pair
// new to the board gets its address here, the artist with more plaques first,
// and keeps it for good: this script only ever adds lines. Taking one out, or
// turning one round, moves a live page, so that is done by hand, with a
// redirect from the old address, or not at all.
//
// app/data/comparePairRedirects.json: the reverse order of every
// /compare/<a>-vs-<b> pair → its canonical order, in one hop. Since launch
// day (S2) that is here only for Burna Boy's pairs, which stay; every other
// pair's reverse order goes straight to its canonical twin on FaveIQ
// (app/lib/faveiqMove.ts), never through this site's canonical address and
// then a second redirect.
//
// Routing-layer redirects, for the reason next.config.mjs gives for /tour: a
// page calling permanentRedirect() is prerendered, so Next cannot emit an HTTP
// status and serves a meta-refresh with a 200 — the reverse order would look
// like a live page. next.config.mjs cannot import TypeScript, so the list is
// generated here from app/lib/comparePairs.ts and checked in.
//
//   npx tsx scripts/build-compare-redirects.mjs
import { readFile, writeFile } from "node:fs/promises";
import { allPairs } from "../app/lib/comparePairs.ts";
import { FAVEIQ_ORIGIN, pairStays } from "../app/lib/faveiqMove.ts";

const ORDER = new URL("../app/data/pairOrder.json", import.meta.url);
const OUT = new URL("../app/data/comparePairRedirects.json", import.meta.url);

const pairs = allPairs();
const addresses = JSON.parse(await readFile(ORDER, "utf8"));
const added = pairs.map(([a, b]) => `${a.slug}-vs-${b.slug}`).filter((address) => !addresses.includes(address));
if (added.length) {
  await writeFile(ORDER, JSON.stringify([...addresses, ...added].sort(), null, 2) + "\n", "utf8");
  console.error(`added ${added.length} addresses: ${added.join(", ")}`);
}

const rows = pairs.map(([a, b]) => {
  const pair = `${a.slug}-vs-${b.slug}`;
  return {
    source: `/compare/${b.slug}-vs-${a.slug}`,
    destination: pairStays(pair) ? `/compare/${pair}` : `${FAVEIQ_ORIGIN}/afrobeats/compare/${pair}`,
    permanent: true,
  };
});
await writeFile(OUT, JSON.stringify(rows, null, 2) + "\n", "utf8");
console.error(`wrote ${rows.length} redirects`);
