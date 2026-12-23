import { readFileSync } from "node:fs";
import { join } from "node:path";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), prefetch: vi.fn(), replace: vi.fn(), back: vi.fn() }),
  usePathname: () => "/",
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

import { describe, it, expect, vi } from "vitest";
import { statBoxes, EAS_READING, EAS_STREAMS_COUNTED_TO } from "../app/data/africasBiggest";
import { updates } from "../app/data/updates";
import { pageFaqs } from "../app/records/africas-biggest/page";

/**
 * The best-selling board, re-read 23 Dec 2026: ChartMasters' Best-Selling
 * Artists of All-Time board, all 738 rows through the page's own paged table
 * (docs/sourcing/eas-board-2026-12-23.md), on Paul's word that day ("also
 * update eas from chartmaster"); the board shows its top five, on his word of
 * 12 Dec ("also update eas units top 5"). This file was written for the 8 Oct
 * 2026 read (all 1,014 rows) and keeps its name because other files point at
 * it; its pins moved to the 21 Oct read that day, to the 4 Nov read on 4 Nov,
 * to the 12 Dec read on 12 Dec and to the 23 Dec read on 23 Dec. The 8 Oct,
 * 21 Oct, 4 Nov and 12 Dec strings as they were live are kept below as
 * negative controls.
 *
 * The figures below are typed from that read, not from EAS_READING, so a typo
 * in the reading cannot balance against itself here. A later re-read changes
 * EAS_READING and this file's pins with it; the 8 Oct feed entry is a dated log
 * line and keeps its own day's figures whatever the board says later.
 */
const board = statBoxes.find((b) => b.id === "best-selling-african-artist-eas")!;
const BEST_SELLING = "Who is the best-selling African artist of all time?";
const answer = pageFaqs.find((f) => f.q === BEST_SELLING)!.a;

/**
 * The 30 Sep reading as it was live until 8 Oct: the rows and note from
 * d1fdedc0 (30 Sep), and the source line as c2e52670 rewrote it on 1 Oct, with
 * its stamp filled in.
 */
const SHIPPED_30_SEP = {
  entries: `{ name: "Burna Boy", sub: "🇳🇬 Nigeria", value: "15.34M" },`,
  note: "Burna Boy is the best-selling African artist of all time, and his lead over Wizkid, now past 15 million equivalent album sales himself, has stretched from about 30,000 to some 339,000 across the “Dai Dai” run. Asake is the third African artist on ChartMasters' 696-name board. Read the scope with the figure: these three are the only artists from any African country on it (the board also tags Colombia's Beéle, 11.02M, as Afrobeats).",
  source:
    "Total equivalent album sales (EAS) on ChartMasters' daily Best-Selling Artists of All-Time board, all 696 rows read 30 September 2026: Burna Boy 15,341,000 (rank 532), Wizkid 15,002,000 (rank 538), Asake 11,445,000 (rank 638). Burna Boy's and Wizkid's streams are both stamped 28 September, a same-date pair; Asake's are still stamped 18 September, so his figure trails his real total by some ten days of streams. ChartMasters has not completed a CSPC sales study for any of the three, so all three totals are streaming-only estimates that would understate a full sales count. Artists are counted by nationality: Akon (rank 501, 16,736,000) is on the board, but he is an American artist, as ChartMasters also lists him, so he is not in this comparison.",
};

/**
 * The 8 Oct reading as it was live until 21 Oct: the strings the board and the
 * answer printed from EAS_READING that day (#460, ec4e131d), dumped from the
 * code before the 21 Oct edit.
 */
