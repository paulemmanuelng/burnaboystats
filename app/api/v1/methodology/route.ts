import { methodologyFeed } from "../../../lib/boardFeeds/methodology";
import { feedBody, feedResponse } from "../../../lib/boardFeeds/envelope";

// The facts of /methodology's five sections, for FaveIQ's "How it's counted"
// page (feed S1c): anchors, titles and data, never the page's prose, and never
// the engine's threshold table. Rebuilt by every deploy.
export const dynamic = "force-static";

export function GET() {
  const feed = methodologyFeed();
  return feedResponse(feedBody("/api/v1/methodology", feed.dataAsOf, feed.data));
}
