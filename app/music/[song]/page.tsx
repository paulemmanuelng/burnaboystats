import Link from "../../components/SiteLink";
import { notFound } from "next/navigation";
import styles from "./song.module.css";
import KeepExploring from "../../components/KeepExploring";
import FaqList from "../../components/FaqList";
import { pageMetadata, CANONICAL_ORIGIN, BURNA_BOY_REF } from "../../lib/seo";
import { spotifyImage, spotifySrcSet } from "../../lib/spotifyImage";
import { songBySlug, songSlugs, songs, songPageCount, daiDaiStoryPage, type Song } from "../../data/songs";
import { songMetaDescription } from "../../lib/songMeta";
import { allChartItems, CHART_COUNTRIES, chartTier } from "../../data/charts";
import { allItems, COUNTRIES, tierOf } from "../../data/certifications";
import { albumPageByTitle } from "../../data/albumPages";
import { albumYearByTitle } from "../../data/albums";
import { roleTag } from "../../data/songRoles";
import KickerRole from "../../components/KickerRole";
import { CO_LEAD_NOTE } from "../../lib/coLead";
import MobileMenuButton from "../../components/MobileMenuButton";
import BackLink from "../../components/BackLink";
import PickerRail from "./PickerRail";
import HeroFigures from "./HeroFigures";
import { songFigures } from "../../lib/releaseFigures";
import { awardLabel } from "../../lib/awardName";

// Only the known song slugs are valid routes — anything else 404s.
export const dynamicParams = false;

export function generateStaticParams() {
  return songSlugs.map((song) => ({ song }));
}

// Everything derived from the live chart + cert data, looked up by title, so a
// song page never drifts from /records/charts or /certifications.
function songData(song: Song) {
  const chart = allChartItems.find((r) => r.title === song.title);
  const cert = allItems.find((r) => r.title === song.title);

  const entries = chart ? [...chart.entries].sort((a, b) => a.peak - b.peak) : [];
  const countryEntries = entries.filter((e) => e.c !== "GLB" && e.c !== "GLBX");
  const bestPeak = entries.length ? entries[0].peak : null;
  const no1Countries = countryEntries.filter((e) => e.peak === 1).length;

  const certs = cert ? [...cert.certs] : [];
  const tierRank = { diamond: 0, platinum: 1, gold: 2, silver: 3 } as const;
  certs.sort(
    (a, b) => tierRank[tierOf(a.level)] - tierRank[tierOf(b.level)] || (b.x ?? 1) - (a.x ?? 1)
  );

  return { entries, countryEntries, bestPeak, no1Countries, certs };
}

export async function generateMetadata({ params }: { params: Promise<{ song: string }> }) {
  const { song: slug } = await params;
  const song = songBySlug(slug);
  if (!song) return {};
  return pageMetadata({
    title: song.metaTitle,
    description: songMetaDescription(song),
    path: `/music/${song.slug}`,
    // A feature is credited as the release credits it — "Jerusalema" is Master
    // KG's record with Burna Boy on it, and the share title said "Burna Boy" alone.
    shareTitle: `${song.title} — ${song.credit ?? "Burna Boy"}`,
    shareDescription: song.tagline,
  });
}

