import RevenueCountries from "../../../../components/RevenueCountries";
import MobileRevenueCountries from "../../../../components/MobileRevenueCountries";
import AnchorTwins from "../../../../components/AnchorTwins";
import { nightsLabel, revenueByCountry, summaryLine, usdM } from "../../../../lib/revenueByCountry";
import { REVENUE_STAMP } from "../../../../lib/revenueSource";
import { pageMetadata, datasetJsonLd } from "../../../../lib/seo";
import { dataLineFor, revenueP1 } from "../../../../lib/provenanceSpecs";

/**
 * /records/tours/revenue/countries — Highest-Grossing Artists by Country: who
 * leads every country and continent for reported box office by African
 * artists. Claude Design round 1 (4 Oct 2026), Job 1, "ranked bars".
 *
 * Nothing here is typed: countries, continents, leaders, counts and totals all
 * come from the revenue board's rows through app/lib/revenueByCountry.ts, so
 * the page follows the board as shows are reported.
 */

const PATH = "/records/tours/revenue/countries";
const board = revenueByCountry();
const { countryCount, hisLeads } = board;

const summary = summaryLine(board);
// Review fix 3: "every reported gross" overstated it — reported nights are
// held off the board until a body is read — so the lede says "verified". The
// rest is the canvas's (GXCountriesDesk): what the bars are, and whose the
// gold is. The phone screen draws no lede; its figures carry the story.
const lede =
  "Every verified, reported box-office gross by an African artist, added up country by country. Bars are each country’s total; the gold part is Burna Boy’s.";

export const metadata = pageMetadata({
  title: "Highest-Grossing African Artists by Country",
  description: `Who leads every country and continent for reported box office by African artists — ${nightsLabel(board.showCount)} in ${countryCount} countries, totals and best nights.`,
  path: PATH,
  shareTitle: "Highest-grossing African artists by country",
  shareDescription: `Who leads each of ${countryCount} countries for reported box office by African artists. Burna Boy leads ${hisLeads}.`,
});

const listJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Highest-grossing African artists by country — reported box office",
  itemListOrder: "https://schema.org/ItemListOrderDescending",
  numberOfItems: board.countries.length,
  itemListElement: board.countries.map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    // The list is ordered by the COUNTRY's total, so the name prints it; the
    // leader's own total rides after it (C6, 3 Oct 2026: Ireland at No. 10
    // printed Burna Boy's $378,802 above the Philippines' $502,612). Both in
    // the short form, the only one the page prints.
    name: `${c.name} — ${usdM(c.total)} reported; led by ${c.leader.artist} (${usdM(c.leader.total)})`,
  })),
};

/** The later of the board's last re-read and an edit made without one, ISO
 *  8601 — the same stamp the sitemap gives this route (app/sitemap.ts), so
 *  the two never disagree. */
const dateModified = REVENUE_STAMP;

const dataset = datasetJsonLd({
  name: "Reported box office by country — African artists",
  description: `Reported box-office grosses by African artists summed by country and continent — ${summary} — with each artist's total and best single night.`,
  path: PATH,
  keywords: ["Burna Boy", "box office", "by country", "African artist revenue", "touring revenue", "Boxscore"],
  variableMeasured: ["Country", "Continent", "Artist", "Total reported gross", "Reported nights", "Best single night"],
  dateModified,
});

export default function RevenueCountriesPage() {
  return (
    <main id="content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dataset) }} />
      <MobileRevenueCountries board={board} data={dataLineFor("tours", "tours")} p1={revenueP1()} />
      <RevenueCountries board={board} lede={lede} path={PATH} data={dataLineFor("tours", "tours")} p1={revenueP1()} />
      {/* A place's link from one layout lands on the other's copy (A-15). */}
      <AnchorTwins />
    </main>
  );
}
