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
// Each answer is read on its own: an assistant quotes one and leaves the page
// it stood on. So every answer names the artist, says what is counted and by
// whom, and never points at "this page", "this list" or "here" (22 Dec 2026).
//
// These are not written for query permutations — they are the questions a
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
  type AfroCert,
  type AfroRelease,
} from "../data/afrobeats";
import { TIER_ORDER } from "../data/certifications";
import { verifiedDays } from "./boardCadence";
import { cardinalWord, count, listed, owner } from "./plural";
import { faqPeerOf, outsideNigeria, type Opponent } from "./headToHead";
import { certWeight } from "./certs";
import { homeCodeFor } from "./certScope";
import { awardLabel, awardRank } from "./awardName";
import { isLabelPlaque } from "./headlineAward";
import { mostCertified } from "./mostCertified";
import { bodyOwner, inSentence } from "./certCountry";

export interface Faq {
  q: string;
  a: string;
}

/** The rival in "Is X more certified than Y?", as much of an Opponent as the
 *  answer reads. */
export type FaqRival = Pick<Opponent, "name" | "total" | "countries" | "outside">;

/** "Rema leads 51 to 9", "Rema has 51 and Seyi Vibez none", "they are level on
 *  9 each": how many certifications two artists hold somewhere. */
export function heldWords(a: { name: string; total: number }, b: { name: string; total: number }): string {
  const [more, less] = a.total >= b.total ? [a, b] : [b, a];
  if (more.total === less.total) return more.total === 0 ? "neither has any" : `they are level on ${more.total} each`;
  return less.total === 0 ? `${more.name} has ${more.total} and ${less.name} none` : `${more.name} leads ${more.total} to ${less.total}`;
}

/** " (14 of Tyla's 79 are home certifications, from South Africa)", after a
 *  count of certifications outside Nigeria: an award from an artist's own
 *  country is never international, so it is counted out of the same number the
 *  sentence gives. Empty when neither artist has one there. */
export function homeWords(sides: readonly Pick<FaqRival, "name" | "outside">[]): string {
  const home = sides.flatMap(({ name, outside }) =>
    outside.home ? [`${outside.home.total} of ${owner(name)} ${outside.total} ${outside.home.total === 1 ? "is a home certification" : "are home certifications"}, from ${outside.home.country}`] : [],
  );
  return home.length > 0 ? ` (${home.join("; ")})` : "";
}

/** "Outside Nigeria Rema leads 51 to 9", with what is home inside it. */
export function outsideNigeriaWords(a: Pick<FaqRival, "name" | "outside">, b: Pick<FaqRival, "name" | "outside">): string {
  const [more, less] = a.outside.total >= b.outside.total ? [a, b] : [b, a];
  return `Outside Nigeria ${heldWords({ name: more.name, total: more.outside.total }, { name: less.name, total: less.outside.total })}${homeWords([more, less])}`;
}

/** "5 Diamond, 44 Platinum, 27 Gold and 13 Silver": every certification by its
 *  level, a level with none left out, so the numbers add up to the list's. */
const levelsOf = (certs: readonly AfroCert[]): string =>
  listed(
    TIER_ORDER.map((tier) => ({ tier, n: certs.filter((c) => c.level === tier).length }))
      .filter((x) => x.n > 0)
      .map((x) => `${x.n} ${x.tier}`),
  );

/** "the United States (RIAA)", "the United States (RIAA and RIAA Latin)": a
 *  country with whoever awarded these certifications there, read off each row.
 *  The one behind the most comes first, then the country's own body. */
function whereAwarded(code: string, certs: readonly AfroCert[]): string {
  const own = countryMeta(code).body;
  const issuers = new Map<string, number>();
  for (const c of certs) if (c.c === code) issuers.set(c.body ?? own, (issuers.get(c.body ?? own) ?? 0) + 1);
  const named = [...issuers].sort(([x, m], [y, n]) => n - m || Number(y === own) - Number(x === own) || x.localeCompare(y, "en")).map(([body]) => bodyOwner(body));
  return `${inSentence(code)} (${listed(named)})`;
}