const SHIPPED_8_OCT = {
  entries: [
    { name: "Burna Boy", sub: "🇳🇬 Nigeria", value: "15.41M" },
    { name: "Wizkid", sub: "🇳🇬 Nigeria", value: "15.06M" },
    { name: "Asake", sub: "🇳🇬 Nigeria", value: "11.45M" },
  ],
  note: "Burna Boy is the best-selling African artist of all time, and his lead over Wizkid, now past 15 million equivalent album sales himself, has stretched from about 30,000 to some 354,000 across the “Dai Dai” run. Asake is the third African artist on ChartMasters' 1,014-name board. Read the scope with the figure: seven artists from African countries are on it, all of them from Nigeria, with Rema, Davido, Omah Lay and Fireboy DML below these three (the board also tags Colombia's Beéle, 11.07M, as Afrobeats).",
  source:
    "Total equivalent album sales (EAS) on ChartMasters' daily Best-Selling Artists of All-Time board, all 1,014 rows read 8 October 2026: Burna Boy 15,414,000 (rank 533), Wizkid 15,060,000 (rank 538), Asake 11,445,000 (rank 638). The board's other African artists: Rema 9,921,000 (rank 704), Davido 9,307,000 (rank 718), Omah Lay 7,423,000 (rank 775) and Fireboy DML 5,445,000 (rank 854). Burna Boy's and Wizkid's streams are both stamped 6 October, a same-date pair; Asake's are stamped 18 September, so his figure trails his real total by some 18 days of streams. ChartMasters has not completed a CSPC sales study for any of the seven, so all seven totals are streaming-only estimates that would understate a full sales count. Artists are counted by nationality: Akon (rank 502, 16,777,000) is on the board, but he is an American artist, as ChartMasters also lists him, so he is not in this comparison.",
  answer:
    "Burna Boy is the best-selling African artist of all time by ChartMasters' count of equivalent album sales: 15.41M to Wizkid's 15.06M, with both artists' streams counted to 6 October 2026. Artists are counted by nationality, which is why Akon, an American artist, is not in the comparison.",
};

/**
 * The 21 Oct reading as it was live until 4 Nov: the strings the board and the
 * answer printed from EAS_READING that day (origin/main 35fe0849), dumped from
 * the code before the 4 Nov edit.
 */
const SHIPPED_21_OCT = {
  entries: [
    { name: "Burna Boy", sub: "🇳🇬 Nigeria", value: "15.54M" },
    { name: "Wizkid", sub: "🇳🇬 Nigeria", value: "15.16M" },
    { name: "Asake", sub: "🇳🇬 Nigeria", value: "11.45M" },
  ],
  note: "Burna Boy is the best-selling African artist of all time, and his lead over Wizkid, now past 15 million equivalent album sales himself, has stretched from about 30,000 to some 380,000 across the “Dai Dai” run. Asake is the third African artist on ChartMasters' 706-name board. Read the scope with the figure: four artists from African countries are on it, all of them from Nigeria, with Rema below these three (the board also tags Colombia's Beéle, 11.15M, as Afrobeats).",
  source:
    "Total equivalent album sales (EAS) on ChartMasters' daily Best-Selling Artists of All-Time board, all 706 rows read 21 October 2026: Burna Boy 15,539,000 (rank 530), Wizkid 15,159,000 (rank 538), Asake 11,445,000 (rank 648). The board's other African artists: Rema 10,005,000 (rank 706). Burna Boy's and Wizkid's streams are both stamped 19 October, a same-date pair; Asake's are stamped 18 September, so his figure trails his real total by some 31 days of streams. ChartMasters has not completed a CSPC sales study for any of the four, so all four totals are streaming-only estimates that would understate a full sales count. Artists are counted by nationality: Akon (rank 502, 16,887,000) is on the board, but he is an American artist, as ChartMasters also lists him, so he is not in this comparison.",
  answer:
    "Burna Boy is the best-selling African artist of all time by ChartMasters' count of equivalent album sales: 15.54M to Wizkid's 15.16M, with both artists' streams counted to 19 October 2026. Artists are counted by nationality, which is why Akon, an American artist, is not in the comparison.",
};

/**
 * The 4 Nov reading as it was live until 12 Dec: the strings the board and the
 * answer printed from EAS_READING that day, dumped from the code (8d3dccac)
 * before the 12 Dec edit.
 */
