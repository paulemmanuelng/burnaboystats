import { describe, it, expect } from "vitest";
import {
  COUNTRIES,
  allItems,
  totalAwards,
  countryCount,
  certifiedReleaseCount,
  tierOf,
  certHistory,
  intlCertHistory,
  albums as certAlbums,
  singles,
  type Release,
} from "../app/data/certifications";
import { awardLabel } from "../app/lib/awardName";
import { matches, badgeWeight, byMostCertified, MARKET_WEIGHT } from "../app/lib/certs";
import { albums as studioAlbums } from "../app/data/albums";
import { albumCards } from "../app/lib/homeData";
import { releasePageLinks, releasePathFor } from "../app/lib/releasePages";
import { buildSearchDocs } from "../app/lib/buildSearchDocs";
import { readFileSync } from "node:fs";

describe("certification data integrity", () => {
  it("every cert references a known country code", () => {
    for (const item of allItems) {
      for (const c of item.certs) {
        expect(COUNTRIES[c.c], `${item.title} → ${c.c}`).toBeTruthy();
      }
    }
  });

  // A correction that removes a release's LAST plaque — the Portugal passes
  // turned one recorded cert back into a proven zero — is a two-part edit, and
  // dropping the cert without dropping the release leaves a row behind that
  // still publishes an award. homeData's topAward() folds the empty cert list
  // with Math.max(), which is -Infinity, so the ledger row reads "Silver · 0
  // certs · 0 countries": a plaque this site does not hold, on the page whose
  // whole claim is that every figure was read at source.
  it("every certified release holds at least one certification", () => {
    const bare = allItems.filter((i) => i.certs.length === 0).map((i) => i.title);
    expect(bare, `certified releases with no certs: ${bare.join(", ")}`).toEqual([]);
  });

  it("no release lists the same country twice", () => {
    for (const item of allItems) {
      const codes = item.certs.map((c) => c.c);
      expect(new Set(codes).size, item.title).toBe(codes.length);
    }
  });

  it("every country is used by at least one release", () => {
    const used = new Set(allItems.flatMap((i) => i.certs.map((c) => c.c)));
    for (const code of Object.keys(COUNTRIES)) {
      expect(used.has(code), `unused country: ${code}`).toBe(true);
    }
  });

  it("multipliers, when present, are >= 2", () => {
    for (const item of allItems) {
      for (const c of item.certs) {
        if (c.x !== undefined) expect(c.x).toBeGreaterThanOrEqual(2);
      }
    }
  });

  it("derived totals stay consistent", () => {
    expect(certifiedReleaseCount).toBe(allItems.length);
    expect(countryCount).toBe(Object.keys(COUNTRIES).length);
    expect(totalAwards()).toBe(
      allItems.reduce((n, i) => n + i.certs.length, 0)
    );
  });

  it("matches the published headline figures", () => {
    // 239 -> 248 and 85 -> 93 releases on 23 Sep 2026: TCSN's 21 Feb 2026
    // capture holds nine plaques the live 500-row page cuts off — eight new
    // singles (No Panic, Buy You Life, 28 Grams, Born Winner, No Sign of
    // Weakness, Change Your Mind, Empty Chairs, Sweet Love) and "4 Kampé II" NG.
    // 248 -> 249 on 30 Sep 2026: "Alone" Portugal Gold (AFP's award card).
    // 249 -> 250 on 4 Oct 2026: "Dai Dai" Denmark Gold (Hitlisten, IFPI Danmark's chart).
    // 250 -> 251 and 26 -> 27 countries on 7 Oct 2026: "Dai Dai" Turkey Diamond
    // (Sony Music Türkiye, label-issued; owner's ruling). Colombia Gold -> Platinum
    // is an upgrade and moves no count.
    // 251 -> 252 on 13 Nov 2026: "Sekkle Down" (feat. J Hus) UK Silver, the BPI
    // register's card read by Paul by hand. The UK was his already.
    // 252 -> 253 on 18 Nov 2026: "Dai Dai" New Zealand Gold, RMNZ's register
    // (2026-10-22). New Zealand was his already.
    // 253 -> 254 on 21 Nov 2026: "Last Last" Portugal Platinum, Audiogest's card of
    // October's Platinum awards (posted 21 Nov), read by Paul by hand. Portugal
    // was his already, and the release was certified already.
    // 254 -> 253 the same day: "Last Last" South Africa Platinum taken off on the
    // owner's word until he finds a source (no register or source was ever
    // named; RiSA's register holds no row). South Africa keeps "Location",
    // "Ginger", "Baddest" and "All Eyes on Me", so 27 holds.
    // 253 -> 255 on 23 Nov 2026: "On the Low" Portugal Gold (2 June 2026) and
    // "For My Hand" Portugal Platinum (12 July 2024), Audiogest's emailed reply
    // to a fan, relayed by Paul and counted on his ruling of 21 Nov 2026.
    // Portugal was his already, and both releases were certified already.
    // 255 -> 256 on 9 Dec 2026: "Bank On It" New Zealand Gold (RMNZ,
    // 2026-12-03). New Zealand was his already, and the release was certified
    // already (Nigeria, Silver).
    // 256 -> 257 on 23 Dec 2026: "Dai Dai" South Africa 2× Platinum, Sony Music's
    // own plaque (owner's ruling). South Africa was his already, and so was the song.
    // 257 -> 258 on 2 Jan 2027: "Play Play" New Zealand Gold (RMNZ, 2026-12-17). New
    // Zealand was his already, and the release was certified already (UK, Platinum).
    expect(totalAwards()).toBe(258);
    expect(totalAwards()).not.toBe(253);
    expect(countryCount).toBe(27);
    expect(certifiedReleaseCount).toBe(94); // TaTaTa, Update, Love, Dem Dey join via TCSN; + the eight above; + Sekkle Down (BPI Silver, 13 Nov 2026)
  });
});

