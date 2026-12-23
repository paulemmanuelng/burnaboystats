import Link from "../../../components/SiteLink";
import { count, owner, plural } from "../../../lib/plural";
import { notFound } from "next/navigation";
import styles from "../../../records/charts/charts.module.css";
import Provenance from "../../../components/Provenance";
import KeepExploring from "../../../components/KeepExploring";
import MobileOfficialCharts from "../../../components/MobileOfficialCharts";
import ChartExplorer from "../../../components/ChartExplorer";
import { byReachOrder } from "../../../lib/chartOrder";
import bar from "../artist.module.css";
import ArtistSwitcher from "../../../components/ArtistSwitcher";
import { artistPageSegments } from "../../../lib/artistPages";
import { liveBoardFor } from "../../../data/liveBoards";
import { lastUpdated } from "../../../lib/api";
import { chartsJoinedOn } from "../../../lib/boardCadence";
import { chartsSnippet } from "../../../lib/boardSnippets";
import { pageMetadata, datasetJsonLd } from "../../../lib/seo";
import { numberOnes as burnaNo1s, chartEntryCount as burnaEntries } from "../../../data/charts";
import {
  artistBySlug,
  afrobeatsArtists,
  chartCountryMeta,
  chartEntries,
  chartTerritories,
  chartGlobalLines,
  chartNo1s,
  chartSourceClause,
  type AfroArtist,
  AFROBEATS_LAST_CHART_SWEEP,
  chartPageStamp,
} from "../../../data/afrobeats";

/** "read from each country's national chart, plus 2 Billboard global charts" —
 *  one derivation, in app/data/afrobeats.ts, shared with the artist page's
 *  chart card (debug pass, 5 Oct 2026). */
const sourceClause = chartSourceClause;

/** The No. 1 clause, or nothing. Oxlade and Tiwa Savage (25 Sep 2026) were
 *  the first board artists with no chart No. 1, and the templates printed the
 *  zero: "Oxlade Chart History — 0 No. 1s & Chart Peaks", "including 0 No. 1
 *  peaks", "0 of them at No. 1". A count that is zero is left out of the prose
 *  (the title and description's too: lib/boardSnippets.ts); the stat grid still
 *  shows it as a figure. */
const no1Tail = (n: number, one: string, many: string, lead: string) => (n ? `${lead}${count(n, one, many)}` : "");
const ofThemAtNo1 = (n: number) => (n ? `, ${n} of them at No. 1` : "");

