// Who each board artist is measured against.
//
// Every artist page used to run its head-to-head against Burna Boy. Nine pages
// asked the same question and got the same answer: he is bigger. A peer pairing
// asks a better one — two careers of comparable weight, counted identically,
// side by side — and it stops the board reading as nine footnotes to his page.
//
// Pairs are MUTUAL, so each artist appears exactly once as an opponent and the
// comparison says the same thing from either side. Two pairings point OFF the
// board at Burna, who has no board page of his own: Wizkid, because that is the
// comparison the genre has always actually argued, and Tyla, because her 24
// certifying countries are the widest spread on the board, two short of his 26. An even
// number of artists would need only one; twelve leaves a remainder after Wizkid,
// and a second off-board pairing is better than a peer pairing that says nothing.
//
// Since 23 Dec 2026 one pairing is not returned. Twenty-four artists on the board,
// three of them set against Burna Boy, leave an odd number, so somebody has to be
// asked about an artist who is asked about someone else: Mr Eazi, about Tiwa Savage.

import {
  artistBySlug,
  BURNA,
  certCount,
  countryCount,
  chartNo1s,
  type AfroArtist,
} from "../data/afrobeats";
import { allItems as burnaReleases, totalAwards, countryCount as burnaCountries } from "../data/certifications";
import { numberOnes as burnaNo1s } from "../data/charts";
import { homeCodeFor } from "./certScope";

/** slug → opponent slug. "burna-boy" is not a board slug; it means his own pages. */
export const HEAD_TO_HEAD: Record<string, string> = {
  // The two biggest careers here, and the only pairing that leaves the board.
  wizkid: "burna-boy",

  // 99 charted records against 89, and 54 plaques against 65 — the deepest home
  // catalogue on the board against the artist who turned fewer records into more
  // No. 1s and five countries' worth of plaques. The veteran and the crossover.
  olamide: "bnxn",
  bnxn: "olamide",

  // A Ghanaian, and the comparison that makes the point: he took
  // "Kwaku the Traveller" to No. 1 on NIGERIA's chart, a foreign act topping
  // someone else's national chart — which is the same trick, in reverse, that
  // the artist this site is about pulled everywhere else.
  "black-sherif": "burna-boy",

  // 103 plaques held in 1 country against 79 in 3 — the two careers on this
  // board built almost entirely at home. Paul's pairing.
  "seyi-vibez": "asake",
  asake: "seyi-vibez",

  // Paul's pairing.
  "ayra-starr": "davido",
  davido: "ayra-starr",

  // 80 plaques across 20 countries against 70 across 19. The closest
  // like-for-like on the board: same era, same reach, same shape.
  rema: "tems",
  tems: "rema",

  // 27 plaques in 14 countries against 22 in 4. The two careers here carried
  // almost wholly by ONE crossover record — "love nwantiti" and "Soweto" — and
  // the pairing shows how differently one record can travel: CKay's is
  // certified in fourteen countries, Victony's in four.
  ckay: "victony",
  victony: "ckay",

  // 36 plaques across 6 countries against 61 across 9. Both Nigerian, both
  // built at home with a single record that crossed ("Peru", "Understand").
  "fireboy-dml": "omah-lay",
  "omah-lay": "fireboy-dml",

  // Joined 25 Sep 2026. Two careers that predate Nigeria's official chart, and
  // two of the voices on 1da Banton's "No Wahala" — one record, on both boards
  // at the same peak. His plaques are nearly all home singles; most of hers
  // are on records shared with other acts. No figures typed here: the panel
  // prints them from the data.
  "kizz-daniel": "tiwa-savage",
  "tiwa-savage": "kizz-daniel",

  // Joined 25 Sep 2026. Same generation, opposite shapes: Ruger's plaques are
  // built at home, Oxlade's travelled on one record, "Ku Lo Sa", certified
  // across Europe and North America.
  ruger: "oxlade",
  oxlade: "ruger",

  // Joined 23 Dec 2026. Two Ghanaian careers that share one record, "SAD GIRLZ
  // LUV MONEY", certified in the same five countries on both boards; MOLIY's
  // own "Shake It To The Max (FLY)" is what sets the two apart.
  moliy: "amaarae",
  amaarae: "moliy",

  // Joined 23 Dec 2026. Two careers built at home, a generation of sound apart,
  // and one record together ("Wrong Person"). Nigeria certifies both.
  odumodublvck: "adekunle-gold",
  "adekunle-gold": "odumodublvck",

  // Joined 23 Dec 2026. No Nigerian plaque: every one of his was awarded abroad,
  // on records with other acts, as most of Tiwa Savage's are. One way only: her
  // pairing above is Kizz Daniel.
  "mr-eazi": "tiwa-savage",

  // Joined 31 Dec 2026. Two careers that broke through on the UK's chart: Fuse
  // ODG's with a run of UK Top 10 singles, Libianca's with one record, "People",
  // that went on to be certified across Europe, North America and Oceania. No
  // figures typed here: the panel prints them from the data.
  libianca: "fuse-odg",
  "fuse-odg": "libianca",

  // Joined 31 Dec 2026. Neither is from West Africa. Master KG's career is
  // carried by one record, "Jerusalema", certified across Europe; Fally Ipupa's
  // was built in France, where his albums chart and his plaques are.
  "master-kg": "fally-ipupa",
  "fally-ipupa": "master-kg",

  // The second pairing that leaves the board, and the reason is the country
  // count: 24 certifying countries against Burna Boy's 26 (South Africa joined
  // on 3 Oct 2026). Hers is the widest spread on the board, so this is the one
  // other comparison where the answer is not simply "he is bigger".
  tyla: "burna-boy",
};

