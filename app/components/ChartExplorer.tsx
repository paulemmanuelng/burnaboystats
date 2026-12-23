"use client"; // interactive: filter chart entries + toggle a sortable table view

import { useEffect, useLayoutEffect, useMemo, useState } from "react";
import Link from "./SiteLink";
import styles from "../records/charts/charts.module.css";
import type { ChartCountry } from "../data/charts";
import { chartTier } from "../lib/chartTier";
import { track } from "../lib/analytics";
import { spotifyImage } from "../lib/spotifyImage";
import { coverTile } from "../lib/coverTile";
import FilterEmpty from "./FilterEmpty";
import CoLeadNote from "./CoLeadNote";
import LedgerRow from "./LedgerRow";
import { byReachOrder } from "../lib/chartOrder";
import { dropDeepLink, onDeepLinkChange, readDeepLink, readSavedView, saveView } from "../lib/deepLink";
import { releasePathFor, type ReleaseKind } from "../lib/releaseLinkKeys";
import {
  chartGroups, matchesQuery, mostCharted, MOST_CHARTED_SHOWN, REGION_ORDER, regionOf, type Region,
} from "../lib/chartRegions";

type Countries = Record<string, ChartCountry>;

/** The explorer is the site's one official-charts template, used by Burna's
 *  /records/charts and by every Afrobeats Board artist. The two differ only in
 *  what they can source: his releases carry a verified year and artwork we hold,
 *  theirs carry artwork from the release itself and no year we have verified.
 *  So the year is optional and the cover lookup is injectable — everything else,
 *  including every colour and interaction, is shared. */
export interface ExplorerRelease {
  title: string;
  credit?: string;
  year?: number;
  note?: string;
  entries: { c: string; peak: number; note?: string; body?: string }[];
}
/** Title → artwork URL. A plain map rather than a lookup function, because a
 *  server page cannot hand a function to a client component. Omitted means
 *  "use Burna's own catalogue lookup". */
export type CoverMap = Record<string, string | undefined>;

/** This explorer's key in the history entry's saved filters (lib/deepLink.ts). */
const VIEW_ID = "charts";

const PEAKS = [
  { key: "one", label: "No. 1", max: 1 },
  { key: "top10", label: "Top 10", max: 10 },
  { key: "top40", label: "Top 40", max: 40 },
];

/** "in Africa", "on the global charts": a continent in a sentence. */
const regionIn = (r: Region) => (r === "Global" ? "on the global charts" : `in ${r}`);

function Row({
  item,
  countries,
  country,
  region,
  peakMax,
  cover,
  coLead,
  href,
}: {
  item: ExplorerRelease;
  countries: Countries;
  country: string | null;
  /** The chosen continent (J3-8): it dims pills as a country chip does. */
  region: Region | null;
  peakMax: number | null;
  cover: (title: string) => string | undefined;
  /** The other main artists, when this row is a co-lead (CoLeadTag). */
  coLead?: readonly string[];
  /** The release's own page, when it has one (lib/releasePages). */
  href?: string;
}) {
  const entries = [...item.entries].sort((a, b) => a.peak - b.peak);
  return (
    // Explicit list roles: this is a list of releases, each holding a list of
    // chart peaks. Without them a screen reader reads the whole card view as an
    // undifferentiated run of divs (and flex containers drop implicit list
    // semantics in Safari/VoiceOver anyway).
    <LedgerRow
      listItem
      pillsLabel={`${item.title} — chart peaks`}
      /* 84 = 3x the 28px tile. A board artist's Deezer (500px) and Apple
         (300px) art arrived as it was, 2.9 MB of cards for 0.4 MB of pixels
         on /afrobeats/wizkid/charts (23 Sep 2026). No art on file draws the
         release's initial (lib/coverTile.ts). */
      cover={coverTile(cover(item.title), item.title, 84)}
      title={item.title}
      /* A row was a dead end: 9 song pages, /dai-dai and all 6 charted albums'
         pages exist, and this ledger linked none of them (design review CC-09,
         8 Oct 2026). Linked the way /certifications links its titles; a
         release without a page stays plain text. */
      href={href}
      meta={{ credit: item.credit, year: item.year, coLead, tagClassName: styles.roleTag }}
      note={item.note ? <span className={styles.releaseNote}>{item.note}</span> : null}
    >
      {entries.map((e) => {
        const c = countries[e.c];
        const dim = !!((country && e.c !== country) || (region && regionOf(e.c) !== region) || (peakMax && e.peak > peakMax));
        return (
          // aria-label carries the whole fact, because the visible content is
          // a flag emoji, the code and "#7" — which announces as "flag, N G,
          // number sign 7".
          <span
            key={e.c}
            role="listitem"
            aria-label={`${c.name}: peak number ${e.peak}${e.note ? `, ${e.note}` : ""}`}
            className={`${styles.peak} ${styles[chartTier(e.peak)]} ${dim ? styles.peakDim : ""}`}
            title={`${c.name} — ${e.body ?? c.body}${e.note ? ` (${e.note})` : ""}`}
          >
            {/* Flag, the filter chip's own code, the peak: "🇲🇩 MD #2" (J3-4,
                design review 8 Oct 2026; fix 70: the bands are unchanged). */}
            <span className={styles.flag}>{c.flag}</span>{e.c} #{e.peak}
          </span>
        );
      })}
    </LedgerRow>
  );
}

