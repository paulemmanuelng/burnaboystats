import { compareView } from "../app/lib/boardFeeds/compare";
import { certCountryCodes, countryLead, countrySlug, priceCountry, type CountryBoard } from "../app/lib/certCountry";
import { comparableArtists } from "../app/lib/certUnits";
import { numberWord } from "../app/lib/homeData";

/**
 * The first sentence of a country's page: who leads there, by how much, and who
 * is next (23 Dec 2026). The page opened on how its figures are worked out.
 */

const ROSTER = numberWord(comparableArtists.length).toLowerCase();
const LEADS_ONLY = { includeNigeria: true, includeFeatures: false };
const n = (x: number) => x.toLocaleString("en-US");
const and = (xs: string[]) => xs.join(", ").replace(/, ([^,]*)$/, " and $1");

/** A country's page with other artists in its table: [name, units, how many certifications they come from, how many more have no price]. */
type Row = [name: string, units: number, counted: number, notCounted?: number];
const table = (code: string, rows: Row[], also: Partial<CountryBoard> = {}): CountryBoard => {
  const real = priceCountry(code);
  const lines = rows.map(([name, units, counted, notCounted = 0]) => ({
    artist: { ...comparableArtists[0], name, slug: name },
    units,
    counted,
    notCounted,
    plaques: counted + notCounted,
    plaqueList: [],
    top: null,
  }));
  return { ...real, programs: [{ ...real.programs[0], lines }], artists: rows.length, counted: rows.reduce((sum, r) => sum + r[2], 0), ...also };
};

describe("who leads in a country, in one sentence", () => {
  it("a leader and the artist after them", () => {
    expect(countryLead(table("UK", [["Burna Boy", 14_360_000, 31], ["Wizkid", 9_500_000, 24], ["Rema", 1_000_000, 3]]), ROSTER)).toBe(
      "Burna Boy leads in the United Kingdom, with at least 14,360,000 certified units from 31 certifications; Wizkid is next, with at least 9,500,000.",
    );
    expect(countryLead(table("SE", [["Wizkid", 840_000, 1], ["Burna Boy", 810_000, 9]]), ROSTER)).toBe(
      "Wizkid leads in Sweden, with at least 840,000 certified units from 1 certification; Burna Boy is next, with at least 810,000.",
    );
  });

  it("artists on the same units share the place, first or second, with the units said once", () => {
    expect(countryLead(table("GR", [["Tyla", 18_000, 3], ["Wizkid", 18_000, 1], ["Rema", 6_000, 1]]), ROSTER)).toBe("Tyla and Wizkid are level at the top in Greece, with at least 18,000 certified units each.");
    expect(countryLead(table("SK", [["Burna Boy", 7_834, 1], ["Rema", 7_834, 1], ["Tems", 7_834, 1]]), ROSTER)).toBe(
      "Burna Boy, Rema and Tems are level at the top in Slovakia, with at least 7,834 certified units each.",
    );
    expect(countryLead(table("NL", [["CKay", 232_558, 2], ["Burna Boy", 130_232, 2], ["Tyla", 130_232, 1], ["Rema", 60_000, 1]]), ROSTER)).toBe(
      "CKay leads in the Netherlands, with at least 232,558 certified units from 2 certifications; Burna Boy and Tyla are next, with at least 130,232 each.",
    );
  });

  it("one artist alone, out of however many the Board has", () => {
    const alone = table("FI", [["Wizkid", 120_000, 1]]);
    expect(countryLead(alone, "twenty")).toBe("Wizkid is the only one of the twenty certified in Finland, with at least 120,000 certified units from 1 certification.");
    expect(countryLead(alone, "twenty-five")).toBe("Wizkid is the only one of the twenty-five certified in Finland, with at least 120,000 certified units from 1 certification.");
  });

  it("where no certification has a price nobody leads: who is certified, and for how many", () => {
    expect(countryLead(table("CO", [["Burna Boy", 0, 0, 1], ["Rema", 0, 0, 1]]), ROSTER)).toBe("Burna Boy and Rema are certified in Colombia, with 1 certification each.");
    expect(countryLead(table("CO", [["Burna Boy", 0, 0, 2], ["Rema", 0, 0, 1], ["Tyla", 0, 0, 1]]), ROSTER)).toBe("Burna Boy (2 certifications), Rema (1) and Tyla (1) are certified in Colombia.");
    expect(countryLead(table("CO", [["Rema", 0, 0, 2]]), "twenty")).toBe("Rema is the only one of the twenty certified in Colombia, with 2 certifications.");
  });

  it("the certifications beside the units are the ones those units come from, and an artist with none of those isn't next", () => {
    expect(countryLead(table("TR", [["Tyla", 225_000, 1, 2], ["Burna Boy", 75_000, 1, 1]]), ROSTER)).toBe(
      "Tyla leads in Turkey, with at least 225,000 certified units from 1 certification; Burna Boy is next, with at least 75,000.",
    );
    expect(countryLead(table("TR", [["Tyla", 225_000, 1], ["Burna Boy", 0, 0, 1]]), ROSTER)).toBe("Tyla leads in Turkey, with at least 225,000 certified units from 1 certification.");
  });

  it("two lists in one country: the sentence names its own, and one artist on it isn't 'the only one certified' there", () => {
    const [own, latin] = priceCountry("US").programs;
    const two = (rows: Row[]) => {
      const us = table("US", rows);
      return { ...us, programs: [{ ...own, lines: us.programs[0].lines }, latin], artists: rows.length + 1 };
    };
    expect(countryLead(two([["Wizkid", 25_000_000, 10], ["Tems", 20_500_000, 7]]), ROSTER)).toBe(
      "Wizkid leads in the United States on RIAA's own list, with at least 25,000,000 certified units from 10 certifications; Tems is next, with at least 20,500,000.",
    );
    expect(countryLead(two([["Wizkid", 25_000_000, 10]]), ROSTER)).toBe("Wizkid leads in the United States on RIAA's own list, with at least 25,000,000 certified units from 10 certifications.");
    expect(countryLead(two([["Tems", 5_000_000, 2], ["Wizkid", 5_000_000, 1]]), ROSTER)).toBe("Tems and Wizkid are level at the top in the United States on RIAA's own list, with at least 5,000,000 certified units each.");
  });

  it("with featured appearances off the sentence says its counts are of lead credits", () => {
    expect(countryLead(table("CA", [["Rema", 960_000, 4], ["Tems", 800_000, 5]], { options: LEADS_ONLY }), ROSTER)).toBe(
      "On lead credits, Rema leads in Canada, with at least 960,000 certified units from 4 certifications; Tems is next, with at least 800,000.",
    );
    // Every certification there is a guest's: the page has its own words for an empty table.
    expect(countryLead(table("CA", [], { programs: [], options: LEADS_ONLY }), ROSTER)).toBeNull();
  });
});

