/**
 * The facts of /methodology's five sections, for FaveIQ's "How it's counted"
 * page (feed S1c; FaveIQ stage B10b). FaveIQ writes its own words, so this
 * carries no prose: each section's anchor, its title as the page names it,
 * and its facts as data — names, counts, addresses and each body's dated
 * threshold note — built from the same modules app/methodology/page.tsx
 * reads. tests/methodologyFeed.test.tsx renders that page and holds every
 * title and figure here to what it prints.
 *
 * Not here, on purpose (feed spec §1): the engine's threshold table ("Every
 * threshold the compare page uses"). FaveIQ computes nothing from these facts.
 */

import { CERT_PROGRAMS, CERT_THRESHOLDS } from "../../data/certThresholds";
import { allItems, COUNTRIES, countryCount } from "../../data/certifications";
import { afrobeatsArtists, countryMeta } from "../../data/afrobeats";
import { chartCountryCount, chartSourceSplit } from "../../data/charts";
import { ceremonyCount } from "../../data/awards";
import { tours } from "../../data/tours";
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

export function methodologyFeed() {
  const streamBodies = T.filter((c) => c.singleRaw);
  const assumedBodies = streamBodies.filter((c) => c.assumed);
  const historicBodies = T.filter((c) => c.historic && !c.plnPerSingle).sort(byCountryName);
  const plnBodies = T.filter((c) => c.plnPerSingle).sort(byCountryName);
  const labelBodies = T.filter((c) => c.labelLevel).sort(byCountryName);
  const latin = CERT_PROGRAMS["RIAA Latin"].single.platinum ?? 0;
  const usPlatinum = CERT_THRESHOLDS.US.single?.platinum ?? 0;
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
            platinoUnits: latin,
            standardPlatinumUnits: usPlatinum,
            shareOfStandardPct: Math.round((latin / (usPlatinum || 1)) * 100),
          },
        ],
      },
      sources: {
        ...section("sources"),
        areas: [
          { area: "Certifications", count: countryCount, tag: "RIAA · BPI · SNEP · BVMI" },
          {
            area: "Charts",
            count: chartCountryCount,
            tag: `${chartSourceSplit.nationalBody} national · ${chartSourceSplit.airplayMonitor} airplay/monitor · ${chartSourceSplit.billboardCountry} Billboard country · ${chartSourceSplit.global} global`,
            split: { ...chartSourceSplit },
          },
          { area: "Streaming", count: null, tag: "Spotify · YouTube · in-app figures" },
          { area: "Awards", count: ceremonyCount, tag: `${ceremonyCount} award bodies` },
          { area: "Tours & live", count: tours.length, tag: `${REVENUE_BODY} · Boxscore · Pollstar · venue capacities` },
        ],
      },
      "certified-units": {
        ...section("certified-units"),
        bodies: Object.keys(CERT_THRESHOLDS).length,
        levelsMoved: T.filter((c) => c.floor).length,
        singlesPriced: T.filter((c) => c.single !== null).length,
        streams: {
          bodies: streamBodies.length,
          ownRatio: streamBodies.length - assumedBodies.length,
          assumedRatio: assumedBodies.map((c) => country(c.code)),
        },
        historic: historicBodies.map((c) => country(c.code)),
        zloty: plnBodies.map((c) => ({
          ...country(c.code),
          perSingle: c.plnPerSingle!,
          goldZloty: c.singleRawPln?.gold ?? null,
          goldUnits: c.single?.gold ?? null,
        })),
        labelLevels: labelBodies.map((c) => ({ ...country(c.code), level: c.labelLevel! })),
        unpricedSingles: T.filter((c) => c.single === null).map((c) => country(c.code)).sort((x, y) => x.country.localeCompare(y.country)),
      },
      "threshold-history": {
        ...section("threshold-history"),
        raised: T.filter((c) => c.vintage)
          .sort(byCountryName)
          .map((c) => ({ ...country(c.code), ...(c.vintageFormat ? { format: c.vintageFormat } : {}), note: c.vintage! })),
        historic: [...historicBodies, ...plnBodies].sort(byCountryName).map((c) => ({ ...country(c.code), note: c.historic! })),
      },
      lastModified: lastModifiedOf("/methodology", stamp),
    },
  };
}
