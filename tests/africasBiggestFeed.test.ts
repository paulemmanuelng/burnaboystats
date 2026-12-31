import { describe, expect, it } from "vitest";
import { GET } from "../app/api/v1/africas-biggest/route";
import {
  AB_GROUPS,
  amountOf,
  countryOfFlag,
  curly,
  longDate,
  spelled,
  type AbBoard,
  type AbRow,
  type AfricasBiggestData,
} from "../app/lib/boardFeeds/africasBiggest";
import { FEED_SCHEMAS, schemaErrors } from "../app/lib/boardFeeds/schema";
import { afrobeatsArtists } from "../app/data/afrobeats";
import { SPOTIFY_TOP_ARTISTS_DAILY, statBoxes } from "../app/data/africasBiggest";
import { OFF_BOARD_AWARD_WINS } from "../app/data/awardShowWins";
import { FIRST_WEEK_READING, YOUTUBE_AUDIENCE_READING } from "../app/data/africasBiggestReadings";
import { hot100Artists } from "../app/data/hot100Weeks";
import { roleOf, roster500, snapshot500, streams500, THRESHOLD_500M } from "../app/data/african500m";

const res = GET();
const body = (await res.json()) as { endpoint: string; dataAsOf: string; data: AfricasBiggestData };
const d = body.data;
const boards: AbBoard[] = d.groups.flatMap((g) => g.boards);
const rowsOf = (b: AbBoard): AbRow[] => [...b.rows, ...(b.years ?? []).flatMap((y) => y.rows)];
const board = (id: string) => {
  const b = boards.find((x) => x.id === id);
  if (!b) throw new Error(`no ${id}`);
  return b;
};
const slugs = new Set(["burna-boy", ...afrobeatsArtists.map((a) => a.slug)]);

describe("Africa's Biggest feed: the envelope", () => {
  it("answers at its endpoint and validates against the schema it publishes", () => {
    expect(res.status).toBe(200);
    expect(body.endpoint).toBe("/api/v1/africas-biggest");
    expect(schemaErrors(FEED_SCHEMAS["africas-biggest"], body)).toEqual([]);
  });

  it("is as of its newest reading, the date the page calls Last read", () => {
    const reads = boards.map((b) => b.date).filter((x) => x?.label === "Read").map((x) => x!.iso);
    expect(d.figures.lastRead.iso).toBe(reads.sort().at(-1));
    expect(body.dataAsOf).toBe(d.figures.lastRead.iso);
  });
});