export const dynamicParams = false;
export function generateStaticParams() {
  // Only artists whose registers have actually been read have a chart board.
  return afrobeatsArtists.filter((a) => a.charts.length > 0).map((a) => ({ artist: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ artist: string }> }) {
  const { artist: slug } = await params;
  const a = artistBySlug(slug);
  if (!a) return {};
  return pageMetadata({
    ...chartsSnippet(a),
    path: `/afrobeats/${a.slug}/charts`,
    shareTitle: `${a.name} — Official Chart Peaks`,
    shareDescription: `${count(chartEntries(a), "entry", "entries")}, ${count(chartTerritories(a), "territory", "territories")}${no1Tail(chartNo1s(a), "No. 1", "No. 1s", ", ")}.`,
  });
}

/** The explorer wants releases; the board stores them by kind. Albums and
 *  singles only — the sweeps record a featured credit as the release it is. */
// Sorted HERE, not inside the shared mobile component: MobileOfficialCharts is
// also Burna Boy's own /records/charts screen, which sorts its own rows the
// same way (since 5 Oct 2026). The board's pages want the explorer's order on
// both layouts.
const split = (a: AfroArtist) => ({
  albums: a.charts.filter((r) => r.kind === "Albums").sort(byReachOrder),
  singles: a.charts.filter((r) => r.kind === "Singles").sort(byReachOrder),
});

export default async function AfroArtistChartsPage({
  params,
}: {
  params: Promise<{ artist: string }>;
}) {
  const { artist: slug } = await params;
  const a = artistBySlug(slug);
  if (!a || a.charts.length === 0) notFound();

  const { albums, singles } = split(a);
  const entries = chartEntries(a);
  const territories = chartTerritories(a);
  // The chart sweep's date, not `verifiedOn`: that moves on certification
  // reads that read no chart (Tyla's and Tems's 3 Oct 2026), and this page
  // said they were "re-read at every register" that day (debug pass, 3 Oct).
  const longDay = (iso: string) =>
    new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const chartSweepLong = longDay(AFROBEATS_LAST_CHART_SWEEP);
  // An artist who joined after that sweep: the day their own rows were read.
  const joinedOn = chartsJoinedOn(a);
  const joined = joinedOn && longDay(joinedOn);
  const no1s = chartNo1s(a);
  const releases = a.charts.length;

  // Only the territories this artist has actually charted in, so the filter
  // rail is their record rather than a list of places to find nothing in.
  // chartCountryMeta, never countryMeta: the latter answers with the CERTIFYING
  // body, so these pills used to read "United States — RIAA" and "Germany —
  // BVMI" over a chart peak. See data/afrobeats.ts.
  const codes = [...new Set(a.charts.flatMap((r) => r.entries.map((e) => e.c)))].sort((x, y) =>
    chartCountryMeta(x).name.localeCompare(chartCountryMeta(y).name)
  );
  const countries = Object.fromEntries(codes.map((c) => [c, chartCountryMeta(c)]));

  // Artwork comes from the release itself — the site's own cover lookup only
  // knows Burna's catalogue. A map, not a function: this is a server component.
  const covers = Object.fromEntries(a.charts.map((r) => [r.title, r.cover]));

  // Most-charted first, which is also the mobile rail's order of usefulness.
  const railOrder = [...codes].sort(
    (x, y) =>
      a.charts.filter((r) => r.entries.some((e) => e.c === y)).length -
      a.charts.filter((r) => r.entries.some((e) => e.c === x)).length
  );

  const dataset = datasetJsonLd({
    name: `${a.name} official chart peaks by country`,
    description: `${a.name}'s peak positions on official singles and album charts across ${count(territories, "territory", "territories")} — every charting release and its highest position, chart by chart, read from ${sourceClause(a)}${no1Tail(no1s, "No. 1 peak", "No. 1 peaks", ", including ")}.`,
    path: `/afrobeats/${a.slug}/charts`,
    keywords: [a.name, "chart positions", "official charts", "peak chart position", "Afrobeats charts"],
    variableMeasured: ["Peak chart position", "Country / territory", "Release", "Chart"],
        // The sweep that produced these figures, not the newest date in the whole
        // updates feed — or a later edit made without a register read. One
        // helper dates this and the sitemap's lastmod, so the two cannot
        // disagree (they did for CKay and Olamide: 18 Sep / 6 Sep here, 3 Oct
        // there; debug pass 4 Oct 2026, D-05). chartPageStamp, not pageStamp:
        // the page prints chart rows, and the board's chart sweep of 2 Oct
        // changed them for artists whose plaque stamp is older (5 Oct 2026).
        dateModified: chartPageStamp(a),
    about: { name: a.name, sameAs: [a.wikipedia, `https://open.spotify.com/artist/${a.spotifyId}`] },
  });

  // "Territories" counts every distinct code in the artist's chart data, and for
  // most of them that includes Billboard's two global lines — so the note
  // "national charts" was describing a figure that is not purely national.
  // Derived per artist: Victony has one global line, four artists have none.
  const globalLines = chartGlobalLines(a);
  const territoryNote = globalLines
    ? `incl. ${count(globalLines, "global chart", "global charts")}`
    : "national charts";

  const stats = [
    { num: entries, label: "Chart entries", note: "official charts only" },
    { num: no1s, label: plural(no1s, "No. 1 peak", "No. 1 peaks"), note: "placements, not releases" },
    { num: territories, label: plural(territories, "Territory", "Territories"), note: territoryNote },
    { num: releases, label: "Charting releases", note: "albums and singles" },
  ];

  // The artist's three pages, this one current (J3-10): both layouts.
  const pages = artistPageSegments(a, "charts");

  const sourceNote = `Peaks on ${sourceClause(a)} — the same standard used for Burna Boy. Genre and platform charts excluded; airplay charts only where a country publishes no other. ${joined ? `Read on ${joined}.` : `Last re-read in the board's chart sweep of ${chartSweepLong}.`}`;

  return (
    <main id="content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dataset) }} />

      {/* Mobile keeps its own dedicated charts screen — the peak pills, the
          country rail and the grouping are the whole point of the page, and a
          flat list would throw all three away. */}
      <MobileOfficialCharts
        albums={albums}
        singles={singles}
        features={[]}
        countries={countries}
        entryCount={entries}
        territoryCount={territories}
        numberOnes={no1s}
        releaseCount={releases}
        covers={covers}
        countryRail={railOrder}
        backHref={`/afrobeats/${a.slug}`}
        backLabel={a.name}
        backDetail="charts"
        heading={{ lead: a.name, gold: "charts" }}
        lede={`${count(entries, "entry", "entries")} across ${count(territories, "territory", "territories")}${ofThemAtNo1(no1s)} — every peak read from ${sourceClause(a)}.`}
        sourceNote={sourceNote}
        showActionBar={false}
        territoryNote={territoryNote}
        switcher={{ name: a.name, segments: pages }}
      />

      <div className={styles.desktopOnly}>
        <nav className={bar.crumbs} aria-label="Breadcrumb">
          <Link href="/afrobeats">The Afrobeats Board</Link>
          <span aria-hidden="true">/</span>
          <Link href={`/afrobeats/${a.slug}`}>{a.name}</Link>
          <span aria-hidden="true">/</span>
          <span className={bar.crumbCurrent}>Official charts</span>
        </nav>
        {/* The artist's three pages (J3-10, fix 67). */}
        <ArtistSwitcher name={a.name} segments={pages} />

        {/* ── Hero ───────────────────────────────────────────────── */}
        <section className={styles.heroWrap}>
          <div className={styles.kicker}>Peak positions worldwide</div>
          <h1 className={styles.h1}>
            {a.name} <span className="inkText">Charts</span>
          </h1>
          <p className={styles.lede}>
            {/* A single expression: JSX drops the space after an expression when
                the sentence wraps to the next line, which published "24of them". */}
            {`${a.name}’s peak positions on the world’s official charts — ${count(entries, "entry", "entries")} across ${count(territories, "territory", "territories")}${ofThemAtNo1(no1s)}, read from ${sourceClause(a)}, not from a platform or genre listing.`}
          </p>

          <div className={styles.statGrid}>
            {stats.map((s) => (
              <div key={s.label} className={styles.statCell}>
                <div className={styles.statNum}>{s.num}</div>
                <div className={styles.statLabel}>{s.label}</div>
                <div className={styles.statNote}>{s.note}</div>
              </div>
            ))}
          </div>
        </section>

        <div className={styles.explorerWrap}>
          <ChartExplorer
            albums={albums}
            singles={singles}
            features={[]}
            countries={countries}
            covers={covers}
          />
        </div>

        {/* ── Where the charts come from ─────────────────────────── */}
        <section className={styles.sourceWrap}>
          <div className={styles.sourceGrid}>
            <Provenance size="p3" className={styles.sourceSlot}>
              Peak positions on each country&apos;s principal national chart — the Official Charts
              Company, SNEP, GfK, FIMI, PROMUSICAE, ARIA, Recorded Music NZ, TurnTable, The Official
              SA Charts and their equivalents, with Billboard&apos;s charts used where a territory
              publishes none of its own. Genre listings, below-the-main-chart &ldquo;bubbling&rdquo;
              sections and platform charts are excluded, as are airplay charts except in the few
              countries that publish no non-airplay chart at all. Counted by exactly the standard
              behind Burna Boy&apos;s{" "}
              <Link href="/records/charts">{burnaEntries} entries and {burnaNo1s} No. 1s</Link>, so
              the two records can be read side by side. {joined ? `${owner(a.name)} charts were read on ${joined}.` : `The board's charts were last re-read in its chart sweep of ${chartSweepLong}.`}
            </Provenance>
            <div className={styles.splitPanel}>
              <div className={styles.splitKicker}>This artist&apos;s record</div>
              <div className={styles.splitList}>
                <div className={styles.splitRow}>
                  <span className={styles.splitNum}>{entries}</span>
                  <span className={styles.splitLabel}>official chart entries</span>
                </div>
                <div className={styles.splitRow}>
                  <span className={styles.splitNum}>{territories}</span>
                  <span className={styles.splitLabel}>{plural(territories, "territory", "territories")} charted in</span>
                </div>
                <div className={styles.splitRow}>
                  <span className={styles.splitNum}>{no1s}</span>
                  <span className={styles.splitLabel}>{plural(no1s, "peak", "peaks")} at No. 1</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Onward ─────────────────────────────────────────────── */}
        <section className={styles.actionWrap}>
          <div className={styles.actions}>
            <Link href={`/afrobeats/${a.slug}`} className="btn btnSecondary">← {a.name}</Link>
            <Link href="/afrobeats" className="btn btnPrimary">The Afrobeats Board ↗</Link>
            <Link href="/records/charts" className="btn btnSecondary">Burna Boy&apos;s charts ↗</Link>
            {/* Onward to the artist's live board, while they have one (J3-10,
                fix 69: "{artist} · live now ↗"). */}
            {liveBoardFor(a.slug) && (
              <Link href={`/afrobeats/${a.slug}/live`} className="btn btnSecondary">
                {a.name} · live now ↗
              </Link>
            )}
          </div>
        </section>

        <KeepExploring current="/afrobeats" />
      </div>
    </main>
  );
}