/**
 * The artist's highest certification and the release that holds it.
 * Returns undefined rather than a guess when the register is empty.
 *
 * Ties on the top plaque (two releases both 3× Platinum somewhere) break the
 * way the list above the FAQ breaks them — byMostCertified: more plaques,
 * then the heavier set — so the answer names the release the reader has just
 * seen at the top. Victony's FAQ named "Pity This Boy" (one 3× Platinum) over
 * "Soweto" (3× Platinum plus five more plaques) until 17 Sep 2026.
 */
function topPlaque(a: AfroArtist): { title: string; cert: AfroCert } | undefined {
  // awardRank (lib/awardName): tier, then multiplier, then any half step on
  // top; the label is awardLabel's — "Diamond", "6× Platinum", "4× Platinum +
  // Gold" — the words the ledger above prints. A label's own plaque never
  // heads the record (owner's ruling, 7 Oct 2026; lib/headlineAward), so
  // Tyla's answer names "Water" at Brazil's 2× Diamond, the same plaque her
  // tile, meta description and share card lead with (topAward).
  let best: { title: string; cert: AfroCert; rank: number; n: number; w: number } | undefined;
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
      if (better) best = { title: r.title, cert: c, rank, n, w };
    }
  }
  return best;
}

/**
 * "The highest certification is Diamond, for “Calm Down” in France (SNEP)."
 *
 * Tyla's highest is Brazil's 2× Diamond by the ruling above, while her list
 * also holds the 3× Diamond Epic Records awarded “Water” in Turkey. Where a
 * label's own plaque ranks higher, the sentence says whose highest it means.
 */
function highestCertification(a: AfroArtist): string {
  const top = topPlaque(a);
  if (!top) return "";
  const outranked = a.releases.some((r) => r.certs.some((c) => awardRank(c) > awardRank(top.cert)));
  return ` The highest certification${outranked ? " from a certifying body" : ""} is ${awardLabel(top.cert)}, for “${top.title}” in ${whereAwarded(top.cert.c, [top.cert])}.`;
}

/**
 * How many of the artist's certifications come from outside their own country,
 * and from where. The scope is the page's "International" switch (certScope):
 * a certification from the artist's own country never counts as international,
 * so South Africa's are international for Wizkid and home ones for Tyla.
 *
 * The two registers people ask about first are the United States' and the
 * United Kingdom's, so those lead whenever the artist is in them; the rest
 * follow by number, then by name. Six countries are named in full; a longer
 * list keeps five and counts the rest.
 */
function internationalAnswer(a: AfroArtist): string {
  const home = homeCodeFor(a.country);
  const all = a.releases.flatMap((r) => r.certs);
  const abroad = all.filter((c) => c.c !== home);
  const atHome = all.length - abroad.length;
  if (abroad.length === 0)
    return (
      `None yet. ${atHome === 1 ? `The one certification ${a.name} has was` : `All ${atHome} certifications ${a.name} has were`} awarded in ` +
      `${inSentence(home!)}, the home country, and only those awarded outside it count as international.`
    );
  const by = new Map<string, number>();
  for (const c of abroad) by.set(c.c, (by.get(c.c) ?? 0) + 1);
  const asked = ["US", "UK"];
  const place = (code: string) => (asked.includes(code) ? asked.indexOf(code) : asked.length);
  const rows = [...by].sort(([x, m], [y, n]) => place(x) - place(y) || n - m || countryMeta(x).name.localeCompare(countryMeta(y).name, "en"));
  const named = rows.length > 6 ? 5 : rows.length;
  const rest = rows.slice(named);
  const parts = [
    ...rows.slice(0, named).map(([code, n]) => `${n} in ${whereAwarded(code, abroad)}`),
    ...(rest.length > 0 ? [`${rest.reduce((t, [, n]) => t + n, 0)} across ${rest.length} more countries`] : []),
  ];
  // From one country the number is said once: "2 …, both in the United Kingdom
  // (BPI)", never "2 …: 2 in the United Kingdom".
  const from =
    rows.length > 1
      ? `: ${listed(parts)}`
      : `, ${abroad.length === 1 ? "" : abroad.length === 2 ? "both " : `all ${abroad.length} `}in ${whereAwarded(rows[0][0], abroad)}`;
  return (
    `${a.name} has ${count(abroad.length, "international certification", "international certifications")}, counting only ` +
    `those awarded outside ${a.country}${from}. ` +
    (atHome > 0 ? `With ${atHome} from ${a.country}, the total is ${all.length}.` : `None is from ${a.country}, so that is every certification ${a.name} has.`)
  );
}

