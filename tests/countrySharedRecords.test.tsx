import { renderToStaticMarkup } from "react-dom/server";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), prefetch: vi.fn(), replace: vi.fn(), back: vi.fn() }),
  usePathname: () => "/compare",
  notFound: () => {
    throw new Error("notFound()");
  },
}));
vi.mock("next/link", () => ({
  default: ({ href, children, ...rest }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

import ComparePage from "../app/compare/page";
import { comparableArtists, priceArtist, unitsForCert } from "../app/lib/certUnits";
import { readFileSync } from "node:fs";
import {
  baseTitle,
  countryBoards,
  countryCopy,
  priceCountry,
  recordsOf,
  recordTitle,
  type CountryArtistLine,
  type CountryRecord,
} from "../app/lib/certCountry";
import { SHARED_RECORDS } from "../app/data/sharedRecords";

/**
 * A country board counts a RECORD once, however many of its artists are
 * credited on it (Paul, 4 Oct 2026: "South Africa's /compare board counts a
 * plaque shared by two artists twice. fix that if it is a bug").
 *
 * It was a bug: /compare/in/south-africa printed "The board's plaques here ·
 * at least 2,910,000 certified units · 6 of 20 artists certified · 39 of 39
 * plaques counted" — the sum of the six artist lines, which carry Essence
 * (Wizkid, Tems), Ginger (Wizkid, Burna Boy) and No.1 (Tyla, Tems) on both of
 * their holders' lines. Those are three plaques, not six. The lines stay as
 * they are — each is that artist's own standing, and matches /compare.
 */

async function html(sp: Record<string, string>): Promise<string> {
  const tree = await ComparePage({ searchParams: Promise.resolve(sp) });
  return renderToStaticMarkup(tree);
}
const text = (h: string) =>
  h.replace(/<[^>]+>/g, " ").replace(/&#x27;/g, "'").replace(/&amp;/g, "&").replace(/\s+/g, " ");

const lineSum = (b: ReturnType<typeof priceCountry>) =>
  b.programs.reduce((n, p) => n + p.lines.reduce((m, l) => m + l.units, 0), 0);
const sharedTitles = (b: ReturnType<typeof priceCountry>) =>
  b.programs
    .flatMap((p) => p.records)
    .filter((r) => r.holders.length > 1)
    .map((r) => `${r.plaque.title} (${r.holders.map((h) => h.artist.slug).join(", ")})`)
    .sort();

describe("South Africa counts each plaque once", () => {
  const za = priceCountry("ZA");

  it("the three shared records are one plaque each", () => {
    expect(sharedTitles(za)).toEqual([
      "Essence (wizkid, tems)",
      "Ginger (wizkid, burna-boy)",
      "No.1 (tyla, tems)",
    ]);
    expect(za.shared).toBe(3);
  });

  it("the country's figure is the records, the lines are untouched", () => {
    // 11 Nov 2026: + two RiSA Gold singles of 2026-10-06, read by Paul by hand
    // on risa.org.za — Rema's "Baby (Is It A Crime)" and Ayra Starr's "Last
    // Heartbreak Song" — each a record no other artist holds, priced at RiSA's
    // own Gold-single level, so lines and units move alike. Before them the
    // board read 2,910,000 on 39 lines, 2,690,000 on 36 records, 6 artists.
    // 21 Nov 2026: − Burna Boy's "Last Last" Platinum, taken off on the owner's
    // word until he finds a source — a record no other artist holds, priced at
    // RiSA's Platinum-single level, so lines and units move alike, one plaque
    // fewer. It had read 2,950,000 on 41 lines, 2,730,000 on 38 records.
    const risaGoldSingle = unitsForCert({ c: "ZA", level: "Gold" }, "single").units!;
    const risaPlatinumSingle = unitsForCert({ c: "ZA", level: "Platinum" }, "single").units!;
    const added = 2 * risaGoldSingle - risaPlatinumSingle;
    // 16 Dec 2026: Sony Music Africa's post of 8 Dec 2026 — Tyla's "Chanel" from
    // Gold to 2× Platinum, "Is It" Platinum, and "She Did It Again", "That Girl"
    // and "Is It Love" Gold — none of them another artist's record, so lines and
    // units move alike, four plaques more. It had read 2,910,000 on 40 lines,
    // 2,690,000 on 37 records.
    const tylaDec8 = (2 * risaPlatinumSingle - risaGoldSingle) + risaPlatinumSingle + 3 * risaGoldSingle;
    expect(tylaDec8).toBe(160_000);
    // 23 Dec 2026: Burna Boy's "Dai Dai" South Africa 2× Platinum, Sony Music's own plaque
    // (owner's ruling), a record no other artist holds: one plaque and two Platinum
    // steps more on lines and units alike. It had read 3,070,000 on 44 lines, 2,850,000
    // on 41 records.
    const daiDai = 2 * risaPlatinumSingle;
    // The shipped figures, as the live page printed them on 3 Oct 2026: the
    // NEGATIVE CONTROL. They are still exactly the lines' sum…
    expect(lineSum(za)).toBe(2_910_000 + added + tylaDec8 + daiDai);
    expect(za.lines.reduce((n, l) => n + l.plaques, 0)).toBe(39 + 2 - 1 + 4 + 1);
    // …and no longer the country's: Essence 3× (120,000) + Ginger 2× (80,000)
    // + No.1 Gold (20,000) were counted twice.
    expect(za.units).toBe(2_910_000 + added + tylaDec8 + daiDai - 120_000 - 80_000 - 20_000);
    expect(za.units).toBe(2_690_000 + added + tylaDec8 + daiDai);
    expect(za.units).toBe(2_930_000);
    expect(za.units).not.toBe(2_850_000);
    expect(za.units).not.toBe(2_730_000);
    expect(za.units).not.toBe(2_690_000);
    expect(za.plaques).toBe(36 + 2 - 1 + 4 + 1);
    expect(za.counted).toBe(36 + 2 - 1 + 4 + 1);
    expect(za.artists).toBe(6 + 2);
    // Every artist's own line, as shipped, and the two the RiSA read added;
    // Burna Boy's less "Last Last" and with "Dai Dai" (it had read 980,000 on 5 plaques).
    expect(Object.fromEntries(za.lines.map((l) => [l.artist.slug, [l.units, l.plaques]]))).toEqual({
      "burna-boy": [980_000 - risaPlatinumSingle + daiDai, 5 - 1 + 1],
      wizkid: [620_000, 13],
      tyla: [550_000 + tylaDec8, 10 + 4],
      davido: [540_000, 7],
      tems: [180_000, 3],
      "omah-lay": [40_000, 1],
      rema: [risaGoldSingle, 1],
      "ayra-starr": [risaGoldSingle, 1],
    });
  });

  it("the page, its description and its share card print the records' figure", async () => {
    const t = text(await html({ mode: "country", country: "south-africa" }));
    expect(t).toContain("2,930,000");
    expect(t).not.toContain("2,850,000");
    // 8 of 29 since 31 Dec 2026: four artists joined, none with a plaque here.
    expect(t).toContain("8 of 29 artists certified · 42 of 42 certs counted 3 records shared by two or more artists, counted once");
    // Its own line, never a "·"-led run-on (it wrapped that way at 1440).
    expect(t).not.toContain("· 3 records shared");
    expect(t).toContain("Shared records");
    // The strings the page shipped: gone.
    expect(t).not.toContain("39 of 39 plaques counted");
    expect(t).not.toContain("2,910,000");
    // The lines' sum from 11 to 21 Nov 2026, and the records' figure then: the
    // board before "Last Last" came off. (2,690,000, the records' figure before
    // 11 Nov, was the figure again from 21 Nov to 16 Dec 2026, before Tyla's
    // five; 2,910,000 above was the lines' sum then, 3,070,000 it was until 23 Dec
    // 2026, and 3,150,000 is it now. None of them is ever printed.)
    expect(t).not.toContain("2,950,000");
    expect(t).not.toContain("2,730,000");
    expect(t).not.toContain("38 of 38 certs counted");
    expect(t).not.toContain("2,690,000");
    expect(t).not.toContain("3,070,000");
    expect(t).not.toContain("3,150,000");
    expect(t).not.toContain("41 of 41 certs counted");
    expect(t).not.toContain("37 of 37 certs counted");
    // Each holder's line still prints its own figure.
    for (const l of za.lines) expect(t, l.artist.name).toContain(l.units.toLocaleString("en-US"));
    const copy = countryCopy(za);
    expect(copy.description).toContain("8 of the Board's 29 Afrobeats artists hold 42 certifications in South Africa, at least 2,930,000 certified units.");
    expect(copy.sub).toBe("8 artists · 42 plaques · at least 2,930,000 units");
  });

  it("the market index prints the same figure", async () => {
    const t = text(await html({ mode: "country" }));
    // The row's Leads cell (J2-10, 8 Oct 2026) sits between the coverage
    // line and the market's figure; the figure is still the row's own.
    expect(t).toMatch(/South Africa ZA 8 artists · 42 certifications · RiSA (?:Leads: [^→]*? )?2,930,000 →/);
    expect(t).not.toMatch(/South Africa ZA 8 artists · 41 certifications/);
    expect(t).not.toMatch(/South Africa ZA 8 artists · 37 certifications/);
    expect(t).not.toMatch(/South Africa ZA 8 artists · 38 certifications/);
    expect(t).not.toMatch(/South Africa ZA 6 artists · 36 certifications/);
    expect(t).not.toMatch(/South Africa ZA 6 artists · 39 plaques/);
  });

  it("the biggest-plaques list prints a shared record once, both holders named", async () => {
    const t = text(await html({ mode: "country", country: "south-africa" }));
    const section = t.slice(t.indexOf("Biggest certifications in South Africa"));
    expect(section.match(/Essence/g)?.length).toBe(1);
    // "Wizkid · Tems (featured)" until 7 Oct 2026: by Rule C "Essence" is a
    // lead for both — its singles are in both discographies.
    expect(section).toContain("Essence Wizkid · Tems ");
    expect(section).not.toContain("Tems (featured)");
  });
});

describe("every board: one record, counted once — and only one", () => {
  it("artist totals and every pair are unchanged: the lines still agree with priceArtist", () => {
    // The fix touches only the COUNTRY figures. For every artist, in all four
    // views, the per-country lines sum to the same total priceArtist prints.
    for (const includeNigeria of [true, false])
      for (const includeFeatures of [true, false]) {
        const boards = countryBoards({ includeNigeria: true, includeFeatures });
        for (const a of comparableArtists) {
          const p = priceArtist(a, { includeNigeria, includeFeatures });
          const fromBoards = boards
            .filter((b) => includeNigeria || b.code !== "NG")
            .flatMap((b) => b.programs.flatMap((pr) => pr.lines))
            .filter((l) => l.artist.slug === a.slug)
            .reduce((n, l) => n + l.units, 0);
          expect(fromBoards, `${a.slug} ng=${includeNigeria} feat=${includeFeatures}`).toBe(p.total);
        }
      }
  });

  it("a shared record is one answer: its holders agree on the tier", () => {
    const split: string[] = [];
    for (const b of countryBoards())
      for (const p of b.programs)
        for (const r of p.records) {
          if (r.holders.length < 2) continue;
          const tiers = new Set(
            r.holders.map((h) => {
              const line = p.lines.find((l) => l.artist.slug === h.artist.slug)!;
              // By record title, or — for a record joined on its base title,
              // "Sungba (Remix)" on Burna Boy's line, "Sungba" on Asake's — by that.
              const own =
                line.plaqueList.find((x) => x.format === r.plaque.format && recordTitle(x.title) === recordTitle(r.plaque.title)) ??
                line.plaqueList.find((x) => x.format === r.plaque.format && baseTitle(x.title) === baseTitle(r.plaque.title))!;
              return `${own.level} ${own.x}`;
            }),
          );
          if (tiers.size > 1) split.push(`${b.code} ${r.plaque.title}: ${[...tiers].join(" / ")}`);
        }
    expect(split).toEqual([]);
  });

  // Same record title, different records. The title alone cannot tell these
  // apart, which is why the match needs the ARTISTS too; each is pinned with
  // what separates it. A new collision lands in the failure below and must be
  // decided — merged on evidence (app/data/sharedRecords.ts) or added here.
  const TWO_RECORDS: Record<string, string> = {
    // Cheque ft. Olamide, and Seyi Vibez's own (docs/sweeps/seyi-vibez-certifications-v1.md).
    "NG loml": "Loml[olamide] | Loml[seyi-vibez]",
    // Burna Boy's (Black Panther) and BNXN's own; Platinum against 4× Platinum.
    "NG alone": "Alone[bnxn] | Alone[burna-boy]",
    // Ruger's own, Bella Shmurda & Seyi Vibez, and Rema's (tests/afrobeats.test.ts).
    "NG bounce": "Bounce[rema] | Bounce[ruger] | Bounce[seyi-vibez]",
    // Seyi Vibez's (Thy Kingdom Come) against Olamide & CKay's co-lead single.
    "NG trumpet": "Trumpet (Olamide & CKay)[olamide+ckay] | Trumpet[seyi-vibez]",
    // Davido's AWAY (Timeless, 2023) against Ayra Starr's (2021 EP).
    "NG away": "Away[ayra-starr] | Away[davido]",
    // Asake's "Reason (ft. Russ)" against Omah Lay's; Platinum against 5×.
    "NG reason": "Reason[asake] | Reason[omah-lay]",
    // BNXN's (NG chart 2) against Wizkid's own (tests/afrobeats.test.ts).
    "NG pray": "Pray[bnxn] | Pray[wizkid]",
    // Wizkid's against Fireboy DML's: two sleeves. TCSN tells them apart by
    // filing his as "Everyday (Fireboy Dml)" — its own disambiguator, which
    // stays in the register and off his page (debug pass, 5 Oct 2026).
    "NG everyday": "Everyday[fireboy-dml] | Everyday[wizkid]",
    // TCSN files them as "Outside (Buju)" and "Outside (Fireboy Dml)"; two
    // sleeves, two records, each titled plainly on its own board.
    "NG outside": "Outside[bnxn] | Outside[fireboy-dml]",
    // Wizkid ft. Drake (Silver) against Omah Lay's (Gold): two sleeves, two tiers.
    "NG come closer": "Come Closer[omah-lay] | Come Closer[wizkid]",
    // Wizkid ft. BNXN is one record on both their lines; Asake's "Mood" wears
    // its own sleeve and no credit links it to either — two until one does.
    // Wizkid's lead first: Rule C files it his (Made in Lagos), BNXN's feature.
    "NG mood": "Mood[asake] | Mood[wizkid+bnxn]",
    // No credit, sleeve or register line links Olamide's to BNXN's — two until one does.
    "NG modupe": "Modupe[bnxn] | Modupe[olamide]",
    // CKay's two remixes of one song: AFP certified each as its own product (DJ Yo! &
    // AX'EL Platinum, April 2026 card; ElGrande Toto Gold, weekly of 22.10.2021), so two
    // records, each its own row (Paul, 18 Dec 2026). No other artist holds either.
    "PT love nwantiti (remix)": "love nwantiti (Remix) (ft. DJ Yo! & AX'EL)[ckay] | love nwantiti (Remix) (ft. ElGrande Toto)[ckay]",
  };

  it("every same-title collision on every board is decided", () => {
    const seen: Record<string, string> = {};
    for (const b of countryBoards())
      for (const p of b.programs) {
        const byTitle = new Map<string, typeof p.records>();
        for (const r of p.records) {
          const k = recordTitle(r.plaque.title);
          byTitle.set(k, [...(byTitle.get(k) ?? []), r]);
        }
        for (const [k, rs] of byTitle) {
          if (rs.length < 2) continue;
          seen[`${b.code} ${k}`] = rs
            .map((r) => `${r.plaque.title}[${r.holders.map((h) => h.artist.slug).join("+")}]`)
            .sort()
            .join(" | ");
        }
      }
    expect(seen).toEqual(TWO_RECORDS);
  });

  it("Loml stays two Nigerian plaques: same title, same tier, two records", () => {
    // The trap the title-only key fell into: both are TCSN Silver, both titled
    // "Loml". The old biggest-plaques list keyed on the title and would have
    // printed them as one record held by both.
    const ng = priceCountry("NG");
    const loml = ng.programs[0].records.filter((r) => r.plaque.title === "Loml");
    expect(loml.map((r) => r.holders.map((h) => h.artist.slug))).toEqual(
      expect.arrayContaining([["olamide"], ["seyi-vibez"]]),
    );
    expect(loml.length).toBe(2);
  });

  it("every listed shared record names two board artists who both hold it", () => {
    for (const r of SHARED_RECORDS) {
      expect(r.artists.length, r.title).toBeGreaterThanOrEqual(2);
      for (const slug of r.artists) {
        const a = comparableArtists.find((x) => x.slug === slug);
        expect(a, `${r.title}: ${slug}`).toBeDefined();
        expect(
          a!.releases.some((x) => recordTitle(x.title) === recordTitle(r.title)),
          `${r.title} on ${slug}'s board`,
        ).toBe(true);
      }
      // The credit names every artist it is listed for.
      for (const slug of r.artists) {
        const name = comparableArtists.find((x) => x.slug === slug)!.name.toLowerCase();
        expect(r.credit.toLowerCase(), `${r.title}: ${slug}`).toContain(name);
      }
    }
  });

  it("the boards' figures are their records' — the per-country changes, pinned", () => {
    // Every board this fixes, features on (the default view): the old figure
    // was the lines' sum, the new one counts each shared record once.
    const changed = Object.fromEntries(
      countryBoards()
        .filter((b) => b.shared > 0)
        .map((b) => [b.code, { lines: lineSum(b), units: b.units, shared: b.shared, plaques: b.plaques }]),
    );
    // NG and UK moved again on 5 Oct 2026 (C-01/D-01): "Sungba" (Asake) and
    // "Sungba (Remix)" (Burna Boy's line) are one record in both, "Isaka" and
    // "Isaka (6AM)" one in Nigeria — NG had read 71,050,000 / 68 / 675 and the
    // UK 41,620,000 / 7 / 94, the figures the live boards printed on 4 Oct.
    // NG moved again the same day (debug pass, compareIn-01): Tyla's "Dynamite
    // — Tyla & Wizkid" and Wizkid's "Dynamite (Tyla & Wizkid)" are one record,
    // titled one way since — it had read 70,550,000 / 70 / 673. FR moved by
    // rounding only (compareIn-03): its stream-priced plaques are summed
    // exactly and floored once — it had read 11,283,327 / 11,183,327.
    // US +780,000 on 7 Oct 2026: "Dai Dai"'s RIAA Latin plaque 6× → 19×
    // Platino (RIAA's database, award 454813), 360,000 → 1,140,000 units; it
    // had read 73,940,000 / 67,440,000. US +2,000,000 on 21 Oct 2026: "One
    // Dance" (Wizkid) and "Wait For U" (Tems) Diamond -> 11× Platinum as RIAA
    // prints them (Paul's ruling), 10,000,000 -> 11 × 1,000,000 each, neither
    // a shared record; it had read 74,720,000 / 68,220,000. US +4,000,000 on
    // 23 Oct 2026: "One Dance" (Wizkid) 11× → 15× Platinum, RIAA's row
    // default_455530 (certified that day), by RIAA's rule N × 1,000,000 —
    // not a shared record, so lines and units move alike; it had read
    // 76,720,000 / 70,220,000. FR +100,000 on 4 Nov 2026: Ayra Starr's
    // "Commas" Or (SNEP, constat 30/10/2026), one more record and one Gold
    // single at SNEP's level, not a shared record, so lines and units move
    // alike; it had read 11,283,329 / 11,183,333 / 59. US +1,000,000 on 11 Nov
    // 2026: Ayra Starr's "Rush" Platinum (RIAA's row default_455979, certified
    // 5 Nov 2026), one more record no other artist holds, so lines and units
    // move alike; it had read 46 plaques. ZA +40,000 the same day: two RiSA
    // Gold singles of 2026-10-06, read by Paul by hand — Rema's "Baby (Is It A
    // Crime)" and Ayra Starr's "Last Heartbreak Song" — each a record no other
    // artist holds, so lines and units move alike; it had read 36 plaques.
    // UK +200,000 on 13 Nov 2026: Burna Boy's "Sekkle Down" Silver (the BPI
    // register's card, read by Paul by hand), one more record no other artist
    // holds, so lines and units move alike; it had read 43,620,000 /
    // 41,420,000 / 93 plaques.
    // NG on 14 Nov 2026: TurnTable's own articles, counted as TCSN's
    // announcement (Paul's ruling) — six new records, none shared ("Back
    // Outside" Platinum, "B4 B4" Silver and "treat u right" Gold, singles; the
    // EP "The Game Needs Us" Silver and Asake's two albums at 9× Platinum,
    // album levels), and three upgrades: "Raindance" Gold → 2× and "Fem" Gold →
    // Platinum, each one artist's, and "With You" 4× → 5×, Davido's and Omah
    // Lay's — one record, so its step counts once in the units and twice in
    // the lines. It had read 81,850,000 / 70,500,000 / 672 plaques.
    // NZ +15,000 on 18 Nov 2026: Burna Boy's "Dai Dai" Gold (RMNZ's register,
    // 2026-10-22), one more record no other artist holds, so lines and units
    // move alike; it had read 2,137,500 / 2,017,500 / 55 plaques. NZ +30,000
    // the same day: Rema's "Calm Down" 4× → 5× Platinum (RMNZ's row "Plat x5",
    // 2026-10-29, applied on Paul's go of 18 Nov), an upgrade of a record no
    // other board artist holds, so lines and units move alike by one RMNZ
    // Platinum single and the plaque count holds.
    // CA on 20 Nov 2026, Music Canada's register (November 20, 2026): Wizkid's
    // "Fever" Gold, a new record no other artist holds (lines and units alike,
    // one more plaque); "Ginger" Gold → Platinum, Wizkid's and Burna Boy's one
    // record, so its step counts once in the units and twice in the lines; and
    // "Call Me Every Day" Gold → Platinum, Wizkid's alone. It had read
    // 6,920,000 / 6,560,000 / 65 plaques.
    // PT joins on 21 Nov 2026 with its first shared record: "Essence" Gold
    // (AFP/Audiogest's emailed answer to a fan, certified 25 Jul 2025, counted on
    // Paul's ruling) is Wizkid's and Tems's one record, so it counts once in the
    // units and twice in the lines. Burna Boy's "Last Last" Platinum (Audiogest's
    // card of October's Platinum awards) and Ayra Starr's "Rush" Platinum
    // (Audiogest's emailed answer, 11 Aug 2025) are records no other artist
    // holds. It had read 1,205,000 / 1,205,000 / 27 plaques, none shared.
    // ZA −40,000 on 21 Nov 2026: Burna Boy's "Last Last" Platinum taken off on
    // the owner's word until he finds a source, a record no other artist held,
    // so lines and units move alike and one plaque goes.
    // CA on 23 Nov 2026, Music Canada's register (November 23, 2026): Wizkid's
    // "Joro" and "Brown Skin Girl" Gold → Platinum, each a record no other
    // artist holds, so lines and units move alike by two Platinum steps and the
    // plaque count holds. PT +3 records the same day, none shared: Burna Boy's
    // "On the Low" Gold and "For My Hand" Platinum and Rema's "Soundgasm" Gold
    // (Audiogest's emailed replies to fans, counted on Paul's ruling). It had
    // read 1,279,000 / 1,267,000 / 30 plaques.
    // NZ +15,000 on 9 Dec 2026: Burna Boy's "Bank On It" Gold (RMNZ's register,
    // 2026-12-03), a record no other artist holds, so lines and units move alike
    // and one plaque joins. It had read 2,182,500 / 2,062,500 / 56 plaques.
    // FR on 9 Dec 2026: Ayra Starr's "No Love" Or -> Diamant (SNEP's own X post
    // of 23 Sep 2024, counted on Paul's ruling), a record no other artist holds,
    // plaques unchanged. SNEP's Diamond single is 50,000,000 ÷ 150 = 333,333⅓
    // units, so the step from Gold is 233,333⅓: the units, floored once over the
    // board, move 233,333; the lines, each artist's line floored, move one more —
    // her line now holds three Diamonds, a whole 1,000,000, so the ⅔ her two had
    // lost to the floor comes back (966,666 -> 1,200,000). It had read
    // 11,383,329 / 11,283,333 / 60 plaques.
    // UK +200,000 on 13 Dec 2026: Fireboy DML's "Playboy" Silver (the BPI's own
    // card, 27.11.2026, read by Paul by hand), a record no other artist holds, so
    // lines and units move alike and one plaque joins. It had read 43,820,000 /
    // 41,620,000 / 94 plaques.
    // DK joins on 16 Dec 2026 with its first shared record: "Essence" Gold (IFPI
    // Danmark, 08.12.2026) is Wizkid's and Tems's one record, so it counts once
    // in the units and twice in the lines. It had read 1,885,000 / 1,885,000 /
    // 21 plaques, none shared.
    const tcsn = (level: "Silver" | "Gold" | "Platinum", format: "single" | "album", x?: number) =>
      unitsForCert({ c: "NG", level, ...(x ? { x } : {}) }, format).units!;
    const ngNew =
      tcsn("Platinum", "single") + tcsn("Silver", "single") + tcsn("Gold", "single") + tcsn("Silver", "album") + 2 * tcsn("Platinum", "album", 9);
    const ngUp =
      tcsn("Platinum", "single", 2) - tcsn("Gold", "single") + (tcsn("Platinum", "single") - tcsn("Gold", "single"));
    const withYouStep = tcsn("Platinum", "single", 5) - tcsn("Platinum", "single", 4);
    const bpiSilverSingle = unitsForCert({ c: "UK", level: "Silver" }, "single").units!;
    const riaaPlatinum = 1_000_000;
    const snepGoldSingle = unitsForCert({ c: "FR", level: "Gold" }, "single").units;
    const snepDiamondSingle = unitsForCert({ c: "FR", level: "Diamond" }, "single").units!;
    // The ⅓ the FR lines' extra unit comes from.
    expect(unitsForCert({ c: "FR", level: "Diamond" }, "single").exact).toEqual({ num: 50_000_000, den: 150 });
    const risaGoldSingle = unitsForCert({ c: "ZA", level: "Gold" }, "single").units!;
    const risaPlatinumSingle = unitsForCert({ c: "ZA", level: "Platinum" }, "single").units!;
    // Tyla's five of 16 Dec 2026 ("Chanel" Gold -> 2× Platinum, "Is It" Platinum,
    // three Golds): four plaques more, none shared.
    const tylaDec8 = 3 * risaPlatinumSingle + 2 * risaGoldSingle;
    // "Dai Dai" South Africa 2× Platinum, 23 Dec 2026: one plaque, none shared.
    const daiDaiZa = 2 * risaPlatinumSingle;
    const rmnzGoldSingle = unitsForCert({ c: "NZ", level: "Gold" }, "single").units!;
    // "Play Play" (J Hus ft. Burna Boy) New Zealand Gold, 2 Jan 2027 (RMNZ,
    // 2026-12-17): one plaque, a record no other artist holds.
    const playPlayNz = rmnzGoldSingle;
    const mcGoldSingle = unitsForCert({ c: "CA", level: "Gold" }, "single").units!;
    const mcPlatinumStep = unitsForCert({ c: "CA", level: "Platinum" }, "single").units! - mcGoldSingle;
    const ifpiDkGoldSingle = unitsForCert({ c: "DK", level: "Gold" }, "single").units!;
    const afpGoldSingle = unitsForCert({ c: "PT", level: "Gold" }, "single").units!;
    const afpPlatinumSingle = unitsForCert({ c: "PT", level: "Platinum" }, "single").units!;
    const calmDownNzStep =
      unitsForCert({ c: "NZ", level: "Platinum", x: 5 }, "single").units! - unitsForCert({ c: "NZ", level: "Platinum", x: 4 }, "single").units!;
    // One step is one Platinum single at RMNZ's level (N× is priced N × Platinum).
    expect(calmDownNzStep).toBe(unitsForCert({ c: "NZ", level: "Platinum" }, "single").units);
    // 18 Dec 2026: Davido's "Nakupenda" Gold -> 2× Platinum in Nigeria, from
    // TurnTable's own news article of 23 Nov 2026: one board, no new plaque.
    const nakupendaStep = unitsForCert({ c: "NG", level: "Platinum", x: 2 }, "single").units! - unitsForCert({ c: "NG", level: "Gold" }, "single").units!;
    // 23 Dec 2026: the board grows to twenty-five artists, and six Nigerian plaques
    // join five others. A record that already stood on another board, or that two of
    // the new rows share, adds to the lines and not to the units.
    //   Nigeria, singles: ODUMODUBLVCK's 33 Platinum steps, 9 Gold and 17 Silver,
    //   Adekunle Gold's 7, 4 and 8, Amaarae's 2 Gold, BNXN's "Bling" Gold; albums:
    //   ODUMODUBLVCK's 3 Platinum steps, one each for Kizz Daniel, Seyi Vibez and
    //   Victony, and "RnB" Silver on BNXN's line and on Ruger's.
    //   Counted once: Funds, Pity This Boy and Wotowoto Seasoning (3x each), High (2x),
    //   Al-Jannah, Big Time and Pami; Easy With Me, Firegun, Grooving, Normally, On God,
    //   War Machine, Pano Tona, Kubolor and Bling; 100 Million, Olufunmi Reimagined and
    //   Wrong Person; RnB.
    const [ngP, ngG, ngS, ngAP, ngAS] = [tcsn("Platinum", "single"), tcsn("Gold", "single"), tcsn("Silver", "single"), tcsn("Platinum", "album"), tcsn("Silver", "album")];
    const ng25 = { lines: 40 * ngP + 16 * ngG + 25 * ngS + 6 * ngAP + 2 * ngAS, twice: 14 * ngP + 9 * ngG + 3 * ngS + ngAS };
    const single = (c: string, level: "Gold" | "Platinum", more: { x?: number; body?: string } = {}) => unitsForCert({ c, level, ...more }, "single").units!;
    // "SAD GIRLZ LUV MONEY" is MOLIY's and Amaarae's one record in six countries.
    const sadGirlz = { US: single("US", "Platinum"), CA: single("CA", "Platinum"), NZ: single("NZ", "Platinum"), UK: single("UK", "Gold"), FR: single("FR", "Gold"), PL: single("PL", "Gold") };
    // MOLIY's "Shake It To The Max" and Mr Eazi's plaques, on no other line. In the UK:
    // "Bad Vibe" 2x Platinum, "Decline" and "Shake It To The Max (FLY)" Platinum, and
    // "Skin Tight", "Leg Over" and "Dance for Me" Silver.
    const alone = {
      US: single("US", "Gold") + single("US", "Platinum", { x: 5, body: "RIAA Latin" }) + single("US", "Platinum", { body: "RIAA Latin" }),
      NZ: single("NZ", "Platinum") + single("NZ", "Gold"),
      FR: single("FR", "Platinum"),
      DK: single("DK", "Gold"),
      UK: single("UK", "Platinum", { x: 2 }) + 2 * single("UK", "Platinum") + 3 * bpiSilverSingle,
    };
    // 31 Dec 2026: four artists join (Fuse ODG, Libianca, Fally Ipupa, Master KG).
    // Master KG's "Jerusalema" is Burna Boy's "Jerusalema (Remix)", the same plaque
    // at the same level, in France, Italy, Belgium, Germany, Portugal and Austria:
    // Austria, Belgium, Germany and Italy join here with their first shared record,
    // France and Portugal gain one, and each counts once in the units and twice in
    // the lines. Libianca's "People" Gold in Nigeria is Ayra Starr's and Omah Lay's
    // one TurnTable plaque, shared already: the lines move and nothing else. Every
    // other plaque of the four is a record no other artist holds, so lines and units
    // move alike.
    const plat = (c: string, x = 1) => single(c, "Platinum", x > 1 ? { x } : {});
    const four = {
      // Libianca's "People" Platinum.
      CA: plat("CA"),
      // Libianca's "People" 2× Platinum.
      CH: plat("CH", 2),
      // Fuse ODG's "Light It Up (Remix)" 3× Platinum; Libianca's "People" and Master KG's "Jerusalema" Platinum.
      DK: plat("DK", 3) + 2 * plat("DK"),
      // Libianca's "People" 4× Platinum and Master KG's "Jerusalema" Platinum.
      NZ: plat("NZ", 4) + plat("NZ"),
      // Libianca's "People" Platinum and Master KG's "Jerusalema" Diamond.
      PL: plat("PL") + unitsForCert({ c: "PL", level: "Diamond" }, "single").units!,
      // Fuse ODG's "Antenna", "Million Pound Girl (Badder Than Bad)" and "Dangerous Love"
      // Platinum, "Azonto", "Feels Like Home" and "T.I.N.A." Silver and "T.I.N.A. (album)"
      // Gold; Libianca's "People" 2× Platinum; Master KG's "Jerusalema" Platinum.
      UK: 3 * plat("UK") + 3 * bpiSilverSingle + unitsForCert({ c: "UK", level: "Gold" }, "album").units! + plat("UK", 2) + plat("UK"),
      // Fuse ODG's "Light It Up (Remix)" 2× Platinum, Libianca's "People" Platinum and
      // Master KG's "Jerusalema" Gold.
      US: 2 * riaaPlatinum + riaaPlatinum + single("US", "Gold"),
    };
    // France: Fally Ipupa's nine ("À Kinshasa" Diamant, "Bad Boy" and "Trouvez-la
    // moi" Platine, four Or singles and two Or albums), Libianca's "People" Diamant,
    // Master KG's "Jerusalema (album)" Or, and his "Jerusalema" Diamant, the plaque
    // Burna Boy's line holds. Each of the three new lines holds one Diamond and loses
    // its third to its own floor. The units, floored once over the board, gain one
    // more: the two new Diamonds' thirds and the two thirds the board's figure had
    // already lost make a whole unit.
    const snepPlatinumSingle = unitsForCert({ c: "FR", level: "Platinum" }, "single").units!;
    const snepGoldAlbum = unitsForCert({ c: "FR", level: "Gold" }, "album").units!;
    const frFour = 2 * snepPlatinumSingle + 4 * snepGoldSingle! + 3 * snepGoldAlbum;
    expect(changed).toEqual({
      NG: { lines: 81_850_000 + ngNew + ngUp + 2 * withYouStep + nakupendaStep + ng25.lines + tcsn("Gold", "single"), units: 70_500_000 + ngNew + ngUp + withYouStep + nakupendaStep + ng25.lines - ng25.twice, shared: 71 + 19, plaques: 672 + 6 + 47 },
      US: { lines: 76_720_000 + (15 - 11 + 1) * riaaPlatinum + 2 * sadGirlz.US + alone.US + four.US, units: 70_220_000 + (15 - 11 + 1) * riaaPlatinum + sadGirlz.US + alone.US + four.US, shared: 4 + 1, plaques: 46 + 1 + 4 + 3 },
      UK: { lines: 43_620_000 + 2 * bpiSilverSingle + 2 * sadGirlz.UK + alone.UK + four.UK, units: 41_420_000 + 2 * bpiSilverSingle + sadGirlz.UK + alone.UK + four.UK, shared: 8 + 1, plaques: 93 + 2 + 7 + 9 },
      FR: { lines: 11_283_329 + snepGoldSingle + (snepDiamondSingle - snepGoldSingle!) + 1 + 2 * sadGirlz.FR + alone.FR + frFour + 3 * snepDiamondSingle, units: 11_183_333 + snepGoldSingle + (snepDiamondSingle - snepGoldSingle!) + sadGirlz.FR + alone.FR + frFour + 2 * snepDiamondSingle + 1, shared: 1 + 1 + 1, plaques: 59 + 1 + 2 + 11 },
      CA: { lines: 6_920_000 + mcGoldSingle + 3 * mcPlatinumStep + 2 * mcPlatinumStep + 2 * sadGirlz.CA + four.CA, units: 6_560_000 + mcGoldSingle + 2 * mcPlatinumStep + 2 * mcPlatinumStep + sadGirlz.CA + four.CA, shared: 4 + 1, plaques: 65 + 1 + 1 + 1 },
      ZA: { lines: 2_910_000 + 2 * risaGoldSingle - risaPlatinumSingle + tylaDec8 + daiDaiZa, units: 2_690_000 + 2 * risaGoldSingle - risaPlatinumSingle + tylaDec8 + daiDaiZa, shared: 3, plaques: 36 + 2 - 1 + 4 + 1 },
      NZ: { lines: 2_137_500 + rmnzGoldSingle + calmDownNzStep + rmnzGoldSingle + 2 * sadGirlz.NZ + alone.NZ + four.NZ + playPlayNz, units: 2_017_500 + rmnzGoldSingle + calmDownNzStep + rmnzGoldSingle + sadGirlz.NZ + alone.NZ + four.NZ + playPlayNz, shared: 3 + 1, plaques: 55 + 1 + 1 + 3 + 2 + 1 },
      CH: { lines: 755_000 + four.CH, units: 710_000 + four.CH, shared: 2, plaques: 25 + 1 },
      DK: { lines: 1_885_000 + 2 * ifpiDkGoldSingle + alone.DK + four.DK, units: 1_885_000 + ifpiDkGoldSingle + alone.DK + four.DK, shared: 1, plaques: 21 + 1 + 1 + 3 },
      // PT, 25 Nov 2026: "Gbona" Gold -> Platinum and "Location" Gold -> 2x Platinum
      // (Audiogest's full list): + 3 Platinum steps - 2 Golds on both, plaques unchanged.
      // PT, 31 Dec 2026: Libianca's "People" Platinum, a record no other artist holds, and
      // Master KG's "Jerusalema" 2× Platinum, Burna Boy's plaque: + 3 Platinums on the lines, 1 on the units.
      // PT, 18 Dec 2026: + one Platinum and one Gold, CKay's two "love nwantiti" remixes in Portugal, each certified by AFP as its own product, own rows on Paul's ruling of 18 Dec 2026: on both, none shared.
      PT: { lines: 1_205_000 + 2 * afpPlatinumSingle + 2 * afpGoldSingle + (2 * afpGoldSingle + afpPlatinumSingle) + (3 * afpPlatinumSingle - 2 * afpGoldSingle) + (afpPlatinumSingle + afpGoldSingle) + afpGoldSingle + 3 * afpPlatinumSingle, units: 1_205_000 + 2 * afpPlatinumSingle + afpGoldSingle + (2 * afpGoldSingle + afpPlatinumSingle) + (3 * afpPlatinumSingle - 2 * afpGoldSingle) + (afpPlatinumSingle + afpGoldSingle) + afpGoldSingle + afpPlatinumSingle, shared: 1 + 1, plaques: 27 + 3 + 3 + 2 + 1 + 1 }, // 29 Dec 2026: + Rema's "Charm" Gold (AFP's November 2026 card)
      // Poland joins with its first shared record: "SAD GIRLZ LUV MONEY" Gold (ZPAV, 5 July 2023), read on 23 Dec 2026.
      PL: { lines: 1_905_000 + 2 * sadGirlz.PL + four.PL, units: 1_905_000 + sadGirlz.PL + four.PL, shared: 1, plaques: 9 + 1 + 2 },
      // Each joins on 31 Dec 2026 with Master KG's "Jerusalema", Burna Boy's plaque
      // (above). Before, none had a shared record: Austria read 165,000 on 8 plaques,
      // Belgium 420,000 on 7, Germany 4,800,000 on 9 and Italy 3,400,000 on 9.
      // Fuse ODG's "Light It Up (Remix)" and Libianca's "People" are records no other
      // artist holds: Gold and Gold in Austria, 2× Platinum and Platinum in Belgium;
      // in Germany "People" Gold. In Italy the four hold only Master KG's.
      AT: { lines: 165_000 + 3 * single("AT", "Gold"), units: 165_000 + 2 * single("AT", "Gold"), shared: 1, plaques: 8 + 2 },
      BE: { lines: 420_000 + 5 * plat("BE"), units: 420_000 + 3 * plat("BE"), shared: 1, plaques: 7 + 2 },
      DE: { lines: 4_800_000 + single("DE", "Gold") + plat("DE"), units: 4_800_000 + single("DE", "Gold"), shared: 1, plaques: 9 + 1 },
      IT: { lines: 3_400_000 + plat("IT", 4), units: 3_400_000, shared: 1, plaques: 9 },
    });
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// A renamed or subtitled title cannot hide a shared record (debug pass 4 Oct
// 2026, C-01/D-01 and the guard gap beside them). The same-title test above
// buckets by record title, which keeps "(Remix)" and "(6AM)", so it was blind
// to two double counts: Asake's "Sungba" and Burna Boy's "Sungba (Remix)" —
// one BPI row ("ASAKE | SUNGBA"), one TCSN row ("Sungba | Asake ft. Burna
// Boy"), one sleeve — on the Nigerian and UK boards, and Tems's "Isaka" and
// Omah Lay's "Isaka (6AM)" (TCSN: "Isaka (6Am) | Ciza, Tems & Omah Lay"), one
// sleeve, in Nigeria.
// ─────────────────────────────────────────────────────────────────────────────

interface Holder {
  slug: string;
  name: string;
  title: string;
  cover?: string;
  credit?: string;
  format: string;
}

/** Every pair of two artists' plaques in one programme that the evidence says
 *  is ONE record — the same base title and format, AND the same sleeve or a
 *  credit naming the other — but that sit in two records. */
function unmergedPairs(code: string, lines: CountryArtistLine[], records: CountryRecord[]): string[] {
  const recordOf = new Map<string, number>();
  records.forEach((r, i) =>
    r.holders.forEach((h) => {
      const line = lines.find((l) => l.artist.slug === h.artist.slug)!;
      // One artist can hold two records under one base title (Seyi Vibez's two
      // "On God"s): then the record's own title or sleeve says which of them it is.
      const same = line.plaqueList.filter((x) => x.format === r.plaque.format && baseTitle(x.title) === baseTitle(r.plaque.title));
      const its = same.length > 1 ? same.filter((x) => x.title === r.plaque.title || (!!x.cover && x.cover === r.plaque.cover)) : same;
      for (const x of its) recordOf.set(`${h.artist.slug}|${x.title}|${x.format}`, i);
    }),
  );
  const items: Holder[] = lines.flatMap((l) =>
    l.plaqueList.map((x) => ({ slug: l.artist.slug, name: l.artist.name, title: x.title, cover: x.cover, credit: x.credit, format: x.format })),
  );
  const names = (credit: string | undefined, name: string) =>
    !!credit && ` ${credit.toLowerCase().replace(/[^a-z0-9]+/g, " ")} `.includes(` ${name.toLowerCase().replace(/[^a-z0-9]+/g, " ")} `);
  const out: string[] = [];
  for (let i = 0; i < items.length; i++)
    for (let j = i + 1; j < items.length; j++) {
      const [a, b] = [items[i], items[j]];
      if (a.slug === b.slug || a.format !== b.format || baseTitle(a.title) !== baseTitle(b.title)) continue;
      const evidence = (!!a.cover && a.cover === b.cover) || names(a.credit, b.name) || names(b.credit, a.name);
      if (!evidence) continue;
      const [ra, rb] = [recordOf.get(`${a.slug}|${a.title}|${a.format}`), recordOf.get(`${b.slug}|${b.title}|${b.format}`)];
      if (ra === undefined || ra !== rb) out.push(`${code} ${[`${a.title}[${a.slug}]`, `${b.title}[${b.slug}]`].sort().join(" | ")}`);
    }
  return out;
}

describe("a renamed or subtitled title cannot hide a shared record", () => {
  const holdersOf = (b: ReturnType<typeof priceCountry>, title: string) =>
    b.programs
      .flatMap((p) => p.records)
      .filter((r) => baseTitle(r.plaque.title) === baseTitle(title))
      .map((r) => `${r.plaque.title} (${r.holders.map((h) => h.artist.slug).join(", ")})`);

  it("Sungba is one record in Nigeria and the UK, Isaka one in Nigeria", () => {
    const ng = priceCountry("NG");
    const uk = priceCountry("UK");
    // The lead's row names the record (recordsOf), as the registers print it.
    expect(holdersOf(ng, "Sungba")).toEqual(["Sungba (asake, burna-boy)"]);
    expect(holdersOf(uk, "Sungba")).toEqual(["Sungba (asake, burna-boy)"]);
    // Both featured since 6 Oct 2026 (afrobeatsB-02), so no lead goes first.
    expect(holdersOf(ng, "Isaka")).toEqual(["Isaka (6AM) (omah-lay, tems)"]);
    // Each artist's own line keeps its plaque: the fix touches the country's
    // figures only.
    const line = (b: typeof ng, slug: string) => b.programs.flatMap((p) => p.lines).find((l) => l.artist.slug === slug)!;
    expect(line(ng, "burna-boy").plaqueList.map((x) => x.title)).toContain("Sungba (Remix)");
    expect(line(ng, "asake").plaqueList.map((x) => x.title)).toContain("Sungba");
    expect(line(uk, "burna-boy").plaqueList.map((x) => x.title)).toContain("Sungba (Remix)");
  });

  it("every board: no two artists' plaques on one sleeve or credit, under one base title, sit in two records", () => {
    const bad = countryBoards({ includeNigeria: true, includeFeatures: true }).flatMap((b) =>
      b.programs.flatMap((p) => unmergedPairs(b.code, p.lines, p.records)),
    );
    expect(bad).toEqual([]);
  });

  it("negative control: the boards as they shipped on 4 Oct 2026 — Sungba in two records — fail it", () => {
    for (const code of ["NG", "UK"]) {
      const p = priceCountry(code).programs[0];
      // Split the merged record back into one record per holder, as it shipped.
      const shipped = p.records.flatMap((r) =>
        baseTitle(r.plaque.title) === "sungba" ? r.holders.map((h) => ({ ...r, holders: [h] })) : [r],
      );
      expect(unmergedPairs(code, p.lines, shipped)).toEqual([`${code} Sungba (Remix)[burna-boy] | Sungba[asake]`]);
    }
  });

  it("the title Tems's line shipped with, plain \"Isaka\", now joins on the sleeve alone", () => {
    const p = priceCountry("NG").programs[0];
    const lines = p.lines.map((l) =>
      l.artist.slug === "tems" ? { ...l, plaqueList: l.plaqueList.map((x) => (x.title === "Isaka (6AM)" ? { ...x, title: "Isaka" } : x)) } : l,
    );
    const isaka = recordsOf(lines).filter((r) => baseTitle(r.plaque.title) === "isaka");
    expect(isaka.map((r) => r.holders.map((h) => h.artist.slug).sort())).toEqual([["omah-lay", "tems"]]);
  });

  it("a base title alone never joins: two artists' different records stay two", () => {
    // Same base title, no shared sleeve and no credit naming the other: two
    // records (the pinned same-title pairs above all pass through this rule).
    const p = priceCountry("NG").programs[0];
    const loml = p.records.filter((r) => baseTitle(r.plaque.title) === "loml");
    expect(loml.length).toBe(2);
  });

  it("the boards print the records' figures, and the strings the live boards shipped are gone", () => {
    const ng = countryCopy(priceCountry("NG"));
    const uk = countryCopy(priceCountry("UK"));
    // 672 -> 678 and +1,387,500 on 14 Nov 2026: TurnTable's own articles (Paul's
    // ruling) — six new Nigerian records and three upgrades (the test above).
    // 678 -> 725 and +3,812,500 on 23 Dec 2026: five artists join and six plaques are
    // added (the test above). Mr Eazi and MOLIY hold none in Nigeria.
    // 24 of 29 since 31 Dec 2026: Libianca's "People" Gold is Ayra Starr's and Omah
    // Lay's one plaque, so she joins the count and the plaques and units hold.
    expect(ng.description).toContain("24 of the Board's 29 Afrobeats artists hold 725 TurnTable certifications in Nigeria, at least 75,850,000 certified units.");
    // 93 -> 94 and +200,000 on 13 Nov 2026: "Sekkle Down" UK Silver (BPI); 94 -> 95
    // and +200,000 on 13 Dec 2026: "Playboy" UK Silver (Fireboy DML, BPI).
    // 95 -> 102 and +3,400,000 on 23 Dec 2026: "SAD GIRLZ LUV MONEY" Gold (Amaarae and
    // MOLIY), MOLIY's "Shake It To The Max (FLY)" and five of Mr Eazi's (the test above).
    // 102 -> 111 and +4,300,000 on 31 Dec 2026: seven of Fuse ODG's, Libianca's "People"
    // 2× Platinum and Master KG's "Jerusalema" Platinum, none shared (the test above).
    expect(uk.description).toContain("23 of the Board's 29 Afrobeats artists hold 111 BPI certifications in the United Kingdom, at least 49,520,000 units.");
    // Live, 5 Oct 2026 (curl; debug pass C-01/D-01): 675 plaques, 71,050,000.
    expect(ng.description).not.toMatch(/\b675\b|71,050,000/);
    // The UK's shipped figure (94 / 41,620,000 on 4 Oct) counted "Sungba" and
    // "Sungba (Remix)" as two records. Since 13 Nov 2026 the true figure is
    // 94 / 41,620,000 by coincidence ("Sekkle Down" UK Silver joined), and since
    // 13 Dec 2026 it is 95 / 41,820,000 ("Playboy" UK Silver joined), so the
    // control is the same double count on today's records: one more plaque and
    // one more 200,000-unit Silver (96 and 42,020,000 until 23 Dec
    // 2026, 103 and 45,420,000 until 31 Dec 2026, 112 and 49,720,000 since).
    expect(uk.description).not.toMatch(/\b112\b|49,720,000/);
    const hub = countryBoards().reduce((n, b) => n + b.plaques, 0);
    // 1,240 until "Dynamite" was one Nigerian record (5 Oct 2026, compareIn-01).
    // 1,241 since 7 Oct 2026: Turkey's two records, "Dai Dai" and "Water"
    // (label-issued Diamonds, owner's ruling); Colombia's upgrade adds none.
    // 1,244 since 4 Nov 2026: "Commas" in France (Ayra Starr) and "Raindance"
    // in Spain and Germany (Dave & Tems), each a record no other artist holds.
    // 1,245 since 11 Nov 2026: "Rush" in the United States (Ayra Starr, RIAA).
    // 1,247 the same day: "Baby (Is It A Crime)" (Rema) and "Last Heartbreak
    // Song" (Ayra Starr) in South Africa, RiSA Golds read by Paul by hand.
    // 1,249 since 13 Nov 2026: "Sekkle Down" in the UK (Burna Boy, BPI) and
    // "Boom" in Norway (Wizkid, IFPI Norway), each a record no other artist holds.
    // 1,255 since 14 Nov 2026: six Nigerian records from TurnTable's own articles
    // (Paul's ruling) — "Back Outside", "The Game Needs Us", "treat u right",
    // "B4 B4", "Work of Art" and "Mr. Money With The Vibe" — none of them shared.
    // 1,257 since 18 Nov 2026: "Secondhand" in Australia (Rema, ARIA's list,
    // read 15 Nov) and "Dai Dai" in New Zealand (Burna Boy, RMNZ), each a record
    // no other artist holds.
    // 1,258 since 20 Nov 2026: "Fever" in Canada (Wizkid, Music Canada), a record
    // no other artist holds; "Ginger" and "Call Me Every Day" there are upgrades.
    // 1,261 since 21 Nov 2026: three Portuguese records (AFP/Audiogest) — "Last
    // Last" (Burna Boy, Audiogest's card), "Rush" (Ayra Starr) and "Essence",
    // Wizkid's and Tems's one record (Audiogest's emailed answers, Paul's ruling).
    // 1,260 the same day: "Last Last" in South Africa (Burna Boy) taken off on
    // the owner's word until he finds a source, a record no other artist held.
    // 1,263 since 23 Nov 2026: three more Portuguese records (Audiogest's emailed
    // replies to fans, Paul's ruling) — "On the Low" and "For My Hand" (Burna
    // Boy) and "Soundgasm" (Rema), none shared; "Joro" and "Brown Skin Girl" in
    // Canada (Wizkid, Music Canada) are upgrades. 1,264 since 9 Dec 2026:
    // "Bank On It" in New Zealand (Burna Boy, RMNZ), a record no other artist
    // holds. 1,265 since 13 Dec 2026: "Playboy" in the UK (Fireboy DML, BPI
    // Silver read by Paul by hand), a record no other artist holds. 1,266 since
    // 16 Dec 2026: "Essence" in Denmark (IFPI Danmark Gold), Wizkid's and Tems's
    // one record, counted once here. 1,270 the same day: four South African
    // titles of Tyla's — "Is It", "She Did It Again", "That Girl" and "Is It
    // Love" (Sony Music Africa's own post of 8 Dec 2026) — records no other
    // artist holds; her "Chanel" there is an upgrade. 1,272 since 17 Dec 2026:
    // "Bubalu" (Rema) and "Santa" (Ayra Starr) in Central America (CFC's own
    // list), records no other artist holds. 1,274 since 18 Dec 2026: CKay's two "love nwantiti" remixes in Portugal, each certified by AFP as its own product, own rows on Paul's ruling of 18 Dec 2026,
    // none shared.
    // 1,276 since 21 Dec 2026: "One Dance" in Finland (Wizkid, IFPI Finland's own
    // certificate), a record no other artist holds.
    // 1,345 since 23 Dec 2026: 47 more records in Nigeria (678 -> 725, above) and 22
    // abroad, all the five new artists': seven in the UK, four in the United States,
    // three in New Zealand, two in France, and one each in Canada, Denmark, Greece,
    // Spain, Australia and Poland; and one of Burna Boy's, "Dai Dai" in South Africa.
    // 1,347 since 29 Dec 2026: + Rema's "Charm" in Portugal, Gold (AFP's November 2026 card).
    // 1,391 since 31 Dec 2026: 44 records abroad, all the four new artists': their 51
    // plaques less seven that join a record already on a board, Master KG's
    // "Jerusalema" in France, Italy, Belgium, Germany, Portugal and Austria (Burna
    // Boy's "Jerusalema (Remix)") and Libianca's "People" in Nigeria (Ayra Starr's and
    // Omah Lay's). 1,398 would count those seven twice.
    // 1,392 since 2 Jan 2027: + Burna Boy's "Play Play" in New Zealand, Gold (RMNZ), a
    // record no other artist holds.
    expect(hub).toBe(1_276 + 47 + 22 + 1 + 1 + 44 + 1);
    expect(hub).not.toBe(1_398);
    expect(hub).not.toBe(1_346);
    expect(hub).not.toBe(1_345);
    expect(hub).not.toBe(1_272);
    expect(hub).not.toBe(1_270);
    expect(hub).not.toBe(1_266);
    expect(hub).not.toBe(1_260);
    expect(hub).not.toBe(1_261);
    expect(hub).not.toBe(1_258);
    expect(hub).not.toBe(1_257);
    expect(hub).not.toBe(1_255);
    expect(hub).not.toBe(1_249);
    expect(hub).not.toBe(1_247);
    expect(hub).not.toBe(1_245);
    expect(hub).not.toBe(1_244);
    expect(hub).not.toBe(1_241);
    expect(hub).not.toBe(1_243);
    expect(ng.description).not.toContain("673 plaques, at least 70,550,000");
    expect(ng.description).not.toContain("672 plaques, at least 70,500,000");
  });

  it("the comment that called \"Sungba (Remix)\" a different record from \"Sungba\" is gone", () => {
    const src = readFileSync("app/lib/certCountry.ts", "utf8");
    expect(src).not.toContain('"Sungba (Remix)" is not "Sungba"');
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// A FULLY renamed title — no base title in common — could still hide a shared
// record from the guard above (review of the 4 Oct debug PR: Tems's "Isaka"
// renamed "Isaka 6AM", "Isaka - 6AM" or "6AM" split Nigeria's record again and
// that guard still passed). So these two guards read no title at all:
//   - THE SLEEVE. A guard on any shared sleeve is not workable: 164 cross-
//     artist pairs on the boards share an ALBUM sleeve and are different
//     records (a feature on another's album, the MIL tracks). So it reads a
//     single's own sleeve — one that carries one title per artist across every
//     artist's whole release list — and holds every two artists' plaques on
//     it, in one programme, to one record, unless the pair is listed below as
//     two records.
//   - THE CREDIT. A plaque whose credit names another artist on the same
//     board and programme sits in a record that artist holds too.
// ─────────────────────────────────────────────────────────────────────────────

/** Cross-artist pairs on one single's sleeve that are two different records,
 *  by title and by the registers' own rows. Listed by hand so that a NEW pair
 *  on a shared single sleeve has to be looked at before it can pass. */
const KNOWN_DIFFERENT_ON_ONE_SLEEVE = [
  "NG 2Factor[asake] | Lalala (Young Jonn & Rema)[rema]",
  "NG Last Time[omah-lay] | Many Roads[ayra-starr]",
  // Two songs of Sarz's album Protect Sarz At All Costs, on its sleeve.
  "NG Getting Paid[asake] | Mademoiselle[odumodublvck]",
  "NG Getting Paid[wizkid] | Mademoiselle[odumodublvck]",
];

/** Plaques whose credit names another board artist and are rightly not that
 *  artist's record. None today; listed by hand, like the sleeves above. */
const KNOWN_DIFFERENT_BY_CREDIT: string[] = [];

/** Is there one record, of this format, that both artists hold? Merging needs
 *  a shared base title (certCountry rule 5), so the record's own title is one
 *  of the two artists' — no plaque identity is needed to find it. */
const heldTogether = (records: CountryRecord[], format: string, slugs: string[], titles: string[]) =>
  records.some(
    (r) =>
      r.plaque.format === format &&
      slugs.every((s) => r.holders.some((h) => h.artist.slug === s)) &&
      titles.some((t) => baseTitle(t) === baseTitle(r.plaque.title)),
  );

describe("a single's own sleeve, or a credit: two artists' plaques on it are one record, or a listed pair", () => {
  const titlesBySleeve = new Map<string, Map<string, Set<string>>>();
  for (const a of comparableArtists)
    for (const r of a.releases) {
      if (!r.cover) continue;
      const bySlug = titlesBySleeve.get(r.cover) ?? new Map<string, Set<string>>();
      bySlug.set(a.slug, (bySlug.get(a.slug) ?? new Set()).add(baseTitle(r.title)));
      titlesBySleeve.set(r.cover, bySlug);
    }
  /** An album's sleeve carries two or more titles for one artist. */
  const singleSleeve = (cover: string) => [...(titlesBySleeve.get(cover)?.values() ?? [])].every((s) => s.size === 1);

  function splitOnSleeve(code: string, lines: CountryArtistLine[], records: CountryRecord[]): string[] {
    const items = lines.flatMap((l) => l.plaqueList.map((x) => ({ slug: l.artist.slug, title: x.title, cover: x.cover, format: x.format })));
    const out: string[] = [];
    for (let i = 0; i < items.length; i++)
      for (let j = i + 1; j < items.length; j++) {
        const [a, b] = [items[i], items[j]];
        if (a.slug === b.slug || a.format !== b.format || !a.cover || a.cover !== b.cover || !singleSleeve(a.cover)) continue;
        if (!heldTogether(records, a.format, [a.slug, b.slug], [a.title, b.title]))
          out.push(`${code} ${[`${a.title}[${a.slug}]`, `${b.title}[${b.slug}]`].sort().join(" | ")}`);
      }
    return out;
  }

  const norm = (s: string) => ` ${s.toLowerCase().replace(/[^a-z0-9]+/g, " ")} `;
  function splitByCredit(code: string, lines: CountryArtistLine[], records: CountryRecord[]): string[] {
    const out: string[] = [];
    for (const l of lines)
      for (const x of l.plaqueList)
        for (const other of lines)
          if (other.artist.slug !== l.artist.slug && x.credit && norm(x.credit).includes(norm(other.artist.name)))
            if (!heldTogether(records, x.format, [l.artist.slug, other.artist.slug], [x.title]))
              out.push(`${code} ${x.title}[${l.artist.slug}] credits ${other.artist.slug}`);
    return out;
  }

  const boards = countryBoards({ includeNigeria: true, includeFeatures: true });

  it("every board: no unlisted pair on a single's sleeve sits in two records", () => {
    const split = boards.flatMap((b) => b.programs.flatMap((p) => splitOnSleeve(b.code, p.lines, p.records)));
    expect(split.filter((x) => !KNOWN_DIFFERENT_ON_ONE_SLEEVE.includes(x))).toEqual([]);
    // The list holds only pairs that still exist, so it cannot rot into a pass.
    expect([...new Set(split)].sort()).toEqual([...KNOWN_DIFFERENT_ON_ONE_SLEEVE].sort());
  });

  it("every board: a plaque whose credit names another board artist sits in a record that artist holds", () => {
    const split = boards.flatMap((b) => b.programs.flatMap((p) => splitByCredit(b.code, p.lines, p.records)));
    expect(split.filter((x) => !KNOWN_DIFFERENT_BY_CREDIT.includes(x))).toEqual([]);
    expect([...new Set(split)].sort()).toEqual([...KNOWN_DIFFERENT_BY_CREDIT].sort());
    // It is not vacuous: credited plaques naming another board artist exist.
    const credited = boards.flatMap((b) =>
      b.programs.flatMap((p) => p.lines.flatMap((l) => l.plaqueList.filter((x) => p.lines.some((o) => o !== l && !!x.credit && norm(x.credit).includes(norm(o.artist.name)))))),
    );
    expect(credited.length).toBeGreaterThan(0);
  });

  /** Nigeria's lines with one artist's plaque retitled, and the board's own
   *  records rebuilt from them (recordsOf, the function the site runs). */
  const retitled = (slug: string, from: string, to: string) => {
    const p = priceCountry("NG").programs[0];
    const lines = p.lines.map((l) =>
      l.artist.slug === slug ? { ...l, plaqueList: l.plaqueList.map((x) => (x.title === from ? { ...x, title: to } : x)) } : l,
    );
    expect(lines.flatMap((l) => l.plaqueList).some((x) => x.title === to)).toBe(true);
    return { lines, records: recordsOf(lines) };
  };

  it("negative control: Tems's Isaka renamed in full — the board splits it, and the sleeve guard fails", () => {
    const ng = priceCountry("NG").programs[0];
    const format = ng.lines.find((l) => l.artist.slug === "omah-lay")!.plaqueList.find((x) => x.title === "Isaka (6AM)")!.format;
    expect(heldTogether(ng.records, format, ["tems", "omah-lay"], ["Isaka (6AM)"])).toBe(true); // as the board stands
    // The three renames the review ran through the site's recordsOf.
    for (const to of ["Isaka 6AM", "Isaka - 6AM", "6AM"]) {
      const { lines, records } = retitled("tems", "Isaka (6AM)", to);
      // The merge rule alone does not catch it — that is why this guard exists.
      expect(heldTogether(records, format, ["tems", "omah-lay"], ["Isaka (6AM)", to]), to).toBe(false);
      expect(splitOnSleeve("NG", lines, records), to).toContain(`NG ${["Isaka (6AM)[omah-lay]", `${to}[tems]`].sort().join(" | ")}`);
    }
    // And the board as it shipped on 4 Oct 2026, Isaka in two records.
    const p = priceCountry("NG").programs[0];
    const shipped = p.records.flatMap((r) => (baseTitle(r.plaque.title) === "isaka" ? r.holders.map((h) => ({ ...r, holders: [h] })) : [r]));
    expect(splitOnSleeve("NG", p.lines, shipped)).toContain("NG Isaka (6AM)[omah-lay] | Isaka (6AM)[tems]");
  });

  it("negative control: a credited plaque whose other artist's title is renamed in full fails the credit guard", () => {
    const p = priceCountry("NG").programs[0];
    const burna = p.lines.find((l) => l.artist.slug === "burna-boy")!.plaqueList.find((x) => x.title === "Sungba (Remix)")!;
    expect(norm(burna.credit ?? "")).toContain(" asake ");
    const { lines, records } = retitled("asake", "Sungba", "Sungba Remix");
    expect(splitByCredit("NG", lines, records)).toContain("NG Sungba (Remix)[burna-boy] credits asake");
  });
});
