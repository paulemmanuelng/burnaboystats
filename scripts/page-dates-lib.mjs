// The parts of scripts/build-page-dates.mjs that tests/boardPageDates.test.ts
// holds too: what the site prints now, what app/data/boardPageDates.json says
// it printed, and what is left to do where the two differ.
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export const FILE = "app/data/boardPageDates.json";
export const RECIPE_FILE = "app/lib/pageFigures.ts";
export const COMMAND = "npx tsx scripts/build-page-dates.mjs";

const KINDS = ["comparisons", "countries", "artists"];
const ABOUT =
  `Written by \`${COMMAND}\`; that file says when to run it. "on" is the day a page's figures last changed, "figures" a code made from them. ` +
  `The file starts on 12 Dec 2026: a comparison or a country page that has not changed since says that day, ` +
  `and an artist that has not says the day the artist's own page gave then. ` +
  `After a merge conflict take main's copy of this file, then run the script again.`;

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (path) => readFileSync(join(ROOT, path), "utf8");
const code = (text) => createHash("sha256").update(text).digest("hex").slice(0, 16);

/** Today where the site's days are kept: London (tests/sitemapLastmod.test.ts). */
export const today = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());

/** The checked-in file, and the text it is read from. */
export const savedFile = () => {
  const text = read(FILE);
  return { text, file: JSON.parse(text) };
};

/** Every page's figures as a short code, from the recipe and the data as they
 *  stand, with the recipe's own code beside them. */
export const siteNow = async () => {
  const { pageFigures } = await import("../app/lib/pageFigures.ts");
  const figures = pageFigures();
  return {
    recipe: code(read(RECIPE_FILE)),
    ...Object.fromEntries(
      KINDS.map((kind) => [kind, Object.fromEntries(Object.entries(figures[kind]).map(([page, f]) => [page, code(JSON.stringify(f))]))]),
    ),
  };
};

/** The day each artist's own page carries, which is moved by hand. */
export const artistDays = async () => {
  const { afrobeatsArtists, pageStamp } = await import("../app/data/afrobeats.ts");
  const { CERTS_STAMP } = await import("../app/data/certifications.ts");
  return { "burna-boy": CERTS_STAMP, ...Object.fromEntries(afrobeatsArtists.map((a) => [a.slug, pageStamp(a)])) };
};

/** The pages whose row is missing, out of date or left over. */
export const changedPages = (file, now) =>
  Object.fromEntries(
    KINDS.map((kind) => [
      kind,
      [...new Set([...Object.keys(now[kind]), ...Object.keys(file[kind])])].filter((page) => file[kind][page]?.figures !== now[kind][page]).sort(),
    ]),
  );

/**
 * The file as it should stand. A page whose figures changed takes `day`, a new
 * page too, and every other page keeps the day it has. An artist new to the
 * file starts from the day on the artist's own page, not from `day`: it is that
 * day the row is there to check.
 *
 * With `recipe`, for a changed recipe: every code is written again and no page
 * that has a day loses it. Each way refuses the other's case, because each
 * would hide what the other is for: a new recipe read as changed figures dates
 * every page today, and changed figures passed off as a new recipe date none.
 */
export const rebuild = (file, now, { day, ownDays, recipe = false }) => {
  if (recipe && file.recipe === now.recipe)
    throw new Error(`The recipe (${RECIPE_FILE}) has not changed, so a code that moved means figures that changed: run ${COMMAND}, without --recipe.`);
  if (!recipe && file.recipe !== now.recipe)
    throw new Error(
      `The recipe (${RECIPE_FILE}) changed, so every code would move though no page did: run ${COMMAND} --recipe, which moves no day. ` +
        `If an award or another figure changed in the same branch, put the recipe back first, run ${COMMAND}, and only then change the recipe.`,
    );
  return {
    recipe: now.recipe,
    ...Object.fromEntries(
      KINDS.map((kind) => [
        kind,
        Object.fromEntries(
          Object.entries(now[kind]).map(([page, figures]) => {
            const row = file[kind][page];
            const first = kind === "artists" ? ownDays[page] : day;
            return [page, { on: !row ? first : recipe || row.figures === figures ? row.on : day, figures }];
          }),
        ),
      ]),
    ),
  };
};

/** The file's text: one page a line, in alphabetical order, so two branches
 *  that change different pages rarely meet in it. */
