"use client"; // the three chips filter every body's nominations

import { useEffect, useState } from "react";
import Link from "./SiteLink";
import styles from "./mobileAwards.module.css";
import ScrollRail from "./ScrollRail";
import DockIndex, { type DockItem } from "./DockIndex";
import type { Ceremony, Honour } from "../data/awards";
import MobileMenuButton from "./MobileMenuButton";
import BackLink from "./BackLink";
import MobileProvenance from "./MobileProvenance";
import MobileFaqSection from "./MobileFaqSection";
import type { Faq } from "./FaqList";
import { onDeepLinkChange, readDeepLink } from "../lib/deepLink";

/**
 * Mobile screen 11 — Awards & nominations.
 *
 * Built from designs/mobile/Burna Boy Stats - Mobile Deep Pages.dc.html, screen
 * 11 and its `awards()` method. Its own screen, not the shared deep-page
 * grammar: this is a nomination *ledger* — every body, every year, every
 * category, won or not — which the shared single-row list cannot carry.
 *
 * The design's mock shows six bodies because that is what fits a mockup; the
 * real screen renders all of them, per the README's data-parity rule.
 */

type Filter = "all" | "wins" | "noms";

/** A body's heading id — where #body=<name> lands on this screen. */
const awardBodyAnchor = (name: string) =>
  `award-body-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;

/** The head of the body list (its count line), where the dock's "All {n}" lands. */
const LIST_HEAD = "m-award-bodies";

export default function MobileAwards({
  ceremonies,
  majors,
  honours,
  stats,
  wins,
  footNote,
  faqs,
}: {
  /** `label` is a shorter heading (page.tsx's SHORT_NAME); `name` stays the
   *  data's, because the #body= anchor is built from it. */
  ceremonies: (Ceremony & { label?: string })[];
  /** The bodies the dock leads with, before "All {n}" (data/awards
   *  DOCK_MAJORS, the list's first tier). */
  majors: readonly string[];
  honours: Honour[];
  stats: { value: string; label: string; note: string }[];
  wins: number;
  footNote: string;
  /** The page's own FAQ. Its desktop copy is inside `.desktopOnly`, so without
   *  these the FAQPage node this route emits at every width promises a phone
   *  reader answers the phone never shows — see MobileFaqSection. */
  faqs: Faq[];
}) {
  const [filter, setFilter] = useState<Filter>("all");

  // #body=<name> is search's link for an award body. This screen has no body
  // filter to set, so it brings that body's heading into view instead — on
  // arrival and whenever the fragment changes. Search used to send every body
  // to the top of the page (24 Sep 2026). Skipped when this layout is not the
  // one on screen.
  useEffect(() => {
    const land = () => {
      const b = readDeepLink("body", false);
      const el = b ? document.getElementById(awardBodyAnchor(b)) : null;
      if (el?.getClientRects().length) el.scrollIntoView({ block: "start" });
    };
    land();
    return onDeepLinkChange(land);
  }, []);

  const bodies = ceremonies
    .map((c) => ({
      name: c.name,
      label: c.label ?? c.name,
      wins: c.noms.filter((n) => n.won).length,
      total: c.noms.length,
      // Year order, as the desktop explorer sorts them: the data is in entry
      // order, and AFRIMMA's read 2026 ×4, 2018, 2019 … (5 Oct 2026, records-14).
      rows: c.noms
        .filter((n) => (filter === "all" ? true : filter === "wins" ? n.won : !n.won))
        .sort((a, b) => a.year - b.year),
    }))
    .filter((b) => b.rows.length > 0);

  // Nominations whose result was never published: in no percentage (awards.ts's `noResult`).
  const unpublished = ceremonies.reduce((n, c) => n + c.noms.filter((x) => x.noResult && !x.won).length, 0);

  const shown = bodies.reduce((n, b) => n + b.rows.length, 0);
  const noun =
    filter === "wins"
      ? shown === 1
        ? "win"
        : "wins"
      : filter === "noms"
        ? shown === 1
          ? "nomination (no win)"
          : "nominations, no win"
        : shown === 1
          ? "nomination"
          : "nominations";

  // The docking index (J4-6/J4-7, fix 90): every body the filter shows, in
  // the list's own order (the weight order, so the six majors lead), with the
  // body in view as the current chip; after the majors, "All {n}", a jump to
  // the head of the list with no glyph (fixes 7, 81 and 83).
  const toChip = (b: (typeof bodies)[number]): DockItem => ({ id: awardBodyAnchor(b.name), label: b.label, count: b.wins });
  const afterMajors = bodies.findIndex((b) => !majors.includes(b.name));
  const cut = afterMajors < 0 ? bodies.length : afterMajors;
  const dock: DockItem[] = [
    ...bodies.slice(0, cut).map(toChip),
    { id: LIST_HEAD, label: `All ${bodies.length}` },
    ...bodies.slice(cut).map(toChip),
  ];

  const chips: { key: Filter; label: string }[] = [
    { key: "all", label: `All ${ceremonies.reduce((n, c) => n + c.noms.length, 0)}` },
    { key: "wins", label: "Wins only" },
    { key: "noms", label: "Nominated" },
  ];

  return (
    <div className={styles.screen}>
      <div className={styles.backBar}>
        <BackLink href="/records" aria-label="Back" className={styles.backBtn}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </BackLink>
        <span className={styles.backLabel}>Awards</span>
        <span className={styles.badge}>{wins} wins</span>
        <MobileMenuButton />
      </div>

      <div className={styles.hero}>
        <div className={styles.kicker}>Decorated</div>
        {/* The page's <h1>. Both layouts sit in the DOM at once, so the document
            carries two — one per layout, and only ever one is visible. The SEO
            gate checks that pairing rather than a bare count. */}
        <h1 className={styles.title}>
          Awards &amp; <span className={styles.gold}>nominations</span>
        </h1>
        <p className={styles.lede}>{footNote}</p>
      </div>

      <div className={styles.statGrid}>
        {stats.map((s) => (
          <div key={s.label} className={styles.statCell}>
            <div className={styles.statValue}>{s.value}</div>
            <div className={styles.statLabel}>{s.label}</div>
            <div className={styles.statNote}>{s.note}</div>
          </div>
        ))}
      </div>

      <ScrollRail className={styles.rail} label="Filter nominations">
        {chips.map((c) => (
          <button
            key={c.key}
            type="button"
            aria-pressed={filter === c.key}
            className={`${styles.chip} ${filter === c.key ? styles.chipOn : ""}`}
            onClick={() => setFilter(c.key)}
          >
            {c.label}
          </button>
        ))}
      </ScrollRail>

      <div id={LIST_HEAD} className={styles.metaBar}>
        <span>
          {shown} {noun} · {bodies.length} {bodies.length === 1 ? "body" : "bodies"}
        </span>
        <span className={styles.legend}>
          <span className={styles.legendDot} aria-hidden="true" />
          Won
        </span>
      </div>

      <DockIndex label="Jump to an award body" items={dock} />

      {bodies.map((b) => (
        <div key={b.name} id={awardBodyAnchor(b.name)}>
          <div className={styles.bodyHead}>
            <h2 className={styles.bodyName}>{b.label}</h2>
            <span className={`${styles.tally} ${b.wins > 0 ? styles.tallyWon : ""}`}>
              {b.wins} of {b.total}
            </span>
            <span className={styles.tallyLabel}>won</span>
          </div>
          {b.rows.map((n, i) => (
            <div key={`${i}-${n.year}-${n.category}`} className={styles.nom}>
              <span className={styles.year}>{n.year}</span>
              <div className={styles.nomMain}>
                <div className={styles.category}>{n.category}</div>
                {/* An em dash where the body names no work — absent, not blank. */}
                <div className={styles.work}>{n.work || "—"}</div>
              </div>
              <span className={`${styles.result} ${n.won ? styles.resultWon : ""}`}>
                {n.won ? "Won" : "Nominated"}
              </span>
            </div>
          ))}
        </div>
      ))}

      <div className={styles.honours}>
        <h2 className={styles.honoursTitle}>Honours &amp; recognitions</h2>
        <p className={styles.honoursNote}>Not counted in the {wins} wins</p>
        <div className={styles.honoursList}>
          {/* The note stays, exactly as it does on desktop. Two BRIT Billion
              Awards share a title, an org AND a year — one for 1bn UK streams,
              one for 2bn — so without the note this list published them as two
              identical rows a reader could not tell apart, and position was the
              only thing disambiguating them. */}
          {honours.map((h, i) => (
            <div key={`${i}-${h.title}`} className={styles.honour}>
              <div className={styles.honourMain}>
                <div className={styles.honourTitle}>{h.title}</div>
                <div className={styles.honourOrg}>{h.org}</div>
                {h.note && <div className={styles.honourNote}>{h.note}</div>}
              </div>
              <span className={styles.honourYear}>{h.year}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Between the honours block and the source note — the desktop layout's
          order exactly (explorer → honours → FAQ → source band), so the two
          layouts read in the same sequence and the note that sources the whole
          page still closes it. */}
      {/* "Common questions", like every other mobile screen — NOT the page's
          own first question. The heading was a verbatim copy of `faqs[0].q`, so
          the phone rendered "How many awards has Burna Boy won?" as the section
          title and then again as the first item directly beneath it. A heading
          that repeats the item under it is not a heading, and it also told a
          reader scanning the screen that the whole section answered one
          question when it answers five. MobileCerts and MobileAfricasBiggest
          both say "Common questions"; this screen was the odd one out.

          KNOWN DIVERGENCE, deliberately left: the desktop copy of this FAQ
          (app/records/awards/page.tsx, the `.faqBand` h2) still prints the
          question, so the two layouts state it differently until that one is
          changed to match. `title` is documented as the desktop heading
          verbatim, and it should be again — but the fix belongs on the side
          that is wrong, and a phone reader should not keep seeing a duplicated
          heading while it waits. */}
      <MobileFaqSection title="Common questions" items={faqs} />

      <MobileProvenance size="p3" className={styles.footSlot}>
        Wins and nominations come from each body&apos;s own winners list, or a news report of
        it. Honours like the
        MFR and TIME 100 are recognitions rather than competitive awards, so they are listed
        separately and not counted in the {wins}.
        {unpublished > 0
          ? ` For ${unpublished} nominations no result was ever published: they count as nominations, and are left out of the percentage.`
          : ""}
      </MobileProvenance>
    </div>
  );
}
