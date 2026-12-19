import Link from "../components/SiteLink";
import styles from "./afrobeats.module.css";
import Provenance from "../components/Provenance";
import BreadcrumbBar from "../components/BreadcrumbBar";
import KeepExploring from "../components/KeepExploring";
import MobileMenuButton from "../components/MobileMenuButton";
import BackLink from "../components/BackLink";
import MobileAfrobeatsHub from "../components/MobileAfrobeatsHub";
import HubScatter, { type ScatterDot } from "../components/HubScatter";
import HubBoardView from "../components/HubBoardView";
import HubLists from "../components/HubLists";
import { hubRows, certRankOf, hubLists } from "../lib/hubRows";
import { rankLabel } from "../lib/hubTable";
import { pageMetadata, CANONICAL_ORIGIN } from "../lib/seo";
import { spotifyBgVars } from "../lib/spotifyImage";
import { LIVE_BOARDS } from "../data/liveBoards";
import {
  sweptArtists,
  pendingArtists,
  certCount,
  countryCount,
  topAward,
  plaqueLabel,
  chartEntries,
  BURNA,
  AFROBEATS_LAST_FULL_SWEEP,
} from "../data/afrobeats";
import { provenanceTileSentence } from "../lib/offRegister";
import { BURNA_REGISTERS_VERIFIED_LONG, nb, rereadClause } from "../lib/boardCadence";
import { totalAwards, countryCount as burnaCountries } from "../data/certifications";
import { chartEntryCount as burnaChartEntries } from "../data/charts";
import { livePlacementCount as burnaLivePlacements } from "../data/liveCharts";

// Names, and the count in the eyebrow, come from the data: adding an artist to
// the board must not leave the copy describing the old one.
const boardNames = [BURNA.name, ...[...sweptArtists].sort((a, b) => certCount(b) - certCount(a)).map((a) => a.name)];
// Ten names no longer fit a meta description, so the biggest five lead and the
// rest are counted. Still derived: adding an artist moves the number.
const nameList = `${boardNames.slice(0, 5).join(", ")} and ${boardNames.length - 5} more`;

export const metadata = pageMetadata({
  title: "Most Certified Afrobeats Artists — The Afrobeats Board",
  description:
    `${nameList}, counted by one rule — every plaque read from the body or label that issued it, never a fan tally.`,
  path: "/afrobeats",
  shareTitle: "The Afrobeats Board",
  shareDescription: "The genre's biggest names, counted by one rule.",
});

// Ordered by verified plaque count — the board's whole point is comparability,
// so the order has to be the number, not an opinion.
const ranked = [...sweptArtists].sort((a, b) => certCount(b) - certCount(a));

