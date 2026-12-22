import type { MetadataRoute } from "next";
import { siteUrl } from "./site";

// AI answer engines + their crawlers. The "*" rule below already allows these,
// but listing them explicitly documents the intent (we WANT to be indexed and
// cited by AI search) and guards against a future restrictive edit silently
// locking them out. Every page stays open to them; the one thing closed is the
// query-string variants of /compare (below). botBlock.ts never turns one of
// them away on a normal page (tests/botBlock.test.ts reads this list).
export const AI_CRAWLERS = [
  "GPTBot", // OpenAI (training)
  "OAI-SearchBot", // ChatGPT Search
  "ChatGPT-User", // ChatGPT live browsing
  "PerplexityBot", // Perplexity index
  "Perplexity-User", // Perplexity live fetch
  // Anthropic's three agents, as its own bots-and-crawlers page names them
  // (read 18 Nov 2026). "Claude-Web", listed here until then, is not among
  // them any more; Claude-User is the live fetch now.
  "ClaudeBot", // Anthropic crawler (training)
  "Claude-User", // Claude fetching a page a person asked about
  "Claude-SearchBot", // Claude's search index
  // Gemini training and grounding only. Google says the token has no effect on
  // Search, so AI Overviews and AI Mode follow Googlebot's rules, not this one.
  "Google-Extended",
  "Applebot-Extended", // Apple Intelligence
  "Amazonbot",
  "Bingbot", // Bing — powers Copilot & feeds ChatGPT
  // Two of Meta's five, as its web-crawlers page names them (read 22 Dec 2026):
  // https://developers.facebook.com/docs/sharing/webmasters/web-crawlers/
  "meta-webindexer", // the search index Meta AI cites and links to
  "meta-externalagent", // Meta crawler (training, and indexing for its products)
  // xAI / Grok. Listed for completeness, with a caveat worth keeping: xAI
  // publishes no crawler documentation and no token appears in its own
  // robots.txt, and Grok's retrieval has been reported fetching with ordinary
  // browser user-agents. So these names may govern nothing. They cost nothing
  // either, and the "*" rule above already allows Grok however it arrives —
  // which is the part that actually matters. Nothing here is ever disallowed.
  "xAI-Bot",
  "GrokBot",
  "Grok",
];

/**
 * /compare keeps every choice in its query string (a, b, sa, sb, qa, qb, mode,
 * feat, ng, all, country — lib/compareUrl.ts), and every control on the page
 * links to another combination, so a crawler that follows links never runs out
 * of "new" URLs. On 9–10 Oct 2026 the firewall logged ~927,000 requests to
 * /compare in a day: Lightpanda 652k, GPTBot 174k (one IP), SE Ranking 28.5k,
 * PerplexityBot 26.5k, Amazonbot 21.3k. Each variant already canonicals to its
 * clean page, but canonicals don't stop crawling — robots does.
 *
 * Closed: "/compare?" (any query string). Open: /compare itself, every
 * /compare/<a>-vs-<b> pair page and /compare/in/<country> board, which are the
 * canonical pages and are in the sitemap. A crawler obeys only its most
 * specific group, so the rule goes on "*" AND on every named crawler.
 */
export const COMPARE_VARIANTS = "/compare?";

/**
 * The crawlers of Chinese search engines and AI companies, closed to the
 * whole site (Paul, 4 Nov 2026, on the Chinese bot traffic). None is on the
 * AI allowlist above, which stays as it is (Amazonbot on it is American). One
 * group, and the only one that names them, so it is the one each obeys.
 *
 * robots.txt binds only a crawler that reads it, and Bytespider is widely
 * reported to ignore it. The headless browsers behind the "China" rows in
 * Vercel Web Analytics announce no crawler name at all, so no rule here can
 * reach them: that is the firewall's job, in Paul's Vercel dashboard
 * (docs/ops/firewall-china-2026-11-04.md).
 */
export const CLOSED_CRAWLERS = [
  "Bytespider", // ByteDance
  "TikTokSpider", // ByteDance (TikTok)
  "Baiduspider", // Baidu
  "Sogou web spider", // Sogou
  "360Spider", // Qihoo 360
  "HaosouSpider", // Qihoo 360 (Haosou)
  "YisouSpider", // Shenma (Alibaba)
  "PetalBot", // Huawei (Petal Search)
  "ChatGLM-Spider", // Zhipu AI
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: COMPARE_VARIANTS },
      ...AI_CRAWLERS.map((userAgent) => ({ userAgent, allow: "/", disallow: COMPARE_VARIANTS })),
      { userAgent: CLOSED_CRAWLERS, disallow: "/" },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
