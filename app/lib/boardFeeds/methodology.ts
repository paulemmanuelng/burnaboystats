/**
 * The facts of /methodology's five sections, for FaveIQ's "How it's counted"
 * page (feed S1c; FaveIQ stage B10b). FaveIQ writes its own words, so this
 * carries no prose: each section's anchor, its title as the page names it,
 * and its facts as data — names, counts, levels, dates and addresses — built
 * from the modules app/methodology/page.tsx reads. The threshold history is
 * the ‡ and ¶ notes' dated changes per programme and tier
 * (`ThresholdHistory` in certThresholds.ts), never the notes themselves.
 * tests/methodologyFeed.test.tsx renders the page and holds every title,
 * figure and date here to what it prints.
 *
 * Not here, on purpose:
 * - the engine's threshold table ("Every threshold the compare page uses"),
 *   feed spec §1. FaveIQ computes nothing from these facts;
 * - the sources' counts (27 certifying countries, 71 chart countries, 51
 *   award bodies, 6 tours today) and principle 3's figures: they measure Burna
 *   Boy's own records, not the board's, so they would single out one artist
 *   (§1.3).
 */

import {
  CERT_PROGRAMS,
  CERT_THRESHOLDS,
  type CertFormat,
  type CountryThresholds,
  type LevelChange,
  type TierUnits,
} from "../../data/certThresholds";
import { allItems, COUNTRIES } from "../../data/certifications";
import { afrobeatsArtists, countryMeta } from "../../data/afrobeats";
import { REVENUE_BODY } from "../revenueSource";
import { reviewedOn } from "../provenanceSpecs";
import { abs, lastModifiedOf } from "./shared";

/** The five sections, in the page's order, with the titles it prints. */
export const METHODOLOGY_SECTIONS = [
  { id: "principles", title: "How a figure gets verified" },
  { id: "registers", title: "Who awards a certification, and what it means" },
  { id: "sources", title: "Where the numbers come from" },
  { id: "certified-units", title: "How /compare counts" },
  { id: "threshold-history", title: "Which bodies raised their thresholds, and when" },
] as const;

/** The principles' own titles, in order (the page numbers them 01–05). */
export const PRINCIPLE_TITLES = [
  "Primary sources, not summaries",
  "Nothing goes up unverified",
  "The right metric, precisely",
  "A certification is not a chart entry",
  "Conflicts resolve to the source of record",
] as const;

/** What each source area's tag on the page lists, without its count (for
 *  Charts, the kinds of chart source; for Awards, what it counts). */
const SOURCE_LABELS: readonly { area: string; labels: readonly string[] }[] = [
  { area: "Certifications", labels: ["RIAA", "BPI", "SNEP", "BVMI"] },
  { area: "Charts", labels: ["national", "airplay/monitor", "Billboard country", "global"] },
  { area: "Streaming", labels: ["Spotify", "YouTube", "in-app figures"] },
  { area: "Awards", labels: ["award bodies"] },
  { area: "Tours & live", labels: [REVENUE_BODY, "Boxscore", "Pollstar", "venue capacities"] },
];

const TIERS = ["silver", "gold", "platinum", "diamond"] as const;
type Tier = (typeof TIERS)[number];

const T = Object.values(CERT_THRESHOLDS);
const byCountryName = (x: { code: string }, y: { code: string }) => countryMeta(x.code).name.localeCompare(countryMeta(y.code).name);
const country = (code: string) => {
  const m = countryMeta(code);
  return { code, country: m.name, flag: m.flag, body: m.body };
};

/** Every body behind a certification on the site — Burna Boy's and the
 *  board's — with its register address where one is readable, as the page's
 *  register list builds it (one entry per body, its countries in code order). */