type SortKey = "song" | "country" | "peak" | "year";
interface FlatRow {
  song: string;
  credit?: string;
  year?: number;
  type: string;
  code: string;
  peak: number;
}

const PK_CLASS: Record<string, string | undefined> = {
  one: styles.pkOne,
  top10: styles.pkTop10,
  top40: styles.pkTop40,
  rest: styles.pkRest,
};

export default function ChartExplorer({
  albums,
  singles,
  features,
  countries,
  covers,
  featuredLabel = "Featured",
  coLeads,
  links,
  mostChartedRun = false,
}: {
  albums: ExplorerRelease[];
  singles: ExplorerRelease[];
  features: ExplorerRelease[];
  countries: Countries;
  /** Artwork by release title, built on the server (lib/chartCovers.ts for
   *  Burna's page). A title missing from it has no art. */
  covers?: CoverMap;
  featuredLabel?: string;
  /** Burna Boy's co-leads: title -> the other acts he leads it with
   *  (songRoles.coLeadsFor, built on the server). Board pages pass none. */
  coLeads?: Readonly<Record<string, readonly string[]>>;
  /** kind + title -> the release's own page (lib/releasePages), built on the
   *  server and passed in so the song and album datasets stay out of this
   *  bundle. Board pages pass none. */
  links?: Record<string, string>;
  /** Open the country runs with "Most charted" (/records/charts only, J3-8):
   *  the territories with the most entries, a heading, not a filter. */
  mostChartedRun?: boolean;
}) {
  const cover = (title: string) => covers?.[title];
  // An album row looks up album pages, a single or feature row song pages.
  const kindOf = (type: string): ReleaseKind => (type === "Album" || type === "Albums" ? "album" : "song");

  // Year is only a column where every release actually carries one — an empty
  // column that cannot be sorted is worse than no column.
  const showYear = [...albums, ...singles, ...features].every((r) => r.year !== undefined);
  const [country, setCountry] = useState<string | null>(null);
  // A continent filters as a country chip does; choosing one clears the
  // other (J3-8, fix 71).
  const [region, setRegion] = useState<Region | null>(null);
  // The type-to-filter field narrows the CHIPS, not the releases (fix 71).
  const [query, setQuery] = useState("");
  const [peak, setPeak] = useState<string | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [view, setView] = useState<"cards" | "table">("cards");
  const [sortKey, setSortKey] = useState<SortKey>("peak");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  // A single-release focus, deep-linked via #song=… or ?song=… (e.g. from the
  // Dai Dai story). It is a FILTER — see emptyProps and emptyBody, which for a
  // long time did not treat it as one.
  const [focus, setFocus] = useState<string | null>(null);

  // Read the deep-link on mount (client-only, so the page stays static).
  // When present, focus that release and open the per-entry table view.
  //
  // The FRAGMENT is read first and the query string second, matching
  // CertExplorer — see the long note there for why. Short version: "?song=" is
  // a separate URL, it gets crawled, and Search Console then lists it forever
  // under "Alternate page with proper canonical tag", a status no validation
  // run can clear while the URL exists. A fragment is never sent to the server,
  // so it is not a URL at all to a crawler. Both are read because every
  // ?song= link already in the wild has to keep working.
  //
  // Read again whenever the fragment changes, and #country= — search's link
  // for a chart-only territory — sets the country filter. The chips and the
  // view come back from this history entry on Back; they were plain state, so
  // Back from Dai Dai rebuilt the list unfiltered under the old scroll offset.
  // A layout effect, so all of it lands before the first paint.
  useLayoutEffect(() => {
    const saved = readSavedView<{ country: string | null; region?: string | null; peak: string | null; view: "cards" | "table" }>(VIEW_ID);
    const read = (initial: boolean) => {
      const s = readDeepLink("song", initial);
      setFocus(s);
      if (s) setView("table");
      const c = readDeepLink("country", false);
      if (!initial || c) setCountry(c && countries[c] ? c : null);
      if (c && countries[c]) setRegion(null);
      if (initial && saved) {
        setCountry(saved.country && countries[saved.country] ? saved.country : null);
        const r = REGION_ORDER.find((x) => x === saved.region);
        setRegion(r && Object.keys(countries).some((k) => regionOf(k) === r) ? r : null);
        setPeak(saved.peak && PEAKS.some((p) => p.key === saved.peak) ? saved.peak : null);
        setView(saved.view === "table" ? "table" : "cards");
      }
    };
    read(true);
    return onDeepLinkChange(() => read(false));
  }, [countries]);

  useEffect(() => {
    saveView(VIEW_ID, { country, region, peak, view });
  }, [country, region, peak, view]);

  // Clearing the focus or the country takes it out of the address bar too;
  // "Show all releases" left #song= standing, so a reload put it back.
  const clearFocus = () => {
    setFocus(null);
    dropDeepLink("song");
  };
  const pickCountry = (c: string | null) => {
    setCountry(c);
    if (c) setRegion(null);
    dropDeepLink("country");
  };
  const pickRegion = (r: Region | null) => {
    setRegion(r);
    if (r) pickCountry(null);
  };

  // Track filter engagement (fires once per change; skips the empty initial state).
  useEffect(() => {
    if (country || peak) track("chart_filter", { country: country ?? "", peak: peak ?? "" });
  }, [country, peak]);

  const peakMax = peak ? PEAKS.find((p) => p.key === peak)!.max : null;
  // One entry has to meet both filters, as the chips' dimming, the table and
  // the phone screen all test it. Two separate .some() calls let a No. 1
  // elsewhere and a lower Nigerian peak keep Dai Dai under No. 1 + NG with
  // every chip dimmed: 13 releases against the table's 9 (5 Oct 2026).
  const inPlace = (code: string) => (!country || code === country) && (!region || regionOf(code) === region);
  const keep = (it: ExplorerRelease) =>
    (!focus || it.title === focus) &&
    it.entries.some((e) => inPlace(e.c) && (!peakMax || e.peak <= peakMax));

  // Most-charted first — the one comparator, shared with the board's chart
  // pages so the phone gets the same order (app/lib/chartOrder.ts).
  const byReach = byReachOrder;

  const groups = [
    { label: "Albums", items: albums.filter(keep).sort(byReach) },
    { label: "Singles", items: singles.filter(keep).sort(byReach) },
    { label: featuredLabel, items: features.filter(keep).sort(byReach) },
  ];
  const totalAll = albums.length + singles.length + features.length;
  const totalShown = groups.reduce((n, g) => n + g.items.length, 0);
  // The table counts entries, not releases, and its "Showing n of …" needs the
  // entry total the way the cards' needs totalAll: it read "Showing 9 of all
  // chart entries" (6 Oct 2026), a count with nothing to measure it against.
  const entriesAll = [...albums, ...singles, ...features].reduce((n, r) => n + r.entries.length, 0);
  const entryNoun = (n: number) => (n === 1 ? "chart entry" : "chart entries");

  // Whether the deep-linked focus names a release this page actually carries.
  // It usually does; when it doesn't, the empty state has to say something
  // completely different — see emptyBody.
  const knownTitles = useMemo(
    () => new Set([...albums, ...singles, ...features].map((r) => r.title)),
    [albums, singles, features]
  );
  const unknownFocus = !!focus && !knownTitles.has(focus);

  // The focus is the narrowest filter of the three, so it leads: it is a single
  // release out of sixty, and on a deep link it is the filter the reader never
  // set and is least likely to suspect.
  const emptyProps = {
    onClear: () => {
      pickCountry(null);
      setRegion(null);
      setPeak(null);
      // The deep-link focus IS a filter, and "Clear filters" left it standing.
      // On a ?song= link that matched nothing the button was a no-op — the
      // reader pressed the one control offered and the page did not move.
      clearFocus();
    },
    narrowest: focus
      ? { label: focus, drop: clearFocus }
      : country
        ? { label: countries[country]?.name ?? country, drop: () => pickCountry(null) }
        : region
          ? { label: region, drop: () => setRegion(null) }
          : peak
          ? { label: PEAKS.find((p) => p.key === peak)!.label, drop: () => setPeak(null) }
          : undefined,
  };
  /**
   * The empty state's sentence, which is a factual claim about the record and
   * has to be true.
   *
   * "That's a real gap in the record" is the site asserting it looked and found
   * nothing — fine for a filter combination over releases it holds. It was also
   * being printed for a ?song= naming a release this page does not carry, where
   * the honest answer is that the LINK is wrong, not that the release charted
   * nowhere. And the focus was left out of the sentence entirely, so a reader
   * who arrived on ?song=Dai%20Dai with a country chip set was told "There's no
   * chart entry in France" about the whole catalogue.
   */
  const emptyBody = (noun: string) =>
    unknownFocus
      ? `No release on this page is called “${focus}”. That's a broken link, not a gap in the record.`
      : `There's no ${[
          peak && PEAKS.find((p) => p.key === peak)!.label,
          noun,
          focus && `for ${focus}`,
          country && `in ${countries[country]?.name ?? country}`,
          region && regionIn(region),
        ]
          .filter(Boolean)
          .join(" ")}. That's a real gap in the record, not a missing page.`;

  const active = country || region || peak;

  // The country runs (J3-8, fixes 58, 71): one per continent, built from this
  // page's own territories in their own chip order, empty ones left out; on
  // /records/charts a "Most charted" run first. All of them, always: nothing
  // folds. A typed query swaps them for the chips it matches.
  const codes = Object.keys(countries);
  const runs = chartGroups(codes);
  const allReleases = [...albums, ...singles, ...features];
  const topCodes = mostCharted(allReleases, MOST_CHARTED_SHOWN).filter((c) => countries[c]);
  const q = query.trim();
  const matched = q ? codes.filter((c) => matchesQuery(q, c, countries[c].name)) : [];
  const chip = (code: string) => {
    const c = countries[code];
    return (
      <button
        key={code}
        type="button"
        className={`${styles.fChip} ${styles.fChipCompact} ${country === code ? styles.fChipOn : ""}`}
        aria-pressed={country === code}
        title={`${c.name} — ${c.body}`}
        onClick={() => pickCountry(country === code ? null : code)}
      >
        <span className={styles.flag}>{c.flag}</span>
        {code}
      </button>
    );
  };

  // Flat, one-row-per-chart-entry data for the sortable table view (respects the
  // same country/peak filters, but filters individual entries rather than releases).
  const flatRows: FlatRow[] = useMemo(() => {
    const typed = [
      ...albums.map((r) => ({ r, type: "Album" })),
      ...singles.map((r) => ({ r, type: "Single" })),
      ...features.map((r) => ({ r, type: "Feature" })),
    ];
    return typed
      .filter(({ r }) => !focus || r.title === focus)
      .flatMap(({ r, type }) =>
        r.entries
          .filter((e) => (!country || e.c === country) && (!region || regionOf(e.c) === region) && (!peakMax || e.peak <= peakMax))
          .map((e) => ({ song: r.title, credit: r.credit, year: r.year, type, code: e.c, peak: e.peak }))
      );
  }, [albums, singles, features, country, region, peakMax, focus]);

  const sortedRows = useMemo(() => {
    const dir = sortDir === "asc" ? 1 : -1;
    // "en", as in chartOrder.ts: the table's order should not depend on the
    // reader's browser locale any more than the list view's does.
    return [...flatRows].sort((a, b) => {
      let cmp =
        sortKey === "song" ? a.song.localeCompare(b.song, "en")
        : sortKey === "country" ? countries[a.code].name.localeCompare(countries[b.code].name, "en")
        : sortKey === "year" ? (a.year ?? 0) - (b.year ?? 0)
        : a.peak - b.peak;
      if (cmp === 0) cmp = a.peak - b.peak || a.song.localeCompare(b.song, "en");
      return cmp * dir;
    });
  }, [flatRows, sortKey, sortDir, countries]);

  const onSort = (k: SortKey) => {
    if (sortKey === k) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(k);
      setSortDir(k === "year" ? "desc" : "asc"); // newest-first feels right for year
    }
  };

  const headerCell = (label: string, k: SortKey, right = false) => (
    <th
      className={`${styles.th} ${right ? styles.thRight : ""}`}
      aria-sort={sortKey === k ? (sortDir === "asc" ? "ascending" : "descending") : "none"}
    >
      <button type="button" className={styles.thBtn} onClick={() => onSort(k)}>
        {label}
        <span className={styles.sortArrow} aria-hidden="true">
          {sortKey === k ? (sortDir === "asc" ? "▲" : "▼") : "↕"}
        </span>
      </button>
    </th>
  );

  return (
    <div>
      {focus && (
        <div className={styles.focusBar}>
          <span>
            Showing every chart entry for <b>{focus}</b>
          </span>
          <button type="button" className={styles.clearBtn} onClick={clearFocus}>
            Show all releases ✕
          </button>
        </div>
      )}

      {/* View toggle: the scannable "snack" cards vs the sortable "meal" table. */}
      <div className={styles.viewBar}>
        <div className={styles.viewToggle}>
          <button
            type="button"
            aria-pressed={view === "cards"}
            className={`${styles.viewBtn} ${view === "cards" ? styles.viewBtnOn : ""}`}
            onClick={() => setView("cards")}
          >
            Cards
          </button>
          <button
            type="button"
            aria-pressed={view === "table"}
            className={`${styles.viewBtn} ${view === "table" ? styles.viewBtnOn : ""}`}
            onClick={() => {
              setView("table");
              track("chart_view", { view: "table" });
            }}
          >
            Table
          </button>
        </div>
        <span className={styles.viewHint}>
          {view === "table"
            ? `${flatRows.length} ${entryNoun(flatRows.length)} · click a header to sort`
            : "Grouped by release · every peak shown"}
        </span>

        {/* The peak bands, named. The chips below carry these colours, and a
            reader shouldn't have to infer what they mean. */}
        <div className={styles.legend}>
          <span className={styles.legendItem}>
            <span className={`${styles.legendDot} ${styles.legendOne}`} aria-hidden="true" />
            No. 1
          </span>
          <span className={styles.legendItem}>
            <span className={`${styles.legendDot} ${styles.legendTen}`} aria-hidden="true" />
            Top 10
          </span>
          <span className={styles.legendItem}>
            <span className={`${styles.legendDot} ${styles.legendForty}`} aria-hidden="true" />
            Top 40
          </span>
        </div>
      </div>

      <div className={styles.filterBar}>
        <button
          type="button"
          className={styles.filterToggle}
          aria-expanded={filtersOpen}
          aria-controls="chart-filters"
          onClick={() => setFiltersOpen((o) => !o)}
        >
          <span>Filters{active ? ` · ${view === "table" ? flatRows.length : totalShown} shown` : ""}</span>
          <span aria-hidden="true">{filtersOpen ? "▴" : "▾"}</span>
        </button>

        {/* Filtering is a mouse-and-eyes affordance without this: the list
            changes and nothing announces it. The count beside "Filters" is the
            same fact, but it only appears once a filter is active.

            A sibling of the toggle, not a child of it: `.filterToggle` only
            leaves `display: none` under 640px, and this explorer sits inside
            the page's `.desktopOnly` wrapper, which is itself hidden under
            900px — so the button is never displayed anywhere, and a live region
            inside a `display: none` element is never announced. Polite, so it
            waits for a pause rather than interrupting. */}
        <span aria-live="polite" className="visuallyHidden">
          {view === "table"
            ? `${flatRows.length} ${entryNoun(flatRows.length)} shown`
            : `${totalShown} ${totalShown === 1 ? "release" : "releases"} shown`}
        </span>
        <div id="chart-filters" className={`${styles.filterBody} ${filtersOpen ? styles.filterOpen : ""}`}>
          <div className={styles.filterRow}>
            <span className={styles.filterLabel}>Peak</span>
            <button aria-pressed={!peak} className={`${styles.fChip} ${!peak ? styles.fChipOn : ""}`} onClick={() => setPeak(null)}>All</button>
            {PEAKS.map((p) => (
              <button
                key={p.key}
                className={`${styles.fChip} ${peak === p.key ? styles.fChipOn : ""}`}
                aria-pressed={peak === p.key}
                onClick={() => setPeak(peak === p.key ? null : p.key)}
              >
                {p.label}
              </button>
            ))}
            {/* Type-to-filter (J3-8, fix 71): a code prefix, or any word of
                the name ("ni" → NG, NI). It narrows the chips below. Enter
                picks the country when exactly one matches ("nig" → NG);
                with two or more it picks nothing, since a match is still not
                a selection (fix 56; question 24, 15 Oct 2026). */}
            <div className={styles.search}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" />
              </svg>
              <input
                type="search"
                className={styles.searchInput}
                aria-label="Type a country or code"
                placeholder="Type a country or code"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key !== "Enter" || e.nativeEvent.isComposing || matched.length !== 1) return;
                  e.preventDefault();
                  pickCountry(matched[0]);
                }}
              />
              {query && (
                <button type="button" className={styles.searchClear} onClick={() => setQuery("")}>
                  Clear ✕
                </button>
              )}
            </div>
          </div>
          <div className={styles.regionRuns}>
            {q ? (
              matched.length > 0 ? (
                <div className={styles.regionRun} role="group" aria-label="Matches">
                  <span className={styles.regionHead}>
                    Matches <span className={styles.regionCount}>{matched.length}</span>
                  </span>
                  {/* Plain chips: a match is not a selection (fix 56). */}
                  {matched.map(chip)}
                </div>
              ) : (
                <p className={styles.searchEmpty}>
                  No chart in a territory matching “<strong>{q}</strong>”. All {codes.length} are listed when the
                  field is cleared — or try a code, like “{topCodes[0] ?? codes[0]}”.
                </p>
              )
            ) : (
              <>
                {mostChartedRun && topCodes.length > 0 && (
                  <div className={styles.regionRun} role="group" aria-label="Most charted">
                    {/* A heading, not a filter: its chips are the countries'
                        own, repeated from their continents. */}
                    <span className={styles.regionHead}>
                      Most charted <span className={styles.regionCount}>{topCodes.length}</span>
                    </span>
                    {topCodes.map(chip)}
                  </div>
                )}
                {runs.map((g) => (
                  <div key={g.region} className={styles.regionRun} role="group" aria-label={g.region}>
                    {/* The continent's name is its filter, a toggle; chosen = N2. */}
                    <button
                      type="button"
                      className={styles.regionLabel}
                      aria-pressed={region === g.region}
                      onClick={() => pickRegion(region === g.region ? null : g.region)}
                    >
                      {g.region} <span className={styles.regionCount}>{g.codes.length}</span>
                    </button>
                    {g.codes.map(chip)}
                  </div>
                ))}
              </>
            )}
          </div>
          {active && (
            <div className={styles.filterMeta}>
              Showing <b>{view === "table" ? flatRows.length : totalShown}</b> of{" "}
              {view === "table" ? `${entriesAll} ${entryNoun(entriesAll)}` : `${totalAll} releases`}
              <button className={styles.clearBtn} onClick={() => { pickCountry(null); setRegion(null); setPeak(null); }}>
                Clear ✕
              </button>
            </div>
          )}
        </div>
      </div>

      {view === "cards" ? (
        totalShown === 0 ? (
          <FilterEmpty body={emptyBody("release")} {...emptyProps} />
        ) : (
          groups.map(
            (g) =>
              g.items.length > 0 && (
                <div key={g.label}>
                  <h2 className={`secTitle ${styles.group}`}>
                    {g.label}{" "}
                    <span className={styles.count}>({g.items.length})</span>
                  </h2>
                  {g.items.some((it) => coLeads?.[it.title]?.length) && (
                    <CoLeadNote className={styles.coLeadNote} tagClassName={styles.roleTag} />
                  )}
                  <div className={styles.list} role="list" aria-label={`${g.label} — chart peaks by release`}>
                    {g.items.map((it) => (
                      <Row key={it.title} item={it} countries={countries} country={country} region={region} peakMax={peakMax} cover={cover} coLead={coLeads?.[it.title]} href={releasePathFor(links, it.title, kindOf(g.label))} />
                    ))}
                  </div>
                </div>
              )
          )
        )
      ) : flatRows.length === 0 ? (
        <FilterEmpty body={emptyBody("chart entry")} {...emptyProps} />
      ) : (
        <div className={styles.tableWrap}>
          {/* On mobile the header row becomes stacked cards, so sorting moves to
              these chips (the desktop sortable header is hidden there). */}
          <div className={styles.mobileSort}>
            <span className={styles.mobileSortLabel}>Sort</span>
            {(
              [
                ["peak", "Peak"],
                ["song", "Song"],
                ["country", "Chart"],
                ...(showYear ? ([["year", "Year"]] as [SortKey, string][]) : []),
              ] as [SortKey, string][]
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                className={`${styles.fChip} ${sortKey === k ? styles.fChipOn : ""}`}
                aria-pressed={sortKey === k}
                onClick={() => onSort(k)}
              >
                {label}
                {sortKey === k ? (sortDir === "asc" ? " ▲" : " ▼") : ""}
              </button>
            ))}
          </div>
          <table className={styles.table}>
            <thead>
              <tr>
                {headerCell("Song", "song")}
                {headerCell("Chart", "country")}
                {headerCell("Peak", "peak", true)}
                {showYear && headerCell("Year", "year", true)}
              </tr>
            </thead>
            <tbody>
              {sortedRows.map((r, i) => (
                <tr key={`${r.song}-${r.code}-${i}`} className={r.peak === 1 ? styles.rowOne : ""}>
                  <td className={styles.tdSong}>
                    {/* The tile beside the title and credit, not above them:
                        a block title after an inline-block tile wrapped under
                        it, so every row stood 77px tall with the tile alone on
                        its first line (live debug 15 Oct 2026, cb-2). */}
                    <div className={styles.tSongCell}>
                      <span
                        className={styles.tCover}
                        aria-hidden="true"
                        {...coverTile(cover(r.song), r.song, 64, spotifyImage)}
                      />
                      <span className={styles.tSongText}>
                        <span className={styles.tSong}>
                          {releasePathFor(links, r.song, kindOf(r.type)) ? (
                            <Link href={releasePathFor(links, r.song, kindOf(r.type))!} className={styles.tSongLink}>
                              {r.song}
                            </Link>
                          ) : (
                            r.song
                          )}
                          {r.type === "Album" ? <span className={styles.albumTag}>Album</span> : null}
                        </span>
                        {r.credit ? <span className={styles.tCredit}>{r.credit}</span> : null}
                      </span>
                    </div>
                  </td>
                  <td className={styles.tdChart} data-label="Chart">
                    <span>
                      <span className={styles.flag}>{countries[r.code].flag}</span>
                      <span className={styles.tCountry}>{countries[r.code].name}</span>
                    </span>
                  </td>
                  <td className={`${styles.tdPeak} ${PK_CLASS[chartTier(r.peak)] ?? ""}`} data-label="Peak">#{r.peak}</td>
                  {showYear && <td className={styles.tdYear} data-label="Year">{r.year}</td>}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
