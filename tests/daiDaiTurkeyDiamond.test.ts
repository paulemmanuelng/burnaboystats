import { describe, it, expect } from "vitest";
import { allItems, certHistory, totalAwards, daiDaiCertCount, countryCount, COUNTRIES, CERTS_STAMP } from "../app/data/certifications";
import { CERT_THRESHOLDS, thresholdFor } from "../app/data/certThresholds";
import { updates } from "../app/data/updates";
import { afrobeatsArtists, artistBySlug, certCount, countryCount as boardCountryCount, offRegisterPhrase } from "../app/data/afrobeats";
import { comparableArtists, priceArtist, priceRelease, unitsForCert } from "../app/lib/certUnits";
import { priceCountry, countryFromSlug, certCountryCodes, countryCopy } from "../app/lib/certCountry";
import { registerUrl, plaqueSource, certificationRows, CERT_HEADER } from "../app/lib/dataDownloads";
import { burnaLabelPlaques, boardLabelPlaques, boardOffRegisterTotal, certificationRule } from "../app/lib/offRegister";
import { diamondCerts, diamondsElsewhere } from "../app/lib/analysis";
import { findings } from "../app/lib/analysisFindings";
import { topPlaque } from "../app/components/DaiDaiRecord";
import { GET as afrobeatsApi } from "../app/api/v1/afrobeats/route";

/**
 * Turkey as a label-issued market, 7 Oct 2026 (owner's ruling).
 *
 * Turkey has no certification register for singles or streaming — Mü-Yap runs
 * yearly awards only — and Turkish single plaques are label-issued: Sony Music
 * Türkiye awards its own. Paul: label-issued Turkey plaques count, and for
 * fairness Tyla's go in too. So:
 *   • "Dai Dai" 🇹🇷 Diamond, Sony Music Türkiye's ("certified DIAMOND SINGLE
 *     for 75,000 units sold in Türkiye"), and Sony Music's plaque lifts its
 *     🇨🇴 Gold (Sony Music Colombia's) to Platinum;
 *   • Tyla's "Water" 🇹🇷 3× Diamond, read off Epic Records' TYLA plaque (Getty
 *     Images 2206148592, LA, 30 Jan 2025).
 * docs/sweeps/turkey-label-plaques-2026-10-07.md has the evidence.
 *
 * The figures shipped before it, which the feed's ordinals count on from.
 */
const SHIPPED_TOTAL = 250;
const SHIPPED_DAI_DAI = 18;
const SHIPPED_COUNTRIES = 26;
const SHIPPED_TYLA = 75;
const SHIPPED_BOARD = 1_088;
/** The board's off-register plaques before Turkey (the hub tile said 15). */
const SHIPPED_OFF_REGISTER = 15;

const daiDai = allItems.find((r) => r.title === "Dai Dai")!;
const burna = comparableArtists.find((a) => a.slug === "burna-boy")!;
const tyla = artistBySlug("tyla")!;
const OPTS = { includeNigeria: true, includeFeatures: true };
const trDiamond = 75_000;