describe("certHistory (certifications by year)", () => {
  it("every event references a known country code", () => {
    for (const e of certHistory) {
      expect(COUNTRIES[e.country], `${e.title} → ${e.country}`).toBeTruthy();
    }
  });

  // The 27 Jul 2026 Spain upgrade rewrote its Gold row into a Platinum instead
  // of adding one, silently deleting an award. Every OTHER Dai Dai upgrade kept
  // both rows, so the shape of the data itself is the check: where a release is
  // certified above the entry tier in a country, and the log records an upgrade
  // for its siblings, it should record one here too.
  it("keeps both rows for every Dai Dai Gold→Platinum upgrade", () => {
    const dd = certHistory.filter((e) => e.title === "Dai Dai" && e.year === 2026);
    for (const country of ["SK", "HU"]) {
      const levels = dd.filter((e) => e.country === country).map((e) => e.level);
      expect(levels, `${country} should log Gold then Platinum`).toEqual(["Gold", "Platinum"]);
    }
    // Spain went on to 2× Platinum (Promusicae, 2026 week 39, read 28 Sep):
    // three rows, one plaque — the Gold, the Platino and the double.
    expect(
      dd.filter((e) => e.country === "ES").map((e) => `${e.x ?? 1}× ${e.level}`),
    ).toEqual(["1× Gold", "1× Platinum", "2× Platinum"]);
    // Portugal went on to 2× Platinum too (AFP/Audiogest's week-39 TOP, "2PL",
    // read 29 Sep), then 3× (the week-44 TOP, "3PL", read 4 Nov 2026): the same
    // append rule, four rows for one plaque.
    expect(
      dd.filter((e) => e.country === "PT").map((e) => `${e.x ?? 1}× ${e.level}`),
    ).toEqual(["1× Gold", "1× Platinum", "2× Platinum", "3× Platinum"]);
    // France went further: SNEP upgraded it again to Diamant on 31 Aug 2026 at
    // 50 million equivalent streams. Three rows, one plaque, same append rule.
    expect(dd.filter((e) => e.country === "FR").map((e) => e.level)).toEqual([
      "Gold", "Platinum", "Diamond",
    ]);
    // The US, RIAA Latin: 2× Platino (database, 9 Jul), 6× (RIAA's own post,
    // 23 Sep), 19× (database, award 454813, 6 Oct 2026). Three rows, one plaque.
    // The 19× is a Diamante, ten Platinos and over (Paul, 16 Dec 2026).
    expect(
      dd.filter((e) => e.country === "US").map((e) => `${awardLabel(e)} ${e.body ?? ""}`.trim()),
    ).toEqual(["2× Platino RIAA Latin", "6× Platino RIAA Latin", "Diamante (19× Platino) RIAA Latin"]);
    expect(dd.find((e) => e.country === "US" && e.platinums === 19)?.date).toBe("2026-10-06");
  });

  it("2026 logs 84 international certifications (102 events with Nigeria)", () => {
    // The by-year log is international-only: earlier years predate the TCSN
    // register, so Nigeria's 18 events (8 until the 23 Sep 2026 sweep added ten) would skew the comparison. They still
    // count in the totals. The log counts award EVENTS, so a Gold and a later
    // Platinum in the same country are two.
    // 75 -> 76 on 13 Nov 2026: "Sekkle Down" UK Silver (BPI, 13.11.2026).
    // 76 -> 77 on 18 Nov 2026: "Dai Dai" New Zealand Gold (RMNZ, 2026-10-22).
    // 77 -> 78 on 20 Nov 2026: "Ginger" Canada Platinum (Music Canada, November 20, 2026).
    // 78 -> 79 on 21 Nov 2026: "Last Last" Portugal Platinum (Audiogest's card, October 2026).
    // 79 -> 80 on 23 Nov 2026: "On the Low" Portugal Gold (Audiogest's emailed reply, 2 June 2026).
    // 80 -> 79 on 25 Nov 2026: that "On the Low" Gold moved to 2021 — Audiogest's full list prints its issue date 02/06/2021.
    // 79 -> 81 on 9 Dec 2026: "Dai Dai" Belgium Platinum (Ultratop, 24/11/2026) and "Bank On It" New Zealand Gold (RMNZ, 2026-12-03).
    // 81 -> 82 later on 9 Dec 2026: "Dai Dai" Italy Platinum (FIMI, week 49/2026).
    // 82 -> 83 on 23 Dec 2026: "Dai Dai" South Africa 2× Platinum (Sony Music's plaque of October).
    // 83 -> 84 on 2 Jan 2027: "Play Play" New Zealand Gold (RMNZ, 2026-12-17), dated by the register.
    expect(intlCertHistory.filter((e) => e.year === 2026).length).toBe(84);
    // 54th and 55th: the French Diamant upgrade and Poland's Gold, both
    // awarded 31 Aug 2026 and both missing from this log until 3 Sep.
    // 56th: Austria's Platinum for "Dai Dai", read in IFPI Austria's own
    // Gold & Platin database the day it was awarded, 3 Sep 2026.
    // 57th: Greece's Platinum for "Dai Dai" — the Award column of IFPI
    // Greece's own week-36 chart reads P where it read G, 16 Sep 2026.
    // 58th: "We Pray" UK Gold — BPI's title page prints "01 May 2026 Gold |
    // 10 January 2025 Silver", read 16 Sep 2026; the release row had the Gold
    // all along, the log only the Silver step.
    // 59th: "City Boys" Portugal Gold — AFP's April 2026 award card (Audiogest's
    // post of 11 May 2026), read 18 Sep 2026 from the body's own card.
    // 60th: "Dai Dai" Belgium Gold — Ultratop's 2026 singles list, "10/08/2026: Goud", read 19 Sep 2026.
    // 61st: "Dai Dai" Sweden Platinum — Grammotex cert.nr 11317, 18 Sep 2026, read 20 Sep.
    // 62nd: "Dai Dai" Canada 2× Platinum — Music Canada's database, 21 Sep 2026, read 22 Sep.
    // 63rd: "Dai Dai" Germany Gold — BVMI's Gold-/Platin-Datenbank, read 23 Sep 2026.
    // 64th: "Dai Dai" US 6× Platino (RIAA Latin) — the badge on RIAA's own
    // @riaa_awards post of 23 Sep 2026; its database still read 2× on 24 Sep.
    // 65th: "Dai Dai" UK Gold — the BPI register's award card, "Latest
    // Certification 25.09.2026", read 28 Sep 2026; the Silver stays as its own event.
    // 66th: "Dai Dai" Spain 2× Platinum — Promusicae's register, "2 × Discos de
    // Platino", 2026 week 39, read 28 Sep 2026; the 1× Platino stays as its own event.
    // 67th: "Dai Dai" Portugal 2× Platinum — AFP/Audiogest's week-39 TOP marks it
    // "2PL", read 29 Sep 2026; the 1× Platina stays as its own event.
    // 68th: "Alone" Portugal Gold — AFP/Audiogest's own award card ("Alone /
    // Burna Boy / Universal"), on Audiogest's Facebook; read 30 Sep 2026.
    // 69th: "Dai Dai" Denmark Gold — the GULD badge on Hitlisten, IFPI Danmark's
    // own Track Top-40 (Uge 38 - 2026), read 4 Oct 2026; no award date printed.
    // 70th and 71st: "Dai Dai" Colombia Platinum (Sony Music's plaque; the Gold
    // stays as its own event) and Turkey Diamond (Sony Music Türkiye), both
    // label-issued, on the owner's ruling of 7 Oct 2026; no award date printed.
    // 72nd: "Dai Dai" US 19× Platino (RIAA Latin) — RIAA's own database, award
    // 454813, "19X PLATINO", 6 Oct 2026, read 7 Oct; the 2× and 6× stay as events.
    // 73rd: "Dai Dai" Czech Platinum — "Platinový singl" on ČNS IFPI's own CZ
    // Singles Digital Top 100, week 42/2026, read 21 Oct 2026 (week 41: Zlatý
    // singl); no award date printed. The Gold stays as its own event.
    // 74th: "Dai Dai" Poland Platinum — ZPAV's own platynowe płyty list,
    // "data przyznania 21.10.2026" (date_1, the 1× step), read 22 Oct 2026;
    // the Gold stays as its own event.
    // 75th: "Dai Dai" Portugal 3× Platinum — AFP/Audiogest's week-44 TOP marks
    // it "3PL" in the Top 200 Singles and Streams, read 4 Nov 2026; the 2× (the
    // 67th) stays as its own event.
    // 76th: "Sekkle Down" (feat. J Hus) UK Silver — the BPI register's card,
    // "Latest Certification 13.11.2026", read by Paul by hand; a new plaque.
    // 77th: "Dai Dai" New Zealand Gold — RMNZ's own register (RadioScope table
    // 2052), "Shakira And Burna Boy | Dai Dai | Gold | 2026-10-22", read
    // 18 Nov 2026; a new plaque.
    // 78th: "Ginger" (Wizkid ft. Burna Boy) Canada Platinum — Music Canada's own
    // register, "November 20, 2026 | Platinum Single | Wizkid, Burna Boy |
    // Ginger", read 20 Nov 2026; an upgrade from the Gold of 13 Dec 2022, so a
    // new event and no new plaque.
    // 79th: "Last Last" Portugal Platinum — AFP/Audiogest's card of October's
    // Platinum awards, "1ª PLATINA | Last Last | Burna Boy | Warner Music",
    // posted 21 Nov 2026 and read by Paul by hand; a new plaque, logged 2026
    // with no day (the card prints none) until 23 Nov 2026, when Audiogest's
    // emailed reply to a fan dated it "2 October 2026".
    // 80th: "On the Low" Portugal Gold — Audiogest's emailed reply to a fan,
    // relayed by Paul on 23 Nov 2026, "On the Low: Gold (2 June 2026)"; a new
    // plaque, counted on his ruling of 21 Nov 2026.
    // With Nigeria 71 -> 81 on 23 Sep 2026: the ten TCSN events of the Feb 2026
    // batch (nine new plaques and Ye's Silver -> Gold), logged 2026 with no day.
    // The international figure does not move. 81 -> 82 with the 64th above,
    // 83 with the 65th, 84 with the 66th, 85 with the 67th, 86 with the 68th,
    // 87 with the 69th, 89 with the 70th and 71st, 90 with the 72nd, 91 with
    // the 73rd, 92 with the 74th, 93 with the 75th, 94 with the 76th, 95 with
    // the 77th, 96 with the 78th, 97 with the 79th, 98 with the 80th.
    // 98 -> 97 on 25 Nov 2026: "On the Low" Portugal Gold re-dated to 2021 (Audiogest's full list).
    // 97 -> 99 on 9 Dec 2026: the 80th and 81st, "Dai Dai" Belgium Platinum and "Bank On It" New Zealand Gold.
    // 99 -> 100 later on 9 Dec 2026: the 82nd, "Dai Dai" Italy Platinum (FIMI, week 49/2026).
    expect(certHistory.filter((e) => e.year === 2026).length).toBe(102); // 101 until 2 Jan 2027: + "Play Play" NZ; 100 until 23 Dec 2026: + "Dai Dai" ZA
  });

  it("2025 has the published count of 29 certifications", () => {
    expect(certHistory.filter((e) => e.year === 2025).length).toBe(29);
  });

  it("2024 has the published count of 23 certifications", () => {
    // 20 → 21 on 17 Sep 2026: City Boys NZ Gold (RMNZ via RadioScope, 2024-06-13),
    // on the release row since the snapshot but never in this log; 21 → 20 on
    // 18 Sep 2026: I Told Them... UK Silver moved to 2023 (BPI: 22 Dec 2023).
    // 20 → 21 on 23 Nov 2026: For My Hand Portugal Platinum, a new plaque —
    // Audiogest's emailed reply to a fan, "For My Hand: Platinum (12 July 2024)".
    // 21 → 23 on 25 Nov 2026: "Gbona" Portugal Platinum and "Location" Portugal
    // 2× Platinum, both issued 12 Jul 2024 (Audiogest's full list for Burna Boy).
    expect(certHistory.filter((e) => e.year === 2024).length).toBe(23);
  });

  it("2023 has the published count of 44 certifications", () => {
    // 45 -> 44 on 21 Nov 2026: "Last Last" ZA Platinum's 2023 row came out with
    // the plaque, on the owner's word until he finds a source (no register or
    // source was ever named; RiSA's register holds no "Last Last" row).
    // 44 -> 45 on 18 Sep 2026: "I Told Them..." UK Silver (BPI: 22 December
    // 2023) moved here from 2024.
    // 39 + the four Swedish awards of 2023-08-16, read at GLF/Grammotex,
    // less "Gbona"'s Portuguese Gold, which moved to 2022 once AFP/Audiogest's
    // TOP Anual 2022 was read at the body: it is already OU there (1555), and
    // that report's Gal. column freezes at 29 Dec 2022. 2023 was never
    // supportable, only unchecked.
    // 43 -> 44 on 16 Sep 2026, three moves at once: "Love, Damini" UK Gold
    // (BPI: 01 December 2023 Gold) and "Alone" FR Gold (SNEP: date de constat
    // 26/10/2023) enter the log, and "Love, Damini" NL Gold leaves for 2022
    // (NVPI: 3-11-2022). Both bodies read that day.
    expect(certHistory.filter((e) => e.year === 2023).length).toBe(44);
    expect(certHistory.some((e) => e.title === "Last Last" && e.country === "ZA")).toBe(false);
  });

  it("the four Portuguese Golds are dated to the AFP report that shows them", () => {
    const pt = (title: string) =>
      certHistory.find((e) => e.country === "PT" && e.title === title)?.year;
    // TOP Anual 2020 badges both; the TOP Anual 2019 leaves both blank.
    expect(pt("Own It")).toBe(2020);
    expect(pt("Location")).toBe(2020);
    // Blank through the 2020 annual (1940), OU in the 2022 annual (1555).
    expect(pt("Gbona")).toBe(2022);
    // The only one the weeklies settle: OU in Semana 08 de 2025.
    expect(pt("We Pray")).toBe(2025);
  });
});

