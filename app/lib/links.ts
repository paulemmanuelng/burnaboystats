// Single source of truth for site navigation + cross-page "explore" links.
// Kept free of data imports so it's safe to use in the client Nav bundle.
// (revenueSource.ts is words only — no rows — so the box-office notes below
// derive from the board's own wording without bundling the board.)
import { REVENUE_FOOTER_NOTE } from "./revenueSource";
import { siteHref } from "./faveiqMove";

/**
 * The masthead's seven section links (J4-1, design review 8 Oct 2026). Home
 * went: the wordmark is home. Compare joined (J4-Q1, owner 8 Oct). About, FAQ
 * and Contact moved to every footer ("About · FAQ · Contact" under the
 * compact footer's disclaimer, fix 79; the home footer's columns already
 * carry them) and stay in the sheet's "The site" group (lib/navGroups.ts).
 * tests/ui/navBarFit.test.ts models the bar from these labels.
 */
export const navItems = [
  { href: "/music", label: "Music" },
  { href: siteHref("/certifications"), label: "Certifications" },
  { href: siteHref("/records"), label: "Records" },
  { href: siteHref("/live-charts"), label: "Live Charts" },
  { href: siteHref("/afrobeats"), label: "Afrobeats" },
  { href: "/updates", label: "Updates" },
  { href: siteHref("/compare"), label: "Compare" },
];

/** The standing disclaimer, the first sentence of both footers (FooterNav). */
export const SITE_DISCLAIMER = "An unofficial fan site — not affiliated with or endorsed by Burna Boy.";

/**
 * The phone's last line on home and /about (SH-09, design review 8 Oct 2026,
 * J1-4). The phone has no footer (globals.css hides `.footer` at ≤900), so
 * those two screens end on this: the footer's sentence, then the artwork
 * credit the home footer gives in full.
 */
export const PHONE_DISCLAIMER = `${SITE_DISCLAIMER.replace(/\.$/, "")} · Artwork: Spotify`;

/**
 * The shut label of that line's fold (owner, 14 Oct 2026: "make that
 * disclaimer foldable"): the sentence's own opening words, less the article
 * — "Unofficial fan site". Derived, so the label and the sentence it opens
 * can never disagree.
 */
export const PHONE_DISCLAIMER_SUMMARY = ((head: string) => head.charAt(0).toUpperCase() + head.slice(1))(
  SITE_DISCLAIMER.split(" — ")[0].replace(/^an?\s+/i, ""),
);

/** The FaveIQ quiz on Burna Boy, Paul's own trivia game: one link on the home page's credit line (4 Nov 2026); the other pages' About · FAQ · Contact line stays three links. */
export const FAVEIQ_QUIZ = { href: "https://faveiq.com/artists/burna-boy", label: "Burna Boy quiz on FaveIQ" };

