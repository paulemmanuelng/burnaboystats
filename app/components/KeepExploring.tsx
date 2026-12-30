import TrackedLink from "./TrackedLink";
import styles from "./KeepExploring.module.css";
import { exploreFor } from "../lib/links";
import { totalAwards, countryCount } from "../data/certifications";
import { chartEntryCount, numberOnes } from "../data/charts";
import { tours } from "../data/tours";
import { albums } from "../data/albums";
import { careerYears } from "../data/timeline";
import { numberWord } from "../lib/homeData";
import { siteHref } from "../lib/faveiqMove";

// The record tour by gross — the tile typed "$30.46M" while the hub beside it
// derived the same figure, and a typed copy follows nothing.
const grossOf = (g?: string) => (g ? Number.parseFloat(g.replace(/[^0-9.]/g, "")) : 0);
const topTour = [...tours].sort((a, b) => grossOf(b.gross) - grossOf(a.gross))[0];

type SectionLink = { href: string; title: string; desc: string };

// Server component, so importing the (large) certifications data here stays on
// the server and is never shipped to the browser — the numbers below auto-update.
export const sectionLinks: Record<string, SectionLink> = {
  home: { href: "/", title: "Home", desc: "Start here" },
  music: { href: "/music", title: "The Music", desc: `${albums.length} albums, EPs & every hit` },
  certifications: {
    href: "/certifications",
    title: "Certifications",
    desc: `${totalAwards()} certifications across ${countryCount} countries`,
  },
  records: { href: "/records", title: "Career Records", desc: "Charts, awards & tours" },
  charts: {
    href: "/records/charts",
    title: "Chart Records",
    desc: `${chartEntryCount} chart entries · ${numberOnes} No. 1s worldwide`,
  },
  tours: { href: "/records/tours", title: "Tours & Live", desc: `${topTour.gross} — the biggest African tour` },
  about: { href: "/about", title: "About Burna Boy", desc: "Bio & career timeline" },
  timeline: { href: "/timeline", title: "Career Timeline", desc: `${numberWord(careerYears)} years, era by era` },
  afrobeats: { href: siteHref("/afrobeats"), title: "The Afrobeats Board", desc: "The genre's biggest, counted by one rule" },
  "dai-dai": { href: "/dai-dai", title: "The Dai Dai Story", desc: "The World Cup song that conquered 2026" },
  "africas-biggest": { href: siteHref("/records/africas-biggest"), title: "Africa's Biggest", desc: "Streams, sales, box office & awards" },
  share: { href: "/share", title: "Stat Cards", desc: "Download a card & share the numbers" },
  "live-charts": {
    href: "/live-charts",
    title: "Live Charts",
    desc: "Where he's charting right now",
  },
  analysis: {
    href: "/analysis",
    title: "Chart Analysis",
    desc: "Four findings the totals hide",
  },
  api: { href: "/api", title: "Open Data API", desc: "Every figure as free JSON" },
  "by-the-numbers": {
    href: "/records/by-the-numbers",
    title: "By the Numbers",
    desc: "The whole career, quotable",
  },
  methodology: {
    href: "/methodology",
    title: "Methodology",
    desc: "Where every figure comes from",
  },
};

/** The Spanish edition's words for the sections /dai-dai/es sends readers to
 *  (A-24, Paul, 24 Sep 2026). The pages behind them are English; only the rail
 *  is translated, as the outro buttons beside it are. A key with no entry here
 *  falls back to the English card. Figures come from the same data. */
export const sectionLinksEs: Record<string, { title: string; desc: string }> = {
  "live-charts": { title: "Listas en vivo", desc: "Dónde está en las listas ahora mismo" },
  charts: {
    title: "Récords en listas",
    desc: `${chartEntryCount} entradas en listas · ${numberOnes} números 1 en el mundo`,
  },
  share: { title: "Tarjetas de cifras", desc: "Descarga una tarjeta y comparte las cifras" },
};

/** Where a page with no `exploreFor` list of its own is sent. Named and exported
 *  so the link-integrity test can hold the fallback to the same rules as the
 *  authored lists — a page falling through to it must not be one of these three. */
export const DEFAULT_EXPLORE = ["music", "certifications", "records"];

// A "what to look at next" block — shown at the bottom of each page so
// visitors click deeper into the site instead of leaving after one page.
export default function KeepExploring({ current, lang = "en" }: { current: string; lang?: "en" | "es" }) {
  const keys = exploreFor[current] || DEFAULT_EXPLORE;
  const links = keys
    .map((k) => (sectionLinks[k] ? { ...sectionLinks[k], ...(lang === "es" ? sectionLinksEs[k] : {}) } : undefined))
    .filter((l): l is SectionLink => Boolean(l));

  // The block's spacing is the module's .wrap margins (64px above, 80px
  // below; 36px/56px on phones). They lost a specificity tie with .container's
  // `0 auto` until 23 Sep 2026 and were then removed, which left the block
  // jammed under the content and flush on the footer. The owner asked for the
  // spacing back on 24 Sep 2026: the rule is .wrap.wrap now, so it outranks
  // .container whichever stylesheet loads first. tests/rootLayoutCss.test.ts.
  return (
    <nav className={`container ${styles.wrap}`} aria-label={lang === "es" ? "Explora más páginas" : "Explore more pages"}>
      <p className={styles.eyebrow}>{lang === "es" ? "Sigue explorando" : "Keep exploring"}</p>
      <div className={styles.grid}>
        {links.map((l) => (
          <TrackedLink
            key={l.href}
            href={l.href}
            className={styles.card}
            event="gateway_click"
            props={{ from: current, to: l.href }}
          >
            <span>
              <span className={styles.title}>{l.title}</span>
              <span className={styles.desc}>{l.desc}</span>
            </span>
            <span className={styles.arrow} aria-hidden="true">→</span>
          </TrackedLink>
        ))}
      </div>
    </nav>
  );
}
