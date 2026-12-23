import { africasBiggestFeed } from "../../../lib/boardFeeds/africasBiggest";
import { feedBody, feedResponse } from "../../../lib/boardFeeds/envelope";

// Africa's Biggest (feed spec 4.10): every leaderboard for every African
// artist alike, its answer, measures and questions written from the data.
export const dynamic = "force-static";

export function GET() {
  const feed = africasBiggestFeed();
  return feedResponse(feedBody("/api/v1/africas-biggest", feed.dataAsOf, feed.data));
}
