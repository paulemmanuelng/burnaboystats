import burnaMovedAddresses from "../data/burnaMovedAddresses.json";
import movedAddresses from "../data/movedAddresses.json";
import { CANONICAL_ORIGIN } from "../lib/seo";

// The pages that moved to faveiq.com/afrobeats on 12 Dec 2026, at the addresses
// they had here that day, then Burna Boy's on 27 Dec 2026. Each answers one
// 308 to its FaveIQ page (app/lib/faveiqMove.ts), and a search engine learns
// that only by asking for the old address again. Apart from one link on /methodology to /compare, this
// site links to none of them any more, and its sitemap left them out, so this
// list is where a search engine finds them.
// Google's guide to moving a site asks for one:
// https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes
//
// It is handed to search engines directly, so nothing here points to it: not
// robots.txt, not the sitemap. "noindex" keeps the file itself out of search
// results; the addresses in it are still read.
//
// Each list is its day's and never changes: a page FaveIQ added since never had
// an address here. The second is Burna Boy's pages whose records FaveIQ has,
// and his 24 pairs, which moved on 27 Dec 2026 (app/data/burnaMovedAddresses.json).
// This route, the two lists and tests/sitemapMoved.test.ts can go around June
// 2027 (the second around July). The redirects stay: Google asks for a year at
// least.
export const dynamic = "force-static";

const MOVES: readonly { on: string; paths: readonly string[] }[] = [
  { on: "2026-12-12", paths: movedAddresses },
  { on: "2026-12-27", paths: burnaMovedAddresses },
];

export function GET() {
  const rows = MOVES.flatMap(({ on, paths }) => paths.map((path) => `  <url><loc>${CANONICAL_ORIGIN}${path}</loc><lastmod>${on}</lastmod></url>`)).join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${rows}
</urlset>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, max-age=3600",
      "X-Robots-Tag": "noindex",
    },
  });
}