export default async function SongPage({ params }: { params: Promise<{ song: string }> }) {
  const { song: slug } = await params;
  const song = songBySlug(slug);
  if (!song) notFound();

  const { entries, countryEntries, bestPeak, no1Countries, certs } = songData(song);
  // One count of the charts, in the words the "countries charted" card and the
  // FAQs use: "8 countries + Billboard Global 200". Until 8 Oct 2026 this line
  // read "9 charts" under a card reading "8 countries charted" (design review
  // MU-08, /music/alone).
  // No-break spaces inside each part, so on a phone the line wraps only at
  // "+" or after the "·" (the dot ends a line, never opens one).
  const nb = (s: string) => s.replace(/ /g, "\u00a0");
  const globalCharts = entries.filter((e) => e.c === "GLB" || e.c === "GLBX").map((e) => CHART_COUNTRIES[e.c].body);
  const chartsCounted = [
    countryEntries.length > 0 && `${countryEntries.length} ${countryEntries.length === 1 ? "country" : "countries"}`,
    globalCharts.length === 2 ? "both Billboard Global charts" : globalCharts[0],
  ]
    .filter((x): x is string => Boolean(x))
    .map(nb)
    .join(" + ");
  const credit = song.credit ?? `Burna Boy · ${song.year}`;
  const peakLabel = bestPeak === 1 ? "No. 1" : bestPeak != null ? `No. ${bestPeak}` : "—";

  // Longest unbreakable run in a stat value. Multi-word values ("21 Mar 2019")
  // wrap at the spaces, but a single long word ("Experimental") can't — and at
  // the full display size it overflows the card, so those step down a tier.
  const longestWordLength = (v: string) =>
    Math.max(...v.split(/\s+/).map((w) => w.length));

  // A hashtag is one word to the browser, so the label's overflow-wrap
  // backstop split "#JerusalemaDanceChallenge" at whichever letter met the
  // card's edge: "#JerusalemaDanceCh / allenge" at 390. A <wbr> before each
  // capital inside a hashtag lets the line end between the words it is made
  // of instead. The label's text is unchanged.
  const breakableLabel = (l: string) =>
    l
      .split(/(?<=#[A-Za-z0-9]*[a-z0-9])(?=[A-Z])/)
      .flatMap((part, i) => (i === 0 ? [part] : [<wbr key={i} />, part]));

  // A song the record simply doesn't hold a figure for. The design is explicit
  // that these slots stay on the page as dashes rather than disappearing —
  // an absent record is itself a fact, and a vanished card looks like a bug.
  const historyOnly = entries.length === 0 && certs.length === 0;

  // Auto "by the numbers" from the data, then the song's curated extras.
  // A song with one certification or one No. 1 is common enough that the labels
  // have to agree with their own numbers — "1 countries at No. 1" was showing.
  const plural = (n: number, one: string, many: string) => (n === 1 ? one : many);
  // A curated card that prints the best peak's own figure names the chart it
  // was set on, so the derived "best chart peak worldwide" card would only say
  // it twice — WGFT showed "No. 16" both ways (design review MU-07, 8 Oct 2026).
  const peakTyped = song.extraFacts.some((f) => f.v === peakLabel);
  const autoFacts = [
    countryEntries.length > 0 && {
      v: `${countryEntries.length}`,
      l: plural(countryEntries.length, "country charted", "countries charted"),
      inHero: true,
    },
    bestPeak != null && !peakTyped && { v: peakLabel, l: "best chart peak worldwide", inHero: true },
    no1Countries > 0 && {
      v: `${no1Countries}`,
      l: plural(no1Countries, "country at No. 1", "countries at No. 1"),
    },
    certs.length > 0 && {
      v: `${certs.length}`,
      l: plural(certs.length, "certification worldwide", "certifications worldwide"),
      inHero: true,
    },
    // Live figure — the stats bot keeps this current hourly.
    song.ytViews && { v: song.ytViews, l: song.ytViewsLabel ?? "YouTube views for the official video" },
    song.spotifyStreams && { v: song.spotifyStreams, l: "Spotify streams" },
  ].filter(Boolean) as Fact[];
  // Em dash, not zero. The badge names the reason so the reader doesn't have to
  // guess whether the figure is absent or the page is broken.
  // ONE dash card, not three. The design's rule stands — an absent record is
  // itself a fact and stays on the page as a dash — but three dash cells each
  // badged "History only", under a hero chip saying the same thing, over a
  // footnote saying it a fifth time, read as a page full of missing teeth.
  // The statement now appears once here and once in the hero, and the rest of
  // the grid is the figures the record DOES hold.
  const missingFacts = historyOnly
    ? [
        { v: "—", l: "chart or certification record", missing: true },
        // Gold, like any figure the record does hold — panel F.
        { v: `${song.year}`, l: "released", lead: true },
      ]
    : [];
  type Fact = { v: string; l: string; missing?: boolean; lead?: boolean; inHero?: boolean };
  const facts: Fact[] = [
    ...missingFacts,
    ...autoFacts,
    ...song.extraFacts,
  ].slice(0, 8);
  // From 901 the hero's figure column prints the three derived figures, so
  // their cards here stand down (.inHero; fix 89) and the tint moves to the
  // first card still shown. The phone grid is unchanged (fix 88).
  const wideLead = facts.findIndex((f) => !f.inHero);

  // Wraps at the end of the list, so "next" is never a dead end.
  const nextSong = songs[(songs.findIndex((s) => s.slug === song.slug) + 1) % songs.length];

  const recordingJsonLd = {
    "@context": "https://schema.org",
    "@type": "MusicRecording",
    name: song.title,
    // Split on every separator the credits actually use. Splitting on " ft. "
    // alone published "Burna Boy feat. Travis Scott" as ONE artist name, because
    // two songs are credited with "feat." and everything else with "ft.".
    // Burna Boy himself is the site's one entity, by @id (lib/seo.ts); a guest
    // on the credit stays a plain named node. A comma takes no space before
    // it: "No Limit, Tiakola, Burna Boy & Skread" ("Hello", 12 Dec 2026) is
    // four names, and the old "\s+,\s+" kept the first three as one.
    byArtist: song.credit
      ? song.credit
          .split(/\s*,\s+|\s+(?:ft\.|feat\.|featuring|&)\s+/i)
          .map((name) => name.trim())
          .filter(Boolean)
          .map((name) => (name === BURNA_BOY_REF.name ? BURNA_BOY_REF : { "@type": "MusicGroup", name }))
      : BURNA_BOY_REF,
    // "Single" is songs.ts's placeholder for a track that was never on an album,
    // so publishing it as an album name asserts a release that does not exist.
    // "(EP)" is the site's display suffix, not part of the release's name —
    // the schema gets the bare title and says it is an EP the schema.org way.
    ...(song.album && song.album !== "Single"
      ? {
          inAlbum: {
            "@type": "MusicAlbum",
            name: song.album.replace(/\s*\(EP\)$/, ""),
            ...(/\(EP\)$/.test(song.album) ? { albumReleaseType: "https://schema.org/EPRelease" } : {}),
          },
        }
      : {}),
    datePublished: String(song.year),
    url: `${CANONICAL_ORIGIN}/music/${song.slug}`,
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: song.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: CANONICAL_ORIGIN },
      { "@type": "ListItem", position: 2, name: "Music", item: `${CANONICAL_ORIGIN}/music` },
      { "@type": "ListItem", position: 3, name: song.title, item: `${CANONICAL_ORIGIN}/music/${song.slug}` },
    ],
  };

  return (
    <main id="content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(recordingJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <nav className={styles.crumbs} aria-label="Breadcrumb">
        <Link href="/music">← Music</Link>
        <span aria-hidden="true">/</span>
        <span className={styles.crumbCurrent}>{song.title}</span>
      </nav>

      {/* Screen 26's back bar. Mobile only; the crumbs above take over on
          desktop, which is where the design keeps them. */}
      <div className={styles.mobileBackBar}>
        <BackLink href="/music" aria-label="Back to music" className={styles.mobileBackBtn}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </BackLink>
        <span className={styles.mobileBackLabel}>{song.title}</span>
        <span className={styles.mobileBackYear}>{song.year}</span>
        <MobileMenuButton />
      </div>

      {/* The cover picker — the design's way of moving between songs. Real
          links, so it works without JS and doubles as internal linking.

          Each 30px cover sits in a <picture> for React, not the browser: an
          eager <img> outside one becomes a preload hint, and on 26 Sep 2026
          every song page served fifteen of them for these chips, fetched in
          the same instant as the hero cover — and, because the hints ride in
          the RSC payload, again on every page that prefetched a song.
          display: contents keeps the <img> the chip's flex item.

          And no chip prefetches. A prefetched song page brought its own hero's
          preload hint, so the chips in view fetched seven other songs' 300px
          covers (~210 KB at 1440 DPR1, 640px ones on a phone) on every song
          page, for pages the reader had not asked for (live-site debug, 26 Sep
          2026). The /afrobeats tile walls made the same trade. */}
      <section className={styles.pickerPad}>
        <PickerRail className={styles.picker} current={song.slug} label={`All ${songPageCount} song pages`}>
          {/* Dai Dai's story lives at /dai-dai and leads the hub's song grid,
              so it leads here too — the same chip, linking out (A-38). */}
          <Link href={daiDaiStoryPage.href} className={styles.pick} prefetch={false}>
            <picture style={{ display: "contents" }}>
              <img className={styles.pickCover} src={spotifyImage(daiDaiStoryPage.cover, 64)} alt="" width={30} height={30} />
            </picture>
            {daiDaiStoryPage.title}
            <span className={styles.pickYear}>{daiDaiStoryPage.year}</span>
          </Link>
          {songs.map((s) => (
            <Link
              key={s.slug}
              href={`/music/${s.slug}`}
              className={`${styles.pick} ${s.slug === song.slug ? styles.pickOn : ""}`}
              aria-current={s.slug === song.slug ? "page" : undefined}
              prefetch={false}
            >
              <picture style={{ display: "contents" }}>
                <img className={styles.pickCover} src={spotifyImage(s.cover, 64)} alt="" width={30} height={30} />
              </picture>
              {s.title}
              <span className={styles.pickYear}>{s.year}</span>
            </Link>
          ))}
        </PickerRail>
      </section>

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className={styles.heroPad}>
        <div className={styles.heroCard}>
          {/* The backdrop and the cover each sit in a <picture>, so neither
              is a preload hint and a prefetch of this page fetches no image.
              The cover kept its hint until 5 Oct 2026, and every page whose
              links prefetched a song downloaded its 640px cover on a phone
              (~86–110 KB a song: /updates, and /music/darko for Like to
              Party). Still eager and early in the HTML, where the browser
              finds it on its own; display: contents keeps the boxes. */}
          <picture style={{ display: "contents" }}>
            <img className={styles.heroBackdrop} src={spotifyImage(song.cover, 300)} alt="" aria-hidden="true" />
          </picture>
          <div className={styles.heroScrim} />
          <div className={styles.heroGrid}>
            <picture style={{ display: "contents" }}>
              <img
                className={styles.cover}
                src={spotifyImage(song.cover, 300)}
                srcSet={spotifySrcSet(song.cover)}
                sizes="236px"
                alt={`${song.title} cover`}
                width={236}
                height={236}
              />
            </picture>
            <div>
              <div className={styles.kicker}>
                {albumPageByTitle(song.album) ? (
                  <Link href={`/music/albums/${albumPageByTitle(song.album)!.slug}`}>{song.album}</Link>
                ) : (
                  song.album
                )}
                {` ·\u00a0${albumYearByTitle(song.album) ?? song.year} `}
                {/* His role on the record, by Rule C (Paul, 7 Oct 2026; the
                    way ChartMasters files it): "Lead", "Co-lead with Gunna"
                    or "Featured" — from songRoles, never typed. One unit with
                    its separator (KickerRole), each separator bound to the
                    item after it: live on 7 Oct 2026 a phone broke "Co-" /
                    "lead with DJDS" and started a line on "· Lead". */}
                <KickerRole role={roleTag(song.title)} className={styles.kickerRole} />
              </div>
              <h1 className={`${styles.title} ${song.title.length > 14 ? styles.titleLong : ""}`}>
                {song.title}
              </h1>
              <p className={styles.credit}>{credit}</p>
              {/* "Co-lead with Gunna" over "Gunna ft. Burna Boy" read as a
                  slip; the line says why (design review MU-23, 8 Oct 2026). */}
              {/^Co-lead/.test(roleTag(song.title)) && (
                <p className={styles.coLeadNote}>Co-lead: {CO_LEAD_NOTE}.</p>
              )}
              <p className={styles.tagline}>{song.tagline}</p>
              <div className={styles.heroActions}>
                {song.spotify && (
                  <a className="btn btnPrimary" href={song.spotify} target="_blank" rel="noopener noreferrer">
                    ▶ Play on Spotify ↗
                  </a>
                )}
                {entries.length === 0 && certs.length === 0 && (
                  <span className={styles.storyOnly}>
                    No chart or certification record — history only
                  </span>
                )}
              </div>
            </div>
            <HeroFigures figures={songFigures(song)} />
          </div>
        </div>
        <p className={styles.blurb}>{song.blurb}</p>
      </section>

      {/* ── By the numbers ───────────────────────────────────── */}
      {facts.length > 0 && (
        <section className={styles.sectionPad} aria-labelledby="song-numbers">
          <h2 id="song-numbers" className={styles.h2}>By the numbers</h2>
          <div className={styles.numGrid}>
            {facts.map((f, i) => (
              <div
                key={f.l}
                className={`${styles.numCard} ${i === 0 && !f.missing ? styles.numCardLead : ""} ${
                  i === wideLead && !f.missing ? styles.numCardLeadWide : ""
                } ${f.inHero ? styles.inHero : ""}`}
              >
                <span className={styles.numHead}>
                  <span
                    className={`${styles.numValue} ${
                      f.missing
                        ? styles.numValueMissing
                        : f.lead || i === 0
                          ? styles.numValueLead
                          : ""
                    } ${longestWordLength(f.v) > 9 ? styles.numValueLong : ""}`}
                  >
                    {f.v}
                  </span>
                  {f.missing && <span className={styles.numBadge}>History only</span>}
                </span>
                <span className={styles.numLabel}>{breakableLabel(f.l)}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── Chart peaks ──────────────────────────────────────── */}
      {entries.length > 0 && (
        <section className={styles.sectionPad} aria-labelledby="song-charts">
          <div className={styles.sectionHead}>
            <h2 id="song-charts" className={styles.h2}>Chart peaks</h2>
            <span className={styles.sectionMeta}>
              {`${chartsCounted}\u00a0· best\u00a0No.\u00a0${bestPeak}`}
            </span>
            <div className={styles.legend}>
              <span className={styles.legendItem}>
                <span className={`${styles.legendDot} ${styles.dotOne}`} aria-hidden="true" />
                No. 1
              </span>
              <span className={styles.legendItem}>
                <span className={`${styles.legendDot} ${styles.dotTen}`} aria-hidden="true" />
                Top 10
              </span>
              <span className={styles.legendItem}>
                <span className={`${styles.legendDot} ${styles.dotForty}`} aria-hidden="true" />
                Top 40
              </span>
            </div>
          </div>
          <div className={styles.pills}>
            {entries.map((e) => {
              const c = CHART_COUNTRIES[e.c];
              return (
                <span
                  key={e.c}
                  className={`${styles.peak} ${styles[chartTier(e.peak)]}`}
                  title={`${c.name} — ${c.body}`}
                >
                  <span className={styles.flag} aria-hidden="true">{c.flag}</span>#{e.peak}
                  <span className={styles.peakName}>{c.name}</span>
                </span>
              );
            })}
          </div>
          <p className={styles.source}>
            Peak positions on each country&apos;s principal official chart. See the full{" "}
            <Link href="/records/charts">chart records</Link>.
          </p>
        </section>
      )}

      {/* ── Certifications ───────────────────────────────────── */}
      {certs.length > 0 && (
        <section className={styles.sectionPad} aria-labelledby="song-certs">
          <div className={styles.sectionHead}>
            <h2 id="song-certs" className={styles.h2}>Certifications</h2>
            {/* "certs" on phones only, where the full word wrapped the head
                at 320 (Paul, "defaults", 10 Oct 2026); desktop unchanged. */}
            <span className={styles.sectionMeta}>
              <span className={styles.desktopOnlyInline}>
                {certs.length} {certs.length === 1 ? "certification" : "certifications"}
              </span>
              <span className={styles.phoneOnlyInline}>
                {certs.length} {certs.length === 1 ? "cert" : "certs"}
              </span>
            </span>
          </div>
          <div className={styles.pills}>
            {certs.map((cert) => {
              const c = COUNTRIES[cert.c];
              return (
                <span
                  key={cert.c}
                  className={`${styles.cert} ${styles[tierOf(cert.level)]}`}
                  title={`${c?.name ?? cert.c} — ${awardLabel(cert)}`}
                >
                  <span className={styles.flag} aria-hidden="true">{c?.flag}</span>
                  {awardLabel(cert)}
                  <span className={styles.certCountry}>{c?.name ?? cert.c}</span>
                </span>
              );
            })}
          </div>
          <p className={styles.source}>
            Official certifications (RIAA, BPI, SNEP, and more). See{" "}
            <Link href="/certifications">all certifications</Link>.
          </p>
        </section>
      )}

      {/* ── FAQ ──────────────────────────────────────────────── */}
      {/* Deliberately NOT .desktopOnly. The FAQPage structured data above is
          emitted at every width, but this section used to sit inside that
          wrapper — display: none below 900px. So the 32 questions across these
          14 pages ("Is 'Last Last' certified?", "How high did it chart?") were
          answered for a laptop reader and withheld from a phone reader who had
          searched that exact question and landed here. Googlebot renders at
          phone width too, so the schema was describing content the crawler
          could not see, and markup that does not match the page is a spam
          signal rather than a ranking one.
          Flat list on a laptop, every answer open: nobody arrives at a song
          page wanting to tap a question they already asked.
          On a phone the questions fold — asked for by the owner, and the reason
          it does not reinstate the bug above is in FaqList: it renders this
          same open list on the server and collapses only after mount, so the
          answers are in the HTML either way and a reader with no JavaScript
          still gets all of them. The first one stays open. */}
      <section className={styles.sectionPad} aria-labelledby="song-faq">
        <h2 id="song-faq" className={styles.h2}>Frequently asked</h2>
        <FaqList
          items={song.faqs}
          classes={{
            list: styles.faqList,
            item: styles.faqItem,
            q: styles.faqQ,
            a: styles.faqA,
          }}
        />
      </section>

      {/* ── Onward ───────────────────────────────────────────── */}
      {song.spotify && (
        <div className={styles.mobileActionBar}>
          <a
            className={styles.mobilePrimary}
            href={song.spotify}
            target="_blank"
            rel="noopener noreferrer"
          >
            ▶ Play on Spotify
          </a>
          <Link href="/share" aria-label="Make a stat card" className={styles.mobileShare}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7" />
              <path d="M12 3v12" />
              <path d="m7 8 5-5 5 5" />
            </svg>
          </Link>
        </div>
      )}

      <section className={styles.onward}>
        <Link href="/music" className="btn btnSecondary">← Full discography</Link>
        <Link href={`/music/${nextSong.slug}`} className="btn btnPrimary">
          Next song: {nextSong.title}{" "}→
        </Link>
        <Link href="/dai-dai" className="btn btnSecondary">The Dai Dai story ↗</Link>
      </section>

      <div className={styles.desktopOnly}>
        <KeepExploring current="/music" />
      </div>
    </main>
  );
}
