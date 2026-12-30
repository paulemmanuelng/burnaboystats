import { describe, expect, it } from "vitest";
import { GET } from "../app/api/v1/africas-biggest/route";
import { grossValues, type AfricasBiggestData } from "../app/lib/boardFeeds/africasBiggest";
import { revenueShows, revenueStands } from "../app/data/tourRevenue";

// 30 Dec 2026: every reported show gross by an African artist, added up per
// artist, as a top five (Paul: each artist's total reported gross), and each
// artist's biggest single night beside it. The data is the Box office page's
// (app/data/tourRevenue.ts), last re-read at TouringData on 13 Nov 2026.
const body = (await GET().json()) as { data: AfricasBiggestData };
const groups = body.data.groups;
const all = groups.flatMap((g) => g.boards);
const b = all.find((x) => x.id === "most-reported-box-office")!;
const best = all.find((x) => x.id === "biggest-reported-show")!;

describe("Africa's Biggest: the biggest reported box office", () => {
  it("joins Sales, renamed Sales and box office: no new group id, which FaveIQ's schema would refuse", () => {
    expect(groups.map((g) => g.id)).toEqual(["sales", "billboard", "spotify-streams", "spotify-charts", "youtube", "apple-music", "awards"]);
    const sales = groups.find((g) => g.id === "sales")!;
    expect([sales.name, sales.boards.map((x) => x.id)]).toEqual(["Sales and box office", ["best-selling-african-artist-eas", "most-reported-box-office", "biggest-reported-show"]]);
    expect(b.group).toBe("sales");
    expect(b.title).toBe("Biggest reported box office");
  });

  it("adds up every reported night and stand per artist: the top five, read 13 Nov 2026", () => {
    expect(b.rows.map((r) => [r.rank, r.name, r.flag, r.value, r.line])).toEqual([
      [1, "Burna Boy", "🇳🇬", "$50.95M", "49 reported shows"],
      [2, "Davido", "🇳🇬", "$5.92M", "10 reported shows"],
      [3, "Asake", "🇳🇬", "$4.61M", "8 reported shows"],
      [4, "Wizkid", "🇳🇬", "$3.88M", "4 reported shows"],
      [5, "Fally Ipupa", "🇨🇩", "$3.16M", "1 reported show"],
    ]);
    expect(b.rows.map((r) => r.amount)).toEqual([50.95e6, 5.92e6, 4.61e6, 3.88e6, 3.16e6]);
    expect(b.rows.at(-1)!.country).toBe("DR Congo");
    expect(b.kind).toBe("amount");
    expect(b.source).toBe("TouringData, from Billboard Boxscore and Pollstar reports");
    expect(b.date).toEqual({ label: "Read", iso: "2026-11-13", long: "13 Nov 2026" });
  });

  it("reconciles with the data: each total summed here, apart from the board", () => {
    const sum = (artist: string) =>
      revenueShows.filter((s) => s.artist === artist).reduce((t, s) => t + s.revenue, 0) +
      revenueStands.filter((s) => s.artist === artist).reduce((t, s) => t + s.revenue, 0);
    expect(["Burna Boy", "Davido", "Asake", "Wizkid", "Fally Ipupa"].map(sum)).toEqual([50_949_310, 5_915_195, 4_611_475, 3_878_177, 3_160_842]);
    // The sixth, below the five: Tyla.
    expect(sum("Tyla")).toBe(2_062_943);
  });

  it("negative controls: a flag is the artist's country, not the venue's; a stand counts every night in it", () => {
    // Fally Ipupa's one show is at La Défense Arena, Paris: the venue's flag is France's.
    expect(revenueShows.find((s) => s.artist === "Fally Ipupa")!.flag).toBe("🇫🇷");
    expect(b.rows.map((r) => r.flag)).not.toContain("🇫🇷");
    // Wizkid: one reported night and his three-night O2 run, so four shows, not two.
    expect(b.rows.find((r) => r.name === "Wizkid")!.line).not.toBe("2 reported shows");
  });

  it("says what it counts on the page", () => {
    expect(b.note).toBe("Only shows with a reported gross count, and many shows never report one.");
    expect(body.data.howCounted).toContain("A box-office total adds up only the shows whose gross was reported.");
    expect(body.data.measures.find((m) => m.board === "most-reported-box-office")).toMatchObject({ measure: "Biggest reported box office", leader: "Burna Boy", figure: "$50.95M" });
    expect(body.data.questions.find((q) => q.q === "Who is the highest-grossing African artist?")!.a).toBe(
      "Burna Boy, with $50.95 million in reported show grosses from 49 shows. Davido is next with $5.92 million.",
    );
  });
});

describe("Africa's Biggest: grosses as the rows print them", () => {
  it("two places, or three where two would make a tie that isn't one; a real tie stays a tie", () => {
    expect(grossValues([50_949_310, 5_915_195, 916_954])).toEqual(["$50.95M", "$5.92M", "$917K"]);
    expect(grossValues([5_915_195, 5_918_000])).toEqual(["$5.915M", "$5.918M"]);
    expect(grossValues([1_000_000, 1_000_000])).toEqual(["$1.00M", "$1.00M"]);
    // A real tie beside a false one: the false one still gets its third place.
    expect(grossValues([5_915_195, 5_918_000, 1_000_000, 1_000_000])).toEqual(["$5.915M", "$5.918M", "$1.000M", "$1.000M"]);
  });
});

describe("Africa's Biggest: the biggest single show", () => {
  it("takes each artist's best single night: the top five, read 13 Nov 2026", () => {
    expect(best.title).toBe("Biggest single show");
    expect(best.rows.map((r) => [r.rank, r.name, r.value, r.line])).toEqual([
      [1, "Burna Boy", "$6.15M", "London Stadium, London, 2024"],
      [2, "Fally Ipupa", "$3.16M", "La Défense Arena, Paris, 2023"],
      [3, "Davido", "$1.20M", "The O2 Arena, London, 2024"],
      [4, "Tyla", "$1.18M", "Ariake Arena, Tokyo, 2025"],
      [5, "Wizkid", "$1.00M", "Madison Square Garden, New York, 2022"],
    ]);
    expect(best.source).toBe(b.source);
    expect(best.date).toEqual(b.date);
    expect(body.data.measures.find((m) => m.board === "biggest-reported-show")).toMatchObject({ leader: "Burna Boy", figure: "$6.15M", next: "Fally Ipupa, $3.16M" });
  });

  it("reconciles with the data, apart from the board: each artist's highest single night", () => {
    const top = (artist: string) => Math.max(...revenueShows.filter((s) => s.artist === artist).map((s) => s.revenue));
    expect(["Burna Boy", "Fally Ipupa", "Davido", "Tyla", "Wizkid"].map(top)).toEqual([6_147_209, 3_160_842, 1_201_417, 1_175_124, 1_002_709]);
  });

  it("negative controls: a multi-night run is no one night, and an artist appears once", () => {
    // Wizkid's three O2 nights were reported as one $2.88M figure: never his single best.
    expect(revenueStands.some((s) => s.artist === "Wizkid" && s.revenue > 2_000_000)).toBe(true);
    expect(best.rows.find((r) => r.name === "Wizkid")!.value).toBe("$1.00M");
    expect(new Set(best.rows.map((r) => r.name)).size).toBe(best.rows.length);
  });
});