describe("Africa's Biggest feed: the leaderboards", () => {
  it("holds thirty-three in seven groups, in the page's order", () => {
    expect(d.groups.map((g) => g.id)).toEqual(AB_GROUPS.map((g) => g.id));
    expect(d.groups.map((g) => g.name)).toEqual(["Sales and box office", "Billboard and UK charts", "Spotify streams", "Spotify charts", "YouTube", "Apple Music", "Awards"]);
    expect(boards.length).toBe(33);
    expect(d.figures.leaderboards).toBe(33);
    expect(new Set(boards.map((b) => b.id)).size).toBe(33);
    expect(d.groups.map((g) => g.boards.length)).toEqual([3, 8, 10, 4, 1, 1, 6]);
  });

  it("leaves out the world's leaderboards and the one that counts Nigerian artists only", () => {
    for (const gone of ["youtube-audience-world", "fastest-to-a-billion-youtube", "daily-peak-streams-ng", "youtube-music-audience-peak"])
      expect(boards.some((b) => b.id === gone), gone).toBe(false);
    const scoped = statBoxes.filter((b) => b.scope !== "AFRICA").map((b) => b.id);
    for (const b of boards) expect(scoped.includes(b.id) && b.id !== "spotify-top-artists-peak", b.id).toBe(false);
  });

  it("ranks every row by its figure: ties share the first place of their run", () => {
    for (const b of boards) {
      const lists = b.kind === "years" ? (b.years ?? []).filter((y) => y.figures).map((y) => y.rows) : [b.rows];
      for (const rows of lists)
        rows.forEach((r, i) => {
          const first = rows.findIndex((q) => q.figure === r.figure);
          expect(r.rank, `${b.id} ${r.name}`).toBe(first + 1);
          expect(r.tie, `${b.id} ${r.name}`).toBe(rows.filter((q) => q.figure === r.figure).length > 1);
          if (i > 0) expect(r.rank).toBeGreaterThanOrEqual(rows[i - 1].rank);
        });
    }
  });

  it("gives a chart place no bar and every amount one, never larger than its leader's", () => {
    for (const b of boards) {
      if (b.kind === "place") for (const r of b.rows) expect([r.value?.startsWith("No. "), r.amount], `${b.id} ${r.name}`).toEqual([true, null]);
      if (b.kind === "amount") {
        const top = b.rows[0].amount ?? 0;
        for (const r of b.rows) {
          expect(r.amount, `${b.id} ${r.name}`).toBeGreaterThan(0);
          expect(r.amount!).toBeLessThanOrEqual(top);
        }
      }
    }
  });

  it("names every artist's country from the flag, and links only to a Board page that exists", () => {
    for (const b of boards)
      for (const r of rowsOf(b)) {
        expect(r.country, `${b.id} ${r.name}`).toBe(countryOfFlag(r.flag));
        expect(r.country).not.toMatch(/^[A-Z]{2}$/);
        if (r.board) expect(slugs.has(r.board), `${b.id} ${r.name} → ${r.board}`).toBe(true);
      }
    // Real names, typed: the artists with no page are no link.
    // Libianca was here until 31 Dec 2026, when she joined the Board.
    for (const name of ["Hugh Masekela", "Seether", "Miriam Makeba", "Freshlyground"]) {
      const rows = boards.flatMap(rowsOf).filter((r) => r.name === name);
      for (const r of rows) expect(r.board, name).toBeNull();
    }
    expect(boards.flatMap(rowsOf).find((r) => r.name === "Wizkid")?.board).toBe("wizkid");
  });

  it("says under every leaderboard where it was read and when, naming the month", () => {
    for (const b of boards) {
      expect(b.source.length, b.id).toBeGreaterThan(0);
      expect(b.date, b.id).not.toBeNull();
      expect(b.date!.long, b.id).toMatch(/^(\d{1,2} )?(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec|January|February|March|April|June|July|August|September|October|November|December) \d{4}$/);
    }
    expect(longDate("2026-11-04")).toBe("4 Nov 2026");
    expect(longDate("2026-08")).toBe("August 2026");
  });

  it("names no source that only a chart-tracking account published", () => {
    for (const b of boards) expect(b.source, b.id).not.toMatch(/chart-tracking|streaming trackers/i);
  });

  it("sets quotes and apostrophes curly, with one spelling for each song", () => {
    const words = boards.flatMap((b) => [b.title, b.counts, b.note ?? "", b.words, ...rowsOf(b).map((r) => r.line ?? "")]);
    for (const w of words) expect(w, w).not.toMatch(/["']/);
    const lines = boards.filter((b) => b.id !== "most-500m-stream-songs").flatMap((b) => rowsOf(b).map((r) => r.line ?? ""));
    for (const l of lines) {
      expect(l, l).not.toContain("Wait For U");
      expect(l, l).not.toContain("Love Nwantiti");
    }
    expect(curly(`"Dai Dai" and Spotify's`)).toBe("“Dai Dai” and Spotify’s");
  });
});

describe("Africa's Biggest feed: the readings of its own", () => {
  it("shows the two first weeks a source publishes, and no more", () => {
    const b = board("biggest-spotify-debut");
    expect(b.rows.map((r) => [r.name, r.line, r.value])).toEqual(FIRST_WEEK_READING.rows.map((r) => [r.name, r.album, `${+(r.streams / 1e6).toFixed(2)}M`]));
    expect(b.rows.map((r) => r.value)).toEqual(["55.98M", "52.8M"]);
    expect([b.source, b.date?.long]).toEqual(["HypeTribe", "23 Dec 2026"]);
  });

  it("ranks YouTube's monthly audience as the artists' pages print it", () => {
    const b = board("youtube-music-audience");
    const top = [...YOUTUBE_AUDIENCE_READING.rows].sort((x, y) => y.audience - x.audience).slice(0, 5);
    expect(b.rows.map((r) => r.name)).toEqual(top.map((r) => r.name));
    expect(b.rows[0].value).toBe("582M");
    expect(b.title).toBe("Biggest monthly audience on YouTube");
  });

  it("finds the best place on Spotify's daily artists chart for every African artist the reading found", () => {
    const b = board("spotify-top-artists-peak");
    const field = [SPOTIFY_TOP_ARTISTS_DAILY.peak, ...SPOTIFY_TOP_ARTISTS_DAILY.field.map((f) => f.peak)].sort((x, y) => x - y).slice(0, 5);
    expect(b.rows.map((r) => r.value)).toEqual(field.map((p) => `No. ${p}`));
    expect(b.rows[0].name).toBe("Asake");
    expect(b.counts).toContain("October 2021");
  });

  it("counts the highest song on Spotify's chart from the start of Spotify's own archive, and says so", () => {
    const b = board("highest-spotify-global-peak");
    expect(b.counts).toContain("since January 2017");
    expect(b.note).toBe("Counted from 1 January 2017, where Spotify’s own chart archive starts. Before it, in 2016, “One Dance” had 101 days at No. 1.");
    expect(b.rows.find((r) => r.name === "Wizkid")?.value).toBe("No. 5");
    expect(b.source).toBe("Spotify Charts, kworb");
  });

  it("gives each artist on the most streamed song leaderboard one row: the biggest song they are on", () => {
    const b = board("most-streamed-song");
    expect(b.rows.length).toBe(10);
    expect(new Set(b.rows.map((r) => r.name)).size).toBe(10);
    expect(b.rows[0].line).toMatch(/^featured on “One Dance”/);
  });
});

describe("Africa's Biggest feed: the three added 23 Dec 2026, from rows the feed already reads", () => {
  const hot100 = (name: string) => hot100Artists.find((a) => a.name === name)!;

  it("counts top 10s on the Hot 100 off the Billboard rows of the weeks leaderboard, a song for every artist it credits", () => {
    const b = board("most-hot-100-top-10s");
    expect([b.group, b.title, b.source, b.date]).toEqual(["billboard", "Most top 10s on the Billboard Hot 100", board("most-hot-100-weeks").source, board("most-hot-100-weeks").date]);
    expect(b.rows.map((r) => [r.name, r.value, r.rank])).toEqual([
      ["Wizkid", "2", 1],
      ["Tems", "2", 1],
      ["Hugh Masekela", "1", 3],
      ["Rema", "1", 3],
      ["Tyla", "1", 3],
    ]);
    for (const r of b.rows) expect(r.amount, r.name).toBe(hot100(r.name).songs.filter((s) => s.peak <= 10).length);
    // Everyone else on the Hot 100 rows has none: the five are every African artist with a top 10.
    expect(hot100Artists.filter((a) => a.songs.some((s) => s.peak <= 10)).length).toBe(5);
    expect(b.rows[1].line).toBe("“Essence” (with Wizkid & Justin Bieber) · “Wait for U” (with Future & Drake)");
  });

  it("gives each artist one row on the longest run: the song that stayed longest", () => {
    const b = board("hot-100-longest-run");
    expect(b.rows.map((r) => [r.name, r.value, r.line])).toEqual([
      ["Rema", "57 weeks", "“Calm Down” (with Selena Gomez)"],
      ["Tems", "41 weeks", "“Wait for U” (with Future & Drake)"],
      ["Wizkid", "36 weeks", "“One Dance” (with Drake & Kyla)"],
      ["CKay", "29 weeks", "“love nwantiti (ah ah ah)”"],
      ["Tyla", "29 weeks", "“Water”"],
    ]);
    for (const r of b.rows) expect(r.amount, r.name).toBe(Math.max(...hot100(r.name).songs.map((s) => s.weeks)));
    // Sixth is Burna Boy's 26 weeks: no African song outside the five has run longer.
    const longest = hot100Artists.map((a) => Math.max(0, ...a.songs.map((s) => s.weeks))).sort((x, y) => y - x);
    expect(longest.slice(0, 6)).toEqual([57, 41, 36, 29, 29, 26]);
  });

  it("gives each artist one row on the most streamed own song: features left out, filed as the 500M board files them", () => {
    const b = board("most-streamed-own-song");
    expect([b.group, b.source]).toEqual(["spotify-streams", "kworb"]);
    // Worked out again here from the same kworb pages and the same filing.
    const want = roster500.artists
      .flatMap((a) => {
        const own = (snapshot500.pages[a.spotifyId]?.songs ?? []).filter((s) => roleOf(a, s).role === "lead");
        return own.length ? [{ name: a.name, streams: Math.max(...own.map((s) => s.streams)) }] : [];
      })
      .sort((x, y) => y.streams - x.streams)
      .slice(0, 10);
    expect(b.rows.map((r) => [r.name, r.value])).toEqual(want.map((w) => [w.name, streams500(w.streams)]));
    // Complete: every row is past 500 million, above which the roster holds every African artist's songs.
    expect(want.at(-1)!.streams).toBeGreaterThanOrEqual(THRESHOLD_500M);
    expect(b.rows.slice(0, 3).map((r) => [r.name, r.line])).toEqual([
      ["Rema", "“Calm Down” (with Selena Gomez)"],
      ["Tyla", "“Water”"],
      ["Tems", "“Wait for U” (with Future & Drake)"],
    ]);
    for (const r of b.rows) expect(r.line ?? "", r.name).not.toMatch(/^featured on|feat\./);
    // Their biggest songs are features ("One Dance", "Waka Waka"), and nothing of their own is in the ten.
    expect(b.rows.some((r) => r.name === "Wizkid" || r.name === "Freshlyground")).toBe(false);
  });

  it("adds Rema to the answer, for the longest run, and shows the shared top 10s in the table only", () => {
    expect(d.answer.text).toContain("Rema has had the longest run on the Billboard Hot 100");
    const top10s = d.measures.find((m) => m.board === "most-hot-100-top-10s")!;
    expect([top10s.leader, top10s.figure]).toEqual(["Wizkid and Tems", "2"]);
    expect(d.measures.find((m) => m.board === "most-streamed-own-song")?.leader).toBe("Rema");
  });
});

describe("Africa's Biggest feed: the award leaderboards, every show's winners read 23 Dec 2026", () => {
  const AWARDS = ["most-vma-wins", "most-ama-wins", "most-ema-wins", "most-afrima-wins"] as const;
  const line = (id: string) => board(id).rows.map((r) => `${r.rank}${r.tie ? "=" : ""} ${r.name} ${r.value}`).join(" · ");

  it("count every win at the show, the first three places through ties", () => {
    expect(line("most-vma-wins")).toBe("1 Tyla 2 · 2= Rema 1 · 2= Wizkid 1");
    expect(line("most-ama-wins")).toBe("1 Tyla 3 · 2= Tems 2 · 2= Wizkid 2");
    expect(line("most-ema-wins")).toBe("1= Diamond Platnumz 3 · 1= Tyla 3 · 3= Ahmed Soultan 2 · 3= Burna Boy 2 · 3= D’banj 2 · 3= Davido 2 · 3= Wizkid 2");
    expect(line("most-afrima-wins")).toBe("1 Davido 12 · 2 Diamond Platnumz 10 · 3 Wizkid 9");
  });

  it("take the Board's artists' wins from their Career pages, and link only them", () => {
    const onBoard = new Set(["Burna Boy", ...afrobeatsArtists.map((a) => a.name)]);
    for (const id of AWARDS) {
      for (const r of board(id).rows) expect(r.board !== null, `${id} ${r.name}`).toBe(onBoard.has(r.name));
      expect(board(id).source.startsWith("Career Records"), id).toBe(true);
      expect(board(id).date).toEqual({ label: "Read", iso: "2026-12-23", long: "23 Dec 2026" });
    }
    for (const w of OFF_BOARD_AWARD_WINS) {
      expect(onBoard.has(w.name), w.name).toBe(false);
      expect(w.source[1], `${w.name} ${w.year} ${w.category}`).toMatch(/^https:\/\//);
    }
  });

  it("put Davido and Tyla in the answer, each for the show they lead alone", () => {
    expect(d.answer.text).toContain("Davido has won the most All Africa Music Awards");
    expect(d.answer.text).toContain("Tyla has won the most MTV Video Music Awards");
    expect(d.measures.find((m) => m.board === "most-ema-wins")?.leader).toBe("Diamond Platnumz and Tyla");
  });
});

describe("Africa's Biggest feed: the answer and its measures", () => {
  it("gives one line to each artist who leads a measure alone, in alphabetical order, never a score", () => {
    const text = d.answer.text;
    expect(text.startsWith("It depends on what you count. ")).toBe(true);
    expect(text).not.toMatch(/\b\d+ of \d+\b|\bleads\b/);
    const sole = [...new Set(d.measures.filter((m) => !/ and |artists$/.test(m.leader)).map((m) => m.leader))];
    const named = sole.map((n) => [n, text.indexOf(`${n} `)] as const);
    for (const [n, at] of named) expect(at, n).toBeGreaterThan(0);
    const order = [...named].sort((x, y) => x[1] - y[1]).map(([n]) => n);
    expect(order).toEqual([...sole].sort((x, y) => x.localeCompare(y, "en")));
  });

  it("reads each measure off its leaderboard, in the page's order", () => {
    const at = (id: string) => boards.findIndex((b) => b.id === id);
    const idx = d.measures.map((m) => at(m.board));
    expect(idx.every((i) => i >= 0)).toBe(true);
    expect([...idx].sort((x, y) => x - y)).toEqual(idx);
    for (const m of d.measures) {
      const b = board(m.board);
      const rows = b.kind === "years" ? (b.years ?? []).find((y) => y.figures && !y.soFar)!.rows : b.rows;
      expect(m.figure, m.board).toBe(rows[0].figure);
    }
    expect(d.measures.find((m) => m.board === "billboard-hot-100-peak")?.leader).toBe("Hugh Masekela, Wizkid and Tems");
    expect(d.measures.find((m) => m.board === "most-500m-stream-songs")?.next).toMatch(/^[A-Z][a-z]+ artists, \d+$/);
  });

  it("asks the page's thirteen questions, the first answered in the answer's own words", () => {
    // Ten from 30 Dec 2026, when the highest-grossing African artist joined;
    // twelve that day, with the most Grammy and the most BET Awards, and
    // thirteen with the most weeks on the Billboard Global 200.
    expect(d.questions.length).toBe(13);
    expect(d.questions[0]).toEqual({ q: d.answer.question, a: d.answer.text });
    for (const q of d.questions) expect(q.a, q.q).not.toMatch(/undefined|null|NaN/);
  });

  it("spells figures out in a sentence", () => {
    expect(spelled("12.0B")).toBe("12.0 billion");
    expect(spelled("55.98M")).toBe("55.98 million");
    expect(spelled("$50.95M")).toBe("$50.95 million");
    expect(amountOf("$50.95M")).toBe(50.95e6);
    expect(amountOf("$917K")).toBe(917e3);
    expect(amountOf("162 weeks")).toBe(162);
    expect(amountOf("No. 1")).toBeNull();
  });
});
