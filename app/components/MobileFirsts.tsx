import Link from "./SiteLink";
import styles from "./mobileFirsts.module.css";
import MobileProvenance from "./MobileProvenance";
import MobileSections, { type Section } from "./MobileSections";
import DockIndex from "./DockIndex";
import MobileMenuButton from "./MobileMenuButton";
import BackLink from "./BackLink";
import type { ReactNode } from "react";

/**
 * Mobile screen 15 — Firsts & records.
 *
 * Built from designs/mobile/Burna Boy Stats - Mobile Deep Pages.dc.html, screen
 * 15. Every category open in full under a docking index (J4-Q3, Job 4 ·
 * J4-10), sharing the same `sectioned()` shell as screen 13 — but with screen
 * 15's own row: the milestone and its detail line headline-first, the year a
 * mono ink label at the right with the row's "Proof ↗" under it (J4-7, fixes
 * 85 and 96).
 *
 * No stat strip: the design runs the hero straight into the categories, because
 * the count is already in the lede and the back bar. No bottom bar either —
 * the handoff's action-bar table calls this screen "No bar. Full list."
 *
 * /records/film-tv-brands (23 Dec 2026) is the same screen with its own words
 * and, after the list, its questions (`children`). Left out, every word is
 * screen 15's.
 */
export default function MobileFirsts({
  total,
  lede,
  sections,
  sourceNote,
  backLabel = "Firsts",
  kicker = "Record-breaking",
  title = ["Firsts &", "records"],
  children,
}: {
  total: number;
  lede: string;
  sections: Section[];
  sourceNote: string;
  backLabel?: string;
  kicker?: string;
  /** The heading's plain words, then its last ones in gold. */
  title?: readonly [string, string];
  children?: ReactNode;
}) {
  return (
    <div className={styles.screen}>
      <div className={styles.backBar}>
        <BackLink href="/records" aria-label="Back" className={styles.backBtn}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </BackLink>
        <span className={styles.backLabel}>{backLabel}</span>
        <span className={styles.badge}>{total}</span>
        <MobileMenuButton />
      </div>

      <div className={styles.hero}>
        <div className={styles.kicker}>{kicker}</div>
        {/* The page's <h1>. Both layouts sit in the DOM at once, so the document
            carries two — one per layout, and only ever one is visible. The SEO
            gate checks that pairing rather than a bare count. */}
        <h1 className={styles.title}>
          {title[0]} <span className={styles.gold}>{title[1]}</span>
        </h1>
        <p className={styles.lede}>{lede}</p>
      </div>

      {/* The docking index (J4-6): one chip per category, in the flow under
          the hero, then docked under the back bar. */}
      <DockIndex
        label="Jump to a category"
        items={sections.map((s) => ({ id: s.id, label: s.name, count: s.rows.length }))}
      />

      <MobileSections sections={sections} variant="plain" />

      {children}

      <MobileProvenance size="p3" className={styles.footSlot}>
        {sourceNote}
      </MobileProvenance>
    </div>
  );
}