const SHIPPED_4_NOV = {
  entries: [
    { name: "Burna Boy", sub: "🇳🇬 Nigeria", value: "15.67M" },
    { name: "Wizkid", sub: "🇳🇬 Nigeria", value: "15.27M" },
    { name: "Asake", sub: "🇳🇬 Nigeria", value: "11.45M" },
  ],
  note: "Burna Boy is the best-selling African artist of all time, and his lead over Wizkid, now past 15 million equivalent album sales himself, has stretched from about 30,000 to some 406,000 across the “Dai Dai” run. Asake is the third African artist on ChartMasters' 708-name board. Read the scope with the figure: four artists from African countries are on it, all of them from Nigeria, with Rema below these three (the board also tags Colombia's Beéle, 11.24M, as Afrobeats).",
  source:
    "Total equivalent album sales (EAS) on ChartMasters' daily Best-Selling Artists of All-Time board, all 708 rows read 4 November 2026: Burna Boy 15,672,000 (rank 530), Wizkid 15,266,000 (rank 539), Asake 11,445,000 (rank 652). The board's other African artists: Rema 10,091,000 (rank 706). Burna Boy's and Wizkid's streams are both stamped 2 November, a same-date pair; Asake's are stamped 18 September, so his figure trails his real total by some 45 days of streams. ChartMasters has not completed a CSPC sales study for any of the four, so all four totals are streaming-only estimates that would understate a full sales count. Artists are counted by nationality: Akon (rank 500, 17,007,000) is on the board, but he is an American artist, as ChartMasters also lists him, so he is not in this comparison.",
  answer:
    "Burna Boy is the best-selling African artist of all time by ChartMasters' count of equivalent album sales: 15.67M to Wizkid's 15.27M, with both artists' streams counted to 2 November 2026. Artists are counted by nationality, which is why Akon, an American artist, is not in the comparison.",
};

/**
 * The 12 Dec reading as it was live until 23 Dec: the strings the board and the
 * answer printed from EAS_READING that day, dumped from the code before the
 * 23 Dec edit.
 */
const SHIPPED_12_DEC = {
  entries: [
    { name: "Burna Boy", sub: "🇳🇬 Nigeria", value: "16.03M" },
    { name: "Wizkid", sub: "🇳🇬 Nigeria", value: "15.57M" },
    { name: "Asake", sub: "🇳🇬 Nigeria", value: "11.45M" },
    { name: "Tems", sub: "🇳🇬 Nigeria", value: "11.36M" },
    { name: "Rema", sub: "🇳🇬 Nigeria", value: "10.38M" },
  ],
  note: "Burna Boy is the best-selling African artist of all time, and his lead over Wizkid, now past 15 million equivalent album sales himself, has stretched from about 30,000 to some 463,000 across the “Dai Dai” run. Asake is the third African artist on ChartMasters' 733-name board. Read the scope with the figure: these five are the only artists from any African country on it (the board also tags Colombia's Beéle, 11.47M, as Afrobeats).",
  source:
    "Total equivalent album sales (EAS) on ChartMasters' daily Best-Selling Artists of All-Time board, all 733 rows read 12 December 2026: Burna Boy 16,028,000 (rank 527), Wizkid 15,565,000 (rank 537), Asake 11,445,000 (rank 662), Tems 11,357,000 (rank 664), Rema 10,381,000 (rank 717). Burna Boy's and Wizkid's streams are both stamped 10 December, a same-date pair; Asake's are stamped 18 September, so his figure trails his real total by some 83 days of streams. ChartMasters has not completed a CSPC sales study for any of the five, so all five totals are streaming-only estimates that would understate a full sales count. Artists are counted by nationality: Akon (rank 501, 17,318,000) is on the board, but he is an American artist, as ChartMasters also lists him, so he is not in this comparison.",
  answer:
    "Burna Boy is the best-selling African artist of all time by ChartMasters' count of equivalent album sales: 16.03M to Wizkid's 15.57M, with both artists' streams counted to 10 December 2026. Artists are counted by nationality, which is why Akon, an American artist, is not in the comparison.",
};