// The day every register behind the board was last re-read — the last FULL
// sweep (AFROBEATS_LAST_FULL_SWEEP), the date the artist pages print beside
// "re-read at every register". This read a range, "6 September – 4 October
// 2026", built from the artists' verifiedOn dates, which are the days a read
// last CHANGED a plaque: seventeen artists came back unchanged from the 2 Oct
// sweep and kept older dates, and a partial read moved two later. "Last on <a
// four-week range>" said neither (debug pass, 5 Oct 2026).
const fullSweepLong = new Date(`${AFROBEATS_LAST_FULL_SWEEP}T12:00:00Z`).toLocaleDateString("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

// Every dot is a computed pair. Burna leads the list so he paints last-but-one
// under nobody; the plot itself does not care about order.
// The live rail's own caption, one sentence, shared by both layouts.
const liveCadenceNote =
  "Live placements across Spotify, Apple Music, iTunes, Deezer, Shazam and YouTube country charts — platform charts, not official ones.";

const scatterDots: ScatterDot[] = [
  { slug: "burna-boy", name: BURNA.name, countries: burnaCountries, plaques: totalAwards(), anchor: true },
  ...sweptArtists.map((a) => ({
    slug: a.slug,
    name: a.name,
    countries: countryCount(a),
    plaques: certCount(a),
    anchor: false,
  })),
];

// Both rails carry Burna Boy alongside the board. The page's question is where
// he stands among them, and a rail he is absent from cannot answer it. He is
// sorted on his own figure like everyone else rather than pinned to the front —
// he leads both today, and if that ever changes the rail should say so. His
// chips link to his own pages, which is why the rows are built rather than
// mapped straight off the board arrays.
interface Rail { key: string; name: string; href: string; value: number; isBurna: boolean }

const chartPeakRail: Rail[] = [
  { key: "burna-boy", name: "Burna Boy", href: "/records/charts", value: burnaChartEntries, isBurna: true },
  ...sweptArtists.map((a) => ({
    key: a.slug,
    name: a.name,
    href: `/afrobeats/${a.slug}/charts`,
    value: chartEntries(a),
    isBurna: false,
  })),
].sort((x, y) => y.value - x.value);

const liveRail: Rail[] = [
  { key: "burna-boy", name: "Burna Boy", href: "/live-charts", value: burnaLivePlacements, isBurna: true },
  ...LIVE_BOARDS.map((b) => ({
    key: b.slug,
    name: [...sweptArtists, ...pendingArtists].find((a) => a.slug === b.slug)?.name ?? b.slug,
    href: `/afrobeats/${b.slug}/live`,
    value: b.placements,
    isBurna: false,
  })),
].sort((x, y) => y.value - x.value);

// plaqueLabel, not a local template: it carries the award-programme marker
// ("· Latin"), so a tile never shows a Latin plaque as plain Platinum.
const badge = (a: (typeof sweptArtists)[number]) => {
  const t = topAward(a);
  return t ? plaqueLabel(t) : null;
};

// The cards' rank on each tile: competition ranking on certifications, Burna
// Boy included, "=n" on a shared rank (J5-4, fix 117) — the table's own ranks.
const tileRank = (slug: string) => {
  const r = certRankOf(slug);
  return r ? rankLabel(r) : null;
};
const lists = hubLists();

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "The Afrobeats Board",
  url: `${CANONICAL_ORIGIN}/afrobeats`,
  description:
    "Certification and chart records for Afrobeats' biggest artists, each read in the issuing body's own register or, where it holds no row or only a lower tier, the body's own announcement or the label's own award.",
  // An ItemList, not hasPart: hasPart takes CreativeWork parts of this page,
  // while what the board actually publishes is a ranked list of artists.
  //
  // Burna Boy first, as the visible board opens with him — his row links to
  // /certifications, as his tile does. The list held the 19 board artists only
  // and opened on Wizkid until 5 Oct 2026, while the meta description named
  // 20 (debug pass, seo-10). His count leads every board count, so the order
  // stays descending (tests/debug1005Seo.test.tsx holds that).
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: 1 + ranked.length + pendingArtists.length,
    itemListOrder: "https://schema.org/ItemListOrderDescending",
    itemListElement: [
      { name: BURNA.name, url: `${CANONICAL_ORIGIN}${BURNA.href}` },
      ...[...ranked, ...pendingArtists].map((a) => ({ name: a.name, url: `${CANONICAL_ORIGIN}/afrobeats/${a.slug}` })),
    ].map((x, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: x.url,
      name: x.name,
    })),
  },
};

