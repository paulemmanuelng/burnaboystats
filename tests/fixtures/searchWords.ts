/**
 * Reading a title or a description the way a visitor does: the numbers in it,
 * the counts whose noun disagrees with them, and the words the site doesn't
 * use. Shared by the tests of the Board's search words, over the real pages
 * (tests/boardWords.test.ts) and over made-up figures
 * (tests/boardSnippets.test.ts).
 */

/** "256", "72,037,500": a comma belongs to it only before three figures. */
const NUMBER = "\\d{1,3}(?:,\\d{3})+|\\d+";

/** A line without what it quotes: a song's or a film's name can hold any word
 *  and any number. */
export const plain = (line: string): string => line.replace(/“[^”]*”/g, "“”");

export const numbersIn = (line: string): string[] => [...plain(line).matchAll(new RegExp(NUMBER, "g"))].map((m) => m[0]);

/** Every noun these lines count, one and many. */
const NOUNS: readonly (readonly [one: string, many: string])[] = [
  ["certification", "certifications"],
  ["plaque", "plaques"],
  ["artist", "artists"],
  ["country", "countries"],
  ["ranking", "rankings"],
  ["entry", "entries"],
  ["placement", "placements"],
  ["chart", "charts"],
  ["award", "awards"],
  ["win", "wins"],
  ["nomination", "nominations"],
  ["ceremony", "ceremonies"],
  ["grammy", "grammys"],
  ["bet award", "bet awards"],
  ["mobo award", "mobo awards"],
  ["headies award", "headies"],
  ["tour", "tours"],
  ["show", "shows"],
  ["guest spot", "guest spots"],
  ["night", "nights"],
  ["album", "albums"],
  ["ep", "eps"],
  ["first or record", "firsts and records"],
  ["guinness world record", "guinness world records"],
  ["song", "songs"],
  ["moment", "moments"],
  ["title", "titles"],
  ["deal", "deals"],
  ["honour or magazine cover", "honours and magazine covers"],
  ["honour", "honours"],
];

/** A word between a count and its noun: "43 other headline shows", and never
 *  one that starts a new phrase ("1 placement on platform charts"). */
const BETWEEN = "(?:(?!(?:on|in|of|at|by|with|from|and|or|to|across) )[^\\s\\d.,:;—]+ )";

/** The counts whose noun disagrees with them. The noun is the phrase's last
 *  one: "170 award wins" counts wins. */
export function disagreeing(text: string): string[] {
  const line = plain(text).toLowerCase().replace(/no\. \d+s?/g, "·").replace(/\d+ million/g, "·");
  const wrong: string[] = [];
  for (const [one, many] of NOUNS)
    for (const m of line.matchAll(new RegExp(`(?<![\\d,.])(${NUMBER}) (${BETWEEN}{0,3}?)(${many}|${one})(?![\\w’'])(?! (?:wins?|awards?|entr(?:y|ies))\\b)`, "g")))
      if (m[3] !== (m[1] === "1" ? one : many)) wrong.push(m[0]);
  for (const m of plain(text).matchAll(/(?<![\d,.])(\d[\d,]*) No\. 1(s?)(?!\d)/g)) if ((m[1] === "1") !== (m[2] === "")) wrong.push(m[0]);
  return wrong;
}

/** A count of nought, which a line leaves out. */
export const NOUGHT = /(?<![\d,.])0 /;

/** One thing led or topped by itself: it takes others to lead. For a `plain` line. */
export const LEADS_ITSELF = /(?<![\d,.])1 (?:certification|placement|show|song)\b.*\b(?:led|topped) by\b/;

/** A gap where a figure or a name should be, or the marks one leaves behind.
 *  For a `plain` line: a title it quotes is as its service prints it. */
export const BROKEN = /undefined|null|NaN|Infinity|\[object|\s{2}| [,.:;]|,,|\(\)|\.\.$/;

/** The words the site doesn't use, "right now" beside a dated figure, and
 *  "international" of an award, which can be the artist's own country's. */
export const NOT_OURS = /burna[\s-]*boy[\s-]*stats|\bbetter\b|\bricher\b|\bwinner\b|\bunofficial\b|\bfan-made\b|\bright now\b|\binternational\b|s's\b/i;
