import { describe, it, expect } from "vitest";
import { artistFaqs } from "../app/lib/boardFaqs";
import { byMostCertified } from "../app/lib/certs";
import { byReachOrder } from "../app/lib/chartOrder";
import sitemap from "../app/sitemap";
import { FAQ_PEER, HEAD_TO_HEAD, faqPeerOf, opponentOf } from "../app/lib/headToHead";
import { totalAwards, countryCount as burnaCountryCount } from "../app/data/certifications";
import {
  afrobeatsArtists,
  sweptArtists,
  pendingArtists,
  chartEntries,
  chartTerritories,
  chartNo1s,
  certCount,
  countryCount,
  tierCount,
  topAward,
  artistBySlug,
  plaqueLabel,
  bestPeaks,
} from "../app/data/afrobeats";
import { countryMeta, chartCountryMeta } from "../app/data/afrobeats";
import { COUNTRIES as CERT_COUNTRIES } from "../app/data/certifications";
import { readFileSync, readdirSync } from "node:fs";
import { plaqueDomain, PLAQUE_DOMAIN_FLOOR, countryDomain, COUNTRY_DOMAIN_FLOOR } from "../app/lib/hubScatterScale";

// These totals are the published output of the 15–17 Aug 2026 register sweeps.
// They are pinned because the data file is GENERATED from those documents, and
// a generator bug is silent: the first pass parsed the words inside a removal
// annotation ("the 🇿🇦 Diamond was REMOVED") as a real certification, which gave
// Davido a Diamond he does not have while leaving his total untouched. Totals
// alone would not have caught it — the tier split is what did.
const EXPECTED = {
  asake: { total: 82, diamond: 0 }, // 14 Nov 2026: 80 -> 82, + "Work of Art" and "Mr. Money With The Vibe" 🇳🇬 9× Platinum, TurnTable's own articles 2178 and 2260 counted as TCSN's announcement (Paul's ruling), album levels
  "omah-lay": { total: 63, diamond: 2 }, // 14 Nov 2026: "With You" 🇳🇬 4× → 5× Platinum (TurnTable's own article 2242, Paul's ruling), an upgrade in place, so the total holds; + "understand" 🇵🇹 Ouro, AFP March 2026 card; 2 Oct 2026: + "Bad Influence" 🇳🇬 2× Platinum (TCSN files it under "Asake"; Paul's ruling)
  "seyi-vibez": { total: 103, diamond: 0 }, // 23 Dec 2026: 102 -> 103, + "Vibez Incorporation Mixtape, Vol. 1" 🇳🇬 Platinum (TurnTable's own article 1344)
  wizkid: { total: 164, diamond: 6 }, // 21 Dec 2026: 163 -> 164, + "One Dance" 🇫🇮 2× Platinum (IFPI Finland's own certificate, dated 21 Dec 2026), a new country; 16 Dec 2026: Diamond 5 -> 6, "One Dance" 🇺🇸 15× Platinum -> Diamond (15× Platinum) (Paul's ruling: a US award of 10× or more is a Diamond), the total holds; 162 -> 163, + "Essence" 🇩🇰 Gold (IFPI Danmark, 08.12.2026), no new country; 21 Nov 2026: 161 -> 162, + "Essence" 🇵🇹 Gold (Audiogest's emailed answer to a fan, certified 25 Jul 2025, relayed by Paul; his ruling); 20 Nov 2026: 160 -> 161, + "Fever" 🇨🇦 Gold (Music Canada, November 20, 2026), a new plaque; "Ginger" and "Call Me Every Day" 🇨🇦 Gold → Platinum the same day, upgrades in place; 13 Nov 2026: + "Boom" 🇳🇴 2× Platinum (IFPI Norway, 04/11/2026), a new plaque and a new country; 23 Oct 2026: "One Dance" 🇺🇸 11× → 15× Platinum (RIAA row default_455530), an upgrade in place, so the total and the Diamond count hold; 21 Oct 2026: 6 -> 5, "One Dance" 🇺🇸 Diamond -> 11× Platinum as RIAA prints it (Paul's ruling), an upgrade in place, so the total holds; 2 Oct 2026: "One Dance" 🇳🇿 10× → 11× and 🇩🇰 5× → 6× are upgrades, so the total holds; 23 Sep 2026: + "Boom" 🇩🇰 Platin ⚠ (IFPI Danmark truncates the credit; Paul's ruling); 28 Sep 2026: + "Glow in the Dark" 🇬🇧 Silver (BPI, 04.09.2026), read by the owner on the register; + "System" (Dave ft. Wizkid) 🇬🇧 Gold (BPI, 04.10.2024, filed under DAVE alone — Paul's ruling, as with "Boom")
  victony: { total: 25, diamond: 0 }, // 23 Dec 2026: 24 -> 25, + "Outlaw" 🇳🇬 Platinum (TurnTable's own article 1324); + "Soweto" 🇫🇷 Or, SNEP constat 27 Aug 2026
  "fireboy-dml": { total: 37, diamond: 1 }, // 13 Dec 2026: 36 -> 37, + "Playboy" 🇬🇧 Silver (BPI, 27.11.2026: the register's own card, read by Paul by hand), no new country
  davido: { total: 92, diamond: 0 }, // 14 Nov 2026: 91 -> 92, + "B4 B4" 🇳🇬 Silver (TurnTable's own article 2241); "With You" 4× → 5× and "Fem" Gold → Platinum (2242; 2186's 2× is the higher reading, so Platinum) are upgrades in place — TurnTable's own articles, Paul's ruling
  rema: { total: 90, diamond: 5 }, // 29 Dec 2026: 89 -> 90, + "Charm" 🇵🇹 Gold (AFP's November 2026 card: Audiogest's own Instagram post of 29 Dec 2026, slide 7 of 14); 17 Dec 2026: 88 -> 89, + "Bubalu" in Central America, Platinum (CFC's own list, 14/08/2024), a new market and the 25th; 23 Nov 2026: 87 -> 88, + "Soundgasm" 🇵🇹 Gold (Audiogest's emailed answer to a fan, relayed by Paul; his ruling of 21 Nov 2026); 15 Nov 2026: 86 -> 87, + "Secondhand" 🇦🇺 Gold (ARIA's year-to-date singles list, "Don Toliver | Secondhand | WAR | GOLD": filed under the lead act alone, counted on Paul's ruling of 28 Sep 2026, as with Wizkid's "System"); 11 Nov 2026: 85 -> 86, + "Baby (Is It A Crime)" 🇿🇦 Gold (RiSA, 2026-10-06, read by Paul by hand), South Africa his 24th country; + "Secondhand" 🇵🇹 Ouro, AFP's own July 2026 award card; 23 Sep 2026: + "Calm Down" 🇨🇿 Gold and 🇸🇰 Platinum (ČNS IFPI chart badges), + "Smooth Criminal" 🇳🇬 Gold (TCSN 21 Feb 2026 capture)
  tems: { total: 80, diamond: 1 }, // 16 Dec 2026: Diamond 0 -> 1, "Wait For U" 🇺🇸 11× Platinum -> Diamond (11× Platinum) (Paul's ruling), the total holds; 79 -> 80, + "Essence" 🇩🇰 Gold (IFPI Danmark, 08.12.2026), no new country; 21 Nov 2026: 78 -> 79, + "Essence" 🇵🇹 Gold (Audiogest's emailed answer to a fan, certified 25 Jul 2025, relayed by Paul; his ruling); 14 Nov 2026: "Raindance" 🇳🇬 Gold → 2× Platinum (TurnTable's own article 2297, Paul's ruling), an upgrade in place, so the total holds; 4 Nov 2026: 76 -> 78, + "Raindance" 🇪🇸 Oro (Promusicae 2026 week 44) and 🇩🇪 Gold (BVMI, 2026), Germany her 22nd country; 21 Oct 2026: 1 -> 0, "Wait For U" 🇺🇸 Diamond -> 11× Platinum as RIAA prints it (Paul's ruling), so the total holds; 3 Oct 2026: + "No.1" (Tyla ft. Tems) 🇿🇦 Gold, a disc on Sony Music Africa's framed award to Tyla — a label plaque, not a RiSA row, on Paul's ruling, counted for Tems as a featured credit; + "Fountains" 🇵🇹 Ouro (AFP March 2026 card), + "Love Me JeJe" 🇵🇹 Ouro (May 2026 card, read 18 Sep); 23 Sep 2026: "Raindance" + 🇨🇿 Gold, 🇸🇰 Platinum (ČNS IFPI), 🇿🇦 Platinum (RiSA)
  // 80 until 18 Dec 2026: + "Jump" 🇹🇷 Platinum, Epic Records' plaque, listed but not priced (owner's ruling).
  tyla: { total: 81, diamond: 3 }, // 16 Dec 2026: 76 -> 80, + "Is It" 🇿🇦 Platinum and + "She Did It Again", "That Girl" and "Is It Love" 🇿🇦 Gold (Sony Music Africa's own Instagram video of 8 Dec 2026, label plaques on Paul's rulings of 3 Oct 2026), no new country; "Chanel" 🇿🇦 Gold -> 2× Platinum in the same post is an upgrade in place; 7 Oct 2026: + "Water" 🇹🇷 3× Diamond, Epic Records' TYLA plaque — a label plaque in a market with no register, on Paul's ruling (Turkey); 3 Oct 2026: + "Chanel" 🇿🇦 Gold, Sony Music Africa's own X post of 8 Jan 2026 — a label plaque, not a RiSA row, on Paul's rulings; + "Tyla" (album) 🇫🇷 Or, SNEP's own announcement on its X account (6 Apr 2026), a row its database does not list; + nine 🇿🇦 plaques from Sony Music Africa's framed award (Water 5×, Truth or Dare 3×, Jump, Art and the album Platinum; Push 2 Start, No.1, Safer and Water (Remix) Gold) — a label plaque, not a RiSA row, counted on Paul's ruling (the AKA "All Eyes on Me" precedent); + "Chanel" 🇧🇪 Goud, Ultratop 2026 list (10 Aug 2026), read 19 Sep 2026; 23 Sep 2026: + "Tyla" 🇸🇪 Guld (cert.nr 11311); "Water" 🇸🇪 Guld → Platina is an upgrade
  "ayra-starr": { total: 48, diamond: 5 }, // 17 Dec 2026: 47 -> 48 and Diamond 4 -> 5, + "Santa" in Central America, Diamante (CFC's own list, 2/5/2025), a new market and the 14th; 16 Dec 2026: Diamond 3 -> 4, "Santa" 🇺🇸 16× Platino -> Diamante (16× Platino) (Paul's ruling), the total holds; 9 Dec 2026: Diamond 2 -> 3, "No Love" 🇫🇷 Or -> Diamant (SNEP's own X post of 23 Sep 2024, Paul's ruling), the total holds; 21 Nov 2026: 46 -> 47, + "Rush" 🇵🇹 Platinum (Audiogest's emailed answer to a fan, awarded 11 Aug 2025, relayed by Paul; his ruling); 14 Nov 2026: 45 -> 46, + "treat u right" 🇳🇬 Gold (TurnTable's own article 2241, Paul's ruling); 11 Nov 2026: 44 -> 45, + "Last Heartbreak Song" 🇿🇦 Gold (RiSA, 2026-10-06, read by Paul by hand), South Africa her 13th country; 43 -> 44, + "Rush" 🇺🇸 Platinum (RIAA, row default_455979, 5 Nov 2026); 4 Nov 2026: 42 -> 43, + "Commas" 🇫🇷 Or (SNEP, constat 30/10/2026); 23 Sep 2026: + "Many Roads" 🇳🇬 Silver (TCSN; "Ayra Staar" [sic], Paul's ruling)
  ckay: { total: 31, diamond: 2 }, // + "Emiliana" 🇵🇹 Ouro, AFP April 2026 card, read 18 Sep 2026; + the two 🇵🇹 love nwantiti remixes AFP certified on their own (ft. DJ Yo! & AX'EL Platinum, ft. ElGrande Toto Gold), counted on Paul's ruling of 18 Dec 2026
  // Added 28 Aug 2026 as artists 13, 14 and 15. Nigeria read deterministically
  // from all 303 weekly issues TurnTable has published; internationals read at
  // each issuing body by hand.
  olamide: { total: 54, diamond: 0 },
  "black-sherif": { total: 25, diamond: 0 }, // 2 Oct 2026: + "Road Runners" 🇳🇬 Silver (TCSN files it under "Blaqbonez ft. Seyi Vibez"; Paul's ruling)
  bnxn: { total: 69, diamond: 0 }, // 23 Dec 2026: 67 -> 69, + "RnB" 🇳🇬 Silver (article 1294) and "Bling" 🇳🇬 Gold (a register row whose credit is misprinted); 14 Nov 2026: 65 -> 67, + "Back Outside" 🇳🇬 Platinum and the EP "The Game Needs Us" 🇳🇬 Silver (album levels), TurnTable's own article 2170 (Paul's ruling)
  // Joined 25 Sep 2026 (verified 24–25 Sep). Oxlade's one Diamond is France's
  // "Ku Lo Sa"; the other three hold none. Oxlade 13 -> 14 on 25 Sep 2026: "Ku Lo
  // Sa" UK Platinum (BPI, 06.02.2026), read by the owner on the register.
  "kizz-daniel": { total: 37, diamond: 0 }, // 23 Dec 2026: 36 -> 37, + "TZA - EP" 🇳🇬 Platinum (article 1292); 35 -> 36: "Buga" UK Silver (BPI, 18.09.2026), read by the owner on the register 28 Sep 2026
  ruger: { total: 20, diamond: 0 }, // 23 Dec 2026: 19 -> 20, + "RnB" 🇳🇬 Silver (article 1294); 18 -> 19: "Asiwaju" UK Silver (BPI, 08.11.2024), read by the owner on the register 25 Sep 2026
  oxlade: { total: 15, diamond: 1 }, // 14 -> 15: "Ku Lo Sa" 🇵🇹 Ouro, Gal. "OU" in AFP's 2022 annual TOP (Streaming #544, Singles + EPs #527), read 26 Sep 2026 from the owner's download
  "tiwa-savage": { total: 12, diamond: 0 },
  // Joined 23 Dec 2026, every certificate read at its register that morning (their
  // documents under docs/sweeps). None holds a Diamond.
  "mr-eazi": { total: 11, diamond: 0 },
  moliy: { total: 11, diamond: 0 },
  amaarae: { total: 8, diamond: 0 },
  odumodublvck: { total: 43, diamond: 0 },
  "adekunle-gold": { total: 16, diamond: 0 },
  // Joined 31 Dec 2026, every certificate reopened at its register or read by the
  // owner that day (their documents under docs/sweeps). Libianca's Diamond and
  // Fally Ipupa's are France's; Master KG's two are France's and Poland's.
  libianca: { total: 16, diamond: 1 },
  "fuse-odg": { total: 13, diamond: 0 },
  "fally-ipupa": { total: 9, diamond: 1 },
  "master-kg": { total: 13, diamond: 2 },
} as const;

