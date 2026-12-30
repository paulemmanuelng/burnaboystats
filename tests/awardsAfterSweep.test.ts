import { describe, expect, it } from "vitest";

import { careerFor } from "../app/data/careers";

// 30 Dec 2026, after the awards sweep went live: rows read again at the
// awards' own pages where those could be opened. NXT Honors lists each
// edition's honorees on its own site. The South African Social Media Awards'
// site sits behind a bot check, so two reports and a nominees list stand for
// it. The Urban Music Awards' own report of its 2025 South Africa night names
// the collaboration that won.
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
});
