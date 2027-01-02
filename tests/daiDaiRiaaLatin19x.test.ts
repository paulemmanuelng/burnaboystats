import { describe, it, expect } from "vitest";
import { allItems, certHistory, totalAwards, daiDaiCertCount, COUNTRIES, CERTS_VERIFIED_ON } from "../app/data/certifications";
import { CERT_PROGRAMS } from "../app/data/certThresholds";
import { updates } from "../app/data/updates";
import { comparableArtists, priceArtist, priceRelease, unitsForCert } from "../app/lib/certUnits";
import { priceCountry } from "../app/lib/certCountry";
import { awardLabel, awardRank } from "../app/lib/awardName";
import { headlineAward } from "../app/lib/headlineAward";

/**
 * "Dai Dai" 🇺🇸 RIAA Latin 6× → 19× Platino, read 7 Oct 2026 in RIAA's own
 * database (riaa.com/gold-platinum/?tab_active=default-award&se=dai+dai):
 * award 454813, "SHAKIRA & BURNA BOY | DAI DAI | SONY LATIN | SINGLE |
 * October 6, 2026", badge la_19_big.png, alt "badge LA level 19", title "1X
 * Diamante" (the band Latin levels 10–19 sit in; level 24 reads "2X
 * Diamante"); the row's timeline prints "Current Certification | October 6,
 * 2026 | 19X PLATINO".
 *
 * A US award from the RIAA's Latin programme (Premios de Oro y Platino) — not
 * a Latin American one. An upgrade: one plaque per title per country, so the
 * plaque count does not move.
 *
 * Since 16 Dec 2026 it prints as the Diamante its badge names, with the count:
 * "Diamante (19× Platino)" (Paul's ruling for every US award of 10× or more;
 * tests/usDiamond.test.ts). Same award, same 1,140,000 units.
 *
 * The figures below are anchored to the register (level 19) and the
 * programme's published Platino (60,000), not read back from the data.
 */
const REGISTER_LEVEL = 19;
const PLATINO = 60_000;
const UNITS = REGISTER_LEVEL * PLATINO; // 1,140,000
const SHIPPED_UNITS = 6 * PLATINO; // the 6× of 24 Sep 2026: 360,000
const SHIPPED_TOTAL = 251; // his plaques before the read (7 Oct 2026, Turkey's Diamond)
const SHIPPED_DAI_DAI = 19;

const daiDai = allItems.find((r) => r.title === "Dai Dai")!;
const burna = comparableArtists.find((a) => a.slug === "burna-boy")!;
const OPTS = { includeNigeria: true, includeFeatures: true };

describe("Dai Dai: 19× Platino in the RIAA's Latin programme", () => {
  // Found by what the plaque is, never by where it sits: the next award on the
  // song lands after it in the list, and a position pin would fail on that.
  it("holds one US plaque, at its current tier: Diamond at 19 Platinos, RIAA Latin", () => {
    expect(daiDai.certs.filter((c) => c.c === "US")).toEqual([{ c: "US", level: "Diamond", platinums: REGISTER_LEVEL, body: "RIAA Latin" }]);
  });

  it("is labelled as the programme names it: Diamante (19× Platino)", () => {
    expect(awardLabel(daiDai.certs.find((c) => c.c === "US")!)).toBe("Diamante (19× Platino)");
  });

  it("negative control: the 6× is not a plaque any more, only a logged step", () => {
    expect(daiDai.certs.some((c) => c.c === "US" && c.x === 6)).toBe(false);
    const rows = certHistory.filter((e) => e.title === "Dai Dai" && e.country === "US");
    expect(rows.map((e) => e.platinums ?? e.x)).toEqual([2, 6, REGISTER_LEVEL]);
    expect(rows.map((e) => e.level)).toEqual(["Platinum", "Platinum", "Diamond"]);
    expect(rows.every((e) => e.body === "RIAA Latin")).toBe(true);
  });

  it("logs the step on the register's own date", () => {
    const rows = certHistory.filter((e) => e.title === "Dai Dai" && e.country === "US" && e.platinums === REGISTER_LEVEL);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toEqual({
      title: "Dai Dai",
      credit: "Shakira & Burna Boy",
      country: "US",
      level: "Diamond",
      platinums: REGISTER_LEVEL,
      year: 2026,
      date: "2026-10-06",
      body: "RIAA Latin",
    });
  });

  it("an upgrade: the song's and his plaque counts hold", () => {
    // + 1 on 18 Nov 2026: the song's New Zealand Gold (RMNZ, 2026-10-22), a
    // later plaque in another country, not this upgrade; + 1 on 23 Dec 2026: its South
    // African 2× Platinum (Sony Music's plaque, owner's ruling).
    expect(daiDaiCertCount).toBe(SHIPPED_DAI_DAI + 1 + 1);
    // + 1 on 13 Nov 2026: "Sekkle Down" UK Silver (BPI), another song's plaque;
    // + 1 on 18 Nov 2026: the New Zealand Gold above; + 1 on 21 Nov 2026: "Last
    // Last" Portugal Platinum (Audiogest's card), another song's plaque; − 1 the
    // same day: "Last Last" South Africa Platinum taken off (no source); + 2 on
    // 23 Nov 2026: "On the Low" Portugal Gold and "For My Hand" Portugal
    // Platinum (Audiogest's emailed reply to a fan), other songs' plaques;
    // + 1 on 9 Dec 2026: "Bank On It" New Zealand Gold (RMNZ), another song's;
    // + 1 on 23 Dec 2026: the South African plaque above;
    // + 1 on 2 Jan 2027: "Play Play" New Zealand Gold (RMNZ), another song's.
    expect(totalAwards()).toBe(SHIPPED_TOTAL + 1 + 1 + 1 - 1 + 2 + 1 + 1 + 1);
  });

  it("the RIAA read moves the sources line's date", () => {
    // To 7 Oct with this read; a later read (IFPI Danmark, 15 Oct) moves it on.
    expect(CERTS_VERIFIED_ON >= "2026-10-07").toBe(true);
    expect(COUNTRIES.US.body).toBe("RIAA");
  });

  it("does not change his headline award: it ranks level with his French Diamonds, which come first", () => {
    const all = allItems.flatMap((r) => r.certs);
    const head = headlineAward(all, (c) => COUNTRIES[c.c]?.body);
    expect(head).toMatchObject({ c: "FR", level: "Diamond" });
    expect(awardRank(daiDai.certs.find((c) => c.c === "US")!)).toBe(awardRank({ level: "Diamond" }));
  });
});

