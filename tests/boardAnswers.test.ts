import { describe, it, expect } from "vitest";
import { AFROBEATS_LAST_FULL_SWEEP, countryMeta, lastVerifiedOn } from "../app/data/afrobeats";
import { TARGETED_REGISTER_READS } from "../app/data/certifications";
import { awardRank } from "../app/lib/awardName";
import { laterRegisterRead, registersVerifiedOf, verifiedDays } from "../app/lib/boardCadence";
import { artistFaqs, outsideNigeriaSplit } from "../app/lib/boardFaqs";
import { artistFeed } from "../app/lib/boardFeeds/artist";
import { boardArtists, longDay, type BoardArtist } from "../app/lib/boardFeeds/shared";
import { homeCodeFor } from "../app/lib/certScope";
import { outsideNigeria } from "../app/lib/headToHead";
import { isLabelPlaque } from "../app/lib/headlineAward";

/**
 * The questions on the board's artist pages (lib/boardFaqs), as FaveIQ's
 * feed sends them. An assistant quotes one answer at a time, so each has to be
 * true and complete with nothing around it (22 Dec 2026).
 *
 * Every figure is worked out again here from the certifications themselves, so
 * a new one moves the answers and these tests together. What only some artists
 * show today (two bodies in one country, two songs level) is held on an artist
 * made up for it as well, never on somebody's count.
 */

const certsOf = (a: BoardArtist) => a.releases.flatMap((r) => r.certs);
const feeds = new Map(boardArtists.map((a) => [a.slug, artistFeed(a.slug)!.data.faqs]));
const answer = (a: BoardArtist, q: RegExp) => feeds.get(a.slug)!.find((f) => q.test(f.q))?.a.all;
const intlOf = (a: BoardArtist) => certsOf(a).filter((c) => c.c !== homeCodeFor(a.country));
const countriesOf = (certs: readonly { c: string }[]) => new Set(certs.map((c) => c.c)).size;
const sum = (xs: readonly number[]) => xs.reduce((n, x) => n + x, 0);
const every = boardArtists.map((a) => [a.name, a] as const);
/** The answers about somebody made up, from Nigeria, with these certifications. */
const madeUp = (songs: Readonly<Record<string, BoardArtist["releases"][number]["certs"]>>) => {
  const olamide = boardArtists.find((a) => a.slug === "olamide")!;
  const nobody: BoardArtist = { ...olamide, slug: "nobody", name: "Nobody", charts: [], releases: Object.entries(songs).map(([title, certs]) => ({ title, kind: "Lead singles", certs })) };
  const faqs = artistFaqs(nobody, null);
  return (q: RegExp) => faqs.find((f) => q.test(f.q))?.a;
};