describe("tierOf", () => {
  it("maps each level to its CSS tier", () => {
    expect(tierOf("Diamond")).toBe("diamond");
    expect(tierOf("Platinum")).toBe("platinum");
    expect(tierOf("Gold")).toBe("gold");
    expect(tierOf("Silver")).toBe("silver");
  });
});

describe("matches() filter logic", () => {
  const item: Release = {
    title: "Test",
    certs: [
      { c: "FR", level: "Diamond" },
      { c: "NG", level: "Platinum", x: 5 },
    ],
  };

  it("returns true with no active filter", () => {
    expect(matches(item, null, null)).toBe(true);
  });
  it("matches on country", () => {
    expect(matches(item, "FR", null)).toBe(true);
    expect(matches(item, "US", null)).toBe(false);
  });
  it("matches on tier", () => {
    expect(matches(item, null, "Platinum")).toBe(true);
    expect(matches(item, null, "Gold")).toBe(false);
  });
  it("matches on country + tier together", () => {
    expect(matches(item, "FR", "Diamond")).toBe(true);
    expect(matches(item, "NG", "Platinum")).toBe(true);
    expect(matches(item, "US", "Platinum")).toBe(false);
  });
  // Both filters on ONE plaque. A French Diamond and a Nigerian Platinum is not
  // a French Platinum: the live page kept Last Last under Diamond + Nigeria
  // with every badge dimmed (debug, 5 Oct 2026).
  it("does not let the country and the tier match on two different plaques", () => {
    expect(matches(item, "FR", "Platinum")).toBe(false);
    expect(matches(item, "NG", "Diamond")).toBe(false);
  });
});

