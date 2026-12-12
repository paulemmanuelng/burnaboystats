import { ogLadder, ogId, cardUrl, size, contentType, type OgLadderCard } from "../../../lib/og-image";
import { usdFull } from "../../../lib/revenueByCountry";
import { showsBoard } from "../../../lib/showsBoard";
import { HIS } from "../../../lib/showsChips";
import { revenueShows } from "../../../data/tourRevenue";

export { size, contentType };
/** The page's own title: his box office since launch day (S2), when every
 *  African artist's board moved to FaveIQ (app/lib/faveiqMove.ts). */
export const alt = "Burna Boy's Highest-Grossing Shows — Every Verified Gross";

// Claude Design round 1 (4 Oct 2026), GXOG.dc.html, page "shows": the record
// night at the left, the top twelve nights as scale bars at the right (review
// fix 11). Every figure is derived, so the card is versioned: a new night, a
// new No. 1 or a moved bar changes the id, and a shared preview follows it.
// "No. 1" is held together by a no-break space: the caption column broke it as
// "No." / "1 of 82" (review of #413). Since launch day (S2) the nights are his
// alone, so each bar names its venue and year, and the foot keeps the one
// figure that sets him beside every African artist: his share of their top 10.
const PATH = "/records/tours/revenue";
const all = showsBoard();
const his = revenueShows.filter((s) => s.artist === HIS);
const b = showsBoard(his);
const top12 = his.slice(0, 12);

const card: OgLadderCard = {
  kicker: "Burna Boy · box office",
  title: "His highest-grossing shows",
  big: usdFull(b.top.revenue),
  bigHis: true,
  bigCap: `${b.top.venue} · ${b.top.year} — No. 1 of his ${his.length}`,
  graphTitle: "His top twelve nights",
  rows: top12.map((s) => ({ label: `${s.venue} · ${s.year}`, w: s.revenue / b.top.revenue, his: true })),
  path: PATH,
  foot: `${all.hisTop10} of every African artist's top 10 are his`,
};

export const generateImageMetadata = () => [
  { id: ogId(`${JSON.stringify(card)}|${cardUrl(PATH)}`), alt, size, contentType },
];

export default function Image() {
  return ogLadder(card);
}