describe("the Afrobeats board", () => {
  it("carries every swept artist", () => {
    expect(sweptArtists.map((a) => a.slug).sort()).toEqual(Object.keys(EXPECTED).sort());
  });

  it("has no artist left waiting for a sweep", () => {
    // Asake, Omah Lay and Seyi Vibez were swept on 19 Aug 2026. The pending
    // state and its guards stay — the board will take more artists — but
    // nobody is in it today.
    expect(pendingArtists.map((a) => a.slug).sort()).toEqual([]);
    // The whole point of the pending state: a tile, never a number we cannot source.
    for (const a of pendingArtists) {
      expect(certCount(a), a.slug).toBe(0);
      expect(a.charts.length, a.slug).toBe(0);
      expect(a.chartPublished, a.slug).toBeUndefined();
    }
  });

  for (const [slug, exp] of Object.entries(EXPECTED)) {
    it(`${slug}: ${exp.total} certifications, ${exp.diamond} Diamond`, () => {
      const a = artistBySlug(slug)!;
      expect(a, slug).toBeTruthy();
      expect(certCount(a), `${slug} total`).toBe(exp.total);
      expect(tierCount(a, "Diamond"), `${slug} Diamond`).toBe(exp.diamond);
    });
  }

  it("the tier split sums to the total for every artist", () => {
    for (const a of sweptArtists) {
      const sum =
        tierCount(a, "Diamond") + tierCount(a, "Platinum") + tierCount(a, "Gold") + tierCount(a, "Silver");
      expect(sum, `${a.slug} split`).toBe(certCount(a));
    }
  });

  it("every chart peak is a plausible position", () => {
    for (const a of sweptArtists)
      for (const r of a.charts)
        for (const e of r.entries) {
          expect(e.peak, `${a.slug} → ${r.title} → ${e.c}`).toBeGreaterThanOrEqual(1);
          expect(e.peak).toBeLessThanOrEqual(500);
        }
  });

  // The sweep documents annotate rows as they are worked — "(new)", "(2021)",
  // "(reinstated)", "(register-only find)". Those are notes to the researcher,
  // not part of a release title, and 83 of them shipped into the first
  // generated file. The parser strips them; this keeps them stripped.
  it("no release title carries a sweep annotation", () => {
    const annot = /\((?:new|reinstated|title track|archive-only|register-only[^)]*|19\d\d|20\d\d)\)/i;
    for (const a of afrobeatsArtists)
      for (const r of [...a.releases, ...a.charts])
        expect(annot.test(r.title), `${a.slug} → ${r.title}`).toBe(false);
  });

  // Debug pass, 5 Oct 2026. Three ways a register's or a sweep document's own
  // text shipped as a title, each with the string that shipped as its
  // negative control.
  //  1. A Markdown escape: the sweep doc writes Tyla's album "A\*Pop", and the
  //     parser kept the backslash and dropped the asterisk — "A\Pop".
  //  2. TCSN's owner tag: the register disambiguates "Everyday (Fireboy Dml)"
  //     from Wizkid's "Everyday" and "Stubborn (Victony)" from nobody's; on
  //     the artist's own page the tag is his own name, mis-cased.
  //  3. The register's Title Case run over an ordinal, an apostrophe or a
  //     stylised name: "January 9Th", "What'S Poppin", "5Hrs Till Nairobi",
  //     "La La (ft. Ckay)", and the acronyms "Iq", "Bd Baby", "Ig Story".
  const MARKDOWN_ESCAPE = /\\/;
  const REGISTER_CASING = /\d(?:St|Nd|Rd|Th|Hrs?)\b|[a-z]'[A-Z]|\bCkay\b|\bDml\b/;
  const REGISTER_ACRONYMS = new Set(["Iq", "Bd Baby", "Ig Story", "Nsnv", "Whatsapp", "40 Btc", "Romeo Must Die (Rmd)"]);
  const ownTag = (title: string, name: string) =>
    title.match(/\(([^()]*)\)\s*$/)?.[1].toLowerCase() === name.toLowerCase();

  it("no title carries a Markdown escape, its own artist's name as a tag, or a register's mis-casing", () => {
    const bad: string[] = [];
    for (const a of afrobeatsArtists)
      for (const r of [...a.releases, ...a.charts]) {
        const t = r.title;
        if (MARKDOWN_ESCAPE.test(t) || REGISTER_CASING.test(t) || REGISTER_ACRONYMS.has(t) || ownTag(t, a.name))
          bad.push(`${a.slug} → ${t}`);
      }
    expect(bad).toEqual([]);
    expect(artistBySlug("tyla")!.charts.some((r) => r.title === "A*POP")).toBe(true);
  });

  it("negative control: every title the guard above rejects is one that shipped", () => {
    const shipped: [string, string][] = [
      ["A\\Pop", "Tyla"],
      ["Everyday (Fireboy Dml)", "Fireboy DML"],
      ["Stubborn (Victony)", "Victony"],
      ["Julie (Olamide)", "Olamide"],
      ["January 9Th", "Black Sherif"],
      ["What'S Poppin", "BNXN"],
      ["5Hrs Till Nairobi", "BNXN"],
      ["La La (ft. Ckay)", "Davido"],
      ["Iq", "Seyi Vibez"],
    ];
    for (const [t, name] of shipped)
      expect(
        MARKDOWN_ESCAPE.test(t) || REGISTER_CASING.test(t) || REGISTER_ACRONYMS.has(t) || ownTag(t, name),
        t,
      ).toBe(true);
    // And real titles the casing pattern must leave alone.
    for (const t of ["2Factor", "You4Me", "Isaka (6AM)", "One Dance"]) expect(REGISTER_CASING.test(t), t).toBe(false);
  });

  // One record, one spelling, on an artist's certifications and charts pages
  // alike: "Bad Since 97" against "Bad Since '97", "Ponpon" against "Pon Pon",
  // "90s" against "90's" (debug pass, 5 Oct 2026). Titles equal once accents,
  // apostrophes, dots, hyphens and spaces are folded must match letter for
  // letter — case aside: "understand" is how Omah Lay styles it and TCSN's
  // "Understand" is the same title, a styling, not a second spelling.
  it("spells one record one way across an artist's plaques and chart rows", () => {
    const fold = (t: string) =>
      t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[\s'’.\-]/g, "");
    const split: string[] = [];
    for (const a of afrobeatsArtists) {
      const by = new Map<string, Set<string>>();
      for (const r of [...a.releases, ...a.charts]) {
        const k = fold(r.title);
        by.set(k, (by.get(k) ?? new Set()).add(r.title.toLowerCase()));
      }
      for (const titles of by.values()) if (titles.size > 1) split.push(`${a.slug}: ${[...titles].join(" / ")}`);
    }
    expect(split).toEqual([]);
    // Spellings no fold can see, settled on the record's own title.
    const titles = (slug: string) => {
      const a = artistBySlug(slug)!;
      return [...a.releases, ...a.charts].map((r) => r.title);
    };
    expect(titles("rema")).not.toContain("Favorite Girl"); // Darkoo's "Favourite Girl"
    expect(titles("rema")).not.toContain("LaLaLa"); // Young Jonn's "Lalala"
    expect(titles("wizkid")).not.toContain("Ololufe");
    expect(titles("wizkid")).not.toContain("Apres Minuit");
    // Negative control: the pairs that shipped fold together and differ.
    for (const [x, y] of [["Bad Since 97", "Bad Since '97"], ["Ponpon", "Pon Pon"], ["90s", "90's"], ["Ololufe", "Ololufé"]]) {
      expect(fold(x), `${x} / ${y}`).toBe(fold(y));
      expect(x.toLowerCase()).not.toBe(y.toLowerCase());
    }
  });

  it("cover art, where present, is a real https URL", () => {
    for (const a of afrobeatsArtists)
      for (const r of [...a.releases, ...a.charts])
        if (r.cover) expect(r.cover, `${a.slug} → ${r.title}`).toMatch(/^https:\/\/\S+$/);
  });

  it("every country code resolves to real metadata", () => {
    // Resolves against Burna's COUNTRIES map first, then the board's own
    // extension — these artists chart in places he holds no plaque (Mexico).
    for (const a of afrobeatsArtists)
      for (const r of [...a.releases.flatMap((x) => x.certs.map((c) => c.c)), ...a.charts.flatMap((x) => x.entries.map((e) => e.c))].map((c) => ({ c })))
        for (const c of [r]) {
          const meta = countryMeta(c.c);
          expect(meta.name, `${a.slug} → ${c.c}`).not.toBe(c.c);
          expect(meta.flag).not.toBe("🏳️");
        }
  });

  it("no release lists the same country twice", () => {
    for (const a of afrobeatsArtists)
      for (const r of a.releases) {
        const codes = r.certs.map((c) => c.c);
        expect(new Set(codes).size, `${a.slug} → ${r.title}`).toBe(codes.length);
      }
  });

  it("multipliers, where present, are >= 2", () => {
    for (const a of afrobeatsArtists)
      for (const r of a.releases)
        for (const c of r.certs) if (c.x !== undefined) expect(c.x).toBeGreaterThanOrEqual(2);
  });

  it("every artist has a verified Spotify id and image", () => {
    for (const a of afrobeatsArtists) {
      expect(a.spotifyId, a.slug).toMatch(/^[A-Za-z0-9]{22}$/);
      expect(a.image, a.slug).toMatch(/^https:\/\/i\.scdn\.co\//);
    }
  });

  it("every swept artist has a top award and countries", () => {
    for (const a of sweptArtists) {
      expect(topAward(a), a.slug).toBeTruthy();
      expect(countryCount(a), a.slug).toBeGreaterThan(0);
    }
  });

  // The chart rows are extracted from the sweep documents; the headline is the
  // sweep's own verified figure. They now agree exactly for every artist, so
  // this is equality rather than a bound: a row that goes missing, a peak that
  // moves to the wrong chart, or a parser that invents an entry all break it.
  it("chart rows reproduce each sweep's published headline exactly", () => {
    for (const a of sweptArtists) {
      expect(a.chartPublished, a.slug).toBeTruthy();
      expect(chartEntries(a), `${a.slug} entries`).toBe(a.chartPublished!.entries);
      expect(chartTerritories(a), `${a.slug} territories`).toBe(a.chartPublished!.territories);
      expect(chartNo1s(a), `${a.slug} No. 1s`).toBe(a.chartPublished!.no1s);
    }
  });

  // Billboard's two worldwide charts are the one pair a reader cannot sanity-
  // check by eye, and the sweep documents disagree on which globe emoji means
  // which — Wizkid's file uses 🌐 for the Global 200, Tems's uses 🌍. The first
  // extraction pass applied one convention to every file and silently swapped
  // eleven of Tems's peaks while leaving her totals correct. These are read off
  // each document directly.
  it("pins both Billboard worldwide charts where an artist holds them", () => {
    const globals: Record<string, Record<string, { GLB?: number; GLBX?: number }>> = {
      tems: {
        Raindance: { GLB: 12, GLBX: 8 },
        "Wait For U": { GLB: 2, GLBX: 29 },
        Essence: { GLB: 28, GLBX: 60 },
        Fountains: { GLB: 26, GLBX: 45 },
        Move: { GLB: 53, GLBX: 179 },
        "Bunce Road Blues": { GLB: 75 },
      },
      rema: {
        "Calm Down": { GLB: 3, GLBX: 1 },
        Secondhand: { GLB: 39, GLBX: 94 },
        Baby: { GLB: 192, GLBX: 148 },
      },
      "ayra-starr": {
        Rush: { GLB: 115, GLBX: 87 },
        Santa: { GLB: 24, GLBX: 14 },
      },
      wizkid: { Essence: { GLB: 28, GLBX: 60 } },
      tyla: { Water: { GLB: 6, GLBX: 6 }, Chanel: { GLB: 11, GLBX: 8 } },
    };
    for (const [slug, releases] of Object.entries(globals)) {
      const a = artistBySlug(slug)!;
      for (const [title, want] of Object.entries(releases)) {
        const row = a.charts.find((r) => r.title === title);
        expect(row, `${slug} → ${title}`).toBeTruthy();
        for (const [code, peak] of Object.entries(want))
          expect(row!.entries.find((e) => e.c === code)?.peak, `${slug} → ${title} → ${code}`).toBe(peak);
      }
    }
  });

  // A release cannot hold the same position on both worldwide charts unless it
  // genuinely did. Anything else that matches is the duplication bug that
  // produced the swap, so the exceptions are listed one by one and each has to
  // earn its place.
  const SAME_ON_BOTH_GLOBALS = new Set([
    // Water peaked at No. 6 on both, verified.
    "tyla/Water",
    // "love nwantiti" is No. 2 on the Global 200, read off a chart table.
    // Its Global Excl. US peak is ALSO recorded as 2 and is the weaker figure:
    // no chart table carries a Global Excl. US row for it, and billboard.com is
    // paywalled, so it rests on Billboard's own chart-beat coverage. It is kept
    // rather than deleted because it predates this check and is plausible — a
    // song this driven by non-US streaming sits at or above its Global 200 peak
    // once the US is removed — but it is the one entry here NOT backed by a
    // table someone read. If a Global Excl. US table ever becomes readable,
    // check this first.
    "ckay/love nwantiti (ah ah ah)",
  ]);

  it("keeps the two worldwide charts distinct", () => {
    for (const a of sweptArtists)
      for (const r of a.charts) {
        const glb = r.entries.find((e) => e.c === "GLB");
        const glbx = r.entries.find((e) => e.c === "GLBX");
        if (glb && glbx && glb.peak === glbx.peak)
          expect(
            SAME_ON_BOTH_GLOBALS.has(`${a.slug}/${r.title}`),
            `${a.slug}/${r.title} holds the same peak on both worldwide charts — verify it, then add it to SAME_ON_BOTH_GLOBALS`,
          ).toBe(true);
      }
  });

  it("no chart release lists the same country twice", () => {
    for (const a of sweptArtists)
      for (const r of a.charts) {
        const codes = r.entries.map((e) => e.c);
        expect(new Set(codes).size, `${a.slug} → ${r.title}`).toBe(codes.length);
      }
  });
});

// The three "sweep scheduled" pages carry no figures, and read alike. They are
// noindex until their registers are read — and a noindexed page must not be in
// the sitemap. Both flip on their own the week `swept` becomes true.
describe("the board's crawl surface", () => {
  // Launch day (S2): every board page moved to faveiq.com/afrobeats, swept or
  // pending, and a sitemap lists only this site's own pages
  // (app/lib/faveiqMove.ts). FaveIQ's sitemap lists the board now.
  it("lists no board page, swept or pending, since the board moved to FaveIQ", async () => {
    const routes = (await sitemap()).map((e) => new URL(e.url).pathname);
    expect(routes.length).toBeGreaterThan(100);
    for (const a of [...sweptArtists, ...pendingArtists])
      for (const path of [`/afrobeats/${a.slug}`, `/afrobeats/${a.slug}/charts`, `/afrobeats/${a.slug}/live`]) expect(routes, path).not.toContain(path);
    expect(routes).not.toContain("/afrobeats");
  });

  it("gives every swept artist a chart board and no pending artist one", () => {
    for (const a of sweptArtists) expect(a.charts.length, a.slug).toBeGreaterThan(0);
    for (const a of pendingArtists) expect(a.charts.length, a.slug).toBe(0);
  });
});

// The tier LABEL is the thing a reader screenshots, and a multiplier is the
// easiest part of it to drop — "Water" shipped as a plain Brazilian Diamond
// when Pro-Música's register carries it at 2×, understating the biggest plaque
// on the board. These are the highest award each swept artist holds, read from
// their certification sweeps.
describe("the board's headline plaques", () => {
  const TOP = [
    ["tyla", "Water", "BR", "2× Diamond"],
    ["tyla", "Water", "FR", "Diamond"],
    // US: RIAA prints "One Dance" 15X PLATINUM (row default_455530, 23 Oct 2026) and "Wait For U"
    // 11X PLATINUM; each is a Diamond with that count since Paul's ruling of 16 Dec 2026.
    ["wizkid", "One Dance", "US", "Diamond (15× Platinum)"],
    ["wizkid", "One Dance", "AU", "17× Platinum"],
    ["tems", "Wait For U", "US", "Diamond (11× Platinum)"],
    ["ayra-starr", "Santa", "US", "Diamante (16× Platino) · Latin"],
    ["rema", "Calm Down", "FR", "Diamond"],
  ] as const;

  it("labels each artist's biggest plaque exactly as its register does", () => {
    for (const [slug, title, code, label] of TOP) {
      const a = artistBySlug(slug)!;
      const cert = a.releases.find((r) => r.title === title)?.certs.find((c) => c.c === code);
      expect(cert, `${slug} → ${title} → ${code}`).toBeTruthy();
      expect(plaqueLabel(cert!), `${slug} → ${title} → ${code}`).toBe(label);
    }
  });
});

// Six records appear on two boards at once, and the boards were built from six
// separate sweep documents that never saw each other. Where two artists share a
// record, the site must not publish two different answers for the same chart.
describe("records that appear on two boards", () => {
  const shared = () => {
    const byTitle = new Map<string, Map<string, Map<string, number>>>();
    for (const a of sweptArtists)
      for (const r of a.charts) {
        if (!byTitle.has(r.title)) byTitle.set(r.title, new Map());
        const per = byTitle.get(r.title)!;
        per.set(a.slug, new Map(r.entries.map((e) => [e.c, e.peak])));
      }
    return [...byTitle].filter(([, per]) => per.size > 1);
  };

  it("gives one answer per chart for every co-credited record", () => {
    // "Dynamite" is the one live disagreement, and it is a conflict between the
    // SOURCES, not a slip: Wizkid's sweep registers a South African #45 while
    // flagging every TOSAC peak in that file unverified, and Tyla's sweep
    // removes the same row as sitting below TOSAC's published depth in that
    // release window. Pinned here so it stays visible and nothing else joins it
    // silently — Paul's call which sweep wins.
    // "Dynamite" is the one live disagreement between two SOURCES; see below.
    // "Bad Girl" was a second, and was settled: Wizkid's file had Nigeria #4
    // from its text-mined block, which that document itself flags as
    // unverifiable, while Asake's later sweep read #2 in the register.
    // Nothing is excused any more. "Dynamite" ZA was the last exception and is
    // settled: Wizkid's file deletes "Money & Love" ZA #98 on the ground that
    // TOSAC published a Top 10 in that window, and #45 fails the same test.
    // Two titles collide across boards WITHOUT being the same record, which the
    // title-only key above cannot see. Both were checked in TurnTable's own
    // chart data before being excused:
    //   "Pressure" is FIVE different records there — M3LON #43, Peruzzi ft.
    //   Fireboy DML #25, Seyi Vibez #1, Seyi Vibez & French Montana #1, and
    //   Wizkid #39. Fireboy's #25 and Seyi Vibez's #1 are different songs that
    //   share a very common title.
    //   "Away" is Davido's AWAY, from Timeless (2023), against Ayra Starr's
    //   Away, from her 2021 self-titled EP — two unrelated records sharing one
    //   very ordinary word. Checked at Deezer 27 Aug 2026: different artists,
    //   different albums, different years. Davido's TurnTable peak is NG #8 and
    //   Ayra Starr's is NG #4; both are right. It surfaced when Davido's
    //   resweep added his, and it is the same title-only-matching trap that
    //   mis-credited "Bad Influence" and "Road Runners" earlier the same day.
    //   "Apollo" is Victony's SINGLE (category 1, #82) against Fireboy DML's
    //   ALBUM of the same name (category 2, #39) — different chart, different
    //   record. The `kind` field already says so on both rows.
    // Anything else that lands here is a real disagreement and must be settled,
    // not added to this list.
    // 17 Sep 2026: Wizkid's Nigerian record was read from TurnTable's archive and
    // five of his bare titles are different records from same-titled rows on
    // other boards — "Special" (Olamide's NG 61), "Pray" (BNXN's NG 2),
    // "Diamonds" and "Everyday" (Fireboy DML's NG 87 / NG 10) and "Blessings"
    // (Omah Lay's NG 79; Asake's is "Blessings (Remix)"). The chart body's
    // artiste line separates them; the bare title does not.
    // 25 Sep 2026: Kizz Daniel, Ruger, Oxlade and Tiwa Savage brought six more
    // bare titles that are different records on another board, each told apart
    // by TurnTable's own artiste line in the verifiers' re-walk of the archive:
    //   "Oshe"        Kizz Daniel ft. The Cavemen (NG 9) against Wizkid's own
    //                 (NG 14).
    //   "Energy"      THREE records: G4ZI & Kizz Daniel (NG 13), Tiwa Savage,
    //                 Wande Coal & Mavo (NG 7), and Wizkid's own (NG 15).
    //   "Forgiveness" Tiwa Savage's (NG 8) against Asake's own (NG 1).
    //   "Ole"         Tiwa Savage ft. Naira Marley (NG 49) against Qing Madi &
    //                 BNXN (NG 12).
    //   "Lately"      Maleek Berry ft. Ruger (NG 15) against Davido's own
    //                 (NG 40).
    //   "Bounce"      Ruger's own (NG 4) against Bella Shmurda & Seyi Vibez
    //                 (NG 9); TurnTable carries a third, Rema's, on neither board.
    // (Oxlade's "Pressure", K-Trap & Oxlade NG 98, is a sixth "Pressure" and is
    // already covered by the entry above.)
    // 2 Oct 2026: the charts sweep's Nigerian backfill brought five more bare
    // titles that are different records, each told apart by TurnTable's own
    // artiste line and music link in the walk of every issue (four since 3 Oct
    // 2026 — see "Trumpet" below):
    //   "Alubarika"  Seyi Vibez's own (NG 16, 2026) against Zlatan ft. Buju
    //                (BNXN's NG 12).
    //   "Melanin"    Seyi Vibez's own (NG 14, 2026) against Balloranking &
    //                Oxlade (NG 99).
    //   "Running"    Ladipoe ft. Fireboy DML (NG 5) against Ayra Starr & Lojay
    //                (NG 34).
    //   "Trumpet"    Olamide & CKay (NG 15) against Seyi Vibez's own (NG 58).
    //                Resolved 3 Oct 2026 (owner: "add it"): CKay's row is the
    //                co-lead "Trumpet (Olamide & CKay)", titled as Olamide's
    //                is, so the bare "Trumpet" is Seyi Vibez's alone and the
    //                two titles no longer meet here.
    //   "Woman"      Rema's own 2020 single (NG 25) against Omah Lay's (NG 5)
    //                and Joeboy & Oxlade (NG 100).
    // 5 Oct 2026: three titles lost the register's owner tag (the debug pass's
    // A-07 — TCSN's "Outside (Buju)", "Julie (Olamide)", and the board's own
    // "Mukulu (BNXN)", which disambiguate inside the register, not on the
    // artist's page) and now meet a same-titled row on another board. Each is
    // a different record, told apart by its sleeve and TurnTable's artiste line:
    //   "Julie"    Olamide's (NG 16) against Davido's Oriade album track
    //              (NG 28, 2026).
    //   "Outside"  BNXN's (NG 6) against Fireboy DML's own (NG 25) — the
    //              same pair the certification boards keep apart
    //              (tests/countrySharedRecords.test.tsx, "NG outside").
    //   "Mukulu"   BNXN's own 2023 single (NG 66) against Olamide & Rema's
    //              2022 record (Rema's NG 32).
    // And one that IS the same record, answered per credit on purpose: "Soweto"
    // — Victony's NG 4 is the "Soweto (Remix)" printing credited Victony, Tempoe
    // & Omah Lay, which does not credit Rema; Rema's best credited printing is
    // NG 5. Matching artist WITH title gives each board its own answer.
    const known = new Set<string>([
      "Pressure|NG", "Apollo|NG", "Away|NG",
      "Special|NG", "Pray|NG", "Diamonds|NG", "Everyday|NG", "Blessings|NG",
      "Oshe|NG", "Energy|NG", "Forgiveness|NG", "Ole|NG", "Lately|NG", "Bounce|NG",
      "Alubarika|NG", "Melanin|NG", "Running|NG", "Woman|NG", "Soweto|NG",
      "Julie|NG", "Outside|NG", "Mukulu|NG",
      // 23 Dec 2026: the five who joined brought six more bare titles that are
      // different records on another board, each told apart by the artiste line of
      // TurnTable's own weekly issues:
      //   "Balance"     Simi & Adekunle Gold (NG 42) against Wizkid's own (NG 19).
      //   "Gold"        J Hus & Asake's single (NG 9) against Adekunle Gold's album
      //                 of 2016 (NG 92 on the albums chart).
      //   "HALLELUJAH"  ODUMODUBLVCK, Tobe Nwigwe, Jeriq & Phyno (NG 97) against
      //                 CKay & Blaqbonez (NG 9).
      //   "Ogaranya"    Adekunle Gold's own (NG 5) against Reminisce ft. Fireboy DML
      //                 (NG 95).
      //   "Sinner"      Adekunle Gold ft. Lucky Daye (NG 2) against Iyanya & BNXN (NG 31).
      //   "Wahala"      Bien, Adekunle Gold & ShineTTW (NG 31) against CKay ft. Olamide
      //                 (NG 20).
      "Balance|NG", "Gold|NG", "HALLELUJAH|NG", "Ogaranya|NG", "Sinner|NG", "Wahala|NG",
    ]);
    const conflicts: string[] = [];
    for (const [title, per] of shared()) {
      const slugs = [...per.keys()];
      const codes = new Set([...per.values()].flatMap((m) => [...m.keys()]));
      for (const c of codes) {
        // Only where BOTH boards carry the country. One sweep recording a
        // territory another's did not reach is coverage, not disagreement —
        // each sweep covers its own artist's credits.
        const peaks = slugs.map((s) => per.get(s)!.get(c)).filter((p) => p !== undefined);
        if (peaks.length > 1 && new Set(peaks).size > 1) conflicts.push(`${title}|${c}`);
      }
    }
    expect(conflicts.filter((c) => !known.has(c))).toEqual([]);
  });

  it("still carries the shared records it is supposed to", () => {
    // Records that sit on two boards at once. Olamide, Black Sherif and BNXN
    // joined on 28 Aug 2026 and guest heavily on the artists already here, so
    // the list grew. Pinned so a record cannot quietly appear on, or vanish
    // from, a second board.
    expect(shared().map(([t]) => t).sort()).toEqual(
      [
        "2 Sugar", "99", "Alaska", "Amapiano", "Amazing Grace", "Apollo", "Away",
        "Bad Girl", "Bad Vibes", "Bandana", "Come Alive", "Cough Syrup", "Dynamite",
        "Eja Meja", "Essence", "FUJI PARTY", "Fi Kan We Kan", "Free", "Gang",
        "Gimme Dat", "Gwagwalada", "Jogodo", "MMS", "MY HEALER", "Modupe",
        "New Religion", "No Competition", "One Call",
        // 17 Sep 2026: TurnTable's own archive read for Wizkid, Davido, Tyla and
        // Ayra Starr put records on their boards that other boards already
        // carried — Wizkid's guest spots with Olamide, Asake, BNXN and Seyi
        // Vibez (Alaye, Apala Disco (Remix), Billionaires Club, Getting Paid,
        // Iskolodo, Kai!, Many Ways, Mood), Davido's "Holy Water" (Victony),
        // Tyla & Ayra Starr's "Girl Next Door" — and five bare titles that are
        // different records on the other board (see `known` above).
        "Alaye", "Apala Disco (Remix)", "Billionaires Club", "Blessings", "Diamonds",
        "Everyday", "Getting Paid", "Girl Next Door", "Holy Water", "Iskolodo", "Kai!",
        "Many Ways", "Mood (Wizkid ft. BNXN)", "Pray", "Special",
        // 17 Sep 2026: Ayra Starr's Nigerian peaks read from TurnTable's archive put
        // "People" (Libianca ft. Ayra Starr & Omah Lay, NG 6) on her board as well as Omah Lay's.
        "People", "Pressure",
        // Joined the shared list on 8 Sep 2026 with the 6 Sep sweep: BNXN
        // already carried it, and Victony's NG row puts it on both boards (24 since 17 Sep 2026).
        "WHO THIS",
        "REAL, Vol. 1 \u2013 EP", "Set Up", "Shibebe", "Skido", "So It Goes", "Soweto",
        "Stubborn", "Toxic", "Turbulence", "Uptown Disco", "Who's Dat Girl",
        "With You", "Won Da Mo",
        // 25 Sep 2026, with Kizz Daniel, Ruger, Oxlade and Tiwa Savage. The same
        // record on both boards, at the same peak: Currently (Olamide), Commona
        // (Olamide), POE, Romeo Must Die (RMD), Ilashe, Bae Bae, GBESUNMO,
        // Calculate Love, Party Monster, Not Done and the EP RnB (all BNXN's
        // too), Twe Twe, Like and Tanana (Davido), Stamina and How Many Times
        // (Ayra Starr), Loaded (Asake), Big Big Things (Seyi Vibez), and No
        // Wahala and Toma Toma, each on two of the four new boards.
        "Bae Bae", "Big Big Things", "Calculate Love", "Commona", "Currently", "GBESUNMO",
        "How Many Times", "Ilashe", "Like (Iyanya ft. Davido & Kizz Daniel)", "Loaded",
        "No Wahala", "Not Done", "POE", "Party Monster", "RnB", "Romeo Must Die (RMD)",
        "Stamina", "Tanana (ft. Tiwa Savage)", "Toma Toma", "Twe Twe",
        // …and seven that are DIFFERENT records under one title: the six in
        // `known` above, and "Woman" — Joeboy & Oxlade (NG 100) on Oxlade's
        // board, Omah Lay's own (ZA 100) on his, never on the same chart.
        "Bounce", "Energy", "Forgiveness", "Lately", "Ole", "Oshe", "Woman",
        // 2 Oct 2026, the charts sweep's Nigerian backfill. The same record on
        // two boards at the same peak: Alle and Amina (Rema & Ayra Starr), Beggie
        // Beggie (Ayra Starr & CKay), Can't Let You Go (Rema & Tiwa Savage),
        // Compromise (Fireboy DML & Rema), Get It Right (Tems & Asake), Infinity
        // (Olamide & Omah Lay), No.1 (Tyla & Tems), Obianuju (CKay & Victony),
        // One Shirt (Ruger & Rema), PAMI (Wizkid & Omah Lay), She Knows (Olamide
        // & Fireboy DML) and Wahala (CKay & Olamide, NG and SR alike). And three
        // that are different records under one title, in `known` above.
        "Alle", "Amina", "Beggie Beggie", "Can't Let You Go", "Compromise", "Get It Right",
        "Infinity", "No.1", "Obianuju", "One Shirt", "PAMI", "She Knows", "Wahala",
        "Alubarika", "Melanin", "Running",
        // 3 Oct 2026: the co-lead single on both its leads' boards, one title on
        // both since CKay's row stopped being a bare "Trumpet" (NG 15 on both).
        "Trumpet (Olamide & CKay)",
        // 5 Oct 2026: three different records under one title once the
        // register's owner tags came off them, in `known` above.
        "Julie", "Mukulu", "Outside",
        // 23 Dec 2026: Mr Eazi, MOLIY, Amaarae, ODUMODUBLVCK and Adekunle Gold join.
        // The same record on two boards at the same peak…
        "100 MILLION", "ANGELS", "Al-Jannah", "BIG TIME", "Bling", "Body Go", "Comfort", "DRTY",
        "EASY WITH ME", "FIREGUN", "Formation", "Funds", "KUBOLOR", "Money", "Normally",
        "Olufunmi Reimagined", "On God", "PITY THIS BOY", "Pano Tona", "SAD GIRLZ LUV MONEY",
        "Tales By Moonlight", "WAR MACHINE", "WOTOWOTO SEASONING", "Wrong Person",
        // …Wizkid and Rema's "Feel Alright", No. 1 for both since December…
        "Feel Alright",
        // …and six more titles that are different records: five in `known` above ("Wahala"
        // stood here already), and "Bad", Omah Lay's (FR 9) against Steel Banglez's of 2018
        // with Mr Eazi on it (UK 29), which no country holds twice.
        "Bad", "Balance", "Gold", "HALLELUJAH", "Ogaranya", "Sinner",
        // 31 Dec 2026: Fuse ODG, Libianca, Fally Ipupa and Master KG join. The same
        // record on two boards at the same peak, one sleeve: "IFA" (Oxlade & Fally
        // Ipupa, NG 46), "Jam" (Fally Ipupa & Wizkid, NG 40) and "Mistaken" (Libianca,
        // Oxlade & Chloe, NG 96); "People" stood here already and is now on three.
        // And three titles that are different records, two sleeves, never on the
        // same chart: Fally Ipupa's "Bad Boy" (FR 69) against Oxlade ft. Mayorkun's
        // (NG 23), his album "Control" (BE 58, FR 74) against Ayra Starr's single
        // (NG 81), and Libianca's "Darling" (SR 32) against Seyi Vibez ft. Simi's (NG 31).
        "Bad Boy", "Control", "Darling", "IFA", "Jam", "Mistaken",
      ].sort(),
    );
  });
});

// Wizkid's tile used to read "Afrobeats' first global crossover", which is a
// claim about history the site cannot source — Paul's call to drop it (17 Aug
// 2026). What replaced it is a claim about the register, so it is checked
// against the register. Since 21 Oct 2026 the count is read from the row itself
// (it typed "five" and went false when RIAA's 11x Platinum was taken, which left
// four; five again since 16 Dec 2026, when a US 10× and over became a Diamond),
// so this checks the words follow the row rather than pinning a number.
describe("hooks that state a figure", () => {
  it("keeps Wizkid's hook true to the ledger", () => {
    const a = artistBySlug("wizkid")!;
    const oneDance = a.releases.find((r) => r.title === "One Dance");
    const diamonds = new Set(oneDance!.certs.filter((c) => c.level === "Diamond").map((c) => c.c));
    const words = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];
    expect(diamonds.size, "One Dance Diamond countries").toBeGreaterThan(1);
    expect(a.hook).toContain(`Diamond in ${words[diamonds.size]} countries`);
    // And the comparative half: most-certified on this board after Burna Boy.
    const ranked = [...sweptArtists].sort((x, y) => certCount(y) - certCount(x));
    expect(ranked[0].slug).toBe("wizkid");
  });

  // Not a ban on the word: Tyla's hook says she won the FIRST Best African
  // Music Performance Grammy, which is a dated fact about a named award. What
  // is not sourceable is a "first" about the genre's own history — who crossed
  // over first, who broke a market first. So this is a tripwire: a new hook
  // claiming a first has to be added here deliberately, and justified.
  it("keeps the three newest hooks true to their sweeps", () => {
    // Written from the 19 Aug sweeps. Each states a figure, so each is checked
    // against the data rather than left to drift.
    const asake = artistBySlug("asake")!;
    expect(chartNo1s(asake), "Asake No. 1s").toBe(24);
    expect(asake.charts.every((r) => r.entries.every((e) => e.peak !== 1 || e.c === "NG")), "all Asake No. 1s Nigerian").toBe(true);
    expect(asake.hook).toContain("24 Nigerian No. 1s");

    const omah = artistBySlug("omah-lay")!;
    const diamonds = omah.releases.flatMap((r) => r.certs.filter((c) => c.level === "Diamond"));
    expect(diamonds.length, "Omah Lay Diamonds").toBe(2);
    expect(diamonds.every((c) => c.c === "FR"), "both French").toBe(true);
    expect(countryCount(omah), "Omah Lay countries").toBe(9);
    expect(omah.hook).toContain("nine countries");

    const seyi = artistBySlug("seyi-vibez")!;
    // 102, not 103: "Road Runners" was removed on 27 Aug 2026 as a false
    // credit — the track is Blaqbonez ft. Black Sherif, and Seyi Vibez has no
    // recording of that title. Titles collide; match on artist AND title.
    // 102 -> 103 on 23 Dec 2026: "Vibez Incorporation Mixtape, Vol. 1" Platinum,
    // from TurnTable's own article of 21 July 2024.
    expect(certCount(seyi)).toBe(103);
    // 114 -> 115 on 17 Sep 2026: "BACK 2 U" entered TurnTable's Top 100 in
    // week 36 and read rank 10 / peak 8 in week 37 — published at its open peak.
    // 115 -> 129 on 2 Oct 2026: the charts sweep added "Billion Dollar" (NG 10,
    // the pre-July-2022 Top 50), the twelve "Swaguu" songs that debuted on the
    // 24 Sep 2026 Top 100, and the "Swaguu" album (No. 1, 18–24 Sep 2026).
    // 129 -> 130 on 23 Dec 2026: the board's research (docs/sweeps/board-research-2026-12-23.md).
    expect(chartEntries(seyi)).toBe(130);
    // The whole point of his line: everything he has is Nigerian.
    expect(new Set(seyi.releases.flatMap((r) => r.certs.map((c) => c.c)))).toEqual(new Set(["NG"]));
    expect(new Set(seyi.charts.flatMap((r) => r.entries.map((e) => e.c)))).toEqual(new Set(["NG"]));
  });

  it("keeps the four hooks of 25 Sep 2026 true to their sweeps", () => {
    // Written without figures, so what each one claims is held here instead.
    const kizz = artistBySlug("kizz-daniel")!;
    const ng1 = (kind: string) => kizz.charts.filter((r) => r.kind === kind && r.entries.some((e) => e.c === "NG" && e.peak === 1));
    expect(ng1("Singles").length, "Kizz Daniel: Nigerian No. 1 singles").toBeGreaterThan(0);
    expect(ng1("Albums").some((r) => / - EP$/.test(r.title)), "…an EP").toBe(true);
    expect(ng1("Albums").some((r) => !/ - EP$/.test(r.title)), "…and an album").toBe(true);
    expect(kizz.releases.find((r) => r.title === "Buga (Lo Lo Lo)")?.certs).toContainEqual({ c: "US", level: "Gold" });
    expect(kizz.hook).toContain("“Buga”, with Tekno, is the record the United States certified Gold");

    const ruger = artistBySlug("ruger")!;
    expect(ruger.charts.find((r) => r.title === "Asiwaju")?.entries).toContainEqual({ c: "NG", peak: 1 });
    expect(ruger.releases.find((r) => r.title === "Asiwaju")?.certs).toContainEqual({ c: "FR", level: "Gold" });
    expect(ruger.releases.find((r) => r.title === "Girlfriend")?.certs).toContainEqual({ c: "NZ", level: "Gold" });

    const oxlade = artistBySlug("oxlade")!;
    const abroad = oxlade.releases.filter((r) => r.certs.some((c) => c.c !== "NG")).map((r) => r.title);
    expect(abroad, "every plaque outside Nigeria is for one record").toEqual(["Ku Lo Sa"]);
    expect(oxlade.releases.find((r) => r.title === "Ku Lo Sa")?.certs).toContainEqual({ c: "FR", level: "Diamond" });

    // "Her top certification is Spyro's “Who Is Your Guy? (Remix)”, a remix in her
    // own Spotify discography — and New Zealand certified her feature on Korede
    // Bello's “Romantic”." Until 7 Oct 2026 it called both features; by Rule C
    // the first is her lead (the remix single is in her discography).
    const tiwa = artistBySlug("tiwa-savage")!;
    const top = topAward(tiwa)!;
    const topRelease = tiwa.releases.find((r) => r.certs.includes(top))!;
    expect(topRelease.title).toBe("Who Is Your Guy? (Remix)");
    expect(topRelease.kind).toBe("Lead singles");
    expect(tiwa.hook).toContain("a remix in her own Spotify discography");
    const nz = tiwa.releases.filter((r) => r.certs.some((c) => c.c === "NZ"));
    expect(nz.map((r) => [r.title, r.kind])).toEqual([["Romantic", "Featured appearances"]]);
    expect(tiwa.hook).toContain("her feature on Korede Bello's “Romantic”");
    // Negative control: the hook as it shipped calls the Spyro record a feature.
    const SHIPPED = "Her biggest plaque is a feature — Spyro's “Who Is Your Guy? (Remix)” — and so is the one New Zealand gave her, Korede Bello's “Romantic”.";
    expect(tiwa.hook).not.toBe(SHIPPED);
    expect(/biggest plaque is a feature/.test(SHIPPED) && topRelease.kind !== "Featured appearances").toBe(true);
  });

  it("keeps Fireboy DML's hook true: three records certified outside Nigeria", () => {
    // It named two records, "Peru" and "Bandana", until 13 Dec 2026, when the
    // BPI's card for "Playboy" (Silver, 27.11.2026, read by Paul by hand) made
    // a third. Written without a figure, so the claim is held here instead.
    const fireboy = artistBySlug("fireboy-dml")!;
    const abroad = fireboy.releases.filter((r) => r.certs.some((c) => c.c !== "NG")).map((r) => r.title);
    expect(abroad, "every certification outside Nigeria is for one of three records").toEqual(["Bandana", "Peru", "Playboy"]);
    const peru = fireboy.releases.find((r) => r.title === "Peru")!;
    expect(peru.certs).toContainEqual({ c: "FR", level: "Diamond" });
    expect(peru.certs).toContainEqual({ c: "UK", level: "Platinum", x: 3 });
    expect(fireboy.hook).toBe("“Peru” is Diamond in France and 3× Platinum in the UK — and every certification outside Nigeria is for it, “Bandana” or “Playboy”.");
  });

  it("claims a first only where a named award makes it datable", () => {
    const firsts = afrobeatsArtists.filter((a) => /\bfirst\b/i.test(a.hook)).map((a) => a.slug);
    expect(firsts).toEqual(["tyla"]);
    expect(artistBySlug("tyla")!.hook).toContain("first Best African Music Performance Grammy");
  });
});