// Ordering weight. A BPI Silver is 200,000 units — more than a Gold is worth in
// several markets — so the grid must not rank plaques by tier name alone.
describe("certification ordering", () => {
  it("ranks a UK Silver above a Nigerian Gold", () => {
    // The case that prompted this: single-cert releases tied on count, so the
    // weight decides, and tier-only weighting put every NG Gold on top.
    expect(badgeWeight({ c: "UK", level: "Silver" })).toBeGreaterThan(
      badgeWeight({ c: "NG", level: "Gold" })
    );
  });

  it("still ranks a higher tier above a lower one in the same market", () => {
    expect(badgeWeight({ c: "NG", level: "Platinum" })).toBeGreaterThan(
      badgeWeight({ c: "NG", level: "Gold" })
    );
    expect(badgeWeight({ c: "US", level: "Diamond" })).toBeGreaterThan(
      badgeWeight({ c: "US", level: "Platinum" })
    );
  });

  it("counts a multiplier, but only within the same market", () => {
    expect(badgeWeight({ c: "NG", level: "Platinum", x: 4 })).toBeGreaterThan(
      badgeWeight({ c: "NG", level: "Platinum" })
    );
    // The case that prompted the change: a 4x Platinum in a smaller market was
    // jumping ahead of a Gold in a bigger one.
    expect(badgeWeight({ c: "FR", level: "Gold" })).toBeGreaterThan(
      badgeWeight({ c: "NG", level: "Platinum", x: 4 })
    );
  });

  it("puts every other market ahead of the smallest-threshold one", () => {
    const ng = badgeWeight({ c: "NG", level: "Diamond", x: 10 }); // best case NG
    for (const c of ["US", "UK", "FR", "DE", "CA", "AU", "IT", "ES", "NL", "BR"]) {
      expect(badgeWeight({ c, level: "Silver" }), `${c} Silver vs NG`).toBeGreaterThan(ng);
    }
  });

  // Without this, adding a 26th country silently falls back to a default
  // weight and lands mid-table for reasons nobody can see.
  it("every certified country has an explicit weight", () => {
    const used = new Set(allItems.flatMap((r) => r.certs.map((c) => c.c)));
    const missing = [...used].filter((c) => MARKET_WEIGHT[c] === undefined);
    expect(missing, `no MARKET_WEIGHT for: ${missing.join(", ")}`).toEqual([]);
  });

  it("ordering never changes the totals it is applied to", () => {
    const before = totalAwards();
    [...allItems].sort(byMostCertified);
    expect(totalAwards()).toBe(before);
  });
});