export default function AfrobeatsPage() {
  return (
    <main id="content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* The phone gets its own screen. It used to get this page's grid squeezed
          by media queries — four columns down to two, and Burna the first
          half-width cell among ten on the one page whose job is to place him
          against the field. */}
      <MobileAfrobeatsHub
        boardCount={sweptArtists.length + 1}
        burna={{
          name: BURNA.name,
          flag: BURNA.flag,
          image: BURNA.image,
          href: BURNA.href,
          certs: totalAwards(),
          countries: burnaCountries,
        }}
        artists={ranked.map((a) => ({
          slug: a.slug,
          name: a.name,
          flag: a.flag,
          image: a.image,
          certs: certCount(a),
          countries: countryCount(a),
          badge: badge(a),
        }))}
        chartRail={chartPeakRail}
        liveRail={liveRail}
        fullSweep={fullSweepLong}
        reread={rereadClause([AFROBEATS_LAST_FULL_SWEEP], "\u2019")}
        burnaVerified={BURNA_REGISTERS_VERIFIED_LONG}
        liveNote={liveCadenceNote}
        lists={lists}
      />

      <div className={styles.desktopBody}>
      <div className={styles.desktopCrumbs}>
        <BreadcrumbBar path="/afrobeats" />
      </div>

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className={styles.hero}>
        <div className={styles.eyebrow}>
          <span className={styles.eyebrowRule} aria-hidden="true" />
          One rule, {boardNames.length} verified artists
        </div>
        <h1 className={styles.h1}>
          The Afrobeats <span className="inkText">Board</span>
        </h1>
        <p className={styles.lede}>
          Where Burna Boy stands among the genre&apos;s biggest names — counted the same way he is.
          One plaque per title per country at its current tier, lead and featured credits both,
          every figure read in the issuing body&apos;s own register (or, where it holds no row or only a
          lower tier, the body&apos;s own announcement or the label&apos;s own plaque) rather than taken
          from a fan tally.
        </p>
        {/* The hub's one gold fill, beside the cadence line (fix 101): it opens
            another page, so ↗. A bare /compare — no query string (robots). */}
        <div className={styles.heroAction}>
          <p className={styles.cadence}>
            {/* The full sweep's date, then the targeted re-reads since (Paul,
                15 Oct 2026, question 2). It read "re-read at each register
                sweep — last on 2 October 2026" the day after the 14 Oct
                Tuesday sweep had re-read eight registers. */}
            The board&apos;s registers were read in full on {fullSweepLong}
            {rereadClause([AFROBEATS_LAST_FULL_SWEEP])}. Burna Boy&apos;s registers were last verified {nb(BURNA_REGISTERS_VERIFIED_LONG)}.
          </p>
          <Link href="/compare" className={`btn btnPrimary ${styles.compareBtn}`}>
            Compare any two <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      {/* The shape of the field, above the wall (J5-4 (d)); 1240 up only. */}
      <div className={styles.scatterPad}>
        <HubScatter dots={scatterDots} />
      </div>

      {/* ── The grid ─────────────────────────────────────────── */}
      <section className={styles.gridPad} aria-labelledby="the-field">
        <h2 id="the-field" className="visuallyHidden">The field</h2>
        <HubBoardView
          rows={hubRows}
          cards={
        <div className={styles.grid}>
          {/* Burna leads the board and goes to his ledger, not to a profile: he
              is the site's subject, so there is no /afrobeats page for him, and
              this tile states a plaque count — so the count is what it opens. */}
          <Link href={BURNA.href} className={`${styles.tile} ${styles.tileAnchor} photoTile`}>
            <span className={styles.art} style={spotifyBgVars(BURNA.image, 320)} aria-hidden="true" />
            <span className={styles.scrim} aria-hidden="true" />
            <span className={styles.tileBody}>
              <span className={styles.tileTop}>
                <span className={styles.tileLead}>
                  <span className={styles.tileRank}>{tileRank("burna-boy")}</span>
                  <span className={styles.flag} aria-hidden="true">{BURNA.flag}</span>
                </span>
                <span className={styles.anchorTag}>This site</span>
              </span>
              <span className={styles.tileName}>{BURNA.name}</span>
              <span className={styles.tileStat}>
                <strong>{totalAwards()}</strong> certifications · {burnaCountries} countries
              </span>
              <span className={styles.tileHook}>{BURNA.hook}</span>
            </span>
          </Link>

          {ranked.map((a) => (
            <Link
              key={a.slug}
              href={`/afrobeats/${a.slug}`}
              className={`${styles.tile} photoTile`}
              prefetch={false}
            >
              <span className={styles.art} style={spotifyBgVars(a.image, 320)} aria-hidden="true" />
              <span className={styles.scrim} aria-hidden="true" />
              <span className={styles.tileBody}>
                <span className={styles.tileTop}>
                  <span className={styles.tileLead}>
                    <span className={styles.tileRank}>{tileRank(a.slug)}</span>
                    <span className={styles.flag} aria-hidden="true">{a.flag}</span>
                  </span>
                  {badge(a) && <span className={styles.topBadge}>{badge(a)}</span>}
                </span>
                <span className={styles.tileName}>{a.name}</span>
                <span className={styles.tileStat}>
                  <strong>{certCount(a)}</strong> certifications · {countryCount(a)}{" "}
                  {countryCount(a) === 1 ? "country" : "countries"}
                </span>
                <span className={styles.tileHook}>{a.hook}</span>
              </span>
            </Link>
          ))}
          {/* The board rarely divides evenly into the column count, so the
              grid ends with cells to spare. The rule they are all counted by is
              the honest thing to put in one.
              This tile and the provenance one beside it used to point at the
              same bare /methodology, so two tiles with different labels led to
              the same place. They ask different questions, and the methodology
              page answers them in two different sections. */}
          <Link href="/methodology#principles" className={`${styles.tile} ${styles.tileRule}`}>
            <span className={styles.tileBody}>
              <span className={styles.tileTop}>
                <span className={styles.ruleMark} aria-hidden="true">§</span>
              </span>
              <span className={styles.ruleName}>One rule, counted the same</span>
              <span className={styles.ruleBody}>
                One plaque per title per country at its current tier. Award events are not
                certifications, fan tallies are not registers, and nothing is published here that was
                not read from the body or label that issued it.
              </span>
              <span className={styles.ruleLink}>How the counting works →</span>
            </span>
          </Link>

          {/* The second leftover cell, filled with where the figures came
              from — which is the board's whole claim. The date range is the two
              sweep dates, not a typed string. Neither comment names a cell
              number any more: the board has outgrown three such counts already. */}
          <Link href="/methodology#sources" className={`${styles.tile} ${styles.tileRule}`}>
            <span className={styles.tileBody}>
              <span className={styles.ruleKicker}>Provenance</span>
              {/* "re-read 2 October 2026" / "last on 2 October 2026" until 15
                  Oct 2026: the targeted sweeps had re-read registers since, so
                  the tile says what the cadence line says (question 2). */}
              <span className={styles.ruleName}>Read at source, read in full {fullSweepLong}</span>
              {/* The count is the ARTISTS whose registers are swept, all of
                  them, Burna Boy included — "19 register sweeps" beside a list
                  of register names read as nineteen registers or nineteen
                  sweeps, and was neither (debug pass, 5 Oct 2026). */}
              <span className={styles.ruleBody}>
                All {boardNames.length} artists&apos; registers — RIAA, BPI, SNEP, TurnTable and their
                equivalents — read in full on {fullSweepLong}
                {rereadClause([AFROBEATS_LAST_FULL_SWEEP])}.{" "}
                {provenanceTileSentence()}
              </span>
              <span className={styles.ruleLink}>Where the figures come from →</span>
            </span>
          </Link>
        </div>
          }
        />

        {/* 901–1239, where the scatter is not drawn: its two shapes as lists. */}
        <HubLists lists={lists} layout="desktop" />

        {/* Two rails, two kinds of record. Without these the chart boards and
            the live boards were each reachable from one page only. */}
        <div className={styles.chartRail}>
          {/* It counts chart ENTRIES (Burna Boy's 384 is every chart a release
              of his reached), not peaks — Keep exploring on this page calls
              the same figure "chart entries" (design review B-11, 8 Oct 2026). */}
          <span className={styles.railLabel}>Chart entries</span>
          {chartPeakRail.map((r) => (
            <Link
              key={r.key}
              href={r.href}
              className={r.isBurna ? `${styles.railLink} ${styles.railAnchor}` : styles.railLink}
              prefetch={false}
            >
              {r.name} <span className={styles.railNum}>{r.value}</span>
            </Link>
          ))}
        </div>

        <div className={styles.chartRail}>
          <span className={`${styles.railLabel} ${styles.railLive}`}>
            <span className={styles.railDot} aria-hidden="true" />
            Charting now
          </span>
          {liveRail.map((r) => (
            <Link
              key={r.key}
              href={r.href}
              className={r.isBurna ? `${styles.railLink} ${styles.railAnchor}` : styles.railLink}
              prefetch={false}
            >
              {r.name} <span className={styles.railNum}>{r.value}</span>
            </Link>
          ))}
        </div>

        {pendingArtists.length > 0 && (
          <>
            <h2 className={styles.pendingHead}>Sweep scheduled</h2>
            <p className={styles.pendingLede}>
              On the board for their streaming weight, with no figures published until their
              registers have been read at source.
            </p>
            <div className={styles.grid}>
              {pendingArtists.map((a) => (
                <Link key={a.slug} href={`/afrobeats/${a.slug}`} className={`${styles.tile} ${styles.tilePending} photoTile`}>
                  <span className={styles.art} style={spotifyBgVars(a.image, 320)} aria-hidden="true" />
                  <span className={styles.scrim} aria-hidden="true" />
                  <span className={styles.tileBody}>
                    <span className={styles.tileTop}>
                      <span className={styles.flag} aria-hidden="true">{a.flag}</span>
                      <span className={styles.pendingBadge}>Scheduled</span>
                    </span>
                    <span className={styles.tileName}>{a.name}</span>
                    <span className={styles.tileStat}>Register sweep pending</span>
                    <span className={styles.tileHook}>{a.hook}</span>
                  </span>
                </Link>
              ))}
            </div>
          </>
        )}

        <Provenance size="p3" className={styles.footSlot}>
          Counted under the rules on the{" "}
          <Link href="/methodology#principles">methodology page</Link>. Every register read in full on{" "}
          {fullSweepLong}
          {rereadClause([AFROBEATS_LAST_FULL_SWEEP])}.
        </Provenance>
      </section>

      </div>

      <div className={styles.desktopOnly}>
        <KeepExploring current="/afrobeats" />
      </div>
    </main>
  );
}
