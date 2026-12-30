import { describe, expect, it } from "vitest";
import { GET } from "../app/api/v1/africas-biggest/route";
import { grossAndSalesLine, spelled, type AfricasBiggestData } from "../app/lib/boardFeeds/africasBiggest";

// 30 Dec 2026, Paul: "Who is the biggest artist in Africa?" names the highest
// reported show grosses and the best-selling African artist too, each with
// its figure, in the words of those leaderboards' own questions.
const body = (await GET().json()) as { data: AfricasBiggestData };
const d = body.data;
const firsts = (id: string) => d.groups.flatMap((g) => g.boards).find((b) => b.id === id)!.rows.filter((r) => r.rank === 1);

const row = (name: string, figure: string, rank = 1) => ({ rank, name, figure });
const COUNT = "by ChartMasters’ count of equivalent album sales";

describe("Africa's Biggest: the answer closes on the box office and the best-selling artist", () => {
  it("live: after the one line per artist, the two first places, figures read off their leaderboards", () => {
    const [g] = firsts("most-reported-box-office");
    const [s] = firsts("best-selling-african-artist-eas");
    expect(d.answer.text.startsWith("It depends on what you count. ")).toBe(true);
    expect(d.answer.text.endsWith(
      `and Wizkid has the most Spotify streams. ${g.name} also has the highest reported show grosses, at ${spelled(g.figure!)}, and is the best-selling African artist ${COUNT}, at ${spelled(s.figure!)}.`,
    )).toBe(true);
    // As read on 30 Dec 2026: one artist leads both.
    expect([g.name, g.figure, s.name, s.figure]).toEqual(["Burna Boy", "$50.95M", "Burna Boy", "16.14M"]);
    expect(d.questions[0]).toEqual({ q: "Who is the biggest artist in Africa?", a: d.answer.text });
  });

  it("one artist leading both: one sentence, “also” when the answer named them already", () => {
    const g = [row("Burna Boy", "$50.95M"), row("Davido", "$5.92M", 2)];
    const s = [row("Burna Boy", "16.14M"), row("Wizkid", "15.65M", 2)];
    expect(grossAndSalesLine(g, s, new Set(["Burna Boy", "Wizkid"]))).toBe(
      `Burna Boy also has the highest reported show grosses, at $50.95 million, and is the best-selling African artist ${COUNT}, at 16.14 million.`,
    );
    expect(grossAndSalesLine(g, s, new Set(["Wizkid"]))).toBe(
      `Burna Boy has the highest reported show grosses, at $50.95 million, and is the best-selling African artist ${COUNT}, at 16.14 million.`,
    );
  });

  it("two artists leading: each gets their own clause, “also” for each one named already", () => {
    const g = [row("Davido", "$61.2M"), row("Burna Boy", "$50.95M", 2)];
    const s = [row("Wizkid", "17.01M"), row("Burna Boy", "16.14M", 2)];
    expect(grossAndSalesLine(g, s, new Set(["Davido", "Wizkid"]))).toBe(
      `Davido also has the highest reported show grosses, at $61.2 million, and Wizkid is also the best-selling African artist ${COUNT}, at 17.01 million.`,
    );
    expect(grossAndSalesLine(g, s, new Set(["Davido"]))).toBe(
      `Davido also has the highest reported show grosses, at $61.2 million, and Wizkid is the best-selling African artist ${COUNT}, at 17.01 million.`,
    );
  });

  it("a tie names everyone level at the top, “each”, and “also” only when all were named", () => {
    const g = [row("Asake", "$5.92M"), row("Davido", "$5.92M"), row("Tems", "$1.10M", 3)];
    const s = [row("Burna Boy", "16.14M"), row("Wizkid", "16.14M")];
    expect(grossAndSalesLine(g, s, new Set(["Asake", "Burna Boy", "Wizkid"]))).toBe(
      `Asake and Davido share the highest reported show grosses, at $5.92 million each, and Burna Boy and Wizkid are also the best-selling African artists ${COUNT}, at 16.14 million each.`,
    );
    // One leads both boards but shares one of them: two clauses, never a false “one artist leads both”.
    expect(grossAndSalesLine([row("Burna Boy", "$50.95M")], s, new Set())).toBe(
      `Burna Boy has the highest reported show grosses, at $50.95 million, and Burna Boy and Wizkid are the best-selling African artists ${COUNT}, at 16.14 million each.`,
    );
  });

  it("a missing leaderboard drops its clause; with neither, no sentence", () => {
    expect(grossAndSalesLine([], [row("Burna Boy", "16.14M")], new Set(["Burna Boy"]))).toBe(`Burna Boy is also the best-selling African artist ${COUNT}, at 16.14 million.`);
    expect(grossAndSalesLine([row("Burna Boy", "$50.95M")], [], new Set())).toBe("Burna Boy has the highest reported show grosses, at $50.95 million.");
    expect(grossAndSalesLine([], [], new Set())).toBeNull();
  });

  it("types no figure: the sentence carries only what the rows hold", () => {
    const line = grossAndSalesLine([row("A", "$1.23M")], [row("B", "4.56M")], new Set())!;
    expect(line.match(/\$?\d[\d.]*/g)).toEqual(["$1.23", "4.56"]);
  });
});