describe("best-selling board: the 23 Dec 2026 reading", () => {
  it("holds the read's rows, every African artist on the board in board order", () => {
    // 23 Dec 2026 (12 Dec: 733 rows, the same five; 4 Nov: 708 rows, four
    // Nigerians; 21 Oct: 706 rows, the same four; 8 Oct: 1,014 rows, seven
    // Nigerians down to Fireboy DML at 854). Tems arrived between the 4 Nov and
    // 12 Dec reads. Every row is still at or above 10,000,000 (the last, Plan B,
    // 10,014,000), so Davido, Omah Lay and Fireboy DML are still off it.
    expect(EAS_READING.readOn).toBe("2026-12-23");
    expect(EAS_READING.boardSize).toBe(738);
    expect(EAS_READING.african.map((r) => [r.name, r.eas, r.rank, r.stamped])).toEqual([
      ["Burna Boy", 16_142_000, 527, "2026-12-21"],
      ["Wizkid", 15_654_000, 537, "2026-12-21"],
      ["Asake", 11_516_000, 660, "2026-12-21"],
      ["Tems", 11_450_000, 663, "2026-12-21"],
      ["Rema", 10_463_000, 713, "2026-12-21"],
    ]);
    // Paul, 12 Dec: "also update eas units top 5". The board had exactly five, and still has (23 Dec).
    expect(EAS_READING.shown).toBe(5);
    expect(EAS_READING.african).toHaveLength(EAS_READING.shown);
    // Board order is rank order is EAS order.
    const rows = EAS_READING.african;
    for (let i = 1; i < rows.length; i++) {
      expect(rows[i].rank).toBeGreaterThan(rows[i - 1].rank);
      expect(rows[i].eas).toBeLessThan(rows[i - 1].eas);
    }
    expect(rows.every((r) => r.country === "Nigeria" && r.streamingOnly)).toBe(true);
    // No rank past the board's last row.
    expect(Math.max(...rows.map((r) => r.rank))).toBeLessThanOrEqual(EAS_READING.boardSize);
    // Akon is above the leader, which is why the nationality line names him.
    expect(EAS_READING.akon.rank).toBeLessThan(rows[0].rank);
    expect(EAS_READING.akon.eas).toBeGreaterThan(rows[0].eas);
    expect([EAS_READING.akon.rank, EAS_READING.akon.eas]).toEqual([502, 17_409_000]);
    expect(EAS_READING.afrobeatsTagged).toEqual({ name: "Beéle", country: "Colombia", eas: 11_528_000 });
  });

  it("moves forward from the 12 Dec reading: totals cannot fall, the lead is the difference", () => {
    // The 12 Dec figures, from the source line as it was live.
    const was = (name: string) => Number(new RegExp(`${name} ([\\d,]+) \\(rank`).exec(SHIPPED_12_DEC.source)![1].replace(/,/g, ""));
    for (const r of EAS_READING.african) expect(r.eas, r.name).toBeGreaterThanOrEqual(was(r.name));
    const [first, second] = EAS_READING.african;
    expect(first.eas - was("Burna Boy")).toBe(114_000);
    expect(second.eas - was("Wizkid")).toBe(89_000);
    // The lead the note states is the two totals' difference, not a typed figure.
    const lead = first.eas - second.eas;
    expect(lead).toBe(488_000);
    expect(board.note).toContain(`to some ${lead.toLocaleString("en-US")} across`);
    expect(lead).toBeGreaterThan(was("Burna Boy") - was("Wizkid"));
  });

  it("dates both leaders by one stamp, because the answer says 'both' are counted to it", () => {
    const [first, second] = EAS_READING.african;
    expect(first.stamped).toBe(second.stamped);
    expect(EAS_STREAMS_COUNTED_TO).toBe("2026-12-21");
    expect(answer).toContain("counted to 21 December 2026");
  });

  it("prints the top five at the board's precision", () => {
    expect(board.entries).toEqual([
      { name: "Burna Boy", sub: "🇳🇬 Nigeria", value: "16.14M" },
      { name: "Wizkid", sub: "🇳🇬 Nigeria", value: "15.65M" },
      { name: "Asake", sub: "🇳🇬 Nigeria", value: "11.52M" },
      { name: "Tems", sub: "🇳🇬 Nigeria", value: "11.45M" },
      { name: "Rema", sub: "🇳🇬 Nigeria", value: "10.46M" },
    ]);
    expect(answer).toContain("16.14M to Wizkid's 15.65M");
  });

  it("the note states the 23 Dec lead and scope", () => {
    expect(board.note).toContain("his lead over Wizkid, now past 15 million equivalent album sales himself");
    expect(board.note).toContain("to some 488,000 across the “Dai Dai” run");
    expect(board.note).toContain("Asake is the third African artist on ChartMasters' 738-name board");
    // All five African artists on the board show, so the scope line says these
    // five are all of them (false on 8 Oct, 21 Oct and 4 Nov, when the board
    // had more African artists than it showed).
    expect(board.note).toContain("these five are the only artists from any African country on it");
    expect(board.note).not.toContain("below these");
    expect(board.note).toContain("Colombia's Beéle, 11.53M, as Afrobeats");
    // On the 8 Oct board, not on the 21 Oct one or since.
    for (const gone of ["Davido", "Omah Lay", "Fireboy DML"]) {
      expect(board.note).not.toContain(gone);
      expect(board.source).not.toContain(gone);
    }
  });

  it("the source line states the read, the ranks, the stamps, the method and the nationality rule", () => {
    const s = board.source;
    expect(s).toContain("all 738 rows read 23 December 2026");
    expect(s).toContain(
      "Burna Boy 16,142,000 (rank 527), Wizkid 15,654,000 (rank 537), Asake 11,516,000 (rank 660), Tems 11,450,000 (rank 663), Rema 10,463,000 (rank 713).",
    );
    expect(s).not.toContain("The board's other African artists");
    expect(s).toContain("Burna Boy's and Wizkid's streams are both stamped 21 December, a same-date pair");
    // Asake's stamp moved with everyone's on 23 Dec (18 Sep until 12 Dec), so nobody trails.
    expect(s).not.toContain("trails his real total");
    expect(s).toContain("any of the five, so all five totals are streaming-only estimates");
    expect(s).toContain("Akon (rank 502, 17,409,000) is on the board, but he is an American artist");
  });

  it("negative control: the 12 Dec strings as they were live fail the same checks", () => {
    expect(board.entries).not.toEqual(SHIPPED_12_DEC.entries);
    expect(SHIPPED_12_DEC.entries).toHaveLength(5);
    expect(SHIPPED_12_DEC.note).not.toContain("to some 488,000");
    expect(SHIPPED_12_DEC.note).not.toContain("738-name board");
    expect(SHIPPED_12_DEC.source).not.toContain("all 738 rows read 23 December 2026");
    expect(SHIPPED_12_DEC.source).not.toContain("both stamped 21 December");
    expect(SHIPPED_12_DEC.source).toContain("Asake's are stamped 18 September, so his figure trails his real total by some 83 days of streams");
    expect(SHIPPED_12_DEC.source).not.toContain("Akon (rank 502, 17,409,000)");
    expect(SHIPPED_12_DEC.answer).not.toContain("counted to 21 December 2026");
    expect(SHIPPED_12_DEC.answer).not.toContain("16.14M to Wizkid's 15.65M");
    // And the strings the code prints now are not the 12 Dec ones.
    expect(board.note).not.toBe(SHIPPED_12_DEC.note);
    expect(board.source).not.toBe(SHIPPED_12_DEC.source);
    expect(answer).not.toBe(SHIPPED_12_DEC.answer);
  });

  it("negative control: the 4 Nov strings as they were live fail the same checks", () => {
    expect(board.entries).not.toEqual(SHIPPED_4_NOV.entries);
    expect(SHIPPED_4_NOV.entries).toHaveLength(3);
    expect(SHIPPED_4_NOV.note).toContain("with Rema below these three");
    expect(SHIPPED_4_NOV.note).not.toContain("to some 488,000");
    expect(SHIPPED_4_NOV.note).not.toContain("738-name board");
    expect(SHIPPED_4_NOV.note).not.toContain("these five are the only artists from any African country on it");
    expect(SHIPPED_4_NOV.source).not.toContain("all 738 rows read 23 December 2026");
    expect(SHIPPED_4_NOV.source).not.toContain("both stamped 21 December");
    expect(SHIPPED_4_NOV.source).not.toContain("Akon (rank 502, 17,409,000)");
    expect(SHIPPED_4_NOV.answer).not.toContain("counted to 21 December 2026");
    expect(SHIPPED_4_NOV.answer).not.toContain("16.14M to Wizkid's 15.65M");
    // And the strings the code prints now are not the 4 Nov ones.
    expect(board.note).not.toBe(SHIPPED_4_NOV.note);
    expect(board.source).not.toBe(SHIPPED_4_NOV.source);
    expect(answer).not.toBe(SHIPPED_4_NOV.answer);
  });

  it("negative control: the 21 Oct strings as they were live fail the same checks", () => {
    expect(board.entries).not.toEqual(SHIPPED_21_OCT.entries);
    expect(SHIPPED_21_OCT.note).not.toContain("to some 488,000");
    expect(SHIPPED_21_OCT.note).not.toContain("738-name board");
    expect(SHIPPED_21_OCT.source).not.toContain("all 738 rows read 23 December 2026");
    expect(SHIPPED_21_OCT.source).not.toContain("both stamped 21 December");
    expect(SHIPPED_21_OCT.source).not.toContain("Akon (rank 502, 17,409,000)");
    expect(SHIPPED_21_OCT.answer).not.toContain("counted to 21 December 2026");
    expect(SHIPPED_21_OCT.answer).not.toContain("16.14M to Wizkid's 15.65M");
    // And the strings the code prints now are not the 21 Oct ones.
    expect(board.note).not.toBe(SHIPPED_21_OCT.note);
    expect(board.source).not.toBe(SHIPPED_21_OCT.source);
    expect(answer).not.toBe(SHIPPED_21_OCT.answer);
  });

  it("negative control: the 8 Oct strings as they were live fail the same checks", () => {
    expect(board.entries).not.toEqual(SHIPPED_8_OCT.entries);
    expect(SHIPPED_8_OCT.note).not.toContain("to some 488,000");
    expect(SHIPPED_8_OCT.note).not.toContain("738-name board");
    expect(SHIPPED_8_OCT.note).toContain("Fireboy DML");
    expect(SHIPPED_8_OCT.source).not.toContain("all 738 rows read 23 December 2026");
    expect(SHIPPED_8_OCT.source).not.toContain("both stamped 21 December");
    expect(SHIPPED_8_OCT.source).not.toContain("Akon (rank 502, 17,409,000)");
    expect(SHIPPED_8_OCT.answer).not.toContain("counted to 21 December 2026");
    expect(SHIPPED_8_OCT.answer).not.toContain("16.14M to Wizkid's 15.65M");
    // And the strings the code prints now are not the 8 Oct ones.
    expect(board.note).not.toBe(SHIPPED_8_OCT.note);
    expect(board.source).not.toBe(SHIPPED_8_OCT.source);
    expect(answer).not.toBe(SHIPPED_8_OCT.answer);
  });

  it("negative control: the 30 Sep note and source as shipped fail the same checks", () => {
    expect(SHIPPED_30_SEP.note).not.toContain("to some 488,000");
    expect(SHIPPED_30_SEP.note).not.toContain("738-name board");
    expect(SHIPPED_30_SEP.note).toContain("the only artists from any African country");
    expect(SHIPPED_30_SEP.source).not.toContain("all 738 rows read 23 December 2026");
    expect(SHIPPED_30_SEP.source).not.toContain("both stamped 21 December");
    expect(SHIPPED_30_SEP.source).not.toContain("Akon (rank 502, 17,409,000)");
  });
});

