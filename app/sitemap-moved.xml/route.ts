import movedAddresses from "../data/movedAddresses.json";
import { CANONICAL_ORIGIN } from "../lib/seo";

// The pages that moved to faveiq.com/afrobeats on 12 Dec 2026, at the addresses
// they had here that day. Each answers one 308 to its FaveIQ page
// (app/lib/faveiqMove.ts), and a search engine learns that only by asking for
// the old address again. Apart from one link on /methodology to /compare, this
// site links to none of them any more, and its sitemap left them out, so this
// list is where a search engine finds them.
// Google's guide to moving a site asks for one:
// https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes
//
// It is handed to search engines directly, so nothing here points to it: not
// robots.txt, not the sitemap. "noindex" keeps the file itself out of search
// results; the addresses in it are still read.
//
// The list is that day's and never changes: a page FaveIQ added since never had
// an address here. This route, app/data/movedAddresses.json and
// tests/sitemapMoved.test.ts can go around June 2027. The redirects stay:
// Google asks for a year at least.
export const dynamic = "force-static";

const MOVED_ON = "2026-12-12";

export function GET() {
  const rows = movedAddresses.map((path) => `  <url><loc>${CANONICAL_ORIGIN}${path}</loc><lastmod>${MOVED_ON}</lastmod></url>`).join("\n");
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