describe("Dai Dai: Diamond in Turkey, Platinum in Colombia — both label plaques", () => {
  it("Turkey is a country of the site's own, named for the label that issues its plaques, with a link", () => {
    expect(COUNTRIES.TR).toEqual({ name: "Turkey", flag: "🇹🇷", body: "Sony Music Türkiye", url: "https://www.sonymusic.com.tr/" });
    expect(countryCount).toBe(SHIPPED_COUNTRIES + 1);
  });

  it("holds one Turkish plaque, Diamond, marked as the label's own", () => {
    expect(daiDai.certs.filter((c) => c.c === "TR")).toEqual([{ c: "TR", level: "Diamond", body: "Sony Music Türkiye", source: "label" }]);
  });

  it("holds one Colombian plaque, at its current tier: Platinum, Sony Music's", () => {
    expect(daiDai.certs.filter((c) => c.c === "CO")).toEqual([{ c: "CO", level: "Platinum", body: "Sony Music" }]);
  });

  it("logs both as 2026 steps with no award date; the Gold step stays", () => {
    const rows = (code: string) => certHistory.filter((e) => e.title === "Dai Dai" && e.country === code);
    expect(rows("TR")).toEqual([{ title: "Dai Dai", credit: "Shakira & Burna Boy", country: "TR", level: "Diamond", year: 2026, body: "Sony Music Türkiye" }]);
    expect(rows("CO").map((e) => e.level)).toEqual(["Gold", "Platinum"]);
    expect(rows("CO").every((e) => !e.date)).toBe(true);
  });

  it("one new plaque, one new country: Turkey is new, Colombia an upgrade", () => {
    expect(new Set(daiDai.certs.map((c) => c.c)).size).toBe(daiDai.certs.length);
    // + 1 more on 18 Nov 2026: "Dai Dai" New Zealand Gold (RMNZ, 2026-10-22),
    // a later plaque in a twentieth country; + 1 on 23 Dec 2026: its South African 2×
    // Platinum, on the same Sony Music plaque as Colombia's, in a twenty-first.
    expect(daiDaiCertCount).toBe(SHIPPED_DAI_DAI + 1 + 1 + 1);
    // + 1 more on 13 Nov 2026: "Sekkle Down" UK Silver (BPI), another song's
    // plaque; + 1 on 18 Nov 2026: the New Zealand Gold above; + 1 on 21 Nov
    // 2026: "Last Last" Portugal Platinum (Audiogest's card), another song's;
    // − 1 the same day: "Last Last" South Africa Platinum taken off (no source);
    // + 2 on 23 Nov 2026: "On the Low" Portugal Gold and "For My Hand" Portugal
    // Platinum (Audiogest's emailed reply to a fan), other songs' plaques;
    // + 1 on 9 Dec 2026: "Bank On It" New Zealand Gold (RMNZ), another song's;
    // + 1 on 23 Dec 2026: the South African plaque above;
    // + 1 on 2 Jan 2027: "Play Play" New Zealand Gold (RMNZ), another song's.
    expect(totalAwards()).toBe(SHIPPED_TOTAL + 1 + 1 + 1 + 1 - 1 + 2 + 1 + 1 + 1);
  });

  it("the routes that print his plaques are stamped with the day", () => {
    expect(CERTS_STAMP >= "2026-10-07").toBe(true);
  });

  it("the Dai Dai caption names every Diamond country, in both editions", () => {
    // The US since 16 Dec 2026: the RIAA's Latin Diamante (19× Platino).
    expect(topPlaque({ diamond: "Diamond", platinum: "Platinum", gold: "Gold", silver: "Silver" }, "en", " in ")).toBe("Diamond in France, Turkey and the US (Latin)");
    expect(topPlaque({ diamond: "diamante", platinum: "platino", gold: "oro", silver: "plata" }, "es", " en ")).toBe("diamante en Francia, Turquía y Estados Unidos (latino)");
  });
});