/**
 * Who each artist's FAQ asks "Is X more certified than Y?" about. Paul, 12 Dec
 * 2026: "only wizkid should have burna boy in the faq, other artists should
 * have other artists"; then, 13 Dec: "Tyla vs Ayra". So it is the map above
 * with four changes: Tyla and Ayra Starr are asked about each other; Black
 * Sherif, whose pairing above also points at Burna Boy, is asked about Tyla,
 * the other artist from outside Nigeria when he joined; and Burna Boy's own board
 * page, which FaveIQ carries, asks about Wizkid. Davido keeps Ayra Starr, his
 * pairing above, so his and Black Sherif's are the two questions the other
 * artist does not ask back. The head-to-head panel is not part of the ruling
 * and keeps its own pairing.
 */
export const FAQ_PEER: Record<string, string> = {
  ...HEAD_TO_HEAD,
  tyla: "ayra-starr",
  "ayra-starr": "tyla",
  "black-sherif": "tyla",
  "burna-boy": "wizkid",
};

/** An artist's certifications from outside Nigeria, the scope /compare opens
 *  on. `home` is the part of them awarded in the artist's own country, for one
 *  who isn't Nigerian: South Africa's among Tyla's. Null when there are none. */
export interface OutsideNigeria {
  total: number;
  home: { country: string; total: number } | null;
}

export function outsideNigeria(a: { country: string; releases: readonly { certs: readonly { c: string }[] }[] }): OutsideNigeria {
  const codes = a.releases.flatMap((r) => r.certs.map((c) => c.c)).filter((c) => c !== "NG");
  const home = codes.filter((c) => c === homeCodeFor(a.country)).length;
  return { total: codes.length, home: home > 0 ? { country: a.country, total: home } : null };
}

export interface Opponent {
  slug: string;
  name: string;
  href: string;
  total: number;
  countries: number;
  outside: OutsideNigeria;
  no1s: number;
  /** Burna is the site's subject: his cell reads gold and his figures move daily. */
  isBurna: boolean;
}

/**
 * The opponent's figures, read the same way as the artist's own. Returns null
 * when an artist has no pairing, so the panel can be dropped rather than shown
 * against a blank — a new artist joins the board before anyone decides who they
 * belong next to.
 */
export function opponentOf(a: AfroArtist): Opponent | null {
  return opponentFor(HEAD_TO_HEAD[a.slug]);
}

/** Who the FAQ's comparison asks about (FAQ_PEER), read the same way. */
export function faqPeerOf(a: AfroArtist): Opponent | null {
  return opponentFor(FAQ_PEER[a.slug]);
}

function opponentFor(slug: string | undefined): Opponent | null {
  if (!slug) return null;

  if (slug === "burna-boy") {
    return {
      slug: "burna-boy",
      name: "Burna Boy",
      href: "/certifications",
      total: totalAwards(),
      countries: burnaCountries,
      outside: outsideNigeria({ country: BURNA.country, releases: burnaReleases }),
      no1s: burnaNo1s,
      isBurna: true,
    };
  }

  const o = artistBySlug(slug);
  // A pairing that names a swept artist is the only kind that can render: an
  // unswept opponent has no plaque count to show.
  if (!o || !o.swept) return null;

  return {
    slug: o.slug,
    name: o.name,
    href: `/afrobeats/${o.slug}`,
    total: certCount(o),
    countries: countryCount(o),
    outside: outsideNigeria(o),
    no1s: chartNo1s(o),
    isBurna: false,
  };
}
