import Link from "../../components/SiteLink";
import styles from "./awards.module.css";
import Provenance from "../../components/Provenance";
import KeepExploring from "../../components/KeepExploring";
import AwardExplorer from "../../components/AwardExplorer";
import BreadcrumbBar from "../../components/BreadcrumbBar";
import MobileAwards from "../../components/MobileAwards";
import { totalWins, totalNominations, decidedNominations, pendingNominations, noResultNominations, ceremonyCount, honours, honourCount, grammyWins, ceremonies, rankedCeremonies, DOCK_MAJORS, AWARDS_EDITED_MONTH } from "../../data/awards";
import { pageMetadata, CANONICAL_ORIGIN } from "../../lib/seo";

export const metadata = pageMetadata({
  // Lead the description with the number: the top query cluster in Search
  // Console is "how many awards does burna boy have (in total)" — high
  // impressions, ~0% CTR — so the snippet must answer it outright.
  title: `Burna Boy Awards: ${totalWins} Wins — Grammy, BET, Headies & AFRIMA`,
  description:
    `Burna Boy has won ${totalWins} awards from ${totalNominations} nominations across ${ceremonyCount} award bodies — a 2021 Grammy, plus BET, MOBO, Headies & AFRIMA wins. Every award, filterable.`,
  path: "/records/awards",
  shareTitle: "Burna Boy Awards & Nominations",
  shareDescription: "His Grammy win, BET, MOBO, Headies, AFRIMA and more.",
});

// Wins for a named body, derived so the FAQ can never drift from the data.
const winsBy = (name: string) =>
  ceremonies.find((c) => c.name === name)?.noms.filter((n) => n.won).length ?? 0;
const grammyNoms = ceremonies.find((c) => c.name === "Grammy Awards")?.noms.length ?? 0;

// Answer-first Q&A aimed at the exact award questions searchers ask. Kept
// data-driven so a new win updates the answers and the structured data at once.
const faqs: { q: string; a: string }[] = [
  {
    q: "How many awards has Burna Boy won?",
    a: `Burna Boy has won ${totalWins} competitive awards from ${totalNominations} nominations across ${ceremonyCount} award bodies, plus ${honourCount} honours and special recognitions. His wins include a 2021 Grammy, ${winsBy("BET Awards")} BET Awards, ${winsBy("MOBO Awards")} MOBO Awards, ${winsBy("The Headies")} Headies and ${winsBy("All Africa Music Awards (AFRIMA)")} AFRIMA awards.`,
  },
  {
    q: "How many Grammys does Burna Boy have?",
    a: `Burna Boy has won ${grammyWins} Grammy — Best Global Music Album at the 2021 ceremony, for Twice as Tall — from ${grammyNoms} career Grammy nominations.`,
  },
  {
    q: "Has Burna Boy won a Grammy?",
    a: `Yes. Burna Boy won Best Global Music Album at the 2021 Grammy Awards for Twice as Tall — the first winner of that renamed category — and has ${grammyNoms} Grammy nominations in total.`,
  },
  {
    q: "What are Burna Boy's biggest award wins?",
    a: `His 2021 Grammy for Best Global Music Album is the headline, alongside ${winsBy("BET Awards")} BET Awards, a Billboard Music Award for Top Afrobeats Artist, ${winsBy("MOBO Awards")} MOBO Awards, ${winsBy("The Headies")} Headies and ${winsBy("All Africa Music Awards (AFRIMA)")} AFRIMA awards — ${totalWins} in total.`,
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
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
    { "@type": "ListItem", position: 2, name: "Career Records", item: `${CANONICAL_ORIGIN}/records` },
    { "@type": "ListItem", position: 3, name: "Awards & Nominations", item: `${CANONICAL_ORIGIN}/records/awards` },
  ],
};

