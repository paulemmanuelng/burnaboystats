import Link from "../components/SiteLink";
import { CERT_THRESHOLDS, CERT_PROGRAMS } from "../data/certThresholds";
import { unsourcedBodies, disputedCounts, correctionsMade } from "../data/rejectedClaims";
import styles from "./methodology.module.css";
import KeepExploring from "../components/KeepExploring";
import BreadcrumbBar from "../components/BreadcrumbBar";
import MobileMethodology from "../components/MobileMethodology";
import AnchorTwins from "../components/AnchorTwins";
import ScrollRail from "../components/ScrollRail";
import IndexBar from "../components/IndexBar";
import { pageMetadata, CANONICAL_ORIGIN, SITE_NAME, asDateTime, BURNA_BOY_REF } from "../lib/seo";
import Provenance from "../components/Provenance";
import { reviewedOn } from "../lib/provenanceSpecs";
import { totalAwards, countryCount, COUNTRIES, allItems } from "../data/certifications";
import { awardLabel } from "../lib/awardName";
import { certificationRule } from "../lib/offRegister";
import { afrobeatsArtists, countryMeta } from "../data/afrobeats";
import { chartEntryCount, numberOnes, chartSourceSplit, chartCountryCount } from "../data/charts";
import { ceremonyCount } from "../data/awards";
import { tours } from "../data/tours";
import { REVENUE_BODY, REVENUE_REPORTS } from "../lib/revenueSource";
import { CAREER_STREAMS_ANCHOR_READ_ON } from "../data/streamingTotals";
import { numberWord } from "../lib/homeData";

/** The chapters each layout prints in its own words: the desktop's ids,
 *  linked from /afrobeats and every board page, and the phone's twins. The
 *  four closing sections joined with the docking indexes (Job 4 · J4-7). */
const LAYOUT_TWINS = {
  principles: "m-principles",
  sources: "m-sources",
  "updated-how-often": "m-updated-how-often",
  corrections: "m-corrections",
  "source-shows-less": "m-source-shows-less",
  independence: "m-independence",
} as const;

export const metadata = pageMetadata({
  title: "Methodology — How Burna Boy Stats Verifies Every Number",
  description:
    "How every figure here is sourced, verified and kept current — the primary sources I use, how I resolve conflicts, and how to report a correction.",
  path: "/methodology",
  shareTitle: "Methodology & Sources",
  shareDescription: "How Burna Boy Stats sources, verifies and updates every number.",
});

// The "last reviewed" day, driven by the newest logged update so it stays
// honest without a hand-maintained date; the provenance component prints it in
// its one format (J0-13).
const lastReviewed = reviewedOn();