function registerBodies() {
  const codes = new Set<string>();
  for (const item of allItems) for (const c of item.certs) codes.add(c.c);
  for (const a of afrobeatsArtists) for (const r of a.releases) for (const c of r.certs) codes.add(c.c);
  const byBody = new Map<string, { body: string; url: string | null; flags: string[]; countries: string[] }>();
  for (const code of [...codes].sort()) {
    const c: { name: string; flag: string; body: string; url?: string } = COUNTRIES[code] ?? countryMeta(code);
    const e = byBody.get(c.body);
    if (e) {
      e.flags.push(c.flag);
      e.countries.push(c.name);
      e.url ??= c.url ?? null;
    } else byBody.set(c.body, { body: c.body, url: c.url ?? null, flags: [c.flag], countries: [c.name] });
  }
  return [...byBody.values()].sort((a, b) => a.body.localeCompare(b.body));
}

/** Today's levels for a format, in a measure. */
function todays(c: CountryThresholds, format: CertFormat, measure: LevelChange["measure"]): Partial<TierUnits> {
  if (measure === "units") return (format === "single" ? c.single : c.album) ?? {};
  if (measure === "streams") return (format === "single" ? c.singleRaw : c.albumRaw) ?? {};
  return format === "single" ? (c.singleRawPln ?? {}) : {};
}

/** Streams to a unit today, for a format the body publishes in streams. */
function streamsPerUnit(c: CountryThresholds, format: CertFormat): number | null {
  const raw = (format === "single" ? c.singleRaw : c.albumRaw)?.gold;
  const units = (format === "single" ? c.single : c.album)?.gold;
  return raw && units ? Math.round(raw / units) : null;
}

/** A body's dated level changes, with the levels other fields hold filled in
 *  (see `LevelChange`): each tier the change speaks to, before and after. */
function levelChanges(c: CountryThresholds) {
  const done: { format: CertFormat; measure: string; to: Partial<TierUnits> }[] = [];
  return (c.history?.levels ?? []).map((ch) => {
    const today = todays(c, ch.format, ch.measure);
    const to = ch.to ?? today;
    const previous = [...done].reverse().find((x) => x.format === ch.format && x.measure === ch.measure);
    const floor = ch.measure === "units" ? c.floor?.[ch.format] : undefined;
    // A floor equal to today's level is a tier that did not move or did not
    // exist before (NVPI's Diamond), so it has no earlier level.
    const fromFloor = floor
      ? Object.fromEntries(TIERS.map((t) => [t, floor[t] !== null && floor[t] !== today[t] ? floor[t] : null]))
      : {};
    const from: Partial<TierUnits> = ch.from ?? previous?.to ?? fromFloor;
    done.push({ format: ch.format, measure: ch.measure, to });
    const tiers: readonly Tier[] = ch.tiers ?? TIERS.filter((t) => (from[t] ?? null) !== null || (to[t] ?? null) !== null);
    return {
      on: ch.on,
      format: ch.format,
      repertoire: ch.repertoire ?? null,
      byReleaseDate: ch.byReleaseDate ?? false,
      steps: ch.steps ?? 1,
      measure: ch.measure,
      streamsPerUnit: ch.measure === "units" ? streamsPerUnit(c, ch.format) : null,
      tiers: tiers.map((tier) => ({ tier, from: from[tier] ?? null, to: to[tier] ?? null })),
    };
  });
}

/** A body's ‡ record: its level changes, its ratio change and its old measure. */
function raisedEntry(c: CountryThresholds) {
  const h = c.history;
  return {
    ...country(c.code),
    format: c.vintageFormat ?? null,
    changes: levelChanges(c),
    ratio: h?.ratio
      ? { on: h.ratio.on, from: h.ratio.from, to: streamsPerUnit(c, "single"), revisionsBetween: h.ratio.revisionsBetween ?? 0 }
      : null,
    measureBefore: h?.measureBefore ?? null,
  };
}