describe("Turkey and Colombia on /compare", () => {
  it("a Turkish Diamond single is Sony Music Türkiye's own 75,000; no other Turkish level is published", () => {
    expect(thresholdFor("TR", "single", "Diamond")).toBe(trDiamond);
    for (const tier of ["Silver", "Gold", "Platinum"] as const) expect(thresholdFor("TR", "single", tier)).toBeNull();
    expect(CERT_THRESHOLDS.TR.album).toBeNull();
    expect(CERT_THRESHOLDS.TR.albumExcluded).toBeTruthy();
  });

  it("Dai Dai's Turkish Diamond is COUNTED at 75,000, not listed", () => {
    const p = priceRelease(burna, "Dai Dai", OPTS)!;
    expect(p.byCountry.find((l) => l.country === "TR")).toMatchObject({ units: trDiamond, counted: true, releases: 1 });
    expect(p.listed.some((l) => l.country === "TR")).toBe(false);
  });

  it("Colombia's Platinum stays unpriced, under the same Colombia rule as the Gold", () => {
    const co = daiDai.certs.find((c) => c.c === "CO")!;
    expect(unitsForCert(co, "single").units).toBeNull();
    const p = priceRelease(burna, "Dai Dai", OPTS)!;
    expect(p.listed.find((l) => l.country === "CO")).toMatchObject({ counted: false, top: { level: "Platinum" } });
  });

  it("moves Burna Boy's certified units by exactly 75,000 (Colombia moves nothing)", () => {
    const without = {
      ...burna,
      releases: burna.releases.map((r) => (r.title === "Dai Dai" ? { ...r, certs: r.certs.filter((c) => c.c !== "TR") } : r)),
    };
    expect(priceArtist(burna, OPTS).total - priceArtist(without, OPTS).total).toBe(trDiamond);
  });

  it("Tyla's Water 3× Diamond is 225,000, with the multiplier note", () => {
    const tylaC = comparableArtists.find((a) => a.slug === "tyla")!;
    const line = priceArtist(tylaC, OPTS).byCountry.find((l) => l.country === "TR")!;
    expect(line).toMatchObject({ units: 3 * trDiamond, counted: true });
    expect(line.caveat).toBe(CERT_THRESHOLDS.TR.caveat);
  });

  it("Turkey gets its own country board: Tyla first, Burna Boy second, 300,000 in all", () => {
    expect(certCountryCodes()).toContain("TR");
    expect(countryFromSlug("turkey")).toBe("TR");
    const board = priceCountry("TR");
    expect(board.lines.map((l) => [l.artist.slug, l.units])).toEqual([
      ["tyla", 225_000],
      ["burna-boy", 75_000],
    ]);
    expect(board.units).toBe(300_000);
    expect(board.notCounted).toBe(1); // since 18 Dec 2026: Tyla's "Jump" Platinum, listed but not counted (Turkey publishes no Platinum level; owner's ruling)
    expect(countryCopy(board).description).toBe(
      // Since 18 Dec 2026 one of the three ("Jump" Platinum) has no published level.
      // Two of the three are Epic Records' own, so no body is named for them all.
      "2 of the Board's 29 Afrobeats artists hold 3 certifications in Turkey, 2 of them priced, at least 300,000 certified units. Tyla leads with 225,000.",
    );
  });
});