// ── Head to head ───────────────────────────────────────────────────────────
// The pairings are editorial, but their SHAPE is not: a pairing that is not
// mutual shows one artist a rival who does not show them back, and a pairing
// pointing at an unswept artist renders a blank cell.
describe("head-to-head pairings", () => {
  it("gives every swept artist exactly one opponent", () => {
    for (const a of sweptArtists) {
      expect(HEAD_TO_HEAD[a.slug], `${a.slug} has no opponent`).toBeTruthy();
      expect(opponentOf(a), `${a.slug} resolves to nothing`).not.toBeNull();
    }
  });

  it("pairs artists mutually but for one, and never with themselves", () => {
    // Twenty-four artists, three of them set against Burna Boy, leave an odd
    // number (23 Dec 2026): Mr Eazi asks about Tiwa Savage, whose own is Kizz Daniel.
    const oneWay = Object.entries(HEAD_TO_HEAD).filter(([slug, rival]) => rival !== "burna-boy" && HEAD_TO_HEAD[rival] !== slug);
    expect(oneWay).toEqual([["mr-eazi", "tiwa-savage"]]);
    for (const [slug, rival] of Object.entries(HEAD_TO_HEAD)) {
      expect(rival, `${slug} is paired with itself`).not.toBe(slug);
      // Burna has no board page, so his side of the pairing lives off the board.
      if (rival === "burna-boy" || slug === "mr-eazi") continue;
      expect(HEAD_TO_HEAD[rival], `${slug} → ${rival} is not returned`).toBe(slug);
    }
  });

  it("points off the board only where the comparison earns it", () => {
    // A pairing that leaves the board has to say something a peer pairing could
    // not. Wizkid because that argument IS the genre's; Tyla because her 24
    // certifying countries are the widest on the board, two short of his 26.
    // Anything else here would be the "he is bigger" page this map replaced.
    //
    // Black Sherif joined that list on 28 Aug 2026, for a reason and a
    // constraint. The reason: he was the only Ghanaian here (until 23 Dec 2026), and
    // he is the only artist on this board who took a record to No. 1 on a national chart that is not
    // his own country's — "Kwaku the Traveller", in Nigeria. No peer here has
    // done that, so no peer pairing can ask it. The constraint: board pairings
    // must be mutual, and 15 artists cannot pair mutually while an even number
    // point off the board — somebody has to be the odd one out.
    const againstBurna = Object.entries(HEAD_TO_HEAD)
      .filter(([, rival]) => rival === "burna-boy")
      .map(([slug]) => slug)
      .sort();
    expect(againstBurna).toEqual(["black-sherif", "tyla", "wizkid"]);
  });

  it("only ever points at a swept artist", () => {
    for (const [slug, rival] of Object.entries(HEAD_TO_HEAD)) {
      if (rival === "burna-boy") continue;
      const o = afrobeatsArtists.find((x) => x.slug === rival);
      expect(o, `${slug} → ${rival} is not a board artist`).toBeTruthy();
      expect(o!.swept, `${slug} → ${rival} is not swept`).toBe(true);
    }
  });
});

