// Answer-first Q&A for the board's artist pages, derived from the same data the
// page renders.
//
// The board shipped with good technical SEO — Dataset and MusicGroup schema,
// breadcrumbs, canonicals, every route in the sitemap — and no FAQ at all. That
// is the gap that matters for AI answers rather than blue links: ChatGPT,
// Perplexity, Google's AI Overviews and Grok answer "how many certifications
// does Wizkid have" by lifting a passage that already reads like an answer, and
// a well-formed FAQ is the most liftable shape there is. /dai-dai and
// /records/africas-biggest have carried one for months, with a comment saying
// exactly that. The twenty-eight newest routes did not.
//
// Every answer is COMPUTED. Three rules, learned the hard way on this repo:
//   - No superlatives that the data does not prove. The board already shipped
//     two false ones ("the only artist in this field who does", "more home-chart
//     chart-toppers than anyone else") and both had to be retracted.
//   - Comparisons name the real number on both sides, so the sentence stays true
//     when either moves.
//   - Singulars are handled, because one artist here charts in exactly one
//     country and another has single-plaque releases.
//
// These are not written for query permutations — they are the four questions a
// reader actually arrives with, which is also the line the scaled-content-abuse
// policy draws.

import {
  certCount,
  countryCount,
  chartNo1s,
  chartEntries,
  offRegisterPhrase,
  offRegisterHold,
  countryMeta,
  type AfroArtist,
} from "../data/afrobeats";
import { cardinalWord, count } from "./plural";
import { faqPeerOf, type Opponent } from "./headToHead";
import { certWeight } from "./certs";
import { awardLabel, awardRank } from "./awardName";
import { isLabelPlaque } from "./headlineAward";
import { inSentence } from "./certCountry";

export interface Faq {
  q: string;
  a: string;
}

/**
 * The artist's single most decorated release, as a phrase.
 * Returns undefined rather than a guess when the register is empty.
 *
 * Ties on the top plaque (two releases both 3× Platinum somewhere) break the
 * way the list above the FAQ breaks them — byMostCertified: more plaques,
 * then the heavier set — so the answer names the release the reader has just
 * seen at the top. Victony's FAQ named "Pity This Boy" (one 3× Platinum) over
 * "Soweto" (3× Platinum plus five more plaques) until 17 Sep 2026.
 */
function topPlaque(a: AfroArtist): string | undefined {
  // awardRank (lib/awardName): tier, then multiplier, then any half step on
  // top; the label is awardLabel's — "Diamond", "6× Platinum", "4× Platinum +
  // Gold" — the words the ledger above prints. A label's own plaque never
  // heads the record (owner's ruling, 7 Oct 2026; lib/headlineAward), so
  // Tyla's answer names "Water" at Brazil's 2× Diamond, the same plaque her
  // tile, meta description and share card lead with (topAward).
  let best: { title: string; label: string; rank: number; n: number; w: number } | undefined;
  for (const r of a.releases) {
    for (const c of r.certs) {
      if (isLabelPlaque(c, countryMeta(c.c).body)) continue;
      const rank = awardRank(c);
      const n = r.certs.length;
      const w = certWeight(r);
      const better =
        !best ||
        rank > best.rank ||
        (rank === best.rank && (n > best.n || (n === best.n && w > best.w)));
      if (better) best = { title: r.title, label: awardLabel(c), rank, n, w };
    }
  }
  if (!best) return undefined;
  // A label with brackets of its own, "Diamond (11× Platinum)", is not put in
  // a second pair.
  return best.label.includes("(") ? `“${best.title}”, certified ${best.label}` : `“${best.title}” (${best.label})`;
}

/**
 * The questions a reader brings to a board artist page, answered in the first
 * sentence.
 *
 * The comparison uses the artist's FAQ PEER (FAQ_PEER in headToHead.ts), not
 * Burna Boy. headToHead.ts says why: nine pages all measured against him asked
 * the same question and got the same answer, "he is bigger". Paul's rule of
 * 12 Dec 2026 makes it exact for the FAQ: Burna Boy is in Wizkid's alone, the
 * one comparison that has always been the genre's actual argument. Tyla, whose
 * head-to-head panel points at him, is asked about Ayra Starr (Paul, 13 Dec),
 * and Black Sherif, whose panel does too, about Tyla.
 *
 * `rival` is that peer unless a caller names another. FaveIQ's board feed
 * (lib/boardFeeds) passes the same peer, read from its own artists so the
 * figures are the ones each board page prints. Its head-to-head panel keeps the
 * board's order (round 14); the question no longer follows it.
 */