describe("the CSV, the API and the methodology call them label plaques", () => {
  const col = (row: unknown[], name: (typeof CERT_HEADER)[number]) => row[CERT_HEADER.indexOf(name)];

  it("the CSV names the issuer, prices the units, and links no register — even where the issuer is Turkey's own body", () => {
    const tr = daiDai.certs.find((c) => c.c === "TR")!;
    expect(plaqueSource(tr, COUNTRIES.TR)).toBe("label");
    expect(registerUrl(tr, COUNTRIES.TR)).toBeNull();
    const row = certificationRows.find((r) => col(r, "artist") === "Burna Boy" && col(r, "release") === "Dai Dai" && col(r, "country_code") === "TR")!;
    expect(col(row, "certifying_body")).toBe("Sony Music Türkiye");
    expect(col(row, "certified_units")).toBe(trDiamond);
    expect(col(row, "register_url")).toBeNull();
    expect(col(row, "source")).toBe("label");
    // Negative control: before this edit registerUrl tested only for a
    // DIFFERENT issuer, and offered the label's home page as the register.
    const shippedRegisterUrl = (c: typeof tr, k: typeof COUNTRIES.TR) =>
      c.source === "announcement" ? null : c.body !== undefined && c.body !== k.body ? null : (k.url ?? null);
    expect(shippedRegisterUrl(tr, COUNTRIES.TR)).toBe("https://www.sonymusic.com.tr/");
  });

  it("the API gives both of Dai Dai's label plaques a `source`", async () => {
    const d = (await (await afrobeatsApi()).json()).data;
    const certs = d.subject.releases.find((r: { title: string }) => r.title === "Dai Dai").certifications;
    const at = (code: string) => certs.find((c: { countryCode: string }) => c.countryCode === code);
    expect(at("TR")).toMatchObject({ body: "Sony Music Türkiye", source: "label", level: "Diamond" });
    expect(at("CO")).toMatchObject({ body: "Sony Music", source: "label", level: "Platinum" });
  });

  it("the methodology names both markets with no register", () => {
    expect(burnaLabelPlaques).toEqual([
      "“Dai Dai”'s Platinum in Colombia, issued by Sony Music",
      "“Dai Dai”'s Diamond in Turkey, issued by Sony Music Türkiye",
      "“Dai Dai”'s 2× Platinum in South Africa, issued by Sony Music",
      "“All Eyes on Me”'s 19× Platinum in South Africa, issued by Sony Music Africa",
    ]);
    expect(certificationRule()).toContain(
      `In Burna Boy's own record, the ${burnaLabelPlaques.length} exceptions are markets with no current public register, where the labels' own plaques stand: “Dai Dai”'s Platinum in Colombia, issued by Sony Music, and “Dai Dai”'s Diamond in Turkey, issued by Sony Music Türkiye; and a register that holds no row for the title,`,
    );
    // "Water" 3× Diamond and, since 18 Dec 2026, "Jump" Platinum: one plaque, two certifications.
    expect(boardLabelPlaques).toContain("Tyla's 2 certifications in Turkey, issued by Epic Records");
    // Both Turkish Diamonds join the off-register count (17 on 7 Oct); one
    // left it on 15 Oct 2026, when IFPI Danmark's register listed "Dai Dai"'s
    // Danish Gold (29.09.2026) and it became a register row. Ten more joined on
    // 14 Nov 2026: the board's Nigerian plaques from TurnTable's own articles
    // (Paul's ruling), nine records, "With You" on two boards. One more on
    // 9 Dec 2026: Ayra Starr's "No Love" Diamant in France, from SNEP's own X
    // post (Paul's ruling), where SNEP's register holds the row at Or. Four
    // more on 16 Dec 2026: Tyla's "Is It", "She Did It Again", "That Girl" and
    // "Is It Love" in South Africa, from Sony Music Africa's own post of 8 Dec
    // ("Chanel", in the same post, was counted already).
    const ADDED_14_NOV_ANNOUNCED = 10;
    const ADDED_9_DEC_ANNOUNCED = 1;
    const ADDED_16_DEC_LABEL = 4;
    // One more on 18 Dec 2026: Davido's "Nakupenda" 2× Platinum in Nigeria, from
    // TurnTable's own news article of 23 Nov 2026 (the register's row is Gold).
    const ADDED_18_DEC_ANNOUNCED = 1;
    // + 1 on 18 Dec 2026: Tyla's "Jump" 🇹🇷 Platinum, Epic Records' plaque (owner's ruling).
    const ADDED_18_DEC_LABEL = 1;
    // + 1 on 21 Dec 2026: Wizkid's "One Dance" 🇫🇮 2× Platinum, IFPI Finland's own certificate.
    const ADDED_21_DEC_CERTIFICATE = 1;
    // + 8 on 23 Dec 2026, TurnTable's own articles: five of 2024 the register never
    // listed (RnB on two boards), and three of ODUMODUBLVCK's.
    const ADDED_23_DEC_ANNOUNCED = 8;
    // + 1 the same day: "Dai Dai" 🇿🇦 2× Platinum, Sony Music's own plaque (owner's ruling).
    const ADDED_23_DEC_LABEL = 1;
    // + 1 on 31 Dec 2026: Fally Ipupa's "Trouvez-la moi" 🇫🇷 Platine, SNEP's own X post
    // of 27 Jan 2025 (the owner's reading); the register lists it under DADJU alone.
    const ADDED_31_DEC_ANNOUNCED = 1;
    expect(boardOffRegisterTotal).toBe(SHIPPED_OFF_REGISTER + 2 - 1 + ADDED_14_NOV_ANNOUNCED + ADDED_9_DEC_ANNOUNCED + ADDED_16_DEC_LABEL + ADDED_18_DEC_ANNOUNCED + ADDED_18_DEC_LABEL + ADDED_21_DEC_CERTIFICATE + ADDED_23_DEC_ANNOUNCED + ADDED_23_DEC_LABEL + ADDED_31_DEC_ANNOUNCED);
  });
});