/** "5× Platinum in the United States (RIAA) and 3× Platinum in the United
 *  Kingdom (BPI)"; a level that is the same everywhere is named once: "Gold in
 *  the United States (RIAA) and the United Kingdom (BPI)". */
function awardsByCountry(certs: readonly AfroCert[]): string {
  const awards = certs.map((c) => ({ label: awardLabel(c), where: whereAwarded(c.c, [c]) }));
  return awards.every((x) => x.label === awards[0].label)
    ? `${awards[0].label} in ${listed(awards.map((x) => x.where))}`
    : listed(awards.map((x) => `${x.label} in ${x.where}`));
}

/**
 * The song certified in the most countries, in the order the page's own "Most
 * certified" strip keeps (lib/mostCertified), so the answer and the strip name
 * the same one. Songs only: an album is never somebody's song.
 *
 * Undefined, so not asked, when no song is certified in a second country: Seyi
 * Vibez's each hold one Nigerian certification, and the strip's order among
 * them is by size, not by how far one travelled. Songs level on countries are
 * all named, up to three; past that none stands out, and it isn't asked.
 */
function mostCertifiedSong(a: AfroArtist): string | undefined {
  const songs = mostCertified(
    a.releases.filter((r) => r.kind !== "Albums"),
    a.releases.length,
  );
  const countriesOf = (r: AfroRelease) => new Set(r.certs.map((c) => c.c)).size;
  const most = Math.max(0, ...songs.map(countriesOf));
  const level = songs.filter((r) => countriesOf(r) === most);
  if (most < 2 || level.length > 3) return undefined;
  if (level.length > 1) {
    // In two or three countries each certification is said, highest first; in
    // more, the levels are.
    const awardsOf = (r: AfroRelease) => (most > 3 ? `has ${levelsOf(r.certs)}` : `is ${awardsByCountry([...r.certs].sort((x, y) => awardRank(y) - awardRank(x)))}`);
    return (
      `${owner(a.name)} most certified songs are ${listed(level.map((r) => `“${r.title}”`))}, each certified in ${most} countries. ` +
      `${level.map((r) => `“${r.title}” ${awardsOf(r)}`).join("; ")}.`
    );
  }
  const [song] = level;
  // The two registers people quote, where the song is in them.
  const quoted = ["US", "UK"].flatMap((code) => song.certs.filter((c) => c.c === code));
  return (
    `${owner(a.name)} most certified song is “${song.title}”, ` +
    `${song.certs.length === most ? `certified in ${most} countries` : `with ${song.certs.length} certifications in ${most} countries`}: ${levelsOf(song.certs)}.` +
    (quoted.length > 0 ? ` It is ${awardsByCountry(quoted)}.` : "")
  );
}

/**
 * The comparison's last sentence, where it changes the answer: a home register
 * can outnumber a career abroad. Rema holds more certifications than Tems, and
 * Tems more than Rema outside Nigeria, the scope /compare opens on, so the two
 * pages looked like they disagreed. Empty when both scopes have the same
 * leader.
 */
