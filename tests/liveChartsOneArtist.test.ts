// @vitest-environment node
import { describe, it, expect } from "vitest";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
// @ts-expect-error — plain .mjs registry shared with the build script
import { LIVE_ARTISTS, placementFloor } from "../scripts/live-artists.mjs";

/**
 * One artist's bad reading must not freeze everyone after them.
 *
 * On 20 Dec 2026 Tyla came back with 24 placements against a floor of 25. The
 * build stopped the whole process there, so the fourteen artists after her in
 * the list kept 19 December's figures for two days while their pages said they
 * were refreshed twice a day. It had happened before, at the same artist, over
 * an empty run history (tests/generatedReaders.test.ts).
 *
 * So these run the REAL script, whole, with only the network replaced
 * (tests/fixtures/liveChartsFetch.mjs) and --dry, which writes nothing.
 */
const root = process.cwd();
const held = (slug: string) =>
  (readFileSync(join(root, "app", "data", LIVE_ARTISTS[slug].out), "utf8").match(/"position":/g) ?? []).length;

function build(plan: Record<string, number | "offline" | "missing">) {
  const run = spawnSync(
    process.execPath,
    [
      "--import",
      pathToFileURL(join(root, "tests", "fixtures", "liveChartsFetch.mjs")).href,
      join("scripts", "build-live-charts.mjs"),
      `--artist=${Object.keys(plan).join(",")}`,
      "--dry",
    ],
    {
      cwd: root,
      encoding: "utf8",
      env: { ...process.env, LIVE_CHARTS_STUB: JSON.stringify(plan), SWEEP_HOUR: "0", SWEEP_MINUTE: "0" },
    }
  );
  return { status: run.status, lines: run.stderr.trim().split("\n") };
}

/** Enough placements to pass both the floor and the drop rule today. */
const healthy = (slug: string) => Math.min(600, Math.max(60, held(slug)));

// The artist with the most placements on the board, so that halving them is a
// fall the drop rule refuses while still clearing the floor.
const board = Object.keys(LIVE_ARTISTS).filter((s) => s !== "burna-boy" && !LIVE_ARTISTS[s].staged);
const biggest = [...board].sort((a, b) => held(b) - held(a))[0];
const [offline, missing, short, last] = board.filter((s) => s !== biggest && placementFloor(LIVE_ARTISTS[s]) >= 10);

describe("the live-charts build, when one artist's page can't be trusted", () => {
  it("skips that artist, builds the rest, and ends red naming who it skipped", () => {
    const half = Math.floor(held(biggest) / 2);
    expect(half, `${biggest} no longer holds enough placements to halve`).toBeGreaterThanOrEqual(placementFloor(LIVE_ARTISTS[biggest]));

    const { status, lines } = build({
      [offline]: "offline",
      [missing]: "missing",
      [short]: 3,
      [biggest]: half,
      [last]: healthy(last),
    });

    // The one healthy artist comes last, behind all four failures, and is built.
    const parsed = lines.filter((l) => l.startsWith("parsed "));
    expect(parsed).toHaveLength(3);
    expect(parsed.at(-1)).toContain(`${healthy(last) + 2} placements`);
    expect(lines).toContain(`  song  Test Song — ${healthy(last) + 2}`);

    expect(lines.filter((l) => l.startsWith("fetch failed"))).toHaveLength(2);
    expect(lines.some((l) => l.startsWith("REFUSING TO WRITE: only 5 placements"))).toBe(true);
    expect(lines.some((l) => l.startsWith("REFUSING TO WRITE:") && l.includes("% drop"))).toBe(true);

    expect(status).toBe(1);
    expect(lines.at(-1)).toMatch(new RegExp(`^REFUSED: ${[offline, missing, short, biggest].join(", ")}\\.`));
  });

  it("ends green when every artist's page reads well", () => {
    const { status, lines } = build({ [short]: healthy(short), [last]: healthy(last) });
    expect(lines.filter((l) => l.startsWith("parsed "))).toHaveLength(2);
    expect(lines.join("\n")).not.toContain("REFUS");
    expect(status).toBe(0);
  });

  it("stops at once when nobody's page answers, before it sweeps a chart", () => {
    const { status, lines } = build({ [offline]: "offline", [missing]: "missing" });
    expect(status).toBe(1);
    expect(lines.at(-1)).toBe("REFUSING TO CONTINUE: no artist page could be read.");
    expect(lines.join("\n")).not.toContain("sweep");
  });

  it("holds Tyla to a floor her real readings clear", () => {
    // 24, 24, 19, 19 and 21 on 20 and 21 December 2026, all true readings.
    expect(placementFloor(LIVE_ARTISTS.tyla)).toBeLessThanOrEqual(19);
  });
});