describe("Tyla: Water 3× Diamond in Turkey, Epic Records' plaque", () => {
  it("is a label plaque naming Epic Records; since 18 Dec 2026 Jump's Platinum, from the same plaque, sits beside it, listed but not priced", () => {
    const tr = tyla.releases.flatMap((r) => r.certs.filter((c) => c.c === "TR").map((c) => ({ title: r.title, ...c })));
    expect(tr).toEqual([
      { title: "Water", c: "TR", level: "Diamond", x: 3, body: "Epic Records", source: "label" },
      { title: "Jump", c: "TR", level: "Platinum", body: "Epic Records", source: "label" },
    ]);
  });

  it("76 plaques across 25 countries (80 since 16 Dec 2026, 81 since 18 Dec 2026); the board 1,089 (1,092 since 4 Nov 2026, 1,095 since 11 Nov, 1,096 since 13 Nov, 1,102 since 14 Nov, 1,103 since 15 Nov, 1,104 since 20 Nov, 1,107 since 21 Nov, 1,108 since 23 Nov, 1,109 since 13 Dec, 1,115 since 16 Dec, 1,117 since 17 Dec, 1,120 since 18 Dec)", () => {
    // + 4 on 16 Dec 2026: "Is It", "She Did It Again", "That Girl" and "Is It
    // Love" 🇿🇦 (docs/sweeps/tyla-certifications-v1.md, "16 Dec 2026"); "Chanel"
    // 🇿🇦 Gold → 2× Platinum in the same post adds none.
    const TYLA_16_DEC = 4;
    // + 1 on 18 Dec 2026: "Jump" 🇹🇷 Platinum, read off the same Epic Records plaque as
    // "Water", listed but not priced (owner's ruling).
    const TYLA_18_DEC = 1;
    expect(certCount(tyla)).toBe(SHIPPED_TYLA + 1 + TYLA_16_DEC + TYLA_18_DEC);
    expect(boardCountryCount(tyla)).toBe(25);
    // + 3 on 4 Nov 2026 (docs/sweeps/targeted-sweep-2026-11-04.md): Ayra Starr's
    // "Commas" 🇫🇷 Or and Tems's "Raindance" 🇪🇸 Oro and 🇩🇪 Gold.
    const ADDED_4_NOV = 3;
    // + 3 on 11 Nov 2026 (docs/sweeps/targeted-sweep-2026-11-11.md): Ayra
    // Starr's "Rush" 🇺🇸 Platinum (RIAA, certified 5 Nov 2026), and two RiSA
    // Golds of 2026-10-06 read by Paul by hand, Rema's "Baby (Is It A Crime)"
    // and Ayra Starr's "Last Heartbreak Song" 🇿🇦.
    const ADDED_11_NOV = 3;
    // + 1 on 13 Nov 2026 (docs/sweeps/targeted-sweep-2026-11-13.md): Wizkid's
    // "Boom" 🇳🇴 2× Platinum (IFPI Norway, 04/11/2026).
    const ADDED_13_NOV = 1;
    // + 6 on 14 Nov 2026 (docs/sweeps/targeted-sweep-2026-11-14.md): TurnTable's
    // own articles, counted as TCSN's announcement on Paul's ruling — Davido's
    // "B4 B4", BNXN's "Back Outside" and "The Game Needs Us", Ayra Starr's
    // "treat u right" and Asake's two albums, all 🇳🇬; the three upgrades that
    // day ("Raindance", "With You" on two boards, "Fem") add none.
    const ADDED_14_NOV = 6;
    // + 1 on 15 Nov 2026 (docs/sweeps/targeted-sweep-2026-11-15.md): Rema's
    // "Secondhand" 🇦🇺 Gold, ARIA's year-to-date singles list ("Don Toliver |
    // Secondhand | WAR | GOLD", filed under the lead act; Paul's ruling of
    // 28 Sep 2026).
    const ADDED_15_NOV = 1;
    // + 1 on 20 Nov 2026 (docs/sweeps/targeted-sweep-2026-11-20.md): Wizkid's
    // "Fever" 🇨🇦 Gold (Music Canada, November 20, 2026); "Ginger" and "Call Me
    // Every Day" 🇨🇦 Gold → Platinum the same day add none.
    const ADDED_20_NOV = 1;
    // + 3 on 21 Nov 2026 (docs/sweeps/targeted-sweep-2026-11-21.md): AFP/Audiogest's
    // emailed answers to a fan, relayed by Paul and counted on his ruling —
    // "Essence" 🇵🇹 Gold on Wizkid's and Tems's boards, and Ayra Starr's "Rush"
    // 🇵🇹 Platinum.
    const ADDED_21_NOV = 3;
    // + 1 on 23 Nov 2026 (docs/sweeps/targeted-sweep-2026-11-23.md): Rema's
    // "Soundgasm" 🇵🇹 Gold, Audiogest's emailed answer to a fan, relayed by Paul
    // and counted on his ruling; Wizkid's "Joro" and "Brown Skin Girl" 🇨🇦 Gold →
    // Platinum the same day (Music Canada, November 23, 2026) add none.
    const ADDED_23_NOV = 1;
    // + 1 on 13 Dec 2026: Fireboy DML's "Playboy" 🇬🇧 Silver (the BPI's own card,
    // 27.11.2026, read by Paul by hand). Wizkid's two records called "Energy"
    // became two rows the same day, which adds none.
    const ADDED_13_DEC = 1;
    // + 2 on 16 Dec 2026 (docs/sweeps/targeted-sweep-2026-12-16.md): "Essence" 🇩🇰
    // Gold (IFPI Danmark, 08.12.2026), one record on Wizkid's and Tems's boards.
    // And Tyla's four above, from Sony Music Africa's own post of 8 Dec 2026.
    const ADDED_16_DEC = 2 + TYLA_16_DEC;
    // + 2 on 17 Dec 2026 (docs/sweeps/targeted-sweep-2026-12-17.md): Rema's
    // "Bubalu" Platinum and Ayra Starr's "Santa" Diamond in Central America,
    // both from CFC's own list.
    const ADDED_17_DEC = 2;
    // + 2 on 18 Dec 2026: CKay's two "love nwantiti" remixes in Portugal, each certified by AFP as its own product, own rows on Paul's ruling of 18 Dec 2026.
    const ADDED_18_DEC = 2 + TYLA_18_DEC; // and Tyla's "Jump" 🇹🇷 Platinum the same day
    // + 1 on 21 Dec 2026: Wizkid's "One Dance" 🇫🇮 2× Platinum, read on IFPI
    // Finland's own certificate (docs/sweeps/wizkid-certifications-v1.md).
    const ADDED_21_DEC = 1;
    // + 95 on 23 Dec 2026: the five who joined hold 89 (11, 11, 8, 43 and 16), and six
    // Nigerian ones on five boards that were here (BNXN two; Ruger, Kizz Daniel,
    // Seyi Vibez and Victony one each).
    const ADDED_23_DEC = 89 + 6;
    // + 1 on 29 Dec 2026: Rema's "Charm" 🇵🇹 Gold, on AFP's November 2026 monthly
    // award card (docs/sweeps/rema-certifications-v1.md).
    const ADDED_29_DEC = 1;
    // + 51 on 31 Dec 2026: the four who joined (Libianca 16, Fuse ODG 13, Master KG 13
    // and Fally Ipupa 9).
    const ADDED_31_DEC = 16 + 13 + 13 + 9;
    expect(afrobeatsArtists.reduce((n, a) => n + certCount(a), 0)).toBe(
      SHIPPED_BOARD + 1 + ADDED_4_NOV + ADDED_11_NOV + ADDED_13_NOV + ADDED_14_NOV + ADDED_15_NOV + ADDED_20_NOV + ADDED_21_NOV + ADDED_23_NOV + ADDED_13_DEC + ADDED_16_DEC + ADDED_17_DEC + ADDED_18_DEC + ADDED_21_DEC + ADDED_23_DEC + ADDED_29_DEC + ADDED_31_DEC,
    );
  });

  it("her page names Turkey apart from South Africa: a different label's award", () => {
    expect(offRegisterPhrase(tyla)).toBe(
      "14 certifications in South Africa, 9 read from the label's own plaque and 5 from its own announcement; 2 in Turkey, read from the label's own plaque; and 1 in France, read from SNEP's own announcement",
    );
    // Negative control: one label group across both countries, which the
    // grouping by kind alone produced — one award, one label, neither true.
    expect(offRegisterPhrase(tyla)).not.toMatch(/\b1[15] (?:plaques|certifications) in South Africa and Turkey/);
  });
});