export function artistFaqs(
  a: AfroArtist,
  rival: Pick<Opponent, "name" | "total" | "countries"> | null = faqPeerOf(a),
): Faq[] {
  const total = certCount(a);
  const countries = countryCount(a);
  // chartNo1s counts every peak-1 entry, Billboard's two global charts
  // included. The answer below says "official national charts", so it counts
  // country charts only and names a global No. 1 separately — Rema's read
  // "17 No. 1 placements on official national charts" with the Global 200
  // Excl. US No. 1 for "Calm Down" folded into the 17.
  const no1s = chartNo1s(a);
  const globalOnes = a.charts
    .flatMap((r) => r.entries)
    .filter((e) => e.peak === 1 && (e.c === "GLB" || e.c === "GLBX"));
  const nationalNo1s = no1s - globalOnes.length;
  const globalNo1s = [...new Set(globalOnes.map((e) => e.c))];
  const globalPhrase =
    globalNo1s.length === 2
      ? "both of Billboard's global charts"
      : globalNo1s[0] === "GLB"
        ? "Billboard's Global 200"
        : "Billboard's Global 200 Excl. US";
  const entries = chartEntries(a);
  const plaque = topPlaque(a);
  const offRegister = offRegisterPhrase(a);

  const faqs: Faq[] = [
    {
      q: `How many certifications does ${a.name} have?`,
      a:
        `${a.name} has ${count(total, "certification", "certifications")} across ` +
        `${count(countries, "country", "countries")}, counted one plaque per title per country at ` +
        `its current tier${plaque ? `. The most decorated is ${plaque}` : ""}. Every figure is read ` +
        `from the certifying body's own register, not from press coverage` +
        // A label-issued plaque (source: "label", the owner's ruling of 3 Oct
        // 2026) or a body's own announcement the register omits (source:
        // "announcement") is not a register row, and this answer ships as
        // FAQPage structured data — so it says which plaques are the exception.
        (offRegister ? ` — except ${offRegister}, ${offRegisterHold(a)}.` : "."),
    },
    {
      q: `How many No. 1s does ${a.name} have?`,
      a:
        no1s === 0
          ? `${a.name} has no official chart No. 1 on the charts this site tracks, from ` +
            `${count(entries, "entry", "entries")} in total. Peaks are read from each country's own ` +
            `principal singles or albums chart — platform charts like Spotify or Apple Music are ` +
            `counted separately, on the live board.`
          : `${a.name} has ${count(nationalNo1s, "No. 1 placement", "No. 1 placements")} on official national ` +
            `charts, from ${count(entries, "entry", "entries")} in total` +
            `${globalNo1s.length ? `, plus No. 1 on ${globalPhrase}` : ""}. A No. 1 counts each time a ` +
            `release reaches the top of a country's chart, not the number of releases that have done ` +
            `it, and platform charts are counted separately on the live board.`,
    },
  ];

  // The question a real reader arrived with, twice: the Nigerian counts here do
  // not match TurnTable's own website, because that page serves a hard cap of
  // 500 rows and currently displays NO Silver awards for anyone. An artist with
  // Silver plaques therefore CANNOT be reconciled against the live page, and a
  // fan checking in good faith concludes the site invented them. Only asked
  // where it applies — one artist on the board holds no Nigerian Silver at all,
  // and answering an objection nobody can raise about her is noise.
  const ngCerts = a.releases.flatMap((r) => r.certs).filter((c) => c.c === "NG");
  const ngSilver = ngCerts.filter((c) => c.level === "Silver").length;
  // A Silver counted from TurnTable's own news article (source "announcement",
  // Paul's ruling of 14 Nov 2026) is in no capture of the register, so the
  // "search the capture" sentence covers only the archived ones, and the
  // article-based ones are named as such (BNXN's EP, Davido's "B4 B4").
  const ngSilverAnnounced = ngCerts.filter((c) => c.level === "Silver" && c.source === "announcement").length;
  const ngSilverArchived = ngSilver - ngSilverAnnounced;
  const fromArticles = (n: number) => (n === 1 ? "TurnTable's own news article" : "TurnTable's own news articles");
  // One Silver is "it", not "they": Tems holds exactly one (debug pass,
  // 5 Oct 2026). This ships as FAQPage structured data too.
  const inCaptures = (n: number, all: boolean) =>
    `${all ? (n === 1 ? "It is" : "They are") : `${n} ${n === 1 ? "is" : "are"}`} read from the same register's own archived ` +
    `captures rather than inferred — open the February 2026 capture and search ` +
    `${a.name}'s name to see ${n === 1 ? "it" : "them"}`;
  const silverSource =
    ngSilverAnnounced === 0
      ? `${inCaptures(ngSilver, true)}.`
      : ngSilverArchived === 0
        ? `${ngSilver === 1 ? "It comes" : "They come"} from ${fromArticles(ngSilverAnnounced)}, which the register does not list.`
        : `${inCaptures(ngSilverArchived, false)} — and ${ngSilverAnnounced} ${ngSilverAnnounced === 1 ? "comes" : "come"} ` +
          `from ${fromArticles(ngSilverAnnounced)}, which the register does not list.`;
  // The article plaques above Silver are mismatches too, and the most visible
  // ones: TurnTable's live page shows "Raindance | Dave & Tems | Gold_1" against
  // Tems's 2× Platinum here, and "With You" at 4× against 5×. So the answer
  // counts them as well, from the data (14 Nov 2026). "News site", not
  // "articles": Davido's two ("With You", "Fem") are one article, 2242.
  const ngArticleOther = ngCerts.filter((c) => c.level !== "Silver" && c.source === "announcement").length;
  const moreWord = cardinalWord(ngArticleOther);
  const articleTail = ngArticleOther
    ? ` ${moreWord.charAt(0).toUpperCase()}${moreWord.slice(1)} more ${ngArticleOther === 1 ? "comes" : "come"} from ` +
      `TurnTable's own news site, at a tier the register shows lower or not at all.`
    : "";
  if (ngSilver > 0) {
    faqs.push({
      q: `Why don't ${a.name}'s Nigerian certifications match TurnTable's website?`,
      a:
        `Because TurnTable's public certification page shows only part of its own register: it ` +
        `serves a hard cap of 500 rows and currently displays no Silver certifications at all, for any ` +
        `artist. ${a.name} holds ${count(ngSilver, "Silver certification", "Silver certifications")} among ` +
        `${count(ngCerts.length, "Nigerian certification", "Nigerian certifications")} here, so at least ` +
        `${ngSilver === 1 ? "that one" : "that many"} cannot appear on the live page. ${silverSource}${articleTail}`,
    });
  }

  // Only when the artist has a pairing — a new artist joins the board before
  // anyone decides who they belong next to, and a comparison against nobody is
  // worse than no question.
  if (rival) {
    faqs.push({
      q: `Is ${a.name} more certified than ${rival.name}?`,
      a:
        total === rival.total
          ? `They are level: ${a.name} and ${rival.name} both hold ` +
            `${count(total, "certification", "certifications")}, counted under the same rule — one plaque per title ` +
            `per country at its current tier. ${a.name} holds them across ` +
            `${count(countries, "country", "countries")}, ${rival.name} across ${rival.countries}.`
          : total > rival.total
            ? `Yes. ${a.name} holds ${count(total, "certification", "certifications")} to ${rival.name}'s ` +
              `${rival.total}, counted under the same rule: one plaque per title per country at its ` +
              `current tier. The country spread differs too — ${countries} against ${rival.countries}.`
            : `No. ${a.name} holds ${count(total, "certification", "certifications")}; ${rival.name} holds ` +
              `${rival.total}, counted under the same rule — one plaque per title per country at its ` +
              `current tier. The country spread differs too: ${countries} against ${rival.countries}.`,
    });
  }

  if (countries > 0) {
    // Names, not the two-letter codes — "NG, US" is not an answer a reader or an
    // answer engine can use. Biggest registers first so the list leads with the
    // ones people recognise.
    const byCount = new Map<string, number>();
    for (const r of a.releases) for (const c of r.certs) byCount.set(c.c, (byCount.get(c.c) ?? 0) + 1);
    // As each name reads in a sentence: "the United Kingdom", "the United States".
    const list = [...byCount.entries()]
      .sort((x, y) => y[1] - x[1])
      .map(([code]) => inSentence(code));
    // "including" only before a partial list. A complete one is the answer
    // itself, with its "and": Olamide's read "2 countries, including Nigeria,
    // United Kingdom." and Black Sherif's "1 country, including Nigeria."
    // (debug pass, 5 Oct 2026).
    const named =
      list.length > 6
        ? `, including ${list.slice(0, 6).join(", ")} and more`
        : list.length > 1
          ? `: ${list.slice(0, -1).join(", ")} and ${list.at(-1)}`
          : list.length === 1
            ? `: ${list[0]}`
            : "";
    faqs.push({
      q: `Which countries has ${a.name} been certified in?`,
      a:
        `${a.name} holds certifications in ${count(countries, "country", "countries")}${named}. ` +
        // Not "that country's own certifying body" over a label's own plaque
        // (Tyla's ten in South Africa, Tems's No.1): this ships as FAQPage
        // structured data too (debug pass, 3 Oct 2026).
        (offRegister
          ? "Each is awarded by the certifying body or label that issued it, "
          : "Each is awarded by that country's own certifying body, ") +
        `and the full country-by-country breakdown is on this page.`,
    });
  }

  return faqs;
}

/** FAQPage structured data for a set of questions. */
export function faqJsonLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