describe("best-selling board: nothing in the board block is typed", () => {
  const src = readFileSync(join(process.cwd(), "app/data/africasBiggest.ts"), "utf8");
  const start = src.indexOf(`id: "best-selling-african-artist-eas"`);
  const block = src.slice(start, src.indexOf("source: easSource", start));
  /** Figures typed outside comments: "15,414,000", "354,000", "15.41M". */
  const typedFigures = (code: string) =>
    code
      .replace(/\/\*[\s\S]*?\*\//g, "")
      .replace(/^\s*\/\/.*$/gm, "")
      .match(/\d{1,3}(?:,\d{3})+|\d+\.\d+M/g) ?? [];

  it("the rows, note and source come from EAS_READING", () => {
    expect(start).toBeGreaterThan(-1);
    expect(block).toContain("entries: easEntries");
    expect(block).toContain("note: easNote");
    expect(typedFigures(block)).toEqual([]);
  });

  it("negative control: the rows and note as they shipped on 30 Sep are caught", () => {
    const shipped = `${SHIPPED_30_SEP.entries}\n    note: ${JSON.stringify(SHIPPED_30_SEP.note)},`;
    expect(typedFigures(shipped)).toEqual(["15.34M", "30,000", "339,000", "11.02M"]);
  });
});

describe("the 8 Oct 2026 feed entry quotes the 8 Oct reading", () => {
  const entry = updates.find((u) => u.date === "2026-10-08" && /best-selling African artist/.test(u.text));
  const checks = (text: string) => [
    text.includes("15.41 million equivalent album sales"),
    text.includes("Wizkid's 15.06M"),
    text.includes("a 354,000 lead"),
    text.includes("both counted to 6 October"),
  ];

  it("exists, is about Burna Boy, and states the figures, the lead and the stamp", () => {
    expect(entry).toBeDefined();
    expect(entry!.text).toContain("Burna Boy");
    expect(entry!.href).toBe("/records/africas-biggest");
    expect(checks(entry!.text)).toEqual([true, true, true, true]);
  });

  it("negative control: the 30 Sep entry, from the older reading, fails every check", () => {
    const shipped = updates.find((u) => u.date === "2026-09-30" && /best-selling African artist/.test(u.text))!.text;
    expect(shipped).toBe(
      "Still the best-selling African artist of all time: ChartMasters has Burna Boy on 15.34 million equivalent album sales to Wizkid's 15.00M, a 339,000 lead, both counted to 28 September.",
    );
    expect(checks(shipped)).toEqual([false, false, false, false]);
  });
});

describe("the 12 Dec 2026 feed entry quotes the 12 Dec reading", () => {
  const entry = updates.find((x) => x.date === "2026-12-12" && /^Past 16 million/.test(x.text));
  // The 12 Dec reading, typed: the entry is a dated snapshot and keeps its own figures whatever the board says later.
  const [first, second] = [{ eas: 16_028_000 }, { eas: 15_565_000 }];
  const n = (v: number) => v.toLocaleString("en-US");
  // Typed in the entry (a dated snapshot), checked against the reading here.
  const checks = (text: string) => [
    text.includes(`Burna Boy on ${n(first.eas)} equivalent album sales`),
    text.includes(`Wizkid's ${n(second.eas)}`),
    text.includes(`a gap of ${n(first.eas - second.eas)}`),
    text.includes("both counted to 10 December"),
  ];

  it("exists, is about Burna Boy, and states the figures, the gap and the stamp", () => {
    expect(entry).toBeDefined();
    expect(entry!.href).toBe("/records/africas-biggest");
    expect(first.eas).toBeGreaterThan(16_000_000);
    expect(SHIPPED_4_NOV.source).toContain("Burna Boy 15,672,000");
    expect(SHIPPED_12_DEC.source).toContain(`Burna Boy ${n(first.eas)} (rank 527), Wizkid ${n(second.eas)} (rank 537)`);
    expect(checks(entry!.text)).toEqual([true, true, true, true]);
  });

  it("negative control: the 30 Aug 'Past 15 million' entry fails every check", () => {
    const shipped = updates.find((x) => x.date === "2026-08-30" && /^Past 15 million/.test(x.text))!.text;
    expect(shipped).toBe(
      "Past 15 million: ChartMasters' all-time board now has Burna Boy on 15,011,000 equivalent album sales to Wizkid's 14,758,000, a gap of 253,000.",
    );
    expect(checks(shipped)).toEqual([false, false, false, false]);
  });
});