describe("finding 3 on /analysis: France no longer holds every Diamond", () => {
  it("names the Turkish Diamond as the label's, and stops saying 'every one'", () => {
    // 8 -> 9 on 16 Dec 2026: the RIAA's Latin 19× Platino is a Diamante.
    expect(diamondCerts).toHaveLength(9);
    expect(diamondsElsewhere).toEqual([
      { title: "Dai Dai", code: "TR", country: "Turkey", body: "Sony Music Türkiye", label: true },
      { title: "Dai Dai", code: "US", country: "United States", body: "RIAA Latin", label: false },
    ]);
    const f = findings.find((x) => x.id === "diamond-country")!;
    const body = f.body.join(" ");
    expect(body).toContain(
      "Of his 9 Diamond certifications — the highest tier there is — 7 were awarded by a single body: SNEP in France. The other 2 are “Dai Dai”'s in Turkey (a label-issued plaque from Sony Music Türkiye) and in the United States (from the RIAA's Latin programme).",
    );
    expect(f.chartNote).toContain("France holds 7 of the 9 Diamond certifications.");
    // Negative control: the sentence that shipped, now false.
    expect(body).not.toMatch(/Every one of his \d+ Diamond certifications/);
  });
});

// The feed's line is a dated log entry, so its two ordinals are typed. Held
// here to the figures shipped before it, plus this one plaque.
describe("the 7 Oct feed entry", () => {
  const entry = updates.find((u) => u.date === "2026-10-07" && u.text.includes("Diamond in Turkey"))!;

  it("is a Certifications headliner on the song's page, Burna Boy's story", () => {
    expect(entry).toMatchObject({ category: "Certifications", href: "/dai-dai", big: true });
    expect(entry.text.length).toBeLessThan(300);
  });

  it("prints the label's own units from the threshold table", () => {
    expect(entry.text).toContain(`${CERT_THRESHOLDS.TR.single!.diamond!.toLocaleString("en-US")} units`);
    expect(entry.text).toContain("Colombia to Platinum");
  });

  it("counts a nineteenth country and a 251st plaque: the shipped figures plus one", () => {
    expect(entry.text).toContain("A nineteenth country for the song, and Burna Boy's 251st plaque.");
    expect(SHIPPED_DAI_DAI + 1).toBe(19);
    expect(SHIPPED_TOTAL + 1).toBe(251);
  });

  it("Tyla is not in the feed (Burna Boy only)", () => {
    expect(updates.filter((u) => u.date === "2026-10-07").some((u) => /Tyla|Water/.test(u.text))).toBe(false);
  });
});
