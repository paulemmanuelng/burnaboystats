// Writes app/data/boardPageDates.json: the day each comparison's, country
// page's and artist's figures last changed, kept beside a code made from those
// figures (app/lib/pageFigures.ts says which). app/lib/pageDates.ts dates the
// pages from it. tests/boardPageDates.test.ts fails while it is out of date
// and says what to run.
//
//   npx tsx scripts/build-page-dates.mjs
//   npx tsx scripts/build-page-dates.mjs --recipe
import { writeFile } from "node:fs/promises";
import { FILE, RECIPE_FILE, artistDays, changedPages, format, named, rebuild, savedFile, siteNow, toDo, today } from "./page-dates-lib.mjs";

const HELP = `npx tsx scripts/build-page-dates.mjs
    Run it after a figure changed: an award added, moved up, taken off or
    confirmed by a register, a title corrected, a body's levels changed, an
    artist or a country added, or a chart row or an award win added, which a
    comparison's answers count. Each page whose figures changed takes today's
    date (London's); every other page keeps the date it has. Commit
    ${FILE} with the change.

npx tsx scripts/build-page-dates.mjs --recipe
    Run it after changing what the codes are made from (${RECIPE_FILE}),
    for example to add a figure the pages now print. It writes every code again
    and moves no date, because the pages' figures did not change. If an award
    changed in the same branch, run the script without --recipe first, before
    touching the recipe: --recipe would keep that award's pages at their old
    date. New words on the pages are a different matter: move the day in
    app/data/pageWordsOn.ts.

After a merge conflict in ${FILE}
    Take main's copy (git checkout origin/main -- ${FILE}),
    then run this again: with --recipe if your branch changed the recipe,
    without it if not.`;

const args = process.argv.slice(2);
if (args.includes("--help") || args.includes("-h")) {
  console.log(HELP);
  process.exit(0);
}
const unknown = args.filter((a) => a !== "--recipe");
if (unknown.length) {
  console.error(`Unknown option ${unknown.join(" ")}.\n\n${HELP}`);
  process.exit(2);
}

const recipe = args.includes("--recipe");
const { text, file } = savedFile();
const [now, ownDays] = [await siteNow(), await artistDays()];
const day = today();

let next;
try {
  next = rebuild(file, now, { day, ownDays, recipe });
} catch (e) {
  console.error(e.message);
  process.exit(1);
}

const out = format(next);
const { words, list } = named(changedPages(file, now));
if (out === text) console.log(`Nothing to do: every page in ${FILE} matches its figures.`);
else {
  await writeFile(new URL(`../${FILE}`, import.meta.url), out, "utf8");
  console.log(
    recipe
      ? `Wrote every code in ${FILE} again. No page's date moved.`
      : [`Wrote ${FILE}: ${words || "no page"} dated ${day}.`, ...list].join("\n"),
  );
}
const left = toDo(next, now, ownDays, day);
if (left) console.log(`\nStill to do by hand. ${left}`);