// The career-streams anchor's last ChartMasters read — one constant, so the
// date cannot fall behind the reads again (it said 17 September on 24 Sep).
const anchorReadLabel = new Date(`${CAREER_STREAMS_ANCHOR_READ_ON}T12:00:00Z`).toLocaleDateString("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

// The Certifications rule and its named exceptions — label plaques (Burna
// Boy's "Dai Dai" Colombian Gold, issued by Sony Music Colombia, Paul 24 Sep
// 2026, because Colombia's certifier keeps no current public register; the
// board's label-issued awards, owner's ruling 3 Oct 2026) and the certifying
// body's own announcements its database omits (Tyla's album Or, SNEP's X post
// of 6 Apr 2026). Built in app/lib/offRegister.ts from the data, so the card
// the hub's Provenance tile links to cannot fall behind it again.
const certificationsDetail = certificationRule();

// Primary sources, grouped by what they verify. Deliberately names the chart
// bodies and databases so readers (and search engines) can see the numbers are
// traceable to authoritative origins, not blogs or aggregators.
const sources = [
  {
    area: "Certifications",
    count: String(countryCount),
    tag: "RIAA · BPI · SNEP · BVMI",
    detail:
      `Official certification databases of each market — the RIAA (US), BPI (UK), SNEP (France), BVMI (Germany), FIMI (Italy) and others. ${certificationsDetail}`,
  },
  {
    area: "Charts",
    count: String(chartCountryCount),
    // The airplay/monitor figure is stated because it used to be hidden inside
    // the "national" one: every carve-out chart — Monitor Latino, TopHit,
    // Radiomonitor, Ipsos, BMAT — was published here as a national industry
    // body's own. See chartSourceSplit in data/charts.ts.
    tag: `${chartSourceSplit.nationalBody} national · ${chartSourceSplit.airplayMonitor} airplay/monitor · ${chartSourceSplit.billboardCountry} Billboard country · ${chartSourceSplit.global} global`,
    detail:
      `The chart body that owns each chart, read from its official run and never from a third-party summary. ${chartSourceSplit.nationalBody} of the tracked charts are the national industry body's own — the Official Charts Company (UK), SNEP (France), GfK (Germany), FIMI (Italy), PROMUSICAE (Spain), ZPAV (Poland), TurnTable (Nigeria) and their equivalents. ${chartSourceSplit.airplayMonitor} are airplay or broadcast-monitor charts — Monitor Latino, TopHit, Radiomonitor, Ipsos, BMAT, PROPHON — and count only where the country publishes no other national chart at all. ${chartSourceSplit.billboardCountry} are Billboard country charts, used only where a territory has no national body chart of its own — including the US and Canada, where Billboard's is the chart of record. The remaining ${chartSourceSplit.global} are Billboard's two worldwide charts. Where a country does publish an official non-airplay chart, that chart wins.`,
  },
  {
    area: "Streaming",
    count: "live",
    tag: "Spotify · YouTube · in-app figures",
    detail:
      `Spotify and YouTube's own in-app figures for monthly listeners, followers and view counts, cross-checked against the platforms directly. The one figure Spotify never publishes — a career stream total — is built from its per-track counts: kworb's mirror of them, summed daily, anchored to a dated read of ChartMasters' count, from its Playcounts Tool or the exact running totals its public artist page prints (last ${anchorReadLabel}), with the gap between the two re-measured at each dated read.`,
  },
  {
    area: "Awards",
    count: String(ceremonyCount),
    tag: `${ceremonyCount} award bodies`,
    detail:
      "The awarding organisation's official winners and nominees lists — the Recording Academy (Grammys), BET, the BRIT Awards, MOBO, MTV and others — plus contemporaneous reporting from established outlets for the ceremony itself.",
  },
  {
    area: "Tours & live",
    count: String(tours.length),
    tag: `${REVENUE_BODY} · Boxscore · Pollstar · venue capacities`,
    // The board's own source words (app/lib/revenueSource.ts): it said Boxscore
    // and Pollstar only, after #403 moved the board to TouringData (sw-4).
    detail:
      `Box-office and attendance figures from ${REVENUE_REPORTS} as published by ${REVENUE_BODY}, where available; verified venue capacities; and primary reporting for one-off shows and festival billings.`,
  },
];

// The band under the hero — what the standard below is applied to.
const counts = [
  { value: String(totalAwards()), label: "Certifications tracked" },
  { value: String(countryCount), label: "Certifying countries" },
  { value: String(chartEntryCount), label: "Chart entries" },
  { value: String(numberOnes), label: "Worldwide No. 1s" },
];

// Certifying bodies the site actually cites AND whose register has a confirmed
// link. Derived from COUNTRIES so it cannot list a body no plaque here came
// from, and cannot miss one that gains a URL later.
// Every body behind a certification ANYWHERE on the site — Burna Boy's ledger
// and the Afrobeats Board both. Mexico is board-only (AMPROFON certifies three
// board plaques and none of Burna's, so it is not in COUNTRIES), and building
// this list from COUNTRIES alone left AMPROFON off the page altogether.
//
// A body with no register URL used to be skipped outright by `if (!c.url)
// continue`. That is how Greece, Czechia and Slovakia came to be invisible here
// rather than listed without a link: the section looked complete while three
// registers were missing from it. Nothing is dropped now — a body with no
// register renders as plain text and says so.
const certBodies = (() => {
  const codes = new Set<string>();
  for (const item of allItems) for (const c of item.certs) codes.add(c.c);
  for (const a of afrobeatsArtists) for (const r of a.releases) for (const c of r.certs) codes.add(c.c);

  const byBody = new Map<string, { body: string; url?: string; flags: string; where: string }>();
  for (const code of [...codes].sort()) {
    const c: { name: string; flag: string; body: string; url?: string } = COUNTRIES[code] ?? countryMeta(code);
    const e = byBody.get(c.body);
    if (e) {
      e.flags += ` ${c.flag}`;
      e.where += `, ${c.name}`;
      e.url ??= c.url;
    } else {
      byBody.set(c.body, { body: c.body, url: c.url, flags: c.flag, where: c.name });
    }
  }
  return [...byBody.values()].sort((a, b) => a.body.localeCompare(b.body));
})();

// The bodies whose SINGLE threshold cannot be priced at any ratio. Typed, this
// sentence said "Greece, Belgium, Colombia and the rest" while Belgium's
// thresholds had been found at Ultratop and priced on 10 Sep 2026. Greece left
// the list on 20 Sep 2026, priced at IFPI's June 2013 level and marked ¶
// (`historicBodies` below) — which is when the verb had to start agreeing with
// a one-name list — and Poland, which this sentence used to name separately,
// on 23 Sep 2026, when its złoty were divided by ZPAV's own 2 zł a single.
const unpricedSingleNames = (() => {
  const names = Object.values(CERT_THRESHOLDS)
    .filter((c) => c.single === null)
    .map((c) => countryMeta(c.code).name)
    .sort();
  return names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}` : (names[0] ?? "");
})();
const unpricedSingleVerb =
  Object.values(CERT_THRESHOLDS).filter((c) => c.single === null).length === 1 ? "publishes" : "publish";

const principles = [
  {
    h: "Primary sources, not summaries",
    p: "A number is verified against the body that owns it — the chart's official run, the certifying database, the platform's own screen or, where the platform publishes no figure, a named and dated tracker method. Search-result snippets and news write-ups go stale and often quote the wrong chart (Global 200 vs Global 200 Excl. US, for example), so an official chart body's own card or database always wins over a summary that paraphrases it.",
  },
  {
    h: "Nothing goes up unverified",
    p: "If a claim can't be traced to a primary source, it doesn't appear as fact. Where something is credible but not yet confirmed, it's labelled as such (for example, cars in the collection marked “unconfirmed”) rather than stated flatly.",
  },
  {
    h: "The right metric, precisely",
    p: `Similar-sounding figures are kept distinct — chart entries versus peaks, worldwide charts versus US-inclusive ones, and “No. 1s” counted as the number of times a song reached the top spot, not the number of songs released. Today the site tracks ${chartEntryCount} chart entries, ${numberOnes} worldwide No. 1s and ${totalAwards()} certifications across ${countryCount} countries.`,
  },
  {
    h: "A certification is not a chart entry",
    p: "A certification counts units sold or streamed across a release's whole life; a chart entry counts one week against everything else out that week. A song can clear a certification threshold without ever entering a country's principal chart, so the two are never merged and a certification is never promoted into a placing. Davido's “Blow My Mind” and “Risky” are the clearest case: both appear on the UK's Official Video Streaming Chart, and neither has ever entered the Official Singles Chart. A component chart is not the chart, and reading one as the other is the most common way these tallies inflate.",
  },
  {
    h: "Conflicts resolve to the source of record",
    p: "When two sources disagree, the one that owns the data wins: SNEP for the French chart, Billboard for the Global 200, the RIAA for US certifications. A louder or more recent headline doesn't override the official record.",
  },
];

// The Nigeria block's "check any figure yourself" holds for the register's
// figures only. Since Paul's ruling of 14 Nov 2026, TurnTable's own news
// articles count as the body's announcement for a TCSN tier its register shows
// no row for, or a lower one (`source: "announcement"`), and the Feb 2026
// capture shows each such plaque at a lower tier or not at all. So both layouts
// add this sentence, which sends them to their articles (the Certifications
// rule above dates each one). Read from the data: with no such plaque the block
// reads as it did before.
const isNgArticle = (c: { c: string; source?: string }) => c.c === "NG" && c.source === "announcement";
const ngArticlesSentence =
  allItems.some((r) => r.certs.some(isNgArticle)) || afrobeatsArtists.some((a) => a.releases.some((r) => r.certs.some(isNgArticle)))
    ? " The exceptions are the certifications counted from TurnTable's own news articles, which the capture shows at a lower tier or not at all: check each at its article, dated under Certifications above."
    : "";

// The closing sections, in the design's tightened mobile wording. The desktop
// blocks below carry the fuller version plus their onward links; screen 22
// draws heading and paragraph only.
const closingSections = [
  {
    id: "updated-how-often",
    h: "How often it's updated",
    p: "Fast-moving streaming figures are tracked live and updated as they move. Slower records — certifications, chart peaks, awards — are updated as each milestone is confirmed. Every change worth noting is logged on the updates feed.",
  },
  {
    id: "corrections",
    h: "Spotted something wrong?",
    p: "Accuracy matters more than being first. Send the primary source — an official chart card, a certification database entry, a platform screenshot — via the contact page. Verified corrections are applied quickly and noted on the feed.",
  },
  {
    id: "source-shows-less",
    h: "When a source shows less than it awarded",
    p: `A register can publish fewer certifications than it has issued, and absence from one is not evidence against it. Nigeria is the sharpest case: TurnTable's public certification page serves a hard cap of 500 rows, and currently no Silver certifications at all — for any artist. This site reads that same register's own archived captures alongside the live page, so its Nigerian counts run higher than TurnTable's site shows today. Nothing is inferred: it is the same register, read further back. Open the capture below and search an artist's name to check any figure yourself.${ngArticlesSentence}`,
    href: "https://web.archive.org/web/20260221224010/https://turntablecharts.com/certification",
    linkLabel: "TurnTable's register, Feb 2026 capture",
  },
  {
    id: "independence",
    h: "Independence",
    p: "A fan-made project with no affiliation to Burna Boy or his team, no sponsorship and no advertising. There is no commercial incentive to inflate a number.",
  },
];

// The page's h2s, in the order each layout prints them: the docking indexes
// (Job 4 · J4-7, fix 86; "{n} of {N}" counts this list, fix 81). The five
// shared sections render once, outside both layouts; the rest have a copy per
// layout, the phone's under "m-" ids (LAYOUT_TWINS). tests/ui/dockPages
// counts the rendered h2s against these, so a new h2 without an entry fails.
const SHARED_INDEX = {
  accessibility: { id: "accessibility", label: "Who can read this site" },
  rejected: { id: "rejected", label: "Claims checked and not published" },
  registers: { id: "registers", label: "Who awards a certification, and what it means" },
  units: { id: "certified-units", label: "How /compare counts" },
  dates: { id: "dates", label: "How dates are filed" },
};
const PRINCIPLES_H = "How a figure gets verified";
const SOURCES_H = "Where the numbers come from";
const METHOD_INDEX = [
  { id: "principles", label: PRINCIPLES_H },
  SHARED_INDEX.accessibility,
  SHARED_INDEX.rejected,
  SHARED_INDEX.registers,
  { id: "sources", label: SOURCES_H },
  ...closingSections.map((x) => ({ id: x.id, label: x.h })),
  SHARED_INDEX.units,
  SHARED_INDEX.dates,
];
const PHONE_METHOD_INDEX = [
  { id: LAYOUT_TWINS.principles, label: PRINCIPLES_H },
  { id: LAYOUT_TWINS.sources, label: SOURCES_H },
  ...closingSections.map((x) => ({ id: `m-${x.id}`, label: x.h })),
  SHARED_INDEX.accessibility,
  SHARED_INDEX.rejected,
  SHARED_INDEX.registers,
  SHARED_INDEX.units,
  SHARED_INDEX.dates,
];

const allBodies = Object.keys(CERT_THRESHOLDS).length;
const TIERS = ["silver", "gold", "platinum", "diamond"] as const;
const fmtUnits = (n: number | null | undefined) => (n == null ? "—" : n.toLocaleString("en-GB"));
/** The Latin programme's Platino as a share of a standard RIAA Platinum: 6. */
const latinShare = Math.round(
  ((CERT_PROGRAMS["RIAA Latin"].single.platinum ?? 0) / (CERT_THRESHOLDS.US.single?.platinum ?? 1)) * 100,
);
/** "Dai Dai"'s US plaque, the registers paragraph's example: its name, its
 *  Platino count and its units at the Latin programme's level, read from the
 *  data. Typed until 7 Oct 2026, when the RIAA lifted it from 6× to 19× and the
 *  paragraph would have gone on saying 6× and 360,000. */
const daiDaiLatin = allItems.find((r) => r.title === "Dai Dai")?.certs.find((c) => c.body === "RIAA Latin");
const latinPlatino = CERT_PROGRAMS["RIAA Latin"].single.platinum ?? 0;
const usPlatinum = CERT_THRESHOLDS.US.single?.platinum ?? 0;
const daiDaiLatinX = daiDaiLatin?.platinums ?? daiDaiLatin?.x ?? 1;
const daiDaiLatinUnits = daiDaiLatinX * latinPlatino;
// The bodies print under ONE name each, the one the registers list above and
// the /compare boards use (countryMeta's), not the threshold table's own
// `body` string: this page said "Ultratop Belgium" in one list and "BRMA
// Belgium" in the next, and "Audiogest" under an "AFP" register (debug pass
// 5 Oct 2026, core-08).
const raisedBodies = Object.values(CERT_THRESHOLDS)
  .filter((c) => c.vintage)
  .sort((x, y) => countryMeta(x.code).name.localeCompare(countryMeta(y.code).name));
/** Bodies priced at the last level ever published for them, not a current one — the ¶ mark (Greece, 20 Sep 2026). */
// Two kinds of ¶ (see `historic` in certThresholds.ts): a body with no current
// LEVEL, priced at the last one ever published (Greece, IFPI June 2013), and a
// body whose current level is in złoty with no RATE, divided by the złoty a
// single its own rules last printed (Poland, 2 zł, 23 Sep 2026). The prose
// below says different things about each, so they are derived apart.
const historicBodies = Object.values(CERT_THRESHOLDS)
  .filter((c) => c.historic && !c.plnPerSingle)
  .sort((x, y) => countryMeta(x.code).name.localeCompare(countryMeta(y.code).name));
const historicNames = historicBodies.map((c) => countryMeta(c.code).name);
const plnBodies = Object.values(CERT_THRESHOLDS)
  .filter((c) => c.plnPerSingle)
  .sort((x, y) => countryMeta(x.code).name.localeCompare(countryMeta(y.code).name));
const plnNames = plnBodies.map((c) => countryMeta(c.code).name);
/** Countries with no certifying body, priced at the issuing label's own
 *  published level — Turkey, Sony Music Türkiye's Diamond (7 Oct 2026). Not a
 *  body's threshold, so they are their own clause, and their blank tiers mean
 *  unpublished, not unawarded (`labelLevel` in certThresholds.ts). */
const labelBodies = Object.values(CERT_THRESHOLDS)
  .filter((c) => c.labelLevel)
  .sort((x, y) => countryMeta(x.code).name.localeCompare(countryMeta(y.code).name));
const labelNames = labelBodies.map((c) => countryMeta(c.code).name);
/** Every ¶ body, for the record list and the table's marks. */
const paragraphBodies = [...historicBodies, ...plnBodies].sort((x, y) =>
  countryMeta(x.code).name.localeCompare(countryMeta(y.code).name),
);
const joinNames = (xs: string[]) => (xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);
const thresholdRows = Object.values(CERT_THRESHOLDS)
  .slice()
  .sort((x, y) => countryMeta(x.code).name.localeCompare(countryMeta(y.code).name));
/** The one reason a body prices neither format, when both formats give the
 *  same one (Colombia): the table prints it once, across both, rather than
 *  twice side by side (live debug 15 Oct 2026, Paul "yes"). */
const sharedExclusion = (r: (typeof thresholdRows)[number]) =>
  !r.single && !r.album && r.singleExcluded && r.singleExcluded === r.albumExcluded ? r.singleExcluded : null;
const movedBodies = Object.values(CERT_THRESHOLDS).filter((c) => c.floor).length;
const pricedSingles = Object.values(CERT_THRESHOLDS).filter((c) => c.single !== null).length;
const streamBodies = Object.values(CERT_THRESHOLDS).filter((c) => c.singleRaw);
const assumedBodies = streamBodies.filter((c) => c.assumed);
const assumedNames = assumedBodies.map((c) => countryMeta(c.code).name).sort((x, y) => x.localeCompare(y));

export default function MethodologyPage() {
  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Methodology & Sources",
    description:
      "How every figure on Burna Boy Stats is sourced, verified and kept current.",
    url: `${CANONICAL_ORIGIN}/methodology`,
    dateModified: asDateTime(lastReviewed),
    inLanguage: "en",
    isPartOf: { "@type": "WebSite", name: SITE_NAME, url: CANONICAL_ORIGIN },
    about: BURNA_BOY_REF,
    publisher: { "@type": "Organization", name: SITE_NAME, url: CANONICAL_ORIGIN },
  };

  return (
    <main id="content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />

      {/* Mobile is screen 22 — three stacked blocks of prose, not a row list.
          It used to be five rows with a value column, which is the one shape
          this content cannot take. No badge and no stat strip: the design gives
          neither, because nothing on this screen is a figure. */}
      <MobileMethodology
        lede="Every number here is meant to be trusted — so here is exactly where the figures come from, how they're checked, and how often they're refreshed."
        reviewedOn={lastReviewed}
        principles={principles}
        sources={sources}
        sections={closingSections}
        index={PHONE_METHOD_INDEX}
        spacer={false}
      />

      <div className={styles.desktopOnly}>
        <BreadcrumbBar path="/methodology" />

        {/* ── Hero ───────────────────────────────────────────── */}
        <section className={`${styles.wrap} ${styles.heroPad}`}>
          <div className={styles.kicker}>The standard every figure is held to</div>
          <h1 className={styles.h1}>
            Methodology &amp; <span className="inkText">Sources</span>
          </h1>
          <p className={styles.lede}>
            Every number here is meant to be trusted — so here is exactly where the figures
            come from, how they&apos;re checked, and how often they&apos;re refreshed.
          </p>
          <p className={styles.intro}>
            Burna Boy Stats is an independent, unofficial site that tracks Burna Boy&apos;s
            certifications, charts, streaming and career records. It runs on curated data,
            and the value of that data is only as good as its sourcing.
          </p>
          <Provenance size="reviewed" day={lastReviewed} className={styles.reviewedSlot} />
        </section>
      </div>

      {/* The docking index (J4-6/J4-7, fix 86): the page's h2s. A direct
          child of <main>, as the shared sections are outside this layout's
          tree: inside a .desktopOnly it would let go where that one ends. It
          hides itself on a phone, where the dock below the hero is the index. */}
      <IndexBar kicker="Methodology" items={METHOD_INDEX} />

      <div className={styles.desktopOnly}>
        {/* ── What the standard covers ───────────────────────── */}
        <section className={`${styles.wrap} ${styles.countsPad}`}>
          <div className={styles.counts}>
            {counts.map((c) => (
              <div key={c.label} className={styles.count}>
                <div className={styles.countValue}>{c.value}</div>
                <div className={styles.countLabel}>{c.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ── The rules ──────────────────────────────────────────
            Counted, not typed: the eyebrow said "Four rules" over five
            (5 Oct 2026, core-03). */}
        <section className={`${styles.wrap} ${styles.sectionPad}`} aria-labelledby="principles">
          <div className={styles.eyebrow}>{numberWord(principles.length)} rules</div>
          <h2 id="principles" className={styles.h2}>{PRINCIPLES_H}</h2>
          <div className={styles.principleGrid}>
            {principles.map((pr, i) => (
              <div key={pr.h} className={styles.principle}>
                <div className={styles.principleHead}>
                  <span className={styles.principleNum}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className={styles.principleH}>{pr.h}</h3>
                </div>
                <p className={styles.principleP}>{pr.p}</p>
              </div>
            ))}
          </div>
        </section>

      </div>

        {/* Shared, not desktop-only (Paul, 6 Oct 2026, core-11): the
            accessibility statement, the claims checked and not published and
            the registers render ONCE, outside both layout trees — like "How
            /compare counts" below — so a phone reads them too and their anchors
            resolve on either layout. They were added on 21 Aug (#135/#137),
            after the phone design, inside the desktop tree. The desktop tree is
            split around them, so a desktop reads them where it always did.
            From 1240 they are the reading column, and the primary sources sit
            in a 340px column to their right (J0-10's frame, design review
            8 Oct 2026; fix 86: the index is the IndexBar, so this column holds
            the sources only). Source order is unchanged, so below 1240 the
            sources still follow the registers, full width. */}
        <div className={styles.split}>
        <div className={styles.splitMain}>
        {/* An accessibility statement, on the methodology page rather than its own
            route: it belongs beside the other statements about how this site is
            built, and a route nobody links reads as compliance theatre. Written
            as what is true today including what is not done, because a statement
            that only claims successes is worth nothing to the person relying on
            it. */}
        <section className={styles.shared} aria-labelledby="accessibility">
          <div className={styles.eyebrow}>Accessibility</div>
          <h2 id="accessibility" className={styles.h2}>Who can read this site</h2>
          <p className={styles.p}>
            The target is WCAG 2.1 AA. In practice that means every page works from the
            keyboard alone with a visible focus ring, the interactive parts — search, the
            filters, the tour map — are operable without a mouse, text meets AA contrast
            in both the dark and the light theme, images that carry meaning have alt text while
            decorative ones are hidden from screen readers, motion respects
            <code> prefers-reduced-motion</code>, and controls meet the 44px touch
            target — some of them through an extended hit area rather than a larger
            visible box, which is why a few look smaller than they are.
          </p>
          <p className={styles.p}>
            Known gaps, because a statement listing only successes is no use to the person
            relying on it: the world map on the tours page is a visual first and its
            country shapes cannot be reached by keyboard — the same journeys are listed as
            text on the same page, and on a phone the list is what renders. Some data
            tables scroll horizontally on narrow screens. If something here does not work
            for you, the{" "}
            <Link href="/contact" className={styles.link}>contact page</Link> reaches me
            directly and it is worth reporting — it will get fixed.
          </p>
        </section>

        {/* What was checked and NOT published. This lived in comments at the top
            of awards.ts where no reader could see it, and it is the strongest
            evidence of rigour the site has: anyone can publish a big number,
            publishing the ones you refused is the part that is hard to fake.
            It also answers the question an inflated tally raises every few
            months — "why is your count lower" — with a list instead of an
            assertion. */}
        <section className={styles.shared} aria-labelledby="rejected">
          <div className={styles.eyebrow}>What did not make it</div>
          <h2 id="rejected" className={styles.h2}>Claims checked and not published</h2>
          <p className={styles.p}>
            Bigger totals for this artist circulate every few months. Each one has been
            walked body by body against the awarding organisation&apos;s own records, and
            what could not be traced is not here. The checks cut both ways —{" "}
            {numberWord(correctionsMade.length).toLowerCase()} of them changed figures on this site.
          </p>

          <h3 className={`${styles.blockH} ${styles.rejectH}`}>No primary source names him</h3>
          <dl className={styles.rejectList}>
            {unsourcedBodies.map((r) => (
              <div key={r.claim} className={styles.rejectRow}>
                <dt className={styles.rejectClaim}>{r.claim}</dt>
                <dd className={styles.rejectReason}>{r.reason}</dd>
              </div>
            ))}
          </dl>

          <h3 className={`${styles.blockH} ${styles.rejectH}`}>Counts that circulate higher than mine</h3>
          <dl className={styles.rejectList}>
            {disputedCounts.map((r) => (
              <div key={r.claim} className={styles.rejectRow}>
                <dt className={styles.rejectClaim}>{r.claim}</dt>
                <dd className={styles.rejectReason}>{r.reason}</dd>
              </div>
            ))}
          </dl>

          <h3 className={`${styles.blockH} ${styles.rejectH}`}>Checks that changed my own figures</h3>
          <dl className={styles.rejectList}>
            {correctionsMade.map((r) => (
              <div key={r.claim} className={styles.rejectRow}>
                <dt className={styles.rejectClaim}>{r.claim}</dt>
                <dd className={styles.rejectReason}>{r.reason}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* The registers themselves, and the one thing a plaque count hides.
            The site names these bodies on nearly every figure and linked none
            of them, which is an odd gap on a page whose claim is that each
            number is traced to whoever awarded it. Only bodies whose page has
            been opened and confirmed are listed — a dead link to a primary
            source is worse than no link. */}
        <section className={styles.shared} aria-labelledby="registers">
          <div className={styles.eyebrow}>The registers</div>
          <h2 id="registers" className={styles.h2}>Who awards a certification, and what it means</h2>
          <p className={styles.p}>
            A certification is awarded by one country&apos;s industry body against that
            body&apos;s own threshold, and the thresholds are not the same. A tier is a
            statement about one market, not a common unit — so the totals on this
            site count <strong>certifications</strong>, and a certification count is never a sales
            figure. The clearest example is on this site already: &ldquo;Dai Dai&rdquo; holds
            {" "}{daiDaiLatin ? awardLabel(daiDaiLatin) : "a Platino"} from the RIAA&apos;s <em>Latin</em> programme — Premios de Oro y
            Platino, which certifies a Platino at {fmtUnits(latinPlatino)} units
            {daiDaiLatinX > 1 ? `, so its ${daiDaiLatinX}× is ${fmtUnits(daiDaiLatinUnits)}` : ""}; a standard
            RIAA Platinum is {fmtUnits(usPlatinum)}, more than sixteen times a Platino. Every certification here is
            printed under the name its own programme gives it, and counted on its own line,
            for exactly that reason. Never add tiers across programmes and read the result
            as scale.
          </p>
          <ul className={styles.registerList}>
            {certBodies.map((b) => (
              <li key={b.body} className={styles.registerRow}>
                <span className={styles.registerFlag} aria-hidden="true">{b.flags}</span>
                {b.url ? (
                  <a href={b.url} target="_blank" rel="noopener noreferrer" className={styles.registerLink}>
                    {b.body}
                  </a>
                ) : (
                  <span className={styles.registerLink}>{b.body} <span className={styles.registerWhere}>(publishes no publicly readable register)</span></span>
                )}
                <span className={styles.registerWhere}>{b.where}</span>
              </li>
            ))}
          </ul>
        </section>
        </div>

      <div className={`${styles.desktopOnly} ${styles.splitSide}`}>
        {/* ── Primary sources ────────────────────────────────── */}
        <section className={`${styles.wrap} ${styles.sectionPad}`} aria-labelledby="sources">
          <div className={styles.eyebrow}>Primary sources</div>
          <h2 id="sources" className={styles.h2}>{SOURCES_H}</h2>
          <dl className={styles.sourceList}>
            {sources.map((s) => (
              <div key={s.area} className={styles.sourceRow}>
                {/* One <dt> holding both lines: a <div> between the row and its
                    <dt> is not a definition-list group, so the five terms were
                    orphaned from their descriptions in the accessibility tree. */}
                <dt>
                  <span className={styles.sourceArea}>{s.area}</span>
                  <span className={styles.sourceTag}>{s.tag}</span>
                </dt>
                <dd className={styles.sourceDetail}>{s.detail}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
        </div>

      <div className={styles.desktopOnly}>
        {/* ── Closing blocks ─────────────────────────────────── */}
        <section className={`${styles.wrap} ${styles.sectionPad}`}>
          <div className={styles.blocks}>
            <div className={styles.block}>
              <h2 id="updated-how-often" className={styles.blockH}>How often it&apos;s updated</h2>
              <p className={styles.blockP}>
                Fast-moving streaming figures — Spotify monthly listeners, song streams and
                video views — are tracked live and updated as they move; follower counts and
                his channel&apos;s all-time YouTube total are read by hand every few weeks. Slower records
                such as certifications, chart peaks and awards are updated as each new
                milestone is confirmed. Every change worth noting is logged on the Latest
                Updates feed, so you can always see what changed and when.
              </p>
              <div className={styles.blockLinks}>
                <Link href="/updates" className={styles.blockLink}>Latest updates ↗</Link>
                <a href="/rss.xml" className={styles.blockLink}>RSS feed ↗</a>
              </div>
            </div>

            <div className={styles.block}>
              <h2 id="corrections" className={styles.blockH}>Spotted something wrong?</h2>
              <p className={styles.blockP}>
                Accuracy matters more than being first. If a figure looks off — or a new
                milestone has been reached — send the primary source (an official chart
                card, a certification database entry, a platform screenshot) via the contact
                page. Verified corrections are applied quickly and noted on the updates
                feed.
              </p>
              <div className={styles.blockLinks}>
                <Link href="/contact" className={styles.blockLink}>Contact ↗</Link>
                <Link href="/faq" className={styles.blockLink}>FAQ ↗</Link>
              </div>
            </div>

            {/* Wide blocks go LAST. This is a 2-column grid painting its own
                background behind 1px gaps, so a full-width block placed mid-flow
                leaves the cell beside the preceding half-width block empty — and
                an empty cell here renders as a grey slab, not as space. Putting
                this one second orphaned two of them.
                NOTE: these desktop blocks are hardcoded, while MobileMethodology
                renders the `closingSections` array — the same three sections
                already carry different wording in the two layouts. Anything
                added here must be added there too, or one layout silently ships
                without it. */}
            <div className={`${styles.block} ${styles.blockWide}`}>
              <h2 id="source-shows-less" className={styles.blockH}>When a source shows less than it awarded</h2>
              <p className={styles.blockP}>
                A register can publish fewer certifications than it has issued, and absence from one
                is not evidence against it. Nigeria is the sharpest case: TurnTable&apos;s
                public certification page serves a hard cap of 500 rows, and currently no
                Silver certifications at all — for any artist. This site reads that same
                register&apos;s own archived captures alongside the live page, so its
                Nigerian counts run higher than TurnTable&apos;s site shows today. Nothing is
                inferred: it is the same register, read further back. Open the capture and
                search an artist&apos;s name to check any figure here yourself.{ngArticlesSentence}
              </p>
              <div className={styles.blockLinks}>
                <a
                  href="https://web.archive.org/web/20260221224010/https://turntablecharts.com/certification"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.blockLink}
                >
                  TurnTable&apos;s register, Feb 2026 capture ↗
                </a>
                <a href="https://turntablecharts.com/certification" target="_blank" rel="noopener noreferrer" className={styles.blockLink}>
                  The live page, for comparison ↗
                </a>
              </div>
            </div>

            <div className={`${styles.block} ${styles.blockWide}`}>
              <h2 id="independence" className={styles.blockH}>Independence</h2>
              <p className={styles.blockP}>
                This is a fan-made project with no affiliation to Burna Boy or
                his team, no sponsorship and no advertising. There&apos;s no commercial
                incentive to inflate a number — the only goal is to be the most accurate
                Burna Boy stats resource on the web.
              </p>
              <div className={styles.blockLinks}>
                <Link href="/about" className={styles.blockLink}>About this project ↗</Link>
              </div>
            </div>
          </div>
        </section>

        {/* ── Onward ─────────────────────────────────────────── */}
        <section className={`${styles.wrap} ${styles.pills}`}>
          <Link href="/records" className="btn btnSecondary">← Career records</Link>
          <Link href="/analysis" className="btn btnPrimary">What the numbers say ↗</Link>
          <Link href="/api" className="btn btnSecondary">Open data API ↗</Link>
        </section>
      </div>

        {/* ONE copy, outside both layout wrappers, so its anchors resolve on a
            phone and on a desktop alike. Each layout hides the other's tree, and
            a fragment that lands on a display:none element scrolls nowhere —
            "How this is counted ↗" on /compare used to reach nothing on a
            phone, because this section lived in the desktop tree only. */}
        <section className={styles.shared} aria-labelledby="certified-units">
          <div className={styles.eyebrow}>Certified units</div>
          <h2 id="certified-units" className={styles.h2}>How /compare counts</h2>
          <p className={styles.p}>
            <Link href="/compare">The compare page</Link> does the one thing the section
            above says a certification count cannot: it puts two catalogues on a single scale.
            It can only do that by pricing every certification at <em>its own body&apos;s
            published threshold</em> and being explicit about what that buys, so six
            rules govern it.
          </p>
          <p className={styles.p}>
            <strong>Every figure is a floor.</strong> A Platinum single in the UK means
            at least 600,000 units; it could be 1,190,000 and nobody would know until it
            reached 2×. So the page says &ldquo;at least&rdquo;, and never says
            &ldquo;sold&rdquo;. It is a floor for both sides under identical rules, which
            is what keeps the comparison honest rather than precise.
          </p>
          <p className={styles.p}>
            <strong>Today&apos;s threshold, at every body.</strong> {movedBodies} of the{" "}
            {allBodies} bodies changed their levels inside the window these certifications span,
            and most raised them. Every certification is priced at the level the body publishes
            today — the figure a reader can check against the body&apos;s own page —
            {/* Greece is the exception to TODAY'S LEVEL; Poland's level is today's
                and only its rate is historic, so it is described after, not counted
                here (review, 23 Sep 2026). */}
            {historicBodies.length > 0
              ? ` with ${historicBodies.length === 1 ? "one exception" : `${numberWord(historicBodies.length).toLowerCase()} exceptions`} marked ¶, below, `
              : " "}
            and wherever that body raised its levels, the page marks the figure with a
            &ldquo;‡&rdquo; and says so: a certification awarded before the rise may have cleared
            a lower bar than today&apos;s figure implies. A South African Platinum single
            is priced at RiSA&apos;s current 40,000 units; one earned in 2022 needed
            20,000.
            {historicBodies.length > 0 && (
              <>
                {" "}{historicBodies.length === 1 ? "One body" : `${historicBodies.length} bodies`} —{" "}
                {joinNames(historicBodies.map((c) => countryMeta(c.code).body))} — {historicBodies.length === 1 ? "publishes" : "publish"} no
                current level at all. Its certifications are priced at the last level ever published
                for it: IFPI&apos;s own International Certification Award levels list, updated
                June 2013 (singles Gold 3,000 / Platinum 6,000; international-repertoire albums
                the same), and every such line carries a &ldquo;¶&rdquo; that says so, because
                the body now certifies from its streaming Digital Singles chart and states no
                ratio — a certification awarded today may sit on a different bar.
              </>
            )}
            {plnBodies.length > 0 && (
              <>
                {" "}{joinNames(plnNames)}&apos;s singles are priced at the level{" "}
                {plnBodies.length === 1 ? "its body prints" : "their bodies print"} today, in złoty of revenue, divided
                by {plnBodies[0].plnPerSingle} zł a single — the rate {plnBodies.length === 1 ? "its" : "their"} own single
                tables used until the end of 2024 — and those lines carry a &ldquo;¶&rdquo; too, for the
                rate rather than the level.
              </>
            )}
            {" "}The alternative — pricing at the lowest level each body has applied
            since 2015 — was established for every body and is kept in the data, but it
            would understate every certification earned after a rise by as much as it protects
            the earlier ones, and it prices against numbers no body publishes any more.
            One refinement holds either way: for a body that keys thresholds to release
            date, the band a record actually fell in is the one that applies.
          </p>
          <p className={styles.p}>
            <strong>One plaque per release per country, at its current tier.</strong>{" "}
            Gold → Platinum → 2× Platinum is the same sales recertified, not three
            sales. A release&apos;s own upgrades are never added together.
          </p>
          <p className={styles.p}>
            <strong>In the US, 10× Platinum is Diamond.</strong>{" "}
            So a US award of 10× Platinum or more is printed as Diamond with the RIAA&apos;s
            own count in brackets — Diamond (11× Platinum) — and priced at that count, not
            at a single Diamond.
          </p>
          <p className={styles.p}>
            <strong>Units are not a common currency, so some certifications cannot be
            priced.</strong> Of the {allBodies} bodies whose certifications appear here,{" "}
            {pricedSingles} can price a single: {pricedSingles - streamBodies.length - historicBodies.length - plnBodies.length - labelBodies.length}{" "}
            publish the threshold in sales-equivalent units,{" "}
            {historicBodies.length > 0 && (
              <>{historicBodies.length === 1 ? "one is" : `${historicBodies.length} are`} priced at a historic level (¶), </>
            )}
            {plnBodies.length > 0 && (
              <>{plnBodies.length === 1 ? "one publishes" : `${plnBodies.length} publish`} it in złoty (¶), </>
            )}
            {labelBodies.length > 0 && (
              <>
                {labelBodies.length === 1 ? "one is a label's own figure" : `${labelBodies.length} are labels' own figures`} (
                {joinNames(labelNames)}, where no body certifies),{" "}
              </>
            )}
            and {streamBodies.length} publish it in streams.{" "}
            {streamBodies.length - assumedBodies.length} of those
            publish their own download-equivalence, which is what this site converts with
            — France at 150 streams to a download, Denmark, Finland and Norway at 100, the
            Netherlands at 215, Czechia at 222, Slovakia at 217. {numberWord(assumedBodies.length)}{" "}
            — {joinNames(assumedNames)} — publish their levels in streams and no ratio at all;
            their certifications are converted at 100 streams to a unit, the ratio Denmark and
            Norway publish for the same measure, and every such line carries a
            &ldquo;§&rdquo; that says so. It is the one place the page applies a ratio a
            body did not set, and it is there because a certification that cannot be summed is
            one that goes unseen. Sweden counts capped streams, so its figure is a
            floor twice over.
            {historicNames.length > 0 && (
              <>
                {" "}It is no longer the only departure from a body&apos;s own published
                figure: {joinNames(historicNames)} {historicNames.length === 1 ? "is" : "are"} priced at
                IFPI&apos;s June 2013 level — the last one ever published for{" "}
                {historicNames.length === 1 ? "it" : "them"} — and marked &ldquo;¶&rdquo;.
              </>
            )}
            {plnBodies.length > 0 && (
              <>
                {" "}{joinNames(plnNames)} {plnBodies.length === 1 ? "sets its" : "set their"} single levels in złoty of
                revenue — Gold is {fmtUnits(plnBodies[0].singleRawPln?.gold ?? null)} zł — and{" "}
                {plnBodies.length === 1 ? "its" : "their"} current rules state no rate, so they are divided by{" "}
                {plnBodies[0].plnPerSingle} zł a single, the rate {plnBodies.length === 1 ? "its" : "their"} own single
                tables used from 2017 to the end of 2024: a Gold single is{" "}
                {fmtUnits(plnBodies[0].single?.gold ?? null)} units, and those lines carry a &ldquo;¶&rdquo; too.
              </>
            )}
            {" "}What remains cannot be converted at any ratio: {unpricedSingleNames}{" "}
            {unpricedSingleVerb} no threshold. Those certifications are{" "}
            <strong>listed and never summed</strong> — and never folded out of sight —
            because scoring them zero in silence would penalise whoever holds more of
            them.
          </p>
          <p className={styles.p}>
            <strong>Nigeria is separated by default.</strong> TCSN&apos;s register is
            request-based — absence from it proves nothing about a record, only that
            nobody applied — so a gap between two artists there can measure paperwork
            rather than sales. It is counted on its own line, never deleted, and folded
            in automatically when both artists hold most of their certifications there or when
            one of them holds none anywhere else. Whenever that happens the page says
            so, in a sentence, on screen.
          </p>

          <h3 id="threshold-history" className={styles.h3}>Which bodies raised their thresholds, and when</h3>
          <p className={styles.p}>
            Wherever a figure on the compare page carries a &ldquo;‡&rdquo;, the body behind it
            raised its levels since 2015. This is the record, body by body; the lower
            levels each body applied are kept in the data.
          </p>
          <ul className={styles.historyList}>
            {raisedBodies.map((c) => (
              <li key={c.code}>
                <strong>{countryMeta(c.code).flag} {countryMeta(c.code).body}</strong> — {c.vintage}
              </li>
            ))}
          </ul>
          {paragraphBodies.length > 0 && (
            <>
              <p className={styles.p}>
                Wherever a figure carries a &ldquo;¶&rdquo;, it rests on something the body
                published once and no longer prints — the level itself, or the rate its
                level is converted at. The record:
              </p>
              <ul className={styles.historyList}>
                {paragraphBodies.map((c) => (
                  <li key={c.code}>
                    <strong>{countryMeta(c.code).flag} {countryMeta(c.code).body}</strong> — {c.historic}
                  </li>
                ))}
              </ul>
            </>
          )}

          <h3 id="thresholds" className={styles.h3}>Every threshold the compare page uses</h3>
          <p className={styles.p}>
            Today&apos;s published level at each of the {allBodies} bodies, in units. A dash
            means the body does not award that tier; a row that says <em>listed</em> is a
            body whose certifications appear on the page but are never priced, for the reason
            given.
            {historicBodies.length > 0 && (
              <>
                {" "}{historicBodies.length === 1 ? "A row" : "Rows"} marked &ldquo;¶&rdquo; for{" "}
                {joinNames(historicNames)} {historicBodies.length === 1 ? "is" : "are"} not today&apos;s level but the
                last level the body ever published (IFPI, June 2013), because the body publishes none now.
              </>
            )}
            {plnBodies.length > 0 && (
              <>
                {" "}{joinNames(plnNames)}&apos;s single figures are today&apos;s złoty levels divided by{" "}
                {plnBodies[0].plnPerSingle} zł a single — the rate {plnBodies.length === 1 ? "its" : "their"} own single tables used until the end of
                2024 and no longer state — and each carries a &ldquo;¶&rdquo;.
              </>
            )}
            {labelBodies.length > 0 && <>{" "}{labelBodies.map((c) => c.labelLevel).join(" ")}</>}
          </p>
          {/* Focusable, so a keyboard can scroll the table on a phone. There it
              is ~750px in a 354px box: the body column is pinned, each figure
              column names its own tier, and the right edge fades while figures
              remain. Shipped, the first view was body names and the cut-off
              heading "SINGLE · SILVER / GOL", and a scrolled view showed figures
              with no body beside them (debug pass 5 Oct 2026, V-core-05). */}
          <ScrollRail className={styles.tableScroll} role="region" label="Threshold table" pinnedStart>
            <table className={styles.thresholdTable}>
              <thead>
                <tr>
                  <th scope="col">Body</th>
                  {(["Single", "Album"] as const).map((f) => (
                    <th key={f} scope="col" colSpan={4}>
                      <span className={styles.format}>{f}</span>
                      <span className={styles.tierList}> · Silver / Gold / Platinum / Diamond</span>
                    </th>
                  ))}
                </tr>
                {/* Phones only (the desktop heading lists the tiers inline). */}
                <tr className={styles.tierRow}>
                  <td />
                  {(["single", "album"] as const).flatMap((f) =>
                    TIERS.map((t) => (
                      <th key={`${f}-${t}`} scope="col">
                        {t[0].toUpperCase() + t.slice(1)}
                      </th>
                    )),
                  )}
                </tr>
              </thead>
              <tbody>
                {thresholdRows.map((r) => {
                  const shared = sharedExclusion(r);
                  return (
                    <tr key={r.code}>
                      <th scope="row">
                        <span aria-hidden="true">{countryMeta(r.code).flag}</span> {countryMeta(r.code).body}
                        {/* A ¶ that covers one format sits on that format's figures, not
                            on the body: Poland's album levels are today's units. */}
                        {r.historic && !r.historicFormat && <span title={r.historic} aria-label="historic level">&nbsp;¶</span>}
                        <span className={styles.thresholdCountry}>{countryMeta(r.code).name}</span>
                      </th>
                      {shared ? (
                        <td colSpan={8} className={styles.thresholdListed}>
                          <span className={styles.listedNote}>Listed, not priced — {shared}</span>
                        </td>
                      ) : (
                        <>
                          {r.single ? (
                            TIERS.map((t) => (
                              <td key={t}>
                                {fmtUnits(r.single![t])}
                                {r.historicFormat === "single" && r.single![t] != null && (
                                  <span title={r.historic} aria-label="converted at a historic rate"> ¶</span>
                                )}
                              </td>
                            ))
                          ) : (
                            <td colSpan={4} className={styles.thresholdListed}>
                              <span className={styles.listedNote}>listed — {r.singleExcluded ?? "not priced"}</span>
                            </td>
                          )}
                          {r.album ? (
                            TIERS.map((t) => (
                              <td key={t}>
                                {fmtUnits(r.album![t])}
                                {r.historicFormat === "album" && r.album![t] != null && (
                                  <span title={r.historic} aria-label="converted at a historic rate"> ¶</span>
                                )}
                              </td>
                            ))
                          ) : (
                            <td colSpan={4} className={styles.thresholdListed}>
                              <span className={styles.listedNote}>listed — {r.albumExcluded ?? "not priced"}</span>
                            </td>
                          )}
                        </>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </ScrollRail>
          <p className={styles.p}>
            {/* 30,000 / 500,000 is 6% — 1/16.7, not "a sixteenth" (5 Oct 2026, core-15). */}
            The RIAA&apos;s Latin programme certifies at {latinShare}% of the standard scale —
            Oro {fmtUnits(CERT_PROGRAMS["RIAA Latin"].single.gold)}, Platino{" "}
            {fmtUnits(CERT_PROGRAMS["RIAA Latin"].single.platinum)}, Diamante{" "}
            {fmtUnits(CERT_PROGRAMS["RIAA Latin"].single.diamond)} — and the three Latin
            certifications on the board are priced on it and marked.
          </p>
        </section>

        {/* On This Day's "How dates are filed" links land here, on both
            layouts (shared, like the section above). They pointed at the page
            top, and nothing on it said how a date is filed (5 Oct 2026, otd-03). */}
        <section className={styles.shared} aria-labelledby="dates">
          <div className={styles.eyebrow}>On this day</div>
          <h2 id="dates" className={styles.h2}>How dates are filed</h2>
          <p className={styles.p}>
            <Link href="/on-this-day">The calendar</Link> holds only records that carry
            their own day, each filed on the date its own source prints: a certification
            on the date its body&apos;s register gives it, a chart peak on the issue
            that first carried it, a show on the night itself. A record known only by its
            year stays off the calendar until its day is read.
          </p>
        </section>

      <div className={styles.desktopOnly}>
        <KeepExploring current="/methodology" />
      </div>
      {/* The phone screen's own action bar is fixed; this keeps the shared
          section's last line above it (the screen's spacer moved here). */}
      <div className={styles.mobileFoot} aria-hidden="true" />
      {/* /methodology#principles or #sources on a phone lands on the phone's
          copy (core-11). */}
      <AnchorTwins pairs={LAYOUT_TWINS} />
    </main>
  );
}