// ── The hub scatter ────────────────────────────────────────────────────────
// The plot's whole claim is "every dot verified", so the pairs must be the same
// numbers the tiles show, and they must fall inside the axes the design draws.
describe("hub scatter", () => {

  it("plots every swept artist plus Burna Boy", () => {
    // 16 until 25 Sep 2026, when Kizz Daniel, Ruger, Oxlade and Tiwa Savage joined;
    // 20 until 23 Dec 2026, when five more did; 25 until 31 Dec 2026, when four more did.
    expect(sweptArtists.length + 1).toBe(29);
  });

  it("keeps every pair inside the drawn axes", () => {
    const pairs: [string, number, number][] = [
      ["Burna Boy", burnaCountryCount, totalAwards()],
      ...sweptArtists.map((a) => [a.name, countryCount(a), certCount(a)] as [string, number, number]),
    ];
    // The plaque axis was the design's fixed 240 until 23 Sep 2026, when Burna
    // Boy reached 248 and this check failed exactly as it should. It is now
    // derived (lib/hubScatterScale.ts) and must stay strictly above the deepest
    // dot, so no dot ever sits on the frame.
    const Y_MAX = plaqueDomain(Math.max(...pairs.map(([, , y]) => y)));
    // The country axis was the design's fixed 26 until 7 Oct 2026, when Burna
    // Boy reached 27 (Turkey) and this check failed exactly as it should; it is
    // derived the same way now (countryDomain), and the widest dot lands on it.
    const X_MAX = countryDomain(Math.max(...pairs.map(([, x]) => x)));
    for (const [name, x, y] of pairs) {
      expect(x, `${name} x`).toBeGreaterThanOrEqual(0);
      expect(x, `${name} x past the axis`).toBeLessThanOrEqual(X_MAX);
      expect(y, `${name} y`).toBeGreaterThanOrEqual(0);
      expect(y, `${name} y past the axis`).toBeLessThan(Y_MAX);
    }
  });

  it("keeps the design's 26 countries until the data outgrows it", () => {
    expect(COUNTRY_DOMAIN_FLOOR).toBe(26);
    expect(countryDomain(25)).toBe(26);
    expect(countryDomain(26)).toBe(26);
    expect(countryDomain(27)).toBe(27);
    // Negative control: the fixed 26 put Burna Boy's 27 at x 1264, past the
    // axis rule at 1240.
    expect(70 + (27 / 26) * 1150).toBeGreaterThan(1240);
    expect(70 + (27 / countryDomain(27)) * 1150).toBe(1220);
  });

  it("keeps the design's 240 until the data outgrows it", () => {
    expect(plaqueDomain(239)).toBe(PLAQUE_DOMAIN_FLOOR);
    expect(PLAQUE_DOMAIN_FLOOR).toBe(240);
    expect(plaqueDomain(248)).toBe(260);
    expect(plaqueDomain(260)).toBe(280);
  });

  it("leaves Burna Boy the deepest and widest dot on the board", () => {
    for (const a of sweptArtists) {
      expect(certCount(a), `${a.name} plaques`).toBeLessThan(totalAwards());
      expect(countryCount(a), `${a.name} countries`).toBeLessThanOrEqual(burnaCountryCount);
    }
  });
});

