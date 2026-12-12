// Writes app/data/comparePairRedirects.json: the reverse order of every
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
// generated here from app/lib/comparePairs.ts and checked in;
// tests/comparePage.test.tsx asserts it is current.
//
//   npx tsx scripts/build-compare-redirects.mjs
import { writeFile } from "node:fs/promises";
import { allPairs } from "../app/lib/comparePairs.ts";
import { FAVEIQ_ORIGIN, pairStays } from "../app/lib/faveiqMove.ts";

const OUT = new URL("../app/data/comparePairRedirects.json", import.meta.url);
const rows = allPairs().map(([a, b]) => {
  const pair = `${a.slug}-vs-${b.slug}`;
  return {
    source: `/compare/${b.slug}-vs-${a.slug}`,
    destination: pairStays(pair) ? `/compare/${pair}` : `${FAVEIQ_ORIGIN}/afrobeats/compare/${pair}`,
    permanent: true,
  };
});
await writeFile(OUT, JSON.stringify(rows, null, 2) + "\n", "utf8");
console.error(`wrote ${rows.length} redirects`);