describe("the dated log keeps up with the releases", () => {
  /**
   * "Dai Dai"'s plaques have to reach certHistory as well as the release.
   *
   * The release list and the dated log are maintained by hand in separate
   * places, and the published by-year figures ("2026 logs N certifications")
   * are counted off the LOG. So a plaque added to a release and not to the log
   * is invisible — the badge row shows it, the year count does not, and nothing
   * disagrees loudly enough to notice. "Dai Dai" carried a French Diamond and a
   * Polish Gold that way from 31 Aug to 3 Sep 2026, and the 2026 count ran two
   * short the whole time.
   *
   * This checks "Dai Dai" only, and that is deliberate rather than lazy. The
   * log is a DATED record that begins where the site began reading registers:
   * Last Last's French Diamond, the pre-TCSN Nigerian plaques and several older
   * Scandinavian ones are on their releases and legitimately absent here. A
   * release cert carries no award year, so nothing in the data distinguishes
   * "awarded before the log started" from "never logged" — a repo-wide version
   * of this check reports 26 rows and every one of them is expected.
   *
   * "Dai Dai" is exempt from that ambiguity: it was released in 2026, so every
   * plaque it holds falls inside the log's own window.
   */
  it("every Dai Dai plaque appears in the dated log at its current tier", () => {
    const release = allItems.find((r) => r.title === "Dai Dai");
    expect(release, "Dai Dai should be in the release list").toBeTruthy();
    const missing: string[] = [];
    for (const c of release!.certs) {
      const rows = certHistory.filter((e) => e.title === "Dai Dai" && e.country === c.c);
      if (!rows.length) missing.push(`${c.c} ${c.level} is on the release, absent from the log`);
      else if (!rows.some((e) => e.level === c.level))
        missing.push(`${c.c} is ${c.level} on the release, log stops at ${rows.map((e) => e.level).join("/")}`);
    }
    expect(missing).toEqual([]);
  });
});