// ── Cover art ──────────────────────────────────────────────────────────────
// Cover art was originally resolved by TITLE ALONE, so wherever two artists had
// a song of the same name the wrong artist's artwork won: Omah Lay's "Reason"
// wore Asake's Mr. Money With The Vibe sleeve, his "You" wore Davido's 5ive.
//
// The hooks make comparative claims — "the only artist who", "more than anyone
// else" — against data that moves under them. Two shipped wrong: Tems claimed
// the board's only US Diamond while Wizkid's "One Dance" is also one, and
// Davido claimed seventeen Nigerian No. 1s and the most in the field when the
// data says sixteen and Asake has 24 — a claim that contradicted Asake's own
// hook on the same page. Superlatives get pinned to what the data actually says.
describe("hooks agree with the data underneath them", () => {
  const usDiamondHolders = () =>
    afrobeatsArtists
      .filter((a) => a.releases.some((r) => r.certs.some((c) => c.c === "US" && c.level === "Diamond")))
      .map((a) => a.slug)
      .sort();

  const ngNumberOnes = (slug: string) =>
    afrobeatsArtists
      .find((a) => a.slug === slug)!
      .charts.filter((r) => r.entries.some((e) => e.c === "NG" && e.peak === 1)).length;

  it("only an artist who holds a US Diamond can claim one, and Tems' is hers", () => {
    // A US award of 10× Platinum or more is a Diamond (Paul, 16 Dec 2026):
    // "One Dance", "Wait For U" and "Santa" here, "Dai Dai" on Burna Boy's own
    // list. The "only two" in Tems' hook is guarded in tests/usDiamond.test.ts.
    expect(usDiamondHolders()).toEqual(["ayra-starr", "tems", "wizkid"]);
    const claims = afrobeatsArtists.filter((a) => /US Diamond/.test(a.hook)).map((a) => a.slug);
    expect(claims).toEqual(["tems"]);
    expect(usDiamondHolders()).toEqual(expect.arrayContaining(claims));
    for (const a of afrobeatsArtists)
      expect(a.hook, `${a.slug} hook`).not.toMatch(/only artist in this field/i);
  });

  it("Asake leads the Nigerian No. 1s, and Davido's hook says his real count", () => {
    const counts = afrobeatsArtists.map((a) => [a.slug, ngNumberOnes(a.slug)] as const);
    const top = [...counts].sort((x, y) => y[1] - x[1])[0];
    expect(top[0]).toBe("asake");
    const davido = afrobeatsArtists.find((a) => a.slug === "davido")!;
    expect(ngNumberOnes("davido")).toBe(16);
    expect(davido.hook).toContain("sixteen");
    expect(davido.hook, "must not out-claim Asake").not.toMatch(/anyone else|more than any/i);
  });
});

