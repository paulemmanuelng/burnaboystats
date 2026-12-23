import Link from "../../components/SiteLink";
import styles from "../firsts/firsts.module.css";
import own from "./filmTvBrands.module.css";
import Provenance from "../../components/Provenance";
import KeepExploring from "../../components/KeepExploring";
import BreadcrumbBar from "../../components/BreadcrumbBar";
import MobileFirsts from "../../components/MobileFirsts";
import MobileFaqSection from "../../components/MobileFaqSection";
import IndexBar from "../../components/IndexBar";
import ProofLink from "../../components/ProofLink";
import { numberWord } from "../../lib/homeData";
import { faqJsonLd } from "../../lib/boardFaqs";
import { enGbDate } from "../../lib/dates";
import { pageMetadata } from "../../lib/seo";
import {
  screenGroups,
  screenFaqs,
  onScreenCount,
  brands,
  brandRows,
  screenCount,
  screenYear,
  earliestScreenYear,
  FILM_TV_BRANDS_READ_ON,
} from "../../data/filmTvBrands";

/**
 * Films, TV and brands (Paul, 23 Dec 2026): the page of Burna Boy's Career
 * Records that the other artists have on FaveIQ and he did not. It is drawn as
 * /records/firsts is, with that page's own stylesheet and phone screen: a
 * list in groups, headline first, the year and the source at the right.
 */

const PATH = "/records/film-tv-brands";

export const metadata = pageMetadata({
  title: "Burna Boy Films, TV & Brand Deals — Every One Sourced",
  description: `Burna Boy's films, TV, award nights, video games and brand deals: ${onScreenCount} appearances and ${brands.length} brands, from Gidi Up in ${earliestScreenYear} to GTA VI, each sourced.`,
  path: PATH,
  shareTitle: "Burna Boy: Film, TV & Brands",
  shareDescription: "Films, shows, award nights, games and campaigns, each with its source.",
});

const FAQ_HEAD = "Common questions";
const lede = `${numberWord(onScreenCount)} appearances and ${numberWord(brandRows.length).toLowerCase()} deals with ${numberWord(brands.length).toLowerCase()} brands, from a web drama in ${earliestScreenYear} to Grand Theft Auto VI.`;
const source = `Each entry says what its source says and links to it. Award wins, live shows and chart places have pages of their own. Read on ${enGbDate(new Date(`${FILM_TV_BRANDS_READ_ON}T12:00:00Z`), { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}.`;

export default function FilmTvBrandsPage() {
  return (
    <main id="content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd([...screenFaqs])) }} />
      <MobileFirsts
        backLabel="Film, TV & brands"
        kicker="Off stage"
        title={["Film, TV &", "brands"]}
        total={screenCount}
        lede={lede}
        sections={screenGroups.map((g) => ({
          id: `m-${g.id}`,
          name: g.label,
          rows: g.rows.map((r) => ({ lead: screenYear(r), title: r.title, meta: r.text, proof: r.source.url })),
        }))}
        sourceNote={source}
      >
        <MobileFaqSection title={FAQ_HEAD} items={[...screenFaqs]} />
      </MobileFirsts>

      <div className={styles.desktopOnly}>
        <BreadcrumbBar path={PATH} />

        <section className={styles.hero}>
          <div className={styles.wide}>
            <div className={styles.eyebrow}>
              <span className={styles.eyebrowRule} aria-hidden="true" />
              Off stage
            </div>
            <h1 className={styles.h1}>
              Film, TV <span className="inkText">&amp; Brands</span>
            </h1>
            <p className={styles.lede}>{lede}</p>
          </div>
        </section>

        <section className={styles.headlineBand}>
          <div className={styles.headlineGrid}>
            <div className={styles.headlineCell}>
              <div className={styles.headlineValue}>{onScreenCount}</div>
              <div className={styles.headlineLabel}>Appearances</div>
            </div>
            <div className={styles.headlineCell}>
              <div className={styles.headlineValue}>{brands.length}</div>
              <div className={styles.headlineLabel}>Brands</div>
            </div>
            <div className={styles.headlineCell}>
              <div className={styles.headlineValue}>{earliestScreenYear}</div>
              <div className={styles.headlineLabel}>First recorded</div>
            </div>
          </div>
        </section>

        <IndexBar kicker="Film, TV & Brands" items={screenGroups.map((g) => ({ id: g.id, label: g.label }))} />

        <div>
          {screenGroups.map((g) => (
            <section key={g.id} id={g.id} className={styles.groupSection}>
              <div className={styles.wide}>
                <div className={styles.groupHead}>
                  <h2 className={styles.h2}>{g.label}</h2>
                  <span className={styles.count}>({g.rows.length})</span>
                </div>
                <div className={styles.list}>
                  {g.rows.map((r) => (
                    <div key={`${r.date} ${r.title}`} className={styles.row}>
                      <div>
                        <h3 className={styles.title}>{r.title}</h3>
                        <p className={styles.text}>{r.text}</p>
                      </div>
                      <div className={styles.side}>
                        <span className={styles.year}>{screenYear(r)}</span>
                        <ProofLink href={r.source.url} className={styles.proof} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          ))}
        </div>

        <section id="faq" className={styles.groupSection}>
          <div className={styles.wide}>
            <h2 className={styles.h2}>{FAQ_HEAD}</h2>
            <div className={own.faqList}>
              {screenFaqs.map((f) => (
                <div key={f.q} className={own.faqItem}>
                  <h3 className={own.faqQ}>{f.q}</h3>
                  <p className={own.faqA}>{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.sourceBand}>
          <div className={styles.wide}>
            <Provenance size="p3">{source}</Provenance>
            <Link href="/records" className={`btn btnSecondary ${styles.back}`}>
              ← Career Records
            </Link>
          </div>
        </section>

        <KeepExploring current="/records/film-tv-brands" />
      </div>
    </main>
  );
}