// The six bodies from the design's "most-decorated stages" list. The bodies
// and their figures are derived; SHORT_NAME only shortens what the design
// shortened for the row width ("AFRIMMA", not the full registered name).
const SHORT_NAME: Record<string, string> = {
  "Soundcity MVP Awards Festival": "Soundcity MVP",
  "African Muzik Magazine Awards (AFRIMMA)": "AFRIMMA",
  "All Africa Music Awards (AFRIMA)": "AFRIMA",
  "Nigeria Entertainment Awards": "Nigeria Entertainment",
};

// Every award body, heaviest first: `rankedCeremonies`, the order the desktop
// explorer lists them in too. This screen sorted by most wins (the Headies
// first, the Grammys 35th) until Paul's ruling of 14 Oct 2026, "grammy is way
// too down the page"; the tiers and the ruling are in awards.ts. SHORT_NAME
// only shortens what the design shortened, and only the heading: it rides as
// `label`, so `name` (and the #body= anchor built from it) stays the data's.
// Overwriting `name` gave AFRIMA the id "award-body-afrima", while search
// links the full name, so four bodies' links landed nowhere (14 Oct 2026).
const mobileCeremonies = rankedCeremonies.map((c) => ({ ...c, label: SHORT_NAME[c.name] }));

export default function AwardsPage() {
  return (
    <main id="content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      {/* Mobile is screen 11 — a nomination ledger, not a summary. Every body,
          every year, every category, won or not, plus the honours block; the
          shared deep-page grammar has one row per item and could not carry it.
          The design's mock shows six bodies because that is what fits a mockup;
          the real screen renders all of them.
          `faqs` is not decoration. The FAQPage node above goes out at every
          width but its answers were rendered only in the `.desktopOnly` half
          below, which is display:none on a phone — so the schema promised
          Googlebot (which renders at phone width) and every phone reader an
          answer this page did not show them, "How many awards has Burna Boy
          won?" included. The desktop half cannot simply be un-hidden here; the
          answers had to come to the screen. */}
      <MobileAwards
        ceremonies={mobileCeremonies}
        majors={DOCK_MAJORS}
        honours={honours}
        faqs={faqs}
        wins={totalWins}
        footNote={`${totalWins} wins — including the 2021 Grammy for Twice as Tall — from ${totalNominations} nominations across ${ceremonyCount} award bodies, plus ${honourCount} honours & special recognitions.`}
        stats={[
          { value: String(totalWins), label: "Wins", note: "career total" },
          {
            value: String(totalNominations),
            label: "Nominations",
            // Of DECIDED nominations — a pending ceremony's are neither won nor
            // lost — and it says so, as /records/visualized does: "35% strike
            // rate" under 249 read as 83 of 249, which is 33% (REC-8, 15 Oct 2026).
            // A comma, not a "·": at 390 the note takes two lines, and a dot
            // would end the first one.
            note:
              pendingNominations > 0
                ? `${Math.round((totalWins / decidedNominations) * 100)}% of ${decidedNominations} decided, ${pendingNominations} pending`
                : `${Math.round((totalWins / decidedNominations) * 100)}% strike rate`,
          },
          { value: String(ceremonyCount), label: "Award bodies", note: "worldwide" },
          {
            value: String(grammyWins),
            label: grammyWins === 1 ? "Grammy" : "Grammys",
            note: `from ${grammyNoms} noms`,
          },
        ]}
      />

      <div className={styles.desktopOnly}>
        <BreadcrumbBar path="/records/awards" />

        {/* ── Hero ─────────────────────────────────────────────── */}
        <section className={styles.hero}>
          <div className={styles.wide}>
            <div className={styles.eyebrow}>
              <span className={styles.eyebrowRule} aria-hidden="true" />
              The trophy cabinet
            </div>
            <h1 className={styles.h1}>
              Awards <span className="inkText">&amp; Nominations</span>
            </h1>
            <p className={styles.lede}>
              From the Grammys to the Headies — every win and nod, verified. A 2021 Grammy
              for <em>Twice as Tall</em>, {winsBy("BET Awards")} BET Awards,{" "}
              {winsBy("MOBO Awards")} MOBO Awards, {winsBy("The Headies")} Headies and{" "}
              {winsBy("All Africa Music Awards (AFRIMA)")} AFRIMA awards, across{" "}
              {ceremonyCount} award bodies.
            </p>
            <div className={styles.heroActions}>
              <Link href="/records/visualized#awards" className="btn btnSecondary">
                See wins by award body ↗
              </Link>
            </div>
          </div>
        </section>

        {/* ── Headline strip ───────────────────────────────────── */}
        <section className={styles.headlineBand}>
          <div className={styles.headlineGrid}>
            <div className={styles.headlineCell}>
              <div className={`${styles.headlineValue} ${styles.winInk}`}>{grammyWins}</div>
              <div className={styles.headlineLabel}>
                Grammy {grammyWins === 1 ? "win" : "wins"}
              </div>
            </div>
            <div className={styles.headlineCell}>
              <div className={styles.headlineValue}>{totalWins}</div>
              <div className={styles.headlineLabel}>Award wins</div>
            </div>
            <div className={styles.headlineCell}>
              <div className={styles.headlineValue}>{ceremonyCount}</div>
              <div className={styles.headlineLabel}>Award bodies</div>
            </div>
            <div className={styles.headlineCell}>
              <div className={styles.headlineValue}>{honourCount}</div>
              <div className={styles.headlineLabel}>Honours &amp; recognitions</div>
            </div>
          </div>
        </section>

        {/* ── Filters + ceremonies ─────────────────────────────── */}
        <div id="award-explorer">
          <AwardExplorer />
        </div>

        {/* ── Honours ──────────────────────────────────────────── */}
        <section className={styles.honoursBand}>
          <div className={styles.wide}>
            <h2 className={styles.h2}>Honours &amp; special recognitions</h2>
            <div className={styles.honourGrid}>
              {/* The note stays. Two BRIT Billion Awards share a title, an
                  org and a year — one for 1bn UK streams, one for 2bn — so
                  without it they render as two identical cards. */}
              {honours.map((h, i) => (
                <div key={`${h.title}-${h.year}-${i}`} className={styles.honourCard}>
                  <span className={styles.honourTitle}>{h.title}</span>
                  <span className={styles.honourOrg}>{h.org} · {h.year}</span>
                  {h.note && <span className={styles.honourNote}>{h.note}</span>}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ ──────────────────────────────────────────────── */}
        {/* The laptop copy. It stays inside .desktopOnly — this wrapper holds
            the whole desktop page, so un-hiding it the way /music/[song] was
            un-hidden would paint the entire desktop tree on a phone. The phone
            copy is the same `faqs` array, rendered by MobileAwards at the top
            of this file, which is what stops the FAQPage node above promising
            a phone reader an answer the page withholds. */}
        <section className={styles.faqBand}>
          <div className={styles.wide}>
            <h2 className={styles.h2}>How many awards has Burna Boy won?</h2>
            <div className={styles.faqGrid}>
              {faqs.map((f) => (
                <div key={f.q} className={styles.faqItem}>
                  <h3 className={styles.faqQ}>{f.q}</h3>
                  <p className={styles.faqA}>{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Source ───────────────────────────────────────────── */}
        <section className={styles.sourceBand}>
          <div className={styles.wide}>
            <Provenance size="p3">
              Includes a 2021 Grammy win (Best Global Music Album, <em>Twice as Tall</em>)
              and {grammyNoms} Grammy nominations in total. Compiled and verified against
              each ceremony&apos;s results, last updated {AWARDS_EDITED_MONTH}; nominations are listed even where the
              award went elsewhere. Nominations at ceremonies still to be held stay listed
              as nominations until the results are confirmed.
              {noResultNominations > 0
                ? ` For ${noResultNominations} nominations no result was ever published: they count as nominations, and are left out of the percentage.`
                : ""}
            </Provenance>
            <Link href="/records" className={`btn btnSecondary ${styles.back}`}>
              ← Career Records
            </Link>
          </div>
        </section>

        <KeepExploring current="/records/awards" />
      </div>
    </main>
  );
}
