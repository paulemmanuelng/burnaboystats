import { NextResponse, type NextRequest } from "next/server";
import { botVerdict } from "./app/lib/botBlock";
import { movedPicture } from "./app/lib/faveiqMove";

/**
 * The request layer's bot block (Next 16 calls middleware "proxy"). The rules
 * and their reasons are in app/lib/botBlock.ts; tests/botBlock.test.ts covers
 * them. A 403 here is cheap: no page renders, and nothing is cached.
 *
 * It also sends a moved page's share picture to FaveIQ's card for the same
 * page (movedPicture). next.config.mjs can't: its redirects keep the query,
 * and FaveIQ's cards answer none that has one. tests/movedPictures.test.ts
 * covers it.
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const picture = movedPicture(pathname);
  if (picture) return NextResponse.redirect(picture, 308);
  const verdict = botVerdict(request.headers.get("user-agent"), pathname, search);
  if (verdict === "block") {
    return new NextResponse("Forbidden\n", {
      status: 403,
      headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
    });
  }
  const res = NextResponse.next();
  if (verdict === "noindex") res.headers.set("X-Robots-Tag", "noindex");
  return res;
}

export const config = {
  // Pages only. Left out: the open API (/api, whose users script it), /_next,
  // share cards, icons, and any path with a file extension (robots.txt,
  // sitemap.xml, rss.xml, favicon.ico, sw.js, images, fonts). The same list
  // is EXEMPT_PATH in app/lib/botBlock.ts; the tests hold the two together.
  // The other three let the moved pages' pictures in. Burna Boy's own pairs
  // match the second as well; their pictures stay here and pass untouched.
  matcher: [
    "/((?!api(?:/|$)|_next/|.*(?:opengraph|twitter)-image|(?:apple-)?icon(?:$|[-/])|.*\\.[^/]*$).*)",
    "/afrobeats/:page*/opengraph-image/:id*",
    "/compare/:page*/opengraph-image/:id*",
    "/records/tours/revenue/countries/opengraph-image/:id*",
  ],
};
