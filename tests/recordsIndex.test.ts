import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

// The /records index lists its children by hand, because each row carries a
// title and a description no generator could write. That hand-maintenance is
// the risk: /records/tours/festivals shipped as a route and was never added
// here, so for a while the only way to reach it was from /records/tours —
// while its two siblings, revenue and map, were both listed.
//
// The nav sheet's "N books" figure derives from this same array, so a missing
// row understated the count too. This test makes the omission fail CI instead
// of going unnoticed.

// The list moved to app/lib/recordBooks.ts on 17 Sep 2026 (one home for the
// hub and the nav sheet's count); the hub renders it as `subs`.
const src = readFileSync(join(process.cwd(), "app/lib/recordBooks.ts"), "utf8");
const listed = new Set(
  [...(src.match(/export const recordBooks[^=]*= \[[\s\S]*?\n\];/)?.[0] ?? "").matchAll(/href: "([^"]+)"/g)].map(
    (m) => m[1]
  )
);

// Every route that exists under /records/, from the filesystem — the same
// source the sitemap is built from.
import { readdirSync, existsSync } from "node:fs";
import { movedOn27Dec, movedTo } from "../app/lib/faveiqMove";
const walk = (dir: string, base = ""): string[] =>
  existsSync(dir)
    ? readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
        if (!e.isDirectory() || e.name.startsWith("_") || e.name.startsWith("[")) return [];
        const route = `${base}/${e.name}`;
        const self = existsSync(join(dir, e.name, "page.tsx")) ? [route] : [];
        return [...self, ...walk(join(dir, e.name), route)];
      })
    : [];

// A route launch day (S2) answers with a 308 to FaveIQ (box office by
// country) is not this site's page, so the index owes it no card. Burna Boy's
// record pages that moved on 27 Dec 2026 keep theirs: the index moved with
// them, and a moved page keeps its links as they were.
const routes = walk(join(process.cwd(), "app/records"), "/records").filter((r) => movedTo(r) === null || movedOn27Dec(r));

describe("the /records index lists every record page", () => {
  it("finds the record routes on disk", () => {
    expect(routes.length).toBeGreaterThanOrEqual(11);
  });

  it("has a card for every /records/* route", () => {
    const missing = routes.filter((r) => !listed.has(r));
    expect(missing, `add these to \`subs\` in app/records/page.tsx: ${missing.join(", ")}`).toEqual(
      []
    );
  });

  it("does not link a route that no longer exists", () => {
    // Top-level books (/timeline, /on-this-day) are listed deliberately. Live
    // Charts and The Afrobeats Board left the hub on 14 Oct 2026 (Job 4, fix
    // 80): both are masthead links.
    const dead = [...listed].filter(
      (h) => h.startsWith("/records/") && !routes.includes(h)
    );
    expect(dead, `these rows point at routes that are gone: ${dead.join(", ")}`).toEqual([]);
  });
});
