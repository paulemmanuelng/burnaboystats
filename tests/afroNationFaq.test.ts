import { faqs } from "../app/data/faqs";
import { festivals } from "../app/data/tours";

/**
 * "How many times has Burna Boy headlined Afro Nation?" (23 Dec 2026). The
 * count came from the rows and the places after it were typed, so the row for
 * Accra 2019 made it "8 times" over a list of seven. Both now come from the
 * rows; this holds the list to the count.
 */
describe("the Afro Nation answer", () => {
  const rows = festivals.filter((f) => f.name === "Afro Nation");
  const answer = faqs.find((f) => f.q === "How many times has Burna Boy headlined Afro Nation?")!.a;

  it("names every edition it counts, and no more", () => {
    expect(answer).toContain(`headlined Afro Nation ${rows.length} times`);
    const years = /editions in Portugal \(([^)]*)\)/.exec(answer)![1].split(/, | and /);
    const cities = answer.split("), plus ")[1].match(/\p{Lu}[\p{L}’' -]*?(?= in \d{4}| and \p{Lu}|, \p{Lu})/gu)!;
    expect(years).toEqual(rows.filter((f) => f.location.endsWith("Portugal")).map((f) => f.year));
    expect([...cities].sort()).toEqual(rows.filter((f) => !f.location.endsWith("Portugal")).map((f) => f.location.split(",")[0]).sort());
    expect(years.length + cities.length).toBe(rows.length);
  });
});