// Two artists SHOULD share a cover when the entry is the same recording — a
// collaboration, or a track on the other's album. Every pair below was checked
// against Deezer's contributor list, not just its title. A NEW pair appearing
// here is not automatically wrong, but it is unverified: check it the same way
// before adding it, because a wrong cover is worse than none.
describe("cover art", () => {
  // Every entry is a cover shared because the RECORDING is shared, checked
  // against the contributor list. Re-pinned 28 Aug 2026 when Olamide, Black
  // Sherif and BNXN joined: they guest constantly on the artists already here,
  // so real shares grew — Amapiano, New Religion and Omo Ope with Asake, Eja
  // Meja with Asake, Fi Kan We Kan with Rema, Gwagwalada with Seyi Vibez, Mood
  // with Wizkid, Trumpet with CKay, Kai! with Wizkid, So It Goes with Fireboy.
  //
  // 157 covers were REMOVED from those three at the same time. Resolving art by
  // search gave many distinct songs one album sleeve — one cover landed on 15
  // different titles — so any cover used by more than one distinct record was
  // dropped rather than shipped. A missing cover beats a wrong one.
  // 23 Sep 2026: a second ayra-starr+omah-lay. Ayra Starr's new "Many Roads"
  // plaque and Omah Lay's "Last Time" are two tracks of Zinoleesky's album
  // "Grit & Lust" (Deezer album 379954787: "Many Roads", "Last Time"), so
  // they share its sleeve — the shared-ALBUM case, as M.I Abaga's is below.
  //
  // 25 Sep 2026: Kizz Daniel, Ruger, Oxlade and Tiwa Savage. Every new share
  // was read off Deezer's contributor list in the cover-fill review, and each
  // is one recording on both boards — Currently (Olamide), Gwagwalada (BNXN,
  // Seyi Vibez), Twe Twe and Like (Davido), Big Big Things (Seyi Vibez),
  // Loaded (Asake), Stamina (Ayra Starr), No Wahala and Toma Toma (between the
  // new four) — or one EP both artists released, Ruger & BNXN's "RnB" (Ilashe,
  // Bae Bae).
  //
  // 3 Oct 2026: tems+tyla. "No.1" (Tyla feat. Tems) is a track on Tyla's album
  // TYLA, and both boards now carry its South African Gold (Sony Music Africa's
  // plaque, the owner's ruling) under the TYLA sleeve its chart row already wore
  // — one recording, the same case as Essence or Many Ways.
  //
  // 3 Oct 2026: one olamide+seyi-vibez became ckay+olamide (here and in the
  // charts list below). Olamide's "Trumpet (Olamide & CKay)" had worn Seyi
  // Vibez's "Thy Kingdom Come" sleeve — the home of HIS "Trumpet", a different
  // record — and now wears the co-lead single's own, which CKay's rows carry.
  const VERIFIED_SHARES = [
    "asake+ayra-starr", "asake+davido", "asake+fireboy-dml", "asake+fireboy-dml+olamide",
    "asake+olamide", "asake+olamide", "asake+olamide", "asake+olamide+seyi-vibez+wizkid",
    "asake+rema", "asake+tems", "asake+tiwa-savage", "asake+victony", "asake+wizkid",
    "asake+wizkid", "ayra-starr+ckay", "ayra-starr+omah-lay",
    "ayra-starr+omah-lay", "ayra-starr+rema", "ayra-starr+rema", "ayra-starr+seyi-vibez",
    "ayra-starr+tiwa-savage", "ayra-starr+wizkid", "black-sherif+fireboy-dml",
    "bnxn+fireboy-dml+olamide+rema", "bnxn+kizz-daniel+seyi-vibez", "bnxn+rema", "bnxn+ruger",
    "bnxn+seyi-vibez+victony", "bnxn+wizkid", "bnxn+wizkid", "ckay+davido", "ckay+davido",
    "ckay+olamide", "davido+kizz-daniel", "davido+kizz-daniel", "davido+omah-lay+victony",
    "fireboy-dml+rema", "kizz-daniel+olamide", "kizz-daniel+seyi-vibez",
    "kizz-daniel+tiwa-savage", "olamide+omah-lay", "olamide+seyi-vibez", "olamide+wizkid",
    "omah-lay+seyi-vibez", "omah-lay+tems", "rema+victony",
    "ruger+tiwa-savage", "tems+tyla", "tems+wizkid",
    // 23 Dec 2026, the five who joined. One recording on both boards: High (Adekunle
    // Gold, Davido), Pano Tona, Wrong Person, Pami (a third artist on it), Bling, SAD
    // GIRLZ LUV MONEY, Wotowoto Seasoning, Funds, Firegun, Olufunmi Reimagined,
    // Al-Jannah, War Machine, On God, 100 Million, Pity This Boy and Normally. One
    // album: EZIOKWU (KUBOLOR), Protect Sarz At All Costs (Getting Paid, Mademoiselle)
    // and INDUSTRY MACHINE (GROOVING). Every sleeve looked at beside its titles.
    "adekunle-gold+davido", "adekunle-gold+kizz-daniel", "adekunle-gold+odumodublvck", "adekunle-gold+omah-lay+wizkid",
    "amaarae+bnxn", "amaarae+moliy", "amaarae+odumodublvck", "asake+odumodublvck+wizkid",
    "black-sherif+odumodublvck", "davido+odumodublvck", "fireboy-dml+odumodublvck", "fireboy-dml+odumodublvck",
    "kizz-daniel+odumodublvck", "odumodublvck+rema", "odumodublvck+seyi-vibez", "odumodublvck+tiwa-savage",
    "odumodublvck+victony", "bnxn+odumodublvck", "davido+odumodublvck",
  ].sort();

  const sharedPairs = () => {
    const byCover = new Map<string, Set<string>>();
    for (const a of afrobeatsArtists) {
      for (const r of a.releases) {
        if (!r.cover) continue;
        if (!byCover.has(r.cover)) byCover.set(r.cover, new Set());
        byCover.get(r.cover)!.add(a.slug);
      }
    }
    return [...byCover.values()]
      .filter((s) => s.size > 1)
      .map((s) => [...s].sort().join("+"))
      .sort();
  };

  it("shares a cover across artists only where the recording is shared", () => {
    expect(sharedPairs()).toEqual(VERIFIED_SHARES);
  });

  // The list above only walks `releases`. The chart rows carry covers too, and
  // that is where Omah Lay's "Blessings" sat wearing Fridayy's "Blessings
  // (Remix)" sleeve — Asake's feature — while Omah Lay's is KAESTYLE's, on
  // "Kae's Study" (contributors: KAESTYLE, Omah Lay). Releases-only checking
  // could not see it, so this walks both lists.
  // Seven pairs arrived with the 23 Sep 2026 cover fill (scripts/cover-fill.mjs),
  // which reached the CHART rows the original fill never touched. Each was read
  // off Deezer's own credits before being written, and each is one release that
  // two board artists are both on:
  //   ayra-starr+omah-lay  "People" — the same recording.
  //   ayra-starr+tyla      "Girl Next Door" — Tyla's, with Ayra Starr on it.
  //   bnxn+olamide         M.I Abaga's "The Guy": BNXN on "Oil", Olamide on
  //                        "Bigger" — two tracks, one sleeve, which is what a
  //                        shared ALBUM looks like on this list.
  //   bnxn+victony         Victony's "STARLIFE": BNXN on "WHO THIS".
  //   bnxn+wizkid          "Many Ways" — the same recording.
  //   davido+wizkid        ODUMODUBLVCK's "INDUSTRY MACHINE": Wizkid on
  //                        "BIG TIME", Davido on "Grooving".
  //   seyi-vibez+wizkid    "Apala Disco (Remix)" — the same recording.
  // 25 Sep 2026, charts included: the release shares above plus five that only
  // the chart rows reach — How Many Times (Ayra Starr and Oxlade, one
  // recording), GBESUNMO (Wande Coal's record with Ruger and BNXN), Commona
  // on Tiwa Savage's "Water & Garri" soundtrack (Olamide is on it), and two
  // shared ALBUMS: Davido's "A Better Time" now carries Tiwa Savage's "Tanana"
  // as well as CKay's "La La" (so one ckay+davido became ckay+davido+tiwa-savage),
  // and Joeboy's "Body & Soul" carries BNXN's "Normally" and Oxlade's "Woman".
  const VERIFIED_SHARES_WITH_CHARTS = [
    "asake+ayra-starr", "asake+bnxn", "asake+davido", "asake+fireboy-dml",
    "asake+fireboy-dml+olamide", "asake+olamide", "asake+olamide", "asake+olamide",
    "asake+olamide+seyi-vibez+wizkid", "asake+rema", "asake+tems", "asake+tiwa-savage",
    "asake+victony", "asake+wizkid", "asake+wizkid", "ayra-starr+ckay",
    "ayra-starr+omah-lay", "ayra-starr+omah-lay", "ayra-starr+oxlade", "ayra-starr+rema",
    "ayra-starr+rema", "ayra-starr+seyi-vibez", "ayra-starr+tiwa-savage", "ayra-starr+tyla",
    "ayra-starr+wizkid", "black-sherif+davido", "black-sherif+fireboy-dml",
    "black-sherif+fireboy-dml", "bnxn+fireboy-dml+olamide+rema", "bnxn+kizz-daniel+seyi-vibez",
    "bnxn+olamide", "bnxn+rema", "bnxn+rema", "bnxn+ruger", "bnxn+ruger",
    "bnxn+seyi-vibez+victony", "bnxn+victony", "bnxn+wizkid", "bnxn+wizkid", "bnxn+wizkid",
    "ckay+davido", "ckay+davido+tiwa-savage", "ckay+olamide", "davido+kizz-daniel",
    "davido+kizz-daniel", "davido+omah-lay+victony", "fireboy-dml+rema",
    "kizz-daniel+olamide", "kizz-daniel+seyi-vibez", "kizz-daniel+tiwa-savage",
    "olamide+omah-lay", "olamide+seyi-vibez", "olamide+tiwa-savage", "olamide+victony",
    "olamide+wizkid", "omah-lay+seyi-vibez", "omah-lay+tems", "omah-lay+tyla",
    "rema+victony", "ruger+tiwa-savage", "seyi-vibez+wizkid", "tems+tyla",
    "tems+wizkid", "tyla+victony",
    // 23 Dec 2026: those above, and what only the chart rows reach. One recording:
    // Formation, Money (Riton's), Easy With Me, Angels, Drty, Body Go, Comfort, and,
    // on rows that had no sleeve until that day, Alle and Amina, Wahala, Obianuju, She
    // Knows, One Shirt, Can't Let You Go and Feel Alright. One album: Fuji (Only God
    // Can Save Me), Euphoria (Fast Fast, Loner), Water & Garri (Tales By Moonlight),
    // Emeka Must Shine (DOLLERZ, ROAD RUNNERS), Body & Soul (Normally, Wetin Be Love,
    // Woman), INDUSTRY MACHINE (BIG TIME, GROOVING) and Palmwine Music 3 (Live Life,
    // Mine Alone).
    "adekunle-gold+davido", "adekunle-gold+kizz-daniel", "adekunle-gold+odumodublvck", "adekunle-gold+omah-lay+wizkid",
    "amaarae+bnxn", "amaarae+moliy", "amaarae+odumodublvck", "asake+odumodublvck+wizkid",
    "black-sherif+odumodublvck", "davido+odumodublvck", "fireboy-dml+odumodublvck", "fireboy-dml+odumodublvck",
    "kizz-daniel+odumodublvck", "odumodublvck+rema", "odumodublvck+seyi-vibez", "odumodublvck+tiwa-savage",
    "odumodublvck+victony", "adekunle-gold+davido", "adekunle-gold+kizz-daniel", "adekunle-gold+olamide",
    "amaarae+tiwa-savage", "ayra-starr+rema", "black-sherif+odumodublvck", "bnxn+ckay+odumodublvck+oxlade",
    "ckay+olamide", "ckay+victony", "davido+mr-eazi", "davido+odumodublvck+wizkid",
    "fireboy-dml+olamide", "moliy+mr-eazi", "moliy+tyla", "odumodublvck+omah-lay",
    "odumodublvck+ruger", "odumodublvck+wizkid", "oxlade+tems", "rema+ruger",
    "rema+tiwa-savage", "rema+wizkid",
    // 31 Dec 2026: chart rows of the four who joined that day, on the sleeve the Board already
    // carried for the same TurnTable entry. One recording each: IFA (Oxlade & Fally Ipupa),
    // Jam (Fally Ipupa & Wizkid) and Mistaken (Libianca, Oxlade & Chloe).
    "fally-ipupa+oxlade", "fally-ipupa+wizkid", "libianca+oxlade",
  ].sort();

  it("shares a cover across artists only where the recording is shared, charts included", () => {
    const byCover = new Map<string, Set<string>>();
    for (const a of afrobeatsArtists) {
      for (const r of [...a.releases, ...a.charts]) {
        if (!r.cover) continue;
        if (!byCover.has(r.cover)) byCover.set(r.cover, new Set());
        byCover.get(r.cover)!.add(a.slug);
      }
    }
    const pairs = [...byCover.values()]
      .filter((s) => s.size > 1)
      .map((s) => [...s].sort().join("+"))
      .sort();
    expect(pairs).toEqual(VERIFIED_SHARES_WITH_CHARTS);
  });

  it("gives Omah Lay's Blessings KAESTYLE's sleeve, not Asake's", () => {
    const omah = afrobeatsArtists.find((a) => a.slug === "omah-lay")!;
    const asake = afrobeatsArtists.find((a) => a.slug === "asake")!;
    const theirs = [...asake.releases, ...asake.charts]
      .filter((r) => r.title.startsWith("Blessings"))
      .map((r) => r.cover);
    const ours = [...omah.releases, ...omah.charts]
      .find((r) => r.title === "Blessings")?.cover;
    expect(ours, "Omah Lay's Blessings").toBeTruthy();
    expect(theirs.length, "Asake's Blessings rows").toBeGreaterThan(0);
    expect(theirs).not.toContain(ours);
  });

  it("never gives Omah Lay Asake's or Davido's sleeve", () => {
    const omah = afrobeatsArtists.find((a) => a.slug === "omah-lay")!;
    const asake = afrobeatsArtists.find((a) => a.slug === "asake")!;
    const mmwtv = asake.releases.find((r) => r.title === "Mr. Money With The Vibe")?.cover;
    const reason = omah.releases.find((r) => r.title === "Reason")?.cover;
    expect(reason, "Omah Lay's Reason").toBeTruthy();
    expect(reason).not.toBe(mmwtv);
  });

  it("carries no cover that resolves to Deezer's blank placeholder", () => {
    // Wizkid's "System" — Dave's record, on which he features — pointed at
    // Dave's album art, which Deezer has since blanked: the URL still returns
    // 200 but 302-redirects to d41d8cd98f00b204e9800998ecf8427e, the MD5 of the
    // empty string, and renders a grey square. A status check passes it; only
    // the redirect target gives it away. No replacement art exists on Deezer or
    // Apple (Apple has only a DJ-mix compilation sleeve), so the field was
    // removed and the monogram fallback renders instead.
    //
    // Omah Lay's "You" went the same way: 6622ab10… redirected to the
    // placeholder at 500px on 24 Sep 2026, a grey square on /afrobeats/omah-lay.
    const DEAD = ["fbf2218aa7d8262098c19097bd10cb21", "6622ab10c58f3ac69db8ff4a1da0fad1"];
    const offenders: string[] = [];
    for (const a of afrobeatsArtists) {
      for (const r of [...a.releases, ...a.charts]) {
        const c = (r as { cover?: string }).cover;
        if (DEAD.some((h) => c?.includes(h))) offenders.push(`${a.slug}: ${r.title}`);
      }
    }
    expect(offenders, "these covers render as a blank square").toEqual([]);
  });

  it("gives Omah Lay's You the single's own sleeve", () => {
    // Deezer carries the February 2020 single on its own (album 129095142,
    // KeyQaad), with the same artwork the dead hash used to serve. Read 24 Sep
    // 2026: 200 at every size, not the placeholder.
    const omah = afrobeatsArtists.find((a) => a.slug === "omah-lay")!;
    const you = omah.releases.find((r) => r.title === "You");
    expect(you?.cover).toBe(
      "https://cdn-images.dzcdn.net/images/cover/5d6f7e168ec16377ae3bfa88dbf1ebb5/500x500-000000-80-0-0.jpg"
    );
  });

  it("gives Ama the FUJI MOTO sleeve, and never MY HEALER's", () => {
    // "Ama" wore the MY HEALER single's sleeve, which cannot be right — that
    // release is a one-track single. The cover was removed rather than left
    // wrong, and stayed absent until 28 Aug 2026, when the correct art was
    // found in the official Nigerian chart's own metadata: TurnTable carries
    // "AMA" with one identical image across 21 chart weeks, the same image it
    // gives FUJI HOUSE, FUJI MOTO and TORTOISE MAMBO — and a visibly different
    // one for MY HEALER and MARIO KART. So Ama is a FUJI MOTO track and wears
    // that sleeve. What must never come back is the MY HEALER sleeve.
    const seyi = afrobeatsArtists.find((a) => a.slug === "seyi-vibez")!;
    const ama = seyi.releases.find((r) => r.title === "Ama")?.cover;
    const healer = seyi.releases.find((r) => r.title === "My Healer")?.cover;
    expect(ama, "Ama should now carry the FUJI MOTO sleeve").toBeTruthy();
    expect(ama).toContain("199316326895");
    if (healer) expect(ama, "Ama must never wear MY HEALER's sleeve").not.toBe(healer);
    for (const t of ["Fuji House", "Tortoise Mambo"]) {
      const sib = seyi.releases.find((r) => r.title === t)?.cover;
      if (sib) expect(sib, `${t} shares the FUJI MOTO sleeve`).toBe(ama);
    }
  });

  // 3 Oct 2026 (owner's report): Olamide's "Trumpet (Olamide & CKay)" wore
  // c8ebad7f…, which is Seyi Vibez's album "Thy Kingdom Come" — the sleeve of
  // Seyi Vibez's OWN "Trumpet", a different record (NG 58 against Olamide &
  // CKay's NG 15). A title-only cover lookup cannot tell two "Trumpet"s apart.
  // The pair lists above could not catch it: olamide+seyi-vibez is a real share
  // elsewhere, so a wrong one hid among right ones.
  const TRUMPET_OLAMIDE_CKAY = "https://cdn-images.dzcdn.net/images/cover/c4230c9e47469a112e9f05745c603c44/500x500-000000-80-0-0.jpg";
  const THY_KINGDOM_COME = "https://cdn-images.dzcdn.net/images/cover/c8ebad7f5af3f521ca579199d9e05150/500x500-000000-80-0-0.jpg";

  it("gives each \"Trumpet\" its own sleeve: Olamide & CKay's single, and Seyi Vibez's album", () => {
    const rows = (slug: string) => {
      const a = afrobeatsArtists.find((x) => x.slug === slug)!;
      return [...a.releases, ...a.charts].filter((r) => /^Trumpet\b/.test(r.title));
    };
    // The co-lead single, the same record on both boards: two rows each (a
    // plaque and a chart peak), one sleeve.
    for (const slug of ["olamide", "ckay"]) {
      const mine = rows(slug);
      expect(mine.map((r) => r.title), slug).toEqual(["Trumpet (Olamide & CKay)", "Trumpet (Olamide & CKay)"]);
      for (const r of mine) expect(r.cover, `${slug}: ${r.title}`).toBe(TRUMPET_OLAMIDE_CKAY);
    }
    // Seyi Vibez's own "Trumpet", on Thy Kingdom Come.
    const seyi = rows("seyi-vibez");
    expect(seyi.map((r) => r.title)).toEqual(["Trumpet", "Trumpet"]);
    for (const r of seyi) expect(r.cover, `seyi-vibez: ${r.title}`).toBe(THY_KINGDOM_COME);
    // And Thy Kingdom Come's sleeve is on no other board at all.
    const elsewhere = afrobeatsArtists
      .filter((a) => a.slug !== "seyi-vibez")
      .flatMap((a) => [...a.releases, ...a.charts].filter((r) => r.cover === THY_KINGDOM_COME).map((r) => `${a.slug}: ${r.title}`));
    expect(elsewhere).toEqual([]);
  });

  it("never dresses two different records of one title in one sleeve", () => {
    // The general form of the Trumpet bug. Two boards' chart rows that share a
    // title (credits aside — "Trumpet (Olamide & CKay)" is a "Trumpet") and
    // share a cover must be ONE record, and one record peaks once per chart:
    // a different peak on the same country's chart means two records, and
    // then one of them is wearing the other's sleeve. (Two different TITLES
    // on one sleeve is the shared-album case pinned above, and is fine.)
    const base = (t: string) => t.replace(/\s*\([^)]*\)\s*$/, "").trim().toLowerCase();
    const rows = afrobeatsArtists.flatMap((a) =>
      a.charts
        .filter((r) => r.cover)
        .map((r) => ({ slug: a.slug, title: r.title, cover: r.cover!, peaks: new Map(r.entries.map((e) => [e.c, e.peak])) }))
    );
    // "Soweto" is the one same-record exception, answered per credit on
    // purpose (see `known` in the two-boards block): Victony's NG 4 is the
    // remix printing that does not credit Rema; Rema's best credited one is 5.
    const SAME_RECORD = new Set(["soweto"]);
    const offenders: string[] = [];
    for (const [i, x] of rows.entries()) {
      for (const y of rows.slice(i + 1)) {
        if (x.slug === y.slug || x.cover !== y.cover || base(x.title) !== base(y.title)) continue;
        if (SAME_RECORD.has(base(x.title))) continue;
        for (const [c, p] of x.peaks) {
          const q = y.peaks.get(c);
          if (q !== undefined && q !== p) offenders.push(`${x.slug} "${x.title}" ${c} ${p} vs ${y.slug} "${y.title}" ${c} ${q}`);
        }
      }
    }
    expect(offenders).toEqual([]);
  });
});