describe("on every country's page", () => {
  it.each(certCountryCodes())("%s: the heading names the country, and the intro opens on what the table's first places say", (code) => {
    for (const feat of [undefined, "0"]) {
      const board = priceCountry(code, feat ? LEADS_ONLY : undefined);
      const view = compareView({ mode: "country", country: countrySlug(code), feat });
      expect(view.words.h1).toBe(`Afrobeats certifications in ${board.inSentence}`);
      const intro = view.words.lede!.before;
      if (board.plaques === 0) {
        expect(intro).toMatch(/^Every certification the .+ is a featured appearance\./);
        continue;
      }
      const opens = countryLead(board, ROSTER)!;
      expect(intro.startsWith(`${opens} Every certification the ${ROSTER} artists hold in ${board.inSentence}`), intro).toBe(true);
      // Read off the table, first place and second, not off the function.
      const [first, ...rest] = [...new Set(board.programs[0].lines.map((l) => l.units))].filter((u) => u > 0);
      const at = (units: number) => board.programs[0].lines.filter((l) => l.units === units);
      const names = (units: number) => and(at(units).map((l) => l.artist.name));
      if (first === undefined) {
        for (const l of board.programs[0].lines) expect(opens).toContain(l.artist.name);
        expect(opens).not.toMatch(/ leads | level |unit/);
      } else {
        expect(opens).toContain(`at least ${n(first)} certified units`);
        expect(opens).toContain(`${names(first)} ${at(first).length > 1 ? "are level at the top" : board.artists === 1 ? "is the only one of" : "leads"} `);
        if (at(first).length === 1 && rest.length > 0) expect(opens).toContain(`; ${names(rest[0])} ${at(rest[0]).length > 1 ? "are" : "is"} next, with at least ${n(rest[0])}`);
      }
      expect(opens.startsWith("On lead credits, ")).toBe(feat === "0");
      expect(opens).not.toMatch(/undefined|null|NaN|\bat least 0\b| {2}/);
    }
  });
});