export function outsideNigeriaSplit(a: Pick<FaqRival, "name" | "total" | "outside">, b: Pick<FaqRival, "name" | "total" | "outside">): string {
  if (Math.sign(a.total - b.total) === Math.sign(a.outside.total - b.outside.total)) return "";
  return ` ${outsideNigeriaWords(a, b)}.`;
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
 *
 * `board` is whose count it is, said once, in the first answer: FaveIQ's feed
 * says "FaveIQ's Afrobeats Board", and this site's own page only the board's
 * name. Every other answer says "the Afrobeats Board".
 */
export function artistFaqs(a: AfroArtist, rival: FaqRival | null = faqPeerOf(a), board = "The Afrobeats Board"): Faq[] {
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
  const certs = a.releases.flatMap((r) => r.certs);
  const offRegister = offRegisterPhrase(a);
  const verified = ` Registers last verified ${verifiedDays(a)}.`;
  const song = mostCertifiedSong(a);

  const faqs: Faq[] = [
    {
      q: `How many certifications does ${a.name} have?`,
      a:
        `${a.name} has ${count(total, "certification", "certifications")}` +
        // From one country, the country is the answer: "102 certifications, all in Nigeria".
        (countries === 1
          ? `, ${total === 1 ? "" : total === 2 ? "both " : "all "}in ${inSentence(certs[0].c)}`
          : ` across ${count(countries, "country", "countries")}`) +
        `${total > 0 ? `: ${levelsOf(certs)}` : ""}. ${board} counts each title once per country, at its current ` +
        `level.${highestCertification(a)} Every figure is read from the certifying body's own register, not from press coverage` +
        // A label-issued plaque (source: "label", the owner's ruling of 3 Oct
        // 2026) or a body's own announcement the register omits (source:
        // "announcement") is not a register row, and this answer ships as
        // FAQPage structured data — so it says which plaques are the exception.
        (offRegister ? ` — except ${offRegister}, ${offRegisterHold(a)}.` : ".") +
        verified,
    },
    ...(total > 0 ? [{ q: `How many international certifications does ${a.name} have?`, a: `${internationalAnswer(a)}${verified}` }] : []),
    ...(song ? [{ q: `What is ${owner(a.name)} most certified song?`, a: song }] : []),
    {
      q: `How many No. 1s does ${a.name} have?`,
      a:
        no1s === 0
          ? `${a.name} has no official chart No. 1 on the national charts the Afrobeats Board reads, from ` +
            `${count(entries, "entry", "entries")} in total. Peaks are read from each country's own ` +
            `principal singles or albums chart — platform charts such as Spotify and Apple Music are not counted.`
          : `${a.name} has ${count(nationalNo1s, "No. 1 placement", "No. 1 placements")} on official national ` +
            `charts, from ${count(entries, "entry", "entries")} in total` +
            `${globalNo1s.length ? `, plus No. 1 on ${globalPhrase}` : ""}. A No. 1 counts each time a ` +
            `release reaches the top of a country's chart, not the number of releases that have done ` +
            `it, and platform charts such as Spotify and Apple Music are not counted.`,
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
    `${owner(a.name)} name to see ${n === 1 ? "it" : "them"}`;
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
      q: `Why don't ${owner(a.name)} Nigerian certifications match TurnTable's website?`,
      a:
        `Because TurnTable's public certification page shows only part of its own register: it ` +
        `serves a hard cap of 500 rows and currently displays no Silver certifications at all, for any ` +
        `artist. ${a.name} holds ${count(ngSilver, "Silver certification", "Silver certifications")} among the ` +
        `${count(ngCerts.length, "Nigerian certification", "Nigerian certifications")} the Afrobeats Board counts, so at least ` +
        `${ngSilver === 1 ? "that one" : "that many"} cannot appear on the live page. ${silverSource}${articleTail}`,
    });
  }

  // Only when the artist has a pairing — a new artist joins the board before
  // anyone decides who they belong next to, and a comparison against nobody is
  // worse than no question.
  if (rival) {
    const split = outsideNigeriaSplit({ name: a.name, total, outside: outsideNigeria(a) }, rival);
    // Said only while it is true: two artists can be certified in as many countries.
    const spread = (mark: string) => (countries === rival.countries ? "" : ` The country spread differs too${mark}${countries} against ${rival.countries}.`);
    faqs.push({
      q: `Is ${a.name} more certified than ${rival.name}?`,
      a:
        total === rival.total
          ? `They are level: ${a.name} and ${rival.name} both hold ` +
            `${count(total, "certification", "certifications")}, counted under the same rule — one plaque per title ` +
            `per country at its current tier. ${a.name} holds them across ` +
            `${count(countries, "country", "countries")}, ${rival.name} across ${rival.countries}.${split}`
          : total > rival.total
            ? `Yes. ${a.name} holds ${count(total, "certification", "certifications")} to ${owner(rival.name)} ` +
              `${rival.total}, counted under the same rule: one plaque per title per country at its ` +
              `current tier.${spread(" — ")}${split}`
            : `No. ${a.name} holds ${count(total, "certification", "certifications")}; ${rival.name} holds ` +
              `${rival.total}, counted under the same rule — one plaque per title per country at its ` +
              `current tier.${spread(": ")}${split}`,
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
        `and the Afrobeats Board lists every one.`,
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