// The FAQ's comparison reads off FAQ_PEER (lib/headToHead). It first shipped
// measuring every artist against Burna Boy — the exact mistake headToHead.ts
// was written to undo ("nine pages asked the same question and got the same
// answer: he is bigger"). Paul, 12 Dec 2026: "only wizkid should have burna
// boy in the faq"; 13 Dec: "Tyla vs Ayra". Tyla and Ayra Starr ask about each
// other, Davido keeps Ayra Starr and Black Sherif asks about Tyla
// (tests/boardFaqPeers.test.ts holds the feed to it).
describe("board FAQ comparisons", () => {
  const comparisonOf = (slug: string) => {
    const a = afrobeatsArtists.find((x) => x.slug === slug)!;
    return artistFaqs(a).find((f) => f.q.startsWith("Is "));
  };

  it("measures each artist against its FAQ peer", () => {
    for (const a of afrobeatsArtists) {
      const cmp = comparisonOf(a.slug);
      const rival = faqPeerOf(a);
      if (!rival) {
        expect(cmp, `${a.slug} has no pairing, so it must have no comparison`).toBeUndefined();
        continue;
      }
      expect(cmp?.q, `${a.slug} comparison`).toBe(`Is ${a.name} more certified than ${rival.name}?`);
    }
  });

  it("names Burna Boy in Wizkid's FAQ alone", () => {
    const mentions = afrobeatsArtists
      .filter((a) => comparisonOf(a.slug)?.q.includes("Burna Boy"))
      .map((a) => a.slug)
      .sort();
    expect(mentions).toEqual(["wizkid"]);
  });

  it("pairs FAQ peers mutually, but for Davido's, Black Sherif's and Mr Eazi's", () => {
    const oneWay: string[] = [];
    for (const [slug, peer] of Object.entries(FAQ_PEER)) {
      expect(peer, `${slug} is paired with itself`).not.toBe(slug);
      if (FAQ_PEER[peer] !== slug) oneWay.push(slug);
    }
    expect(oneWay.sort()).toEqual(["black-sherif", "davido", "mr-eazi"]);
  });

  it("agrees with itself from either side of a mutual pairing", () => {
    for (const a of afrobeatsArtists) {
      const rival = faqPeerOf(a);
      if (!rival || rival.isBurna) continue;
      const rivalSlug = rival.href.split("/").pop()!;
      // A one-way question (Davido's, Black Sherif's, Mr Eazi's) has no answer back.
      if (FAQ_PEER[rivalSlug] !== a.slug) continue;
      const mine = comparisonOf(a.slug)!.a;
      const theirs = comparisonOf(rivalSlug)!.a;
      const pair = [mine, theirs];
      const yes = pair.filter((t) => t.startsWith("Yes")).length;
      const no = pair.filter((t) => t.startsWith("No.")).length;
      const level = pair.filter((t) => t.startsWith("They are level")).length;
      // Either the two are level from both sides, or exactly one says yes and
      // the other says no. Both claiming "yes" would mean the pair disagrees
      // about which record is bigger.
      const coherent = level === 2 || (yes === 1 && no === 1);
      expect(coherent, `${a.slug} vs ${rival.name}: ${yes} yes / ${no} no / ${level} level`).toBe(true);
    }
  });
});

// The OG share card's peak chips come from bestPeaks(). Its dedupe leans on
// new Map keeping the LAST duplicate, which is exactly the kind of expression
// that gets "tidied" back into the bug it fixes: sorted the intuitive way, the
// card showed each country's WORST peak — Wizkid's had Norway 10 and New
// Zealand 15 where "One Dance" was No. 1 in both. Held here to a straight fold.
describe("bestPeaks shows each country's best peak", () => {
  it("matches a plain minimum per country, for every artist", () => {
    for (const a of afrobeatsArtists) {
      const truth = new Map<string, number>();
      for (const e of a.charts.flatMap((r) => r.entries)) {
        if (!truth.has(e.c) || e.peak < truth.get(e.c)!) truth.set(e.c, e.peak);
      }
      for (const e of bestPeaks(a, 8)) {
        expect(e.peak, `${a.slug} ${e.c}: card ${e.peak} vs best ${truth.get(e.c)}`).toBe(truth.get(e.c));
      }
    }
  });

  it("selects the top chips on true values, not corrupted ones", () => {
    // Wizkid is the artist the bug was proven on: he has more No. 1 countries
    // than the card has chips, so under the old sort his card showed Norway at
    // 10 and New Zealand at 15 among the eight. With selection on true values,
    // every one of his eight chips must be a No. 1 — which country fills each
    // slot is a tie-break and deliberately not pinned.
    const wiz = afrobeatsArtists.find((a) => a.slug === "wizkid")!;
    const no1Countries = new Set(
      wiz.charts.flatMap((r) => r.entries.filter((e) => e.peak === 1).map((e) => e.c))
    );
    expect(no1Countries.size).toBeGreaterThanOrEqual(8); // the premise
    for (const e of bestPeaks(wiz, 8)) {
      expect(e.peak, `${e.c} chip should be a No. 1`).toBe(1);
    }
  });
});