export const format = (file) => {
  const row = ([page, r]) => `    ${JSON.stringify(page)}: { "on": ${JSON.stringify(r.on)}, "figures": ${JSON.stringify(r.figures)} }`;
  const kinds = KINDS.map(
    (kind) =>
      `  ${JSON.stringify(kind)}: {\n${Object.entries(file[kind])
        .sort(([a], [b]) => (a < b ? -1 : 1))
        .map(row)
        .join(",\n")}\n  }`,
  );
  return `{\n  "about": ${JSON.stringify(ABOUT)},\n  "recipe": ${JSON.stringify(file.recipe)},\n${kinds.join(",\n")}\n}\n`;
};

/** Where an artist's own day is kept: the file, the line and the words on it. */
const ownDayLine = (slug, day) => {
  const path = slug === "burna-boy" ? "app/data/certifications.ts" : "app/data/afrobeats.ts";
  const lines = read(path).split("\n");
  if (slug === "burna-boy") {
    const at = lines.findIndex((l) => l.startsWith("export const CERTS_EDITED_ON"));
    return `${path}, line ${at + 1}: change \`${lines[at].trim()}\` to "${day}". If a register was read, move CERTS_VERIFIED_ON instead.`;
  }
  const open = lines.findIndex((l) => l.startsWith("export const AFROBEATS_EDITED_ON"));
  const close = lines.findIndex((l, i) => i > open && l.startsWith("};"));
  const at = lines.findIndex((l, i) => i > open && i < close && (l.trim().startsWith(`${slug}:`) || l.trim().startsWith(`"${slug}":`)));
  const entry = `${/^[a-z]+$/.test(slug) ? slug : `"${slug}"`}: "${day}",`;
  const what =
    at < 0
      ? `${path}: add \`${entry}\` to AFROBEATS_EDITED_ON, which closes on line ${close + 1}`
      : `${path}, line ${at + 1}, in AFROBEATS_EDITED_ON: change \`${lines[at].trim()}\` to \`${entry}\``;
  return `${what}. If a register was read, move the artist's verifiedOn instead.`;
};

const count = (n, one, many) => (n === 1 ? `1 ${one}` : `${n} ${many}`);
const andList = (xs) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs.at(-1)}`);

/** What the pages in `changed` are, in words, then by name. */
export const named = (changed) => {
  const { comparisons, countries, artists } = changed;
  return {
    words: andList(
      [
        comparisons.length ? count(comparisons.length, "comparison", "comparisons") : "",
        countries.length ? count(countries.length, "country page", "country pages") : "",
        artists.length ? count(artists.length, "artist's plaque list", "artists' plaque lists") : "",
      ].filter(Boolean),
    ),
    list: [
      comparisons.length ? `Comparisons: ${comparisons.join(", ")}` : "",
      countries.length ? `Country pages: ${countries.join(", ")}` : "",
      artists.length ? `Artists: ${artists.join(", ")}` : "",
    ].filter(Boolean),
  };
};

/** What is left to do, step by step, or "" when the file and every artist's own
 *  day are up to date. The date test fails with these words. */
export const toDo = (file, now, ownDays, day) => {
  const changed = changedPages(file, now);
  const { words, list } = named(changed);
  const newRecipe = file.recipe !== now.recipe;
  // An artist whose plaque list changed needs `day`; one whose row has moved
  // and whose own day has not needs the row's.
  const behind = Object.keys(now.artists).flatMap((slug) => {
    const due = !newRecipe && changed.artists.includes(slug) ? day : file.artists[slug]?.on;
    return due && ownDays[slug] < due ? [ownDayLine(slug, due)] : [];
  });
  const steps = [
    newRecipe
      ? `Run \`${COMMAND} --recipe\`: it writes every code again and moves no day. ` +
        `If an award or another figure changed in the same branch, put ${RECIPE_FILE} back first, run \`${COMMAND}\`, ` +
        `and only then change the recipe and run it with --recipe: that keeps the changed pages' new day.`
      : words
        ? `Run \`${COMMAND}\`: it gives those pages today's date and leaves every other page's alone.`
        : "",
    ...behind.map((b) => `Move the artist page's own day: ${b}`),
  ].filter(Boolean);
  if (!steps.length) return "";
  const why = newRecipe
    ? `${RECIPE_FILE}, the recipe for the codes in ${FILE}, changed.`
    : words
      ? `The figures changed on ${words}, and ${FILE} still says when they changed before.`
      : `A plaque list changed and the day on the artist's own page did not move with it.`;
  steps.push(newRecipe || words ? `Commit ${FILE} in the same pull request as the change.` : "Commit it in the same pull request as the change.");
  return [why, "", ...steps.map((s, i) => `${i + 1}. ${s}`), ...(newRecipe || !list.length ? [] : ["", ...list])].join("\n");
};
