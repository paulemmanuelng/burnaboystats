import { describe, it, expect } from "vitest";
import { GET as artistRoute } from "../app/api/v1/board/[artist]/route";
import { boardArtists } from "../app/lib/boardFeeds/shared";

/**
 * The board's artist FAQs: who "Is X more certified than Y?" asks about.
 *
 * Paul, 12 Dec 2026, in the board's wave-2 session (his words as typed there,
 * relayed to this repo's session): "also fix each artist faq in the afrobeats
 * board, only wizkid should have burna boy in rhe faq, othe artists should have
 * other artists". Round 14 had put every artist's question against the board's
 * No. 1, so nineteen FAQs asked about Burna Boy. The FAQ now asks about the
 * artist's curated peer (lib/headToHead), and Burna Boy's own page about
 * Wizkid. Then, 13 Dec, in this session: "Tyla vs Ayra". So Tyla and Ayra
 * Starr ask about each other, Davido keeps asking about Ayra Starr, and Black
 * Sherif asks about Tyla. The head-to-head panel is not part of the ruling and
 * keeps the board's order.
 *
 * The expected questions are typed out in full, not rebuilt from the map the
 * feed reads, so a change to that map has to change this table too.
 */

type Faq = { q: string; a: { all: string; withoutBillboard: string } };
type ArtistFeed = {
  faqs: Faq[];
  headToHead: { self: { total: number; countries: number }; opponent: { artist: { slug: string; name: string }; total: number; countries: number } } | null;
};

const params = (artist: string) => ({ params: Promise.resolve({ artist }) });
const feeds: Record<string, ArtistFeed> = Object.fromEntries(
  await Promise.all(
    boardArtists.map(async (a) => {
      const res = await artistRoute(new Request(`https://burnaboystats.com/api/v1/board/${a.slug}`), params(a.slug));
      return [a.slug, ((await res.json()) as { data: ArtistFeed }).data] as const;
    }),
  ),
);
const comparisonOf = (slug: string) => feeds[slug].faqs.filter((f) => f.q.startsWith("Is "));

const EXPECTED: Record<string, string> = {
  "burna-boy": "Is Burna Boy more certified than Wizkid?",
  wizkid: "Is Wizkid more certified than Burna Boy?",
  "seyi-vibez": "Is Seyi Vibez more certified than Asake?",
  asake: "Is Asake more certified than Seyi Vibez?",
  davido: "Is Davido more certified than Ayra Starr?",
  "ayra-starr": "Is Ayra Starr more certified than Tyla?",
  rema: "Is Rema more certified than Tems?",
  tems: "Is Tems more certified than Rema?",
  tyla: "Is Tyla more certified than Ayra Starr?",
  "black-sherif": "Is Black Sherif more certified than Tyla?",
  bnxn: "Is BNXN more certified than Olamide?",
  olamide: "Is Olamide more certified than BNXN?",
  "omah-lay": "Is Omah Lay more certified than Fireboy DML?",
  "fireboy-dml": "Is Fireboy DML more certified than Omah Lay?",
  "kizz-daniel": "Is Kizz Daniel more certified than Tiwa Savage?",
  "tiwa-savage": "Is Tiwa Savage more certified than Kizz Daniel?",
  ckay: "Is CKay more certified than Victony?",
  victony: "Is Victony more certified than CKay?",
  ruger: "Is Ruger more certified than Oxlade?",
  oxlade: "Is Oxlade more certified than Ruger?",
  // The five who joined on 23 Dec 2026.
  "mr-eazi": "Is Mr Eazi more certified than Tiwa Savage?",
  moliy: "Is MOLIY more certified than Amaarae?",
  amaarae: "Is Amaarae more certified than MOLIY?",
  odumodublvck: "Is ODUMODUBLVCK more certified than Adekunle Gold?",
  "adekunle-gold": "Is Adekunle Gold more certified than ODUMODUBLVCK?",
  // The four who joined on 31 Dec 2026.
  libianca: "Is Libianca more certified than Fuse ODG?",
  "fuse-odg": "Is Fuse ODG more certified than Libianca?",
  "master-kg": "Is Master KG more certified than Fally Ipupa?",
  "fally-ipupa": "Is Fally Ipupa more certified than Master KG?",
};
const peerName = (q: string) => q.match(/ more certified than (.+)\?$/)![1];
const slugByName = Object.fromEntries(boardArtists.map((a) => [a.name, a.slug]));

describe("the board's artist FAQs ask about a peer, and about Burna Boy on Wizkid's page alone", () => {
  it("covers exactly the board's artists: one who joins without a peer fails here", () => {
    expect(Object.keys(EXPECTED).sort()).toEqual(boardArtists.map((a) => a.slug).sort());
  });

  it.each(Object.keys(EXPECTED))("%s: one comparison, against its peer", (slug) => {
    expect(comparisonOf(slug).map((f) => f.q)).toEqual([EXPECTED[slug]]);
  });

  it("the pairs are mutual but for three: Davido keeps Ayra Starr, Black Sherif asks about Tyla and Mr Eazi about Tiwa Savage", () => {
    const nameOf = Object.fromEntries(boardArtists.map((a) => [a.slug, a.name]));
    const oneWay = Object.entries(EXPECTED)
      .filter(([slug, q]) => peerName(EXPECTED[slugByName[peerName(q)]]) !== nameOf[slug])
      .map(([slug]) => slug)
      .sort();
    expect(oneWay).toEqual(["black-sherif", "davido", "mr-eazi"]);
  });

  it("names Burna Boy in no FAQ, question or answer, either twin, outside Wizkid's page and his own", () => {
    const hits = Object.entries(feeds)
      .filter(([slug]) => slug !== "wizkid" && slug !== "burna-boy")
      .flatMap(([slug, f]) => f.faqs.filter((x) => /Burna/.test(`${x.q} ${x.a.all} ${x.a.withoutBillboard}`)).map((x) => `${slug}: ${x.q}`));
    expect(hits).toEqual([]);
  });

  it.each(Object.keys(EXPECTED))("%s: the answer's figures are both artists' own, as their own pages print them", (slug) => {
    const [cmp] = comparisonOf(slug);
    const peer = slugByName[peerName(cmp.q)];
    const own = feeds[slug].headToHead!.self;
    const theirs = feeds[peer].headToHead!.self;
    for (const text of [cmp.a.all, cmp.a.withoutBillboard]) {
      expect(text).toContain(`${own.total} certification`);
      expect(text).toContain(String(theirs.total));
      // Equal counts of countries tell the two apart in nothing, and go unsaid: MOLIY
      // and Amaarae, six each (23 Dec 2026).
      if (own.countries !== theirs.countries) expect(text).toContain(String(theirs.countries));
    }
  });

  it("the head-to-head panel keeps its own pairing: Burna Boy and Wizkid face each other, and nobody else faces Burna Boy", () => {
    for (const a of boardArtists) {
      const opponent = feeds[a.slug].headToHead?.opponent.artist.slug;
      if (a.slug === "burna-boy") expect(opponent).toBe("wizkid");
      else if (a.slug === "wizkid") expect(opponent).toBe("burna-boy");
      else expect(opponent, a.slug).not.toBe("burna-boy");
    }
  });
});