describe("board chart provenance", () => {
  /**
   * A board country must name the source the sweep actually read.
   *
   * The airplay rule was enforced only over CHART_COUNTRIES — Burna Boy's own
   * chart map. The board resolves its countries through countryMeta(), which
   * falls through to its own EXTRA_COUNTRIES table, and that table was never
   * checked by anything. Four of its five airplay entries named a different
   * organisation altogether: Malta as "Official Malta Chart", North Macedonia
   * and Serbia as "Billboard ... Songs", Slovenia as "SloTop50" — a domain that
   * no longer resolves, so it cannot have supplied the peak. Belarus said
   * "TopHit" without disclosing airplay.
   *
   * Six live rows carried those attributions, on pages written to be cited.
   * Keyed on country code, not on the body string, for the same reason as
   * tests/charts.test.ts: rewording a body must not be able to hide one.
   */
  const BOARD_AIRPLAY: Record<string, string> = {
    MT: "Radiomonitor Malta airplay",
    MK: "Radiomonitor North Macedonia radio airplay",
    RS: "Radiomonitor Serbia Radio Airplay Chart",
    SI: "Radiomonitor Slovenia airplay (SloTop50's domain no longer resolves)",
    BY: "TopHit Top Radio Hits Belarus",
    // Four rows (Wizkid, Rema, Tems, Ayra Starr) said "TopHit streaming", the
    // chart Burna Boy's own Russian row was read from, until 16 Dec 2026.
    RU: "TopHit Top Radio Hits Russia",
  };

  /** Never an official national chart, wherever it appears. */
  const PLATFORMS = ["Spotify", "Apple Music", "iTunes", "Deezer", "Shazam", "Audiomack", "Boomplay"];

  // chartCountryMeta throughout this block, not countryMeta: these are chart
  // rows, and the guard has to read the body the pages actually print.
  it("every airplay board country declares itself as airplay", () => {
    const bad: string[] = [];
    for (const [code, read] of Object.entries(BOARD_AIRPLAY)) {
      const body = chartCountryMeta(code).body;
      if (!/airplay/i.test(body))
        bad.push(`${code}: swept from ${read}, but the body reads "${body}"`);
    }
    expect(bad).toEqual([]);
  });

  // The mirror, and it corrects the premise of the check above. BOARD_AIRPLAY
  // lists six countries; the board actually tracks EIGHTEEN airplay markets,
  // so that constant is a partial registry rather than the authority, and a
  // subset check against it would have failed on twelve legitimate rows.
  //
  // The real rule — airplay counts only where the country has no other national
  // chart — is carried by the body strings themselves, every one of which
  // states its own justification. So that is what is enforced: an airplay chart
  // may be tracked only if the body says why it is admissible. A bare
  // "Radiomonitor airplay" with no justification is the thing to catch.
  it("every airplay chart the board tracks justifies itself in its own body", () => {
    // Russia's reason is its own: no industry body has published a chart there
    // since 2022, and Burna Boy's row is on TopHit's other chart, the streaming one.
    const JUSTIFIED = /no other national chart|no other chart|only national|the national chart|no industry chart since/i;
    const bare = new Map<string, string>();
    for (const a of sweptArtists) {
      for (const r of a.charts) {
        for (const e of r.entries) {
          const body = chartCountryMeta(e.c).body;
          if (/airplay/i.test(body) && !JUSTIFIED.test(body)) bare.set(e.c, body);
        }
      }
    }
    expect(
      [...bare].map(([c, b]) => `${c}: "${b}" — airplay with no stated justification`),
      "an airplay chart counts only where the country has no other national chart, and the body must say so"
    ).toEqual([]);
  });

  // WHAT THIS PAIR CANNOT SEE, stated so nobody mistakes it for full cover.
  // The bug that actually shipped was six airplay charts LABELLED AS NATIONAL —
  // Malta as "Official Malta Chart", Serbia and North Macedonia as "Billboard …
  // Songs", Slovenia as "SloTop50", Belarus as "TopHit". A body that does not
  // say "airplay" is invisible to a check that keys on the word, and no amount
  // of string matching can tell that "Official Malta Chart" is a radio panel.
  // That is a research fact, not a testable one.
  //
  // So the set is PINNED instead: the number of airplay markets the board
  // tracks is fixed here, and adding or relabelling one has to move this
  // number deliberately. It converts a silent change into a failing test,
  // which is the most a test can honestly do about it.
  it("the count of airplay markets the board tracks is pinned", () => {
    const codes = new Set<string>();
    for (const a of sweptArtists) {
      for (const r of a.charts) {
        for (const e of r.entries) {
          if (/airplay/i.test(chartCountryMeta(e.c).body)) codes.add(e.c);
        }
      }
    }
    expect(
      codes.size,
      `the board now tracks ${codes.size} airplay markets, not 18 (${[...codes].sort().join(", ")}). ` +
        "If a market was added, confirm at the source that it has no other national chart, then move this number."
      // 17 -> 18 on 16 Dec 2026: Russia, relabelled, not added (its four rows
      // were always TopHit's radio chart; see CHART_BODY_OVERRIDES).
    ).toBe(18);
  });

  // The carve-out only holds where a country has no alternative. Croatia is the
  // worked example on Burna Boy's side — HDU's Top lista has an airplay No. 1,
  // but Billboard Croatia Songs exists, so it does not count — and the board
  // must not diverge from that.
  it("does not treat Croatia as a board airplay exception", () => {
    expect("HR" in BOARD_AIRPLAY).toBe(false);
    expect(/airplay/i.test(chartCountryMeta("HR").body ?? "")).toBe(false);
  });

  it("no board chart entry is attributed to a platform chart", () => {
    const bad: string[] = [];
    for (const a of sweptArtists) {
      for (const r of a.charts) {
        for (const e of r.entries) {
          const body = chartCountryMeta(e.c).body;
          const p = PLATFORMS.find((x) => body.includes(x));
          if (p) bad.push(`${a.slug} · ${r.title} · ${e.c} is credited to ${p}`);
        }
      }
    }
    expect(bad).toEqual([]);
  });

  /**
   * The second, wider way the board named the wrong source — and the one no
   * test covered.
   *
   * PR #154 fixed five countries whose STORED body was wrong. This is about the
   * LOOKUP: countryMeta reads the certification ledger first, so every chart row
   * resolved through it was attributed to a CERTIFYING body. 1,063 rendered rows
   * across 20 countries: a US peak sourced to "RIAA", a UK peak to "BPI",
   * Germany's to "BVMI" when its chart is GfK, Denmark's to "IFPI Denmark" when
   * its chart is Hitlisten, Sweden's to "GLF" (Sverigetopplistan), Canada's to
   * "Music Canada" (Billboard Canada), South Africa's to "RiSA". A certifier is
   * not a chart compiler.
   */
  // Bodies that genuinely run both their country's chart and its certification
  // programme, so seeing one over a chart row proves nothing. Everything else
  // in the certification ledger is a certifier and must never appear.
  const RUNS_BOTH = new Set(["ARIA", "Ultratop", "SNEP", "IFPI Greece", "FIMI", "AFP"]);

  it("attributes a chart peak to a chart body, never to a certifying one", () => {
    const certifying = new Set<string>();
    for (const c of Object.values(CERT_COUNTRIES)) certifying.add(c.body);
    // The board's own certifiers too — Mexico's AMPROFON is board-only, and it
    // was being printed over two chart rows (Rema's "Calm Down", Ayra Starr's
    // "Santa") whose peaks came from Billboard Mexico Songs; AMPROFON's own
    // Top 100 was discontinued in July 2020.
    for (const a of afrobeatsArtists)
      for (const r of a.releases) for (const c of r.certs) certifying.add(countryMeta(c.c).body);

    const bad: string[] = [];
    for (const a of afrobeatsArtists) {
      for (const r of a.charts) {
        for (const e of r.entries) {
          const body = chartCountryMeta(e.c).body;
          if (body === e.c) bad.push(`${a.slug} · ${e.c} resolves to no chart body at all`);
          else if (certifying.has(body) && !RUNS_BOTH.has(body))
            bad.push(`${a.slug} · ${r.title} · ${e.c} credits its chart peak to ${body}, a certifying body`);
        }
      }
    }
    expect(bad).toEqual([]);
  });

  it("the board's chart route never resolves a row through countryMeta", () => {
    // The helper is only half the fix: the pages have to call it. Everything
    // under the charts route renders chart rows and nothing else, so the
    // certification resolver has no business being in there.
    for (const f of [
      "app/afrobeats/[artist]/charts/page.tsx",
      "app/afrobeats/[artist]/charts/opengraph-image.tsx",
    ]) {
      const src = readFileSync(f, "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:])\/\/[^\n]*/g, "$1");
      expect(
        /(?<![A-Za-z])countryMeta\(/.test(src),
        `${f} resolves a chart row through countryMeta, which answers with the certifying body`
      ).toBe(false);
    }
  });
});

describe("the board's stamp cannot fall behind its sweeps", () => {
  // The 6 Sep 2026 sweep (docs/sweeps/RESUME-2026-09-06.md) was applied on
  // 8 Sep without moving a single verifiedOn, so the hub printed "Read at
  // source, 17–28 August" for eleven days after every register had been
  // re-read. The newest verifiedOn must be no older than the newest sweep
  // record on disk.
  it("the newest verifiedOn is on or after the newest docs/sweeps/RESUME-*.md", () => {
    const resumes = readdirSync("docs/sweeps")
      .map((f) => /^RESUME-(\d{4}-\d{2}-\d{2})\.md$/.exec(f)?.[1])
      .filter((d): d is string => Boolean(d))
      .sort();
    const newestSweep = resumes[resumes.length - 1];
    const newestStamp = afrobeatsArtists.filter((a) => a.swept).map((a) => a.verifiedOn).sort().pop()!;
    expect(newestSweep, "a sweep record exists").toBeTruthy();
    expect(newestStamp >= newestSweep, `verifiedOn ${newestStamp} is older than the sweep of ${newestSweep}`).toBe(true);
  });
});

describe("no artist is verified before a read their own sweep doc records", () => {
  // Live, 26 Sep 2026: Rema's page printed "Last verified 23 September 2026"
  // over the Canada Platinum Music Canada printed on the 25th, and the CSV
  // dated that row's verified_on two days before its award. Ruger's said 24 Sep
  // over a BPI Silver the owner read on the 25th. Both plaques landed without
  // moving verifiedOn, which also drives the sitemap, the Dataset's
  // dateModified and every pair page's "registers read" line.
  //
  // The per-register rows of docs/sweeps/<slug>-certifications-v1.md are where
  // a read is dated ("Music Canada … 25 Sep 2026", "`Ruger` searched 25 Sep
  // 2026"), so no date in those table rows may be newer than the artist's stamp.
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const newestRead = (doc: string): string | undefined =>
    doc
      .split("\n")
      .filter((l) => l.startsWith("|"))
      .flatMap((l) => [...l.matchAll(/\b(\d{1,2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]* (\d{4})\b/g)])
      .map((m) => `${m[3]}-${String(MONTHS.indexOf(m[2]) + 1).padStart(2, "0")}-${m[1].padStart(2, "0")}`)
      .sort()
      .at(-1);
  const ahead = (stamps: { slug: string; verifiedOn: string }[]) =>
    stamps
      .map((a) => ({ ...a, read: newestRead(readFileSync(`docs/sweeps/${a.slug}-certifications-v1.md`, "utf8")) }))
      .filter((a) => a.read && a.read > a.verifiedOn)
      .map((a) => `${a.slug}: verifiedOn ${a.verifiedOn}, but the sweep doc records a read of ${a.read}`);

  it("holds for every swept artist", () => {
    const swept = afrobeatsArtists.filter((a) => a.swept);
    expect(swept.length).toBeGreaterThanOrEqual(19);
    expect(ahead(swept)).toEqual([]);
  });

  it("negative control: the stamps that shipped", () => {
    // Rema's newest recorded read was 25 Sep 2026 when this was caught; from
    // 11 Nov 2026 it was RiSA's, read by Paul by hand ("Baby (Is It A Crime)"),
    // from 15 Nov 2026 ARIA's year-to-date list ("Secondhand" 🇦🇺 Gold), and
    // from 18 Nov 2026 RMNZ's register ("Calm Down" 🇳🇿 5× Platinum), from 23
    // Nov 2026 Audiogest's emailed reply ("Soundgasm" 🇵🇹 Gold), from 25 Nov
    // 2026 IFPI Danmark's register ("Calm Down" 🇩🇰 2× Platinum), and since 17
    // Dec 2026 CFC's list for Central America ("Bubalu" Platinum), and since 29
    // Dec 2026 it is AFP's November 2026 card ("Charm" 🇵🇹 Gold).
    expect(ahead([{ slug: "rema", verifiedOn: "2026-09-23" }, { slug: "ruger", verifiedOn: "2026-09-24" }])).toEqual([
      "rema: verifiedOn 2026-09-23, but the sweep doc records a read of 2026-12-29",
      "ruger: verifiedOn 2026-09-24, but the sweep doc records a read of 2026-09-25",
    ]);
  });
});

describe("the certifications FAQ names the release the list puts first", () => {
  // topPlaque() and the "Most-certified releases" list tie-break the same way
  // (byMostCertified), so a reader never sees "Soweto" at the top of the list
  // and "Pity This Boy" named as the most decorated in the FAQ beneath it —
  // which is what Victony's page did until 17 Sep 2026.
  it("for every swept artist whose most-certified release holds the top tier", () => {
    const order = ["Diamond", "Platinum", "Gold", "Silver"];
    const top = (r: { certs: { level: string; x?: number }[] }) =>
      Math.min(...r.certs.map((c) => order.indexOf(c.level) * 100 - (c.x ?? 1)));
    for (const a of sweptArtists) {
      const first = [...a.releases].sort(byMostCertified)[0];
      const best = Math.min(...a.releases.map(top));
      if (top(first) !== best) continue; // the list leader is not on the top tier; the FAQ names the tier holder
      const faq = artistFaqs(a).find((q) => /How many certifications/.test(q.q));
      expect(faq?.a, a.slug).toContain(`“${first.title}”`);
    }
  });
});

describe("the board's chart pages hand the phone the explorer's order", () => {
  // MobileOfficialCharts prints cards in the order it is given. Until 17 Sep
  // 2026 the board's pages gave it data order, so Fireboy DML's "Peru" — 11
  // charts, his only international hit — was the 34th card on the phone while
  // leading the desktop explorer. The sort lives on the page, not in the
  // shared component, because Burna Boy's own /records/charts screen is
  // hand-ordered from the design file.
  it("the page sorts both lists with the explorer's comparator before handing them over", () => {
    const page = readFileSync("app/afrobeats/[artist]/charts/page.tsx", "utf8");
    const split = page.slice(page.indexOf("const split ="), page.indexOf("});", page.indexOf("const split =")));
    expect(split).toMatch(/kind === "Albums"\)\.sort\(byReachOrder\)/);
    expect(split).toMatch(/kind === "Singles"\)\.sort\(byReachOrder\)/);
    // And the comparator puts the hit first: Peru is Fireboy DML's most-charted single.
    const fireboy = artistBySlug("fireboy-dml")!;
    expect([...fireboy.charts.filter((r) => r.kind === "Singles")].sort(byReachOrder)[0].title).toBe("Peru");
  });
});

// Debug fixes, 24 Sep 2026. The No. 1 answer said "Rema has 17 No. 1
// placements on official national charts" with the Global 200 Excl. US No. 1
// for "Calm Down" folded into the 17. Billboard's global charts are not
// national; the answer counts country charts and names a global No. 1 apart.
describe("board FAQ No. 1 answers count national charts only", () => {
  const isGlobal = (c: string) => c === "GLB" || c === "GLBX";
  const answerOf = (slug: string) =>
    artistFaqs(artistBySlug(slug)!).find((f) => f.q.startsWith("How many No. 1s"))!.a;

  it("states each artist's country-chart No. 1s and nothing more under that name", () => {
    for (const a of afrobeatsArtists) {
      const national = a.charts.flatMap((r) => r.entries).filter((e) => e.peak === 1 && !isGlobal(e.c)).length;
      const global = a.charts.flatMap((r) => r.entries).filter((e) => e.peak === 1 && isGlobal(e.c)).length;
      const ans = answerOf(a.slug);
      if (national + global === 0) continue;
      expect(ans, a.slug).toMatch(new RegExp(`^${a.name} has ${national} No\\. 1 placements? on official national charts`));
      expect(ans.includes("plus No. 1 on Billboard's"), a.slug).toBe(global > 0);
    }
  });

  it("splits Rema's global No. 1 out, and refuses the line the site shipped", () => {
    const ans = answerOf("rema");
    expect(ans).toContain("plus No. 1 on Billboard's Global 200 Excl. US");
    expect(ans).not.toContain("Rema has 17 No. 1 placements on official national charts");
  });
});