describe("Dai Dai's 19× Platino on /compare", () => {
  it("is priced at the programme's level, 19 × 60,000, never the standard programme's 19,000,000", () => {
    expect(CERT_PROGRAMS["RIAA Latin"].single.platinum).toBe(PLATINO);
    expect(unitsForCert(daiDai.certs.find((c) => c.c === "US")!, "single").units).toBe(UNITS);
    expect(unitsForCert({ c: "US", level: "Platinum", x: REGISTER_LEVEL }, "single").units).toBe(19_000_000);
  });

  it("is COUNTED on the song's US · LATIN line", () => {
    const p = priceRelease(burna, "Dai Dai", OPTS)!;
    expect(p.byCountry.find((l) => l.country === "US")).toMatchObject({ program: "RIAA Latin", units: UNITS, counted: true, releases: 1 });
  });

  it("moves his certified units by exactly 780,000, the step from 6×", () => {
    const at6x = {
      ...burna,
      releases: burna.releases.map((r) =>
        r.title === "Dai Dai" ? { ...r, certs: r.certs.map((c) => (c.c === "US" ? { c: "US", level: "Platinum" as const, x: 6, body: "RIAA Latin" } : c)) } : r,
      ),
    };
    expect(priceArtist(burna, OPTS).total - priceArtist(at6x, OPTS).total).toBe(UNITS - SHIPPED_UNITS);
    expect(UNITS - SHIPPED_UNITS).toBe(780_000);
  });

  it("puts Burna Boy first on the RIAA Latin board, ahead of Ayra Starr's 16× Santa", () => {
    const latin = priceCountry("US", OPTS).programs.find((p) => p.name === "RIAA Latin")!;
    expect(latin.lines.map((l) => [l.artist.slug, l.units])).toEqual([
      ["burna-boy", UNITS],
      ["ayra-starr", 16 * PLATINO],
      // Como un bebé (5×) and Arcoíris, 23 Dec 2026.
      ["mr-eazi", 6 * PLATINO],
      ["rema", 2 * PLATINO],
    ]);
  });
});

describe("the feed's entry for it", () => {
  const entry = updates.find((u) => u.date === "2026-10-07" && /19× Platino/.test(u.text))!;

  it("is a short Burna Boy certification line, linked to the song", () => {
    expect(entry).toBeDefined();
    expect(entry.category).toBe("Certifications");
    expect(entry.href).toBe("/dai-dai");
    expect(entry.text.length).toBeLessThan(300);
    // One entry for the story, wherever newer entries push it in the feed.
    expect(updates.filter((u) => /19× Platino/.test(u.text))).toEqual([entry]);
  });

  it("states the register's level and the units at the programme's level", () => {
    expect(entry.text).toBe(
      "“Dai Dai” is 19× Platino in the US: the RIAA's own database lists Shakira & Burna Boy's World Cup anthem at 19X Platino in its Latin programme, certified 6 October — 1,140,000 units at the programme's levels, up from 6×.",
    );
  });

  it("calls it a US award, never a Latin American one, and states no running total", () => {
    expect(entry.text).not.toMatch(/Latin America|América Latina/i);
    expect(entry.text).not.toMatch(/\b\d{3}(st|nd|rd|th)? plaques?\b|plaques in all/);
  });
});