describe("dated-log rows carry the release row's certifying body", () => {
  // "Dai Dai" in Colombia is certified by Sony Music Colombia, not Pro Musica
  // Colombia — the release row said so and the 2026 log row did not, so the
  // two layouts printed two bodies for one plaque. A log event whose release
  // cert overrides the country's default body must carry the same override.
  //
  // At the plaque's CURRENT tier, that is. Since 7 Oct 2026 Colombia's Gold
  // step was Sony Music Colombia's and the Platinum that replaced it is read
  // off Sony Music's plaque: the earlier step keeps the issuer it had, and
  // still names an issuer, never the register.
  it("every overridden body appears on the matching log event", () => {
    for (const item of allItems) {
      for (const cert of item.certs) {
        if (!cert.body) continue;
        const events = certHistory.filter(
          (e) => e.title === item.title && e.country === cert.c && (e.credit ?? "") === (item.credit ?? ""),
        );
        for (const e of events) {
          if (e.level === cert.level && (e.x ?? 1) === (cert.x ?? 1))
            expect(e.body, `${item.title} · ${cert.c} log row should say ${cert.body}`).toBe(cert.body);
          else {
            expect(e.body, `${item.title} · ${cert.c} ${e.level} step names no issuer`).toBeTruthy();
            expect(e.body).not.toBe(COUNTRIES[cert.c].body);
          }
        }
      }
    }
    // The case the exception is for, as the log holds it.
    expect(
      certHistory.filter((e) => e.title === "Dai Dai" && e.country === "CO").map((e) => `${e.level} · ${e.body}`),
    ).toEqual(["Gold · Sony Music Colombia", "Platinum · Sony Music"]);
  });
});