/** A body's ¶ record: the last list it was priced at, or the rate it no longer prints. */
function paragraphEntry(c: CountryThresholds) {
  const h = c.history;
  const levels = (l: TierUnits | null) =>
    l ? TIERS.filter((t) => l[t] !== null).map((tier) => ({ tier, units: l[tier]! })) : [];
  return {
    ...country(c.code),
    format: c.historicFormat ?? null,
    lastPublished: h?.lastPublished
      ? {
          by: h.lastPublished.by,
          list: h.lastPublished.list,
          on: h.lastPublished.on,
          levels: [
            { format: "single" as const, repertoire: null, tiers: levels(c.single) },
            { format: "album" as const, repertoire: h.lastPublished.albumRepertoire ?? null, tiers: levels(c.album) },
          ],
        }
      : null,
    rate:
      c.plnPerSingle && h?.rate
        ? {
            zlotyPerSingle: c.plnPerSingle,
            printedFrom: h.rate.printedFrom,
            printedUntil: h.rate.printedUntil,
            singleLevels: TIERS.filter((t) => c.singleRawPln?.[t] != null).map((tier) => ({ tier, zloty: c.singleRawPln![tier]! })),
            goldSingleUnits: c.single?.gold ?? null,
            albumRate: h.rate.albumRate,
          }
        : null,
  };
}

export function methodologyFeed() {
  const streamBodies = T.filter((c) => c.singleRaw);
  const assumedBodies = streamBodies.filter((c) => c.assumed);
  const historicBodies = T.filter((c) => c.historic && !c.plnPerSingle).sort(byCountryName);
  const plnBodies = T.filter((c) => c.plnPerSingle).sort(byCountryName);
  const labelBodies = T.filter((c) => c.labelLevel).sort(byCountryName);
  const singlesPriced = T.filter((c) => c.single !== null).length;
  const section = (id: (typeof METHODOLOGY_SECTIONS)[number]["id"]) => {
    const s = METHODOLOGY_SECTIONS.find((x) => x.id === id)!;
    return { id: s.id, title: s.title, href: abs(`/methodology#${s.id}`) };
  };
  const stamp = reviewedOn();

  return {
    dataAsOf: stamp,
    data: {
      order: METHODOLOGY_SECTIONS.map((s) => s.id),
      principles: { ...section("principles"), rules: PRINCIPLE_TITLES.map((title, i) => ({ n: i + 1, title })) },
      registers: {
        ...section("registers"),
        bodies: registerBodies(),
        programmes: [
          {
            name: "RIAA Latin",
            platinoUnits: CERT_PROGRAMS["RIAA Latin"].single.platinum ?? 0,
            standardPlatinumUnits: CERT_THRESHOLDS.US.single?.platinum ?? 0,
          },
        ],
      },
      sources: {
        ...section("sources"),
        areas: SOURCE_LABELS.map((a) => ({ area: a.area, labels: [...a.labels] })),
      },
      "certified-units": {
        ...section("certified-units"),
        bodies: Object.keys(CERT_THRESHOLDS).length,
        levelsMoved: T.filter((c) => c.floor).length,
        singlesPriced,
        singlesInUnits: singlesPriced - streamBodies.length - historicBodies.length - plnBodies.length - labelBodies.length,
        streams: {
          bodies: streamBodies.length,
          ownRatio: streamBodies.length - assumedBodies.length,
          assumedRatio: assumedBodies.map((c) => country(c.code)),
          ratios: [...streamBodies]
            .sort(byCountryName)
            .map((c) => ({ ...country(c.code), streamsPerUnit: streamsPerUnit(c, "single")!, assumed: Boolean(c.assumed) })),
        },
        historic: historicBodies.map((c) => country(c.code)),
        zloty: plnBodies.map((c) => ({
          ...country(c.code),
          perSingle: c.plnPerSingle!,
          goldZloty: c.singleRawPln?.gold ?? null,
          goldUnits: c.single?.gold ?? null,
        })),
        labelPriced: labelBodies.map((c) => country(c.code)),
        unpricedSingles: T.filter((c) => c.single === null).map((c) => country(c.code)).sort((x, y) => x.country.localeCompare(y.country)),
      },
      "threshold-history": {
        ...section("threshold-history"),
        raised: T.filter((c) => c.vintage).sort(byCountryName).map(raisedEntry),
        historic: [...historicBodies, ...plnBodies].sort(byCountryName).map(paragraphEntry),
      },
      lastModified: lastModifiedOf("/methodology", stamp),
    },
  };
}