describe("the artist pages' answers stand alone", () => {
  it("covers the whole board", () => {
    expect(boardArtists).toHaveLength(29); // 25 until the four of 31 Dec 2026
    for (const a of boardArtists) expect(feeds.get(a.slug)!.length, a.name).toBeGreaterThanOrEqual(4);
  });

  it.each(every)("%s: every answer names the artist and never points at the page around it", (_, a) => {
    for (const f of feeds.get(a.slug)!)
      for (const words of [f.a.all, f.a.withoutBillboard]) {
        expect(words, f.q).toContain(a.name);
        expect(words, f.q).toMatch(/\.$/);
        expect(words, f.q).not.toMatch(/\bthis (?:page|list|site|board)\b|\bhere\b|\bright now\b|\bour\b/i);
        expect(words, f.q).not.toMatch(/undefined|null|NaN|\s{2}|,,|\(\)/);
        // Words no page of ours uses of an artist.
        expect(words, f.q).not.toMatch(/\b(?:better|richer|winner|unofficial|fan-made)\b/i);
        // The noun for a plaque is "certification"; "award" is kept for a
        // ceremony's (design review, 8 Oct 2026). "Awarded" is what a body does.
        expect(words, f.q).not.toMatch(/\bawards?\b/i);
        // A name that ends in s takes the apostrophe alone: "Tems'".
        expect(words, f.q).not.toMatch(/s['’]s\b/);
        expect(f.q).not.toMatch(/s['’]s\b/);
      }
  });

  it.each(every)("%s: FaveIQ is named once, in the first answer, and never on this site's own page", (_, a) => {
    const said = feeds.get(a.slug)!.map((f) => (f.a.all.match(/FaveIQ/g) ?? []).length);
    expect(said).toEqual([1, ...said.slice(1).map(() => 0)]);
    expect(feeds.get(a.slug)![0].a.all).toContain("FaveIQ's Afrobeats Board counts each title once per country, at its current level.");
    for (const f of feeds.get(a.slug)!) expect(`${f.q} ${f.a.all}`).not.toMatch(/burnaboystats/i);
    // The same function without FaveIQ's name: this site's page of the artist.
    const own = artistFaqs(a);
    expect(own.map((f) => f.a).join(" ")).not.toContain("FaveIQ");
    expect(own[0].a).toContain(" The Afrobeats Board counts each title once per country, at its current level.");
  });

  it("no answer holds a stream or a live-chart figure: those move several times a day", () => {
    const LIVE = /\d[\d,.]*(?: (?:million|billion))? (?:Spotify )?streams\b|\bstreamed\b|\bplacements? on platform charts\b|\bcharting (?:in|on) \d/i;
    for (const a of boardArtists) for (const f of feeds.get(a.slug)!) for (const words of [f.a.all, f.a.withoutBillboard]) expect(words, `${a.name}: ${f.q}`).not.toMatch(LIVE);
    // Negative control: how the career pages and the live pages say theirs.
    for (const theirs of [
      "Tyla's biggest song is “Water”, streamed 1,524,191,211 times (read 20 December 2026).",
      "Davido has 4,419,231,728 Spotify streams across every song Davido is credited on",
      "On 21 December 2026 Rema had 225 placements on platform charts in 44 countries",
    ])
      expect(theirs).toMatch(LIVE);
  });
});

describe("the certification answers add up", () => {
  it.each(every)("%s: the levels add up to the total, each one the artist's own count", (_, a) => {
    const said = answer(a, /^How many certifications /)!;
    const certs = certsOf(a);
    const [, total, levels] = /has (\d+) certifications?(?: across \d+ countries|, (?:all |both )?in [^:]+): ([^.]+)\./.exec(said)!;
    expect(Number(total)).toBe(certs.length);
    const counted = [...levels.matchAll(/(\d+) (Diamond|Platinum|Gold|Silver)/g)].map(([, n, tier]) => [tier, Number(n)] as const);
    expect(sum(counted.map(([, n]) => n))).toBe(certs.length);
    for (const [tier, n] of counted) expect(n, tier).toBe(certs.filter((c) => c.level === tier).length);
    // One country is named; more are counted.
    const countries = countriesOf(certs);
    expect(said).toContain(countries === 1 ? ` certifications, all in ${countryMeta(certs[0].c).name}:` : ` certifications across ${countries} countries:`);
  });

  it.each(every)("%s: the highest certification named is the highest a certifying body gave, and says so where a label's plaque ranks above it", (_, a) => {
    const said = answer(a, /^How many certifications /)!;
    const [, whose, title] = /The highest certification( from a certifying body)? is [^“]+“([^”]+)” in /.exec(said)!;
    const byBody = certsOf(a).filter((c) => !isLabelPlaque(c, countryMeta(c.c).body));
    const best = Math.max(...byBody.map(awardRank));
    const named = a.releases.filter((r) => r.title === title).flatMap((r) => r.certs.filter((c) => !isLabelPlaque(c, countryMeta(c.c).body)));
    expect(Math.max(...named.map(awardRank))).toBe(best);
    expect(Boolean(whose)).toBe(certsOf(a).some((c) => awardRank(c) > best));
  });

  it.each(every)("%s: international and home add up to the total, and every part to the international", (_, a) => {
    const said = answer(a, /^How many international certifications /)!;
    const all = certsOf(a).length;
    const abroad = intlOf(a).length;
    if (abroad === 0) {
      expect(said).toMatch(new RegExp(`^None yet\\. All ${all} certifications ${a.name} has were awarded in ${a.country}, the home country, and only those awarded outside it count as international\\.`));
      return;
    }
    expect(said).toContain(`${a.name} has ${abroad} international certification${abroad === 1 ? "" : "s"}, counting only those awarded outside ${a.country}`);
    const from = [...said.split("counting only")[1].matchAll(/(\d+) (?:in|across) /g)].map(([, n]) => Number(n));
    if (from.length > 0) expect(sum(from)).toBe(abroad);
    else expect(countriesOf(intlOf(a))).toBe(1);
    const home = /With (\d+) from ([^,]+), the total is (\d+)\./.exec(said);
    if (home) {
      expect([Number(home[1]), home[2], Number(home[3])]).toEqual([all - abroad, a.country, all]);
      expect(all - abroad).toBeGreaterThan(0);
    } else {
      expect(all).toBe(abroad);
      expect(said).toContain(`None is from ${a.country}, so that is every certification ${a.name} has.`);
    }
    // A certification from the artist's own country is never among them.
    const counted = said.split(/\. (?:With \d|None is from )/)[0].replace(`outside ${a.country}`, "");
    expect(counted).not.toBe(said);
    expect(counted).not.toContain(a.country);
  });

  it("names both bodies where one country has two, the one behind more of them first, and only there", () => {
    const inUS = boardArtists
      .map((a) => {
        const by = (body: string) => intlOf(a).filter((c) => c.c === "US" && (c.body ?? countryMeta("US").body) === body).length;
        return { a, riaa: by("RIAA"), latin: by("RIAA Latin") };
      })
      .filter((x) => x.riaa + x.latin > 0);
    // RIAA Latin's are rows of their own, so there is something to check.
    expect(inUS.filter((x) => x.riaa > 0 && x.latin > 0).length).toBeGreaterThan(0);
    expect(inUS.filter((x) => x.riaa === 0 || x.latin === 0).length).toBeGreaterThan(0);
    for (const { a, riaa, latin } of inUS) {
      const named = / in the United States \(([^)]+)\)/.exec(answer(a, /^How many international /)!)?.[1];
      // Level, the country's own body comes first.
      const both = latin > riaa ? "RIAA Latin and RIAA" : "RIAA and RIAA Latin";
      expect(named, a.name).toBe(riaa > 0 && latin > 0 ? both : riaa > 0 ? "RIAA" : "RIAA Latin");
    }
  });

  it("the order of two bodies follows their certifications, not their names", () => {
    const us = (riaa: number, latin: number) =>
      madeUp(
        Object.fromEntries([
          ...Array.from({ length: latin }, (_, i) => [`Latin ${i}`, [{ c: "US", level: "Gold" as const, body: "RIAA Latin" }]] as const),
          ...Array.from({ length: riaa }, (_, i) => [`Song ${i}`, [{ c: "US", level: "Gold" as const }]] as const),
        ]),
      )(/^How many international /)!;
    expect(us(1, 1)).toContain("Nobody has 2 international certifications, counting only those awarded outside Nigeria, both in the United States (RIAA and RIAA Latin).");
    expect(us(1, 2)).toContain(", all 3 in the United States (RIAA Latin and RIAA).");
    expect(us(2, 1)).toContain(", all 3 in the United States (RIAA and RIAA Latin).");
    expect(us(0, 2)).toContain(", both in the United States (RIAA Latin).");
  });
});

describe("the most certified song", () => {
  const songs = (a: BoardArtist) => a.releases.filter((r) => r.kind !== "Albums" && r.certs.length > 0).map((r) => ({ title: r.title, certs: r.certs, n: countriesOf(r.certs) }));

  it.each(every)("%s: the song or songs certified in the most countries, asked only from two countries on", (_, a) => {
    const most = Math.max(0, ...songs(a).map((r) => r.n));
    const level = songs(a).filter((r) => r.n === most);
    const said = answer(a, /most certified song\?$/);
    if (most < 2 || level.length > 3) return expect(said).toBeUndefined();
    const named = [...said!.split(/, certified|, each|, with/)[0].matchAll(/“([^”]+)”/g)].map(([, t]) => t);
    expect(new Set(named)).toEqual(new Set(level.map((r) => r.title)));
    expect(said).toContain(` in ${most} countries`);
    if (level.length === 1) {
      const levels = [...said!.split(` in ${most} countries: `)[1].split(".")[0].matchAll(/(\d+) (?:Diamond|Platinum|Gold|Silver)/g)].map(([, n]) => Number(n));
      expect(sum(levels)).toBe(level[0].certs.length);
    }
  });

  it("isn't asked where no song is certified in a second country, and names up to three that are level", () => {
    const asked = boardArtists.filter((a) => answer(a, /most certified song\?$/));
    expect(asked.length).toBeGreaterThan(10);

    const song = (...certs: BoardArtist["releases"][number]["certs"]) => certs;
    const said = (songs: Parameters<typeof madeUp>[0]) => madeUp(songs)(/most certified song\?$/);
    const gold = song({ c: "NG", level: "Gold" }, { c: "UK", level: "Gold" });
    const silver = song({ c: "NG", level: "Platinum" }, { c: "UK", level: "Silver" });
    // Seyi Vibez, on 22 Dec 2026: every one Nigerian, one a song.
    expect(said({ One: song({ c: "NG", level: "Platinum", x: 6 }), Two: song({ c: "NG", level: "Gold" }) })).toBeUndefined();
    expect(said({ One: silver, Two: song({ c: "NG", level: "Diamond" }) })).toBe("Nobody's most certified song is “One”, certified in 2 countries: 1 Platinum and 1 Silver. It is Silver in the United Kingdom (BPI).");
    // Olamide, that day: two songs in two countries each.
    expect(said({ One: silver, Two: gold })).toBe(
      "Nobody's most certified songs are “Two” and “One”, each certified in 2 countries. “Two” is Gold in Nigeria (TurnTable) and the United Kingdom (BPI); “One” is Platinum in Nigeria (TurnTable) and Silver in the United Kingdom (BPI).",
    );
    expect(said({ One: silver, Two: gold, Three: silver })).toContain("Nobody's most certified songs are “Two”, “One” and “Three”, each certified in 2 countries. ");
    // Past three none stands out.
    expect(said({ One: silver, Two: gold, Three: silver, Four: gold })).toBeUndefined();
  });
});

describe("the comparison says so when Nigeria decides it", () => {
  const rivalOf = (a: BoardArtist) => boardArtists.find((b) => feeds.get(a.slug)!.some((f) => f.q === `Is ${a.name} more certified than ${b.name}?`))!;

  it.each(every)("%s: the split is there exactly when leaving Nigeria out changes who leads", (_, a) => {
    const b = rivalOf(a);
    const said = answer(a, /^Is .+ more certified than /)!;
    const outside = (x: BoardArtist) => certsOf(x).filter((c) => c.c !== "NG").length;
    const changes = Math.sign(certsOf(a).length - certsOf(b).length) !== Math.sign(outside(a) - outside(b));
    expect(said.includes(" Outside Nigeria "), `${a.name} and ${b.name}`).toBe(changes);
    if (!changes) return;
    if (outside(a) === outside(b)) return expect(said).toContain(outside(a) === 0 ? " Outside Nigeria neither has any" : ` Outside Nigeria they are level on ${outside(a)} each`);
    const [more, less] = outside(a) > outside(b) ? [a, b] : [b, a];
    if (outside(less) === 0) expect(said).toContain(` Outside Nigeria ${more.name} has ${outside(more)} and ${less.name} none`);
    else expect(said).toContain(` Outside Nigeria ${more.name} leads ${outside(more)} to ${outside(less)}`);
  });

  it("counts home certifications out of the number they stand beside", () => {
    const tyla = boardArtists.find((a) => a.slug === "tyla")!;
    const count = (codes: readonly string[]) => ({ country: tyla.country, releases: [{ certs: codes.map((c) => ({ c })) }] });
    // Outside Nigeria is the scope of the sentence, so South Africa's are
    // counted out of that figure, not out of the ones outside South Africa.
    const his = outsideNigeria(tyla);
    expect(his.total).toBe(certsOf(tyla).filter((c) => c.c !== "NG").length);
    expect(his.home).toEqual({ country: "South Africa", total: certsOf(tyla).filter((c) => c.c === "ZA").length });
    expect(his.total).toBeGreaterThan(intlOf(tyla).length);
    const five = { name: "Tyla", total: 5, outside: outsideNigeria(count(["ZA", "ZA", "US", "UK", "FR"])) };
    const seven = { name: "Somebody", total: 7, outside: { total: 2, home: null } };
    expect(outsideNigeriaSplit(five, seven)).toBe(" Outside Nigeria Tyla leads 5 to 2 (2 of Tyla's 5 are home certifications, from South Africa).");
    expect(outsideNigeriaSplit(seven, five)).toBe(outsideNigeriaSplit(five, seven));
    const one = { name: "Tyla", total: 5, outside: outsideNigeria(count(["ZA", "US", "UK"])) };
    expect(outsideNigeriaSplit(one, seven)).toBe(" Outside Nigeria Tyla leads 3 to 2 (1 of Tyla's 3 is a home certification, from South Africa).");
    // The same leader in both scopes: nothing to add.
    expect(outsideNigeriaSplit({ ...five, total: 9 }, seven)).toBe("");
    // Level outside Nigeria, or nothing there at all.
    expect(outsideNigeriaSplit({ ...seven, name: "A", total: 6 }, seven)).toBe(" Outside Nigeria they are level on 2 each.");
    expect(outsideNigeriaSplit({ name: "A", total: 6, outside: { total: 0, home: null } }, { ...seven, outside: { total: 0, home: null } })).toBe(" Outside Nigeria neither has any.");
  });
});

describe("the day an artist's registers were last read", () => {
  const registerCodes = (a: BoardArtist) => new Set(certsOf(a).filter((c) => !c.source).map((c) => c.c));

  it.each(every)("%s: the artist's own day, then the newest logged read of a register they are in, when it is later", (_, a) => {
    const own = lastVerifiedOn(a);
    const later = TARGETED_REGISTER_READS.filter((r) => r.on > own && r.codes.some((code) => registerCodes(a).has(code)))
      .map((r) => r.on)
      .sort()
      .at(-1);
    const words = later ? `${longDay(own)}, then re-read (latest ${longDay(later)})` : longDay(own);
    expect(verifiedDays(a)).toBe(words);
    const said = feeds.get(a.slug)!;
    expect(said[0].a.all.endsWith(` Registers last verified ${words}.`), said[0].a.all).toBe(true);
    expect(answer(a, /^How many international /)!.endsWith(` Registers last verified ${words}.`)).toBe(true);
    // The line the certifications page draws says the same days.
    expect(artistFeed(a.slug)!.data.verified.sentence.replace(/\u00a0/g, " ")).toBe(`${a.name}${a.name.endsWith("s") ? "'" : "'s"} registers last verified ${words}`);
  });

  it("a read of somebody else's register, or a certification no register holds, moves nobody's day", () => {
    const reads = [...TARGETED_REGISTER_READS].sort((x, y) => x.on.localeCompare(y.on));
    const newest = reads.at(-1)!;
    const inOne = (c: string, source?: string) => ({ name: "Nobody", verifiedOn: "2026-09-06", releases: [{ certs: [{ c, ...(source ? { source } : {}) }] }] });
    // Until the next full sweep, which reads every register again.
    expect(laterRegisterRead(inOne(newest.codes[0]))).toBe(newest.on > AFROBEATS_LAST_FULL_SWEEP ? newest.on : null);
    expect(laterRegisterRead(inOne(newest.codes[0], "label"))).toBeNull();
    expect(laterRegisterRead(inOne("XX"))).toBeNull();
    // Their own day is already the later one.
    expect(laterRegisterRead({ ...inOne(newest.codes[0]), verifiedOn: newest.on })).toBeNull();
    expect(registersVerifiedOf(inOne("XX"))).toBe(`Nobody's registers last verified ${longDay(lastVerifiedOn(inOne("XX")))}`);
  });
});
