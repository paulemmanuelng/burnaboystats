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
});
