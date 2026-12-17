import { careerFeed } from "../../../../../lib/boardFeeds/career";
import { feedBody, feedNotFound, feedResponse } from "../../../../../lib/boardFeeds/envelope";
import { boardArtists } from "../../../../../lib/boardFeeds/shared";
import { careerFor } from "../../../../../data/careers";

// One artist's career records (round 16): the hub's figures and tiles and
// every part's rows. An artist with no career file answers with the JSON 404.
export const dynamicParams = true;
export function generateStaticParams() {
  return boardArtists.filter((a) => careerFor(a.slug)).map((a) => ({ artist: a.slug }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ artist: string }> }) {
  const { artist } = await params;
  const endpoint = `/api/v1/board/${artist}/career`;
  const feed = careerFeed(artist);
  if (!feed) return feedNotFound(endpoint);
  return feedResponse(feedBody(endpoint, feed.dataAsOf, feed.data));
}
