import { describe, expect, it } from "vitest";

import { ceremonies } from "../app/data/awards";
import { careerFor } from "../app/data/careers";

// 30 Dec 2026, after the awards sweep went live: rows read again at the
// awards' own pages where those could be opened. NXT Honors lists each
// edition's honorees on its own site. The South African Social Media Awards'
// site sits behind a bot check, so two reports and a nominees list stand for
// it. The Urban Music Awards' own report of its 2025 South Africa night names
// the collaboration that won.
// 31 Dec 2026: the Entertainment Arts Excellence Awards' 2025 night, held on
// 30 November, read at NotJustOk and Trickle Media (the awards' own site is
// gone). It is not the AAEA's ceremony of April 2025 in Nairobi, whose
// categories and winners differ. Tyla's Showstopper that night rests on the
// awards' own Instagram post of its winner card, since taken down: the owner
// counted it on a reading of that post in Google's results.
const results = (slug: string, ceremony: string) => careerFor(slug)?.awards.find((a) => a.ceremony === ceremony)?.results ?? [];
const url = (slug: string, key: string) => {
  const sources = careerFor(slug)?.awardSources;
  return sources && key in sources ? sources[key][1] : undefined;
};

describe("awards read after the sweep", () => {
  it("counts Tyla's NXT Honors Best African Artiste in 2024 and 2025, on the awards' own pages", () => {
    const won = results("tyla", "NXT Honors").filter((r) => r.category === "Best African Artiste");
    expect(won.map((r) => [r.year, r.won, r.from])).toEqual([
      [2025, true, ["nxt25"]],
      [2024, true, ["nxt24"]],
    ]);
    expect(url("tyla", "nxt24")).toBe("https://nxthonors.com/2024-2/");
    expect(url("tyla", "nxt25")).toBe("https://nxthonors.com/2025-2/");
  });

  it("counts Tyla's 2025 African Social Media Star of the Year, on two reports and the nominees list", () => {
    expect(results("tyla", "South African Social Media Awards")).toEqual([
      { year: 2025, category: "African Social Media Star of the Year", won: true, from: ["sasma25y", "sasma25", "sasma25n"] },
    ]);
    expect(url("tyla", "sasma25y")).toContain("youthvillage.co.za/2025/11/");
    expect(url("tyla", "sasma25")).toContain("bizcommunity.com/article/all-the-south-african-social-media-award-winners");
    expect(url("tyla", "sasma25n")).toContain("youthvillage.co.za/2025/08/");
  });

  it("holds Ayra Starr's 2023 Best Female Artiste to NXT Honors' own page", () => {
    const row = results("ayra-starr", "NXT Honors").find((r) => r.year === 2023 && r.category === "Best Female Artiste");
    expect(row?.won).toBe(true);
    expect(row?.from).toEqual(["nxt23w", "nxt23"]);
    expect(url("ayra-starr", "nxt23w")).toBe("https://nxthonors.com/2023-2/");
  });

  it("keeps No.1 a nomination for Tyla and Tems: the awards' own report gives the category to Tshwala Bam (Remix)", () => {
    for (const slug of ["tyla", "tems"]) {
      const rows = results(slug, "Urban Music Awards South Africa").filter((r) => r.work === "No.1");
      expect(rows.map((r) => [r.year, r.category, r.won, r.from])).toEqual([[2025, "Best International Collaboration", false, ["hypemagaz", "uma25sa"]]]);
      expect(url(slug, "uma25sa")).toBe("https://urbanmusicawards.org/newsroom/6ab067958aea0cab9611cf91");
    }
    const tshwala = results("burna-boy", "Urban Music Awards South Africa").find((r) => r.work === "Tshwala Bam (Remix)");
    expect(tshwala?.won).toBe(true);
  });

  it("counts Burna Boy's 2025 EAEA Overall Male Artist of the Year as its own win, apart from the AAEA's", () => {
    const eaea = ceremonies.find((c) => c.name === "Entertainment Arts Excellence Awards (EAEA)");
    expect(eaea?.noms).toEqual([{ year: 2025, category: "Overall Male Artist of the Year", won: true }]);
    const aaea = ceremonies.find((c) => c.name === "Africa Arts and Entertainment Awards (AAEA)");
    expect(aaea?.noms.filter((n) => n.won).map((n) => [n.year, n.category])).toEqual([[2025, "Overall Male Artist in Africa"]]);
    const rows = results("burna-boy", "Entertainment Arts Excellence Awards");
    expect(rows.map((r) => [r.year, r.category, r.won])).toEqual([[2025, "Overall Male Artist of the Year", true]]);
    expect(rows[0].from.map((k) => url("burna-boy", k))).toEqual([
      "https://notjustok.com/news/nigerian-stars-shine-as-davido-burna-boy-ayra-starr-sweep-top-honors-at-2025-eaea-awards/",
      "https://tricklemedia.net/davido-dominates-the-2025-entertainment-arts-excellence-awards/",
    ]);
  });

  it("counts Tyla's 2025 EAEA Showstopper on the awards' own post, marked as taken down", () => {
    expect(results("tyla", "Entertainment Arts Excellence Awards")).toEqual([
      { year: 2025, category: "Best Continental Female Showstopper Performer (Africa)", won: true, from: ["eaea25ig"] },
    ]);
    expect(careerFor("tyla")?.awardSources["eaea25ig"]).toEqual([
      "Entertainment Arts Excellence Awards on Instagram (removed)",
      "https://www.instagram.com/p/DSFTRh9DG05/",
    ]);
  });

  it("lists Tyla's 2025 Gold House A100 as an honour, on Variety's printing of the full list", () => {
    // The list has no nominees, so it is an honour, not a win. Gold House's own
    // press release does not name her; she is not on its 2026 list (the Gold100).
    const honours = careerFor("tyla")?.honours ?? [];
    expect(honours.filter((h) => h.claim.includes("Gold House"))).toEqual([
      {
        date: "2025-05-01",
        claim: "Gold House’s A100 list of the most impactful Asian Pacific leaders",
        source: ["Variety", "https://variety.com/2025/film/news/jon-m-chu-bong-joon-ho-charli-xcx-gold-house-a100-list-1236382608/"],
      },
    ]);
  });

  it("counts That Grape Juice's 2026 results on its winners page, wins and nominations alike", () => {
    // Reader-voted, with named nominees in every category, so a first place is
    // a win. Most Active Fanbase goes to Wizkid, as in the five years before.
    const page = "https://thatgrapejuice.net/2026/12/that-grape-juice-end-of-year-awards-2026-winners/";
    const of2026 = (slug: string) => results(slug, "That Grape Juice End of Year Awards").filter((r) => r.year === 2026);
    const rows = (slug: string) => of2026(slug).map((r) => [r.category, r.work ?? null, r.won]);
    expect(rows("tyla")).toEqual([
      ["Single of the Year", "She Did It Again", true],
      ["Best Collaboration", "She Did It Again", false],
      ["Best Female", null, true],
      ["Best International Act", null, false],
      ["Tour / Residency of the Year", "A*POP World Tour", true],
    ]);
    expect(rows("ayra-starr")).toEqual([
      ["Best International Act", null, true],
      ["Underrated Album of the Year", "Starrgirl", true],
      ["Should Have Been A Hit Award", "Amazing", true],
    ]);
    expect(rows("wizkid")).toEqual([
      ["Best Collaboration", "Jogodo", true],
      ["Best International Act", null, false],
      ["Most Active Fanbase", "Wizkid FC", true],
    ]);
    expect(rows("asake")).toEqual([["Best Collaboration", "Jogodo", true]]);
    expect(rows("davido")).toEqual([["Best International Act", null, false]]);
    expect(rows("tems")).toEqual([["Best Collaboration", "Raindance", false]]);
    expect(rows("burna-boy")).toEqual([
      ["Best Collaboration", "Dai Dai (with Shakira)", false],
      ["Best International Act", null, false],
    ]);
    for (const slug of ["tyla", "ayra-starr", "wizkid", "asake", "davido", "tems", "burna-boy"]) {
      for (const r of of2026(slug)) expect(r.from.map((k) => url(slug, k))).toEqual([page]);
    }
    // burnaboystats' own awards list carries Burna Boy's two nominations too
    const own = ceremonies.find((c) => c.name === "That Grape Juice End of Year Awards")?.noms ?? [];
    expect(own.filter((n) => n.year === 2026).map((n) => [n.category, n.work ?? null, n.won])).toEqual([
      ["Best Collaboration", "Dai Dai (with Shakira)", false],
      ["Best International Act", null, false],
    ]);
  });
});