// "No Sign of Weakness" has been an album since 2025 and, since 23 Sep 2026, is
// also a certified SINGLE — the title track holds a Nigerian Silver (TCSN id
// 2247, format "Single"). Every join on the site that matches by title alone
// would hand the song's plaque to the album: its page, its share card, its
// homepage card, the ledger's link and the search index. The Nigeria sweep of
// 18 Sep 2026 withheld the song's CHART row for exactly this reason.
describe("No Sign of Weakness: the song and the album stay two releases", () => {
  const NSOW = "No Sign of Weakness";

  it("the plaque is the single's, and the album holds none", () => {
    expect(singles.find((r) => r.title === NSOW)?.certs).toEqual([{ c: "NG", level: "Silver" }]);
    expect(certAlbums.find((r) => r.title === NSOW)).toBeUndefined();
    expect(studioAlbums.find((a) => a.title === NSOW)).toBeTruthy();
  });

  it("the album's homepage card carries no certification", () => {
    expect(albumCards.find((a) => a.title === NSOW)?.certs).toBeNull();
  });

  it("the album page and its share card look up album plaques only", () => {
    for (const f of ["app/music/albums/[album]/page.tsx", "app/music/albums/[album]/opengraph-image.tsx"]) {
      const src = readFileSync(f, "utf8");
      expect(src, f).not.toMatch(/allItems\.find/);
      expect(src, f).toMatch(/certAlbums\.find\(/);
    }
  });

  it("the ledger links the album row to the album page and the song row nowhere", () => {
    const links = releasePageLinks();
    expect(releasePathFor(links, NSOW, "album")).toBe("/music/albums/no-sign-of-weakness");
    expect(releasePathFor(links, NSOW, "song")).toBeUndefined();
    // A song with its own page still resolves as a song.
    expect(releasePathFor(links, "Last Last", "song")).toMatch(/^\/music\//);
  });

  it("search keeps two records, and only the album's goes to the album page", () => {
    const docs = buildSearchDocs().filter((d) => d.section === "Release" && d.title === NSOW);
    // The track has no page of its own, so it points at its own row in the
    // ledger — a #release= focus since 24 Sep 2026, not the bare ledger.
    expect(docs.map((d) => d.path).sort()).toEqual([
      "/certifications#release=No%20Sign%20of%20Weakness",
      "/music/albums/no-sign-of-weakness",
    ]);
    const album = docs.find((d) => d.path.startsWith("/music/albums/"))!;
    const track = docs.find((d) => d.path.startsWith("/certifications#"))!;
    expect(album.description).not.toMatch(/certification/);
    expect(track.description).toMatch(/^The title track — 1 certification/);
  });

  it("the dated log carries the song's event as a single, not an album", () => {
    const ev = certHistory.filter((e) => e.title === NSOW);
    expect(ev).toEqual([{ title: NSOW, country: "NG", level: "Silver", year: 2026 }]);
  });
});

describe("the dated log's corrections of 23 Sep 2026", () => {
  it("logs Location's 2023 UK award as BPI's 4× Platinum, not a 4× Gold", () => {
    const ev = certHistory.filter((e) => e.title === "Location" && e.country === "UK" && e.year === 2023);
    // `date` since 26 Sep 2026: the same BPI ladder dates the step 05 May 2023.
    expect(ev).toEqual([{ title: "Location", credit: "Dave ft. Burna Boy", country: "UK", level: "Platinum", x: 4, year: 2023, date: "2023-05-05" }]);
  });
});