/** The compact footer's standing line (fix 79): every page but home. */
export const footerSiteLinks = [
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

// This block used to open "Carries only the DEEP pages — the ones with no route
// through the top nav. Certifications, Discography, Stat Cards, FAQ and About
// all live in navItems above, so repeating them here made the list twice as
// long while adding no new path into the site." Read the columns below: every
// one of those names is back. The rule was reversed when the footer became the
// home page's full sitemap and stopped being every page's, and the comment was
// left standing over a list that disproves it line by line.
/**
 * The footer sitemap, as four titled columns — rendered on the HOME PAGE ONLY.
 *
 * This used to claim it was "the site's main internal-linking surface: every
 * page links straight to the deep stat pages from here". It is not, and has not
 * been since FooterNav split the footer in two: `pathname !== "/"` takes the
 * compact bar, which is four or five links from `footerFor` / DEFAULT_FOOTER
 * below. So the columns here are the home page's outbound links and nothing
 * else, and this list is not where a deep page's inbound links come from.
 *
 * That matters when reading the list, because the wrong description invites the
 * wrong edit: adding a route here to "give it inbound links" buys it exactly one
 * link, from /, and none from the pages it actually sits beside. The compact
 * footers, `exploreFor`, and each page's own body links are what carry the rest.
 *
 * The split is the design's, not an accident — see FooterNav — so this comment
 * is the fix, not the layout.
 */
export const footerColumns: { label: string; links: { href: string; label: string }[] }[] = [
  {
    label: "The data",
    links: [
      { href: siteHref("/certifications"), label: "Certifications" },
      // Beside the plaques it prices. The home page's only /compare link was
      // a row in the phone menu sheet, hidden at 1240+, so a desktop reader
      // could not reach Compare from the home page (SH-07, 8 Oct 2026).
      { href: siteHref("/compare"), label: "Compare" },
      { href: siteHref("/live-charts"), label: "Live Charts" },
      { href: siteHref("/records/charts"), label: "Chart records" },
      { href: "/music", label: "Discography" },
      { href: "/music/listeners", label: "Where the world listens" },
      { href: "/records/by-the-numbers", label: "By the numbers" },
      { href: "/records/visualized", label: "Visualized" },
      { href: "/analysis", label: "Chart analysis" },
    ],
  },
  {
    label: "Records",
    links: [
      { href: siteHref("/records"), label: "All career records" },
      { href: siteHref("/records/awards"), label: "Awards" },
      { href: siteHref("/records/tours"), label: "Tours" },
      { href: siteHref("/records/tours/revenue"), label: "Highest-grossing shows" },
      { href: siteHref("/records/tours/festivals"), label: "Festivals" },
      { href: siteHref("/records/tours/map"), label: "Tour map" },
      { href: siteHref("/records/firsts"), label: "Firsts" },
      { href: siteHref("/records/africas-biggest"), label: "Africa's Biggest" },
      { href: siteHref("/afrobeats"), label: "The Afrobeats Board" },
      { href: siteHref("/records/film-tv-brands"), label: "Film, TV & brands" },
      { href: "/records/cars", label: "Car collection" },
    ],
  },
  {
    label: "The story",
    links: [
      { href: "/dai-dai", label: "The Dai Dai Story" },
      // Labelled in Spanish so a Spanish reader recognises it at a glance.
      { href: "/dai-dai/es", label: "Dai Dai en español" },
      { href: "/updates", label: "Updates" },
      { href: siteHref("/timeline"), label: "Career timeline" },
      // Beside the timeline: the same story, filed by calendar date.
      { href: "/on-this-day", label: "On this day" },
      { href: "/about", label: "About Burna Boy" },
      { href: "/music", label: "Song pages" },
      { href: "/rss.xml", label: "RSS feed" },
    ],
  },
  {
    label: "The site",
    links: [
      { href: "/methodology", label: "Methodology" },
      // Next to the methodology: the two together answer "who says so, and how".
      { href: "/curator", label: "About the curator" },
      { href: "/api", label: "Open data API" },
      // The press kit, beside the API it documents: the sheet lists it, this
      // sitemap did not (SH-07). "Press kit", as the compact footer names it.
      { href: "/press", label: "Press kit" },
      { href: "/search", label: "Search" },
      { href: "/share", label: "Stat Cards" },
      { href: "/embed", label: "Embed stats" },
      { href: "/faq", label: "FAQ" },
      { href: "/contact", label: "Contact" },
    ],
  },
];
// Which 3 sections each page points to in its "Keep exploring" block.
// The home page is absent on purpose: its own gateway sections do this job, and
// it stopped rendering the block in 09e8e3e. The list it left behind sat here
// unreachable until the orphan test found it.
export const exploreFor: Record<string, string[]> = {
  "/music": ["live-charts", "certifications", "share"],
  "/certifications": ["music", "share", "records"],
  "/about": ["music", "certifications", "records"],
  "/faq": ["records", "certifications", "music"],
  "/methodology": ["about", "records", "certifications"],
  // The analysis page argues from the chart + cert data, so send readers to the
  // raw records behind it — and to the API if they want to check the working.
  "/analysis": ["charts", "certifications", "api"],
  "/api": ["analysis", "charts", "certifications"],
  // Cars is the site's #1 landing page (search traffic). Funnel that
  // wealth/lifestyle-curious audience toward the flashiest career stats.
  "/records/cars": ["records", "tours", "certifications"],
  // The records hub had no entry at all, so it fell through to the default list
  // — whose third card is "Career Records", pointing /records back at /records.
  "/records": ["charts", "tours", "certifications"],
  // The other record pages were dead-ends too — point each onward to sibling
  // flagship stats (never to itself). Awards and tours send the reader on to the
  // Afrobeats Board too, where the other artists' records are.
  "/records/awards": ["certifications", "afrobeats", "charts"],
  "/records/charts": ["live-charts", "dai-dai", "analysis"],
  "/live-charts": ["charts", "dai-dai", "africas-biggest"],
  "/dai-dai": ["live-charts", "charts", "share"],
  // The Spanish edition's rail: the same three, in Spanish (A-24).
  "/dai-dai/es": ["live-charts", "charts", "share"],
  "/records/tours": ["records", "afrobeats", "certifications"],
  "/records/firsts": ["dai-dai", "charts", "certifications"],
  "/records/film-tv-brands": ["dai-dai", "tours", "records"],
  "/analysis/spotify-unmerge": ["analysis", "by-the-numbers", "methodology"],
  // The two pages about the site itself (design response item 57, 30 Sep
  // 2026). Both fell through to DEFAULT_EXPLORE (Music · Certifications ·
  // Career Records); a reader who came to see who runs the site, or to cite
  // it, is sent on to how the figures are checked and the ways to take them.
  "/curator": ["methodology", "api", "share"],
  "/press": ["share", "api", "methodology"],
  "/share": ["dai-dai", "certifications", "records"],
  // Someone who came to put a box on their site: the other two ways to take
  // the numbers away, and the page that quotes them all.
  "/embed": ["share", "api", "by-the-numbers"],
  // The board is the one section about other artists. Every way out of it leads
  // back to the subject of the site — a reader who arrived on "wizkid
  // certifications" should land somewhere that is Burna Boy's record.
  "/afrobeats": ["certifications", "charts", "africas-biggest"],
  // The calendar and its day pages: the full story in order, the records the
  // days are drawn from, and the cards to post one with.
  "/on-this-day": ["timeline", "records", "share"],
};

/**
 * The compact footer used on every page except the home page.
 *
 * The design gives each deep page its own four links and its own provenance
 * line — the footer is part of the page's argument, not boilerplate. Pages the
 * design didn't draw a footer for fall back to DEFAULT_FOOTER.
 */
export interface FooterVariant {
  /** Appended after the standing "unofficial fan site" sentence. */
  note?: string;
  links: { href: string; label: string }[];
}

export const DEFAULT_FOOTER: FooterVariant = {
  links: [
    { href: "/music", label: "Music" },
    { href: siteHref("/records"), label: "Records" },
    { href: siteHref("/live-charts"), label: "Live Charts" },
    { href: "/api", label: "Open data API" },
    { href: "/press", label: "Press kit" },
  ],
};

export const footerFor: Record<string, FooterVariant> = {
  // The press kit's footer swaps its own link (the default's "Press kit") for
  // the embed page, the kit's live-box sibling; a sixth link wrapped the row.
  "/press": {
    links: [
      { href: "/music", label: "Music" },
      { href: siteHref("/records"), label: "Records" },
      { href: siteHref("/live-charts"), label: "Live Charts" },
      { href: "/api", label: "Open data API" },
      { href: "/embed", label: "Embed stats" },
    ],
  },
  "/embed": {
    links: [
      { href: "/press", label: "Press kit" },
      { href: "/api", label: "Open data API" },
      { href: "/share", label: "Stat Cards" },
      { href: "/methodology", label: "Methodology" },
    ],
  },
  "/certifications": {
    note: "Certification data is read from each issuing body.",
    links: [
      { href: "/music", label: "Music" },
      { href: siteHref("/records"), label: "Records" },
      { href: siteHref("/live-charts"), label: "Live Charts" },
      { href: "/api", label: "Open data API" },
    ],
  },
  "/music": {
    note: "Album artwork is provided by Spotify and remains the property of its owners.",
    links: [
      { href: siteHref("/certifications"), label: "Certifications" },
      { href: siteHref("/records"), label: "Records" },
      { href: siteHref("/live-charts"), label: "Live Charts" },
      { href: "/methodology", label: "Methodology" },
    ],
  },
  "/records": {
    note: REVENUE_FOOTER_NOTE,
    links: [
      { href: "/music", label: "Music" },
      { href: siteHref("/certifications"), label: "Certifications" },
      { href: siteHref("/live-charts"), label: "Live Charts" },
      { href: "/methodology", label: "Methodology" },
    ],
  },
  "/live-charts": {
    note: "Platform chart positions via kworb.",
    links: [
      { href: siteHref("/records/charts"), label: "Chart records" },
      { href: siteHref("/certifications"), label: "Certifications" },
      { href: "/dai-dai", label: "Dai Dai" },
      { href: "/methodology", label: "Methodology" },
    ],
  },
  // /about, /contact and /faq: the standing "About · FAQ · Contact" line
  // (fix 79) already names the other two, so these lists did twice (live
  // debug 15 Oct 2026, HA-3). The repeats became Updates · Records ·
  // Certifications, in that order (owner, 15 Oct 2026, #16); /about keeps
  // its Music, and Records once.
  "/about": {
    note: "Biography facts sourced from Wikipedia.",
    links: [
      { href: "/music", label: "Music" },
      { href: "/updates", label: "Updates" },
      { href: siteHref("/records"), label: "Records" },
      { href: siteHref("/certifications"), label: "Certifications" },
    ],
  },
  "/contact": {
    note: "Built by Paul Emmanuel.",
    links: [
      { href: "/updates", label: "Updates" },
      { href: siteHref("/records"), label: "Records" },
      { href: siteHref("/certifications"), label: "Certifications" },
      { href: "/methodology", label: "Methodology" },
      { href: "/api", label: "Open data API" },
    ],
  },
  "/faq": {
    links: [
      { href: "/methodology", label: "Methodology" },
      { href: "/updates", label: "Updates" },
      { href: siteHref("/records"), label: "Records" },
      { href: siteHref("/certifications"), label: "Certifications" },
      { href: "/api", label: "Open data API" },
    ],
  },
  "/updates": {
    links: [
      { href: "/rss.xml", label: "RSS" },
      { href: siteHref("/certifications"), label: "Certifications" },
      { href: siteHref("/live-charts"), label: "Live Charts" },
      { href: "/methodology", label: "Methodology" },
    ],
  },
  "/records/awards": {
    links: [
      { href: siteHref("/records/firsts"), label: "Firsts" },
      { href: siteHref("/certifications"), label: "Certifications" },
      { href: siteHref("/records/charts"), label: "Chart records" },
      { href: "/methodology", label: "Methodology" },
    ],
  },
  "/records/firsts": {
    links: [
      { href: siteHref("/records/charts"), label: "Chart records" },
      { href: siteHref("/records/tours"), label: "Tours" },
      { href: "/dai-dai", label: "Dai Dai" },
      { href: "/methodology", label: "Methodology" },
    ],
  },
  "/records/tours": {
    links: [
      { href: siteHref("/records/tours/revenue"), label: "Highest-grossing shows" },
      { href: siteHref("/records/tours/revenue/countries"), label: "Highest-grossing artists by country" },
      { href: siteHref("/records/tours/festivals"), label: "Festivals" },
      { href: siteHref("/records/tours/map"), label: "Tour map" },
      { href: siteHref("/records/firsts"), label: "Firsts" },
    ],
  },
  "/records/tours/revenue": {
    note: REVENUE_FOOTER_NOTE,
    links: [
      { href: siteHref("/records/tours/revenue/countries"), label: "Highest-grossing artists by country" },
      { href: siteHref("/records/tours"), label: "Tours" },
      { href: siteHref("/records/tours/festivals"), label: "Festivals" },
      { href: siteHref("/records/africas-biggest"), label: "Africa's Biggest" },
      { href: siteHref("/afrobeats"), label: "The Afrobeats Board" },
      { href: "/methodology", label: "Methodology" },
    ],
  },
  "/records/tours/revenue/countries": {
    note: REVENUE_FOOTER_NOTE,
    links: [
      { href: siteHref("/records/tours/revenue"), label: "Highest-grossing shows" },
      { href: siteHref("/records/tours"), label: "Tours" },
      { href: siteHref("/records/tours/map"), label: "Tour map" },
      { href: siteHref("/records/africas-biggest"), label: "Africa's Biggest" },
      { href: "/methodology", label: "Methodology" },
    ],
  },
  "/records/tours/festivals": {
    links: [
      { href: siteHref("/records/tours"), label: "Tours" },
      { href: siteHref("/records/tours/revenue"), label: "Highest-grossing shows" },
      { href: siteHref("/records/tours/map"), label: "Tour map" },
      { href: siteHref("/records/firsts"), label: "Firsts" },
    ],
  },
};
