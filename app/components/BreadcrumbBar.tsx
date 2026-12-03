import Link from "./SiteLink";
import type { ReactNode } from "react";
import styles from "./breadcrumbBar.module.css";
import { SEGMENT_LABELS } from "../lib/seo";
import { movedTo, siteHref } from "../lib/faveiqMove";

/**
 * The visible breadcrumb bar the design puts under the nav on every deep page.
 *
 * Server-rendered from the path the page passes in, so it costs no client JS —
 * the JSON-LD twin in the root layout stays where it is. Labels come from the
 * same map the structured data uses, so the two can never disagree.
 */
export default function BreadcrumbBar({
  path,
  leaf,
  parents = [],
  aside,
}: {
  path: string;
  leaf?: string;
  /** Held at the bar's right end — the map's P1 (J1-11), so nothing above
   *  the map grows: the bar stays 12 + 24 + 12 + 1 = 49px, on one row at
   *  1240 and up (the 901–1239 band can take a second row). */
  aside?: ReactNode;
  /** Crumbs that sit between Home and the path's own — a page filed under a
   *  section its URL does not spell (/compare lives under Certifications).
   *  Its JSON-LD twin must list the same. */
  parents?: { label: string; href: string }[];
}) {
  const segments = path.split("/").filter(Boolean);
  const stays = movedTo(path) === null;
  if (segments.length === 0) return null;

  const crumbs: { label: string; href: string }[] = [...parents];
  let acc = "";
  for (const seg of segments) {
    acc += `/${seg}`;
    // Launch day (S2): a page that stays here (Burna Boy's pairs, under
    // /compare) points a crumb that moved straight at FaveIQ; a moved page,
    // never served now, keeps its trail as it was (app/lib/faveiqMove.ts).
    crumbs.push({ label: SEGMENT_LABELS[seg] ?? seg, href: stays ? siteHref(acc) : acc });
  }
  const last = crumbs.pop()!;
  // A leaf the slug cannot spell ("Burna Boy vs Wizkid"); the page that knows
  // it passes it in, and its JSON-LD twin says the same.
  if (leaf) last.label = leaf;

  return (
    <nav aria-label="Breadcrumb" className={styles.bar}>
      <div className={styles.inner}>
        <Link href="/">Home</Link>
        {crumbs.map((c) => (
          <span key={c.href} className={styles.crumb}>
            <span className={styles.sep} aria-hidden="true">/</span>
            <Link href={c.href}>{c.label}</Link>
          </span>
        ))}
        <span className={styles.sep} aria-hidden="true">/</span>
        <span aria-current="page" className={styles.current}>{last.label}</span>
        {aside && <div className={styles.aside}>{aside}</div>}
      </div>
    </nav>
  );
}
