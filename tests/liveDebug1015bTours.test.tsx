import { describe, it, expect, vi, afterEach } from "vitest";
import { render, cleanup, fireEvent, screen } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { createHash } from "node:crypto";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), prefetch: vi.fn(), replace: vi.fn(), back: vi.fn() }),
  usePathname: () => "/records/tours",
  useSearchParams: () => new URLSearchParams(),
}));
vi.mock("next/link", () => ({
  default: ({ href, children, prefetch: _p, ...rest }: { href: string; children: React.ReactNode; prefetch?: boolean | null }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

import MobileTours from "../app/components/MobileTours";
import phoneStyles from "../app/components/mobileTours.module.css";
import { tours } from "../app/data/tours";
import { tourBoxOffice } from "../app/lib/tourBoxOffice";
import { nightsOf } from "../app/lib/tourNights";
import { CAPACITIES_SENTENCE, tourDateNote, tourDateNoteNoCapacities } from "../app/lib/tourMeta";
import FestivalsPage from "../app/records/tours/festivals/page";
import { festivals, otherShows, concerts, FESTIVALS_VERIFIED_ON } from "../app/data/tours";
import { SHIPPED_RLI_FESTIVAL_NOTE } from "./fixtures/shippedOctoberShows";
import shows13Dec from "./fixtures/shows-2026-12-13.json";

/**
 * The live debug pass of 15 Oct 2026 (part 2), tours lane (/records/tours and
 * /records/tours/festivals). One block per finding; each negative control is
 * what the site shipped (origin/main 6062f806), verbatim.
 */

const box = tourBoxOffice(tours);
const clean = (s: string | null | undefined) => (s ?? "").replace(/ /g, " ").replace(/\s+/g, " ").trim();

afterEach(() => {
  cleanup();
  window.history.replaceState(null, "", "/");
});

// ── tours-01 ────────────────────────────────────────────────────────────────

describe("tours-01: an opened tour on the phone says what its date list covers", () => {
  const phone = () =>
    render(
      <MobileTours
        tours={tours}
        topGross="$30.46M"
        topTourName="I Told Them…"
        countryCount={40}
        regionCount={6}
        biggestNight="60,000"
        biggestVenue="London Stadium"
        yearSpan="2018–2026"
        hisShowCount={20}
        revenueShowCount={60}
        appearanceCount={50}
        headlinedCount={30}
        today="2026-10-15"
        boxOffice={box}
      />,
    );
  const open = (name: string) => {
    const r = phone();
    fireEvent.click(screen.getByRole("button", { name: new RegExp(name.replace(/[.…]/g, ".")) }));
    const body = r.container.querySelector(`.${phoneStyles.tourBody}`)!;
    expect(body, `${name} did not open`).toBeTruthy();
    return body;
  };
  const LD = tours.find((t) => t.name === "Love, Damini Tour")!;
  const ITT = tours.find((t) => t.name === "I Told Them… Tour")!;

  it("the data is as the finding read it: Love, Damini is partial, I Told Them lists more dates than shows", () => {
    expect(LD.partial).toBe(true);
    expect(LD.partialNote).toBe("Not every night of the run is listed here.");
    expect(ITT.dates!.length).toBeGreaterThan(ITT.shows!);
    // Both carry board nights, so both open the box-office list on the phone.
    expect(nightsOf(box, LD.name)).toBeTruthy();
    expect(nightsOf(box, ITT.name)).toBeTruthy();
  });

  it("Love, Damini: '15 documented dates. Not every night of the run is listed here.', after its last date", () => {
    const body = open(LD.name);
    const note = body.querySelector(`.${phoneStyles.dateNote}`)!;
    expect(clean(note.textContent)).toBe(`${LD.dates!.length} documented dates. Not every night of the run is listed here.`);
    expect(note.previousElementSibling!.classList.contains(phoneStyles.dateRow)).toBe(true);
    expect(note.nextElementSibling).toBeNull();
  });

  it("I Told Them: the dates-vs-shows note, without the capacities sentence (no capacity column here)", () => {
    const body = open(ITT.name);
    const note = body.querySelector(`.${phoneStyles.dateNote}`)!;
    expect(clean(note.textContent)).toBe(tourDateNoteNoCapacities(ITT));
    expect(note.textContent).toContain(`${ITT.dates!.length} documented dates; box office was reported for ${ITT.shows} of them`);
    expect(note.textContent).not.toContain(CAPACITIES_SENTENCE);
    expect(body.textContent).not.toContain("Venue capacity");
    // Desktop's note keeps the sentence, beside its Capacity column.
    expect(tourDateNote(ITT).endsWith(CAPACITIES_SENTENCE)).toBe(true);
  });

  it("every phone tour with dates prints its note once: whole beside capacities, without them on a box-office list", () => {
    const withCaps = tours.filter((t) => t.dates?.length && !nightsOf(box, t.name));
    expect(withCaps.length).toBeGreaterThan(0);
    for (const t of tours.filter((x) => x.dates?.length)) {
      const body = open(t.name);
      const notes = body.querySelectorAll(`.${phoneStyles.dateNote}`);
      expect(notes, t.name).toHaveLength(1);
      expect(clean(notes[0].textContent), t.name).toBe(nightsOf(box, t.name) ? tourDateNoteNoCapacities(t) : tourDateNote(t));
      cleanup();
    }
  });

  it("negative control: the shipped Love, Damini panel ended on its last date, with no note", () => {
    // MobileTours at origin/main: the panel's text ran out at the last row.
    const shipped = "Citi Field · Jul 8, 2023 · — not reported";
    expect(shipped).not.toMatch(/documented dates|Not every night/);
  });
});

// ── festivals-01 ────────────────────────────────────────────────────────────

describe("festivals-01: the festivals footer's 'as of' month moves with the festival rows", () => {
  const print = (data: unknown) => createHash("sha256").update(JSON.stringify(data)).digest("hex").slice(0, 16);
  const monthOf = (iso: string) =>
    new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });

  it("the desktop method footer prints FESTIVALS_VERIFIED_ON's month", () => {
    const t = clean(renderToStaticMarkup(<FestivalsPage />).replace(/<[^>]+>/g, " "));
    expect(t).toContain(`verified against press and festival line-ups, as of ${monthOf(FESTIVALS_VERIFIED_ON)}.`);
    // "December 2026" since 13 Dec 2026, when Rolling Loud India (12 Dec 2026)
    // joined the festivals; "November 2026" from 4 Nov, when the Apple Music
    // Hall night joined the concerts; "October 2026" from 6 Oct.
    expect(monthOf(FESTIVALS_VERIFIED_ON)).toBe("December 2026");
    expect(t).not.toContain("as of September 2026");
    expect(t).not.toContain("as of October 2026");
    expect(t).not.toContain("as of November 2026");
  });

  it("FESTIVALS_VERIFIED_ON moves with the three lists: an edit to them without a new stamp fails here", () => {
    // Re-pin BOTH when a festival, appearance or concert row changes, and move
    // FESTIVALS_VERIFIED_ON to the day of the edit.
    // Re-pinned 15 Oct 2026: North Sea Jazz 2026 moved to the other
    // appearances (owner, #31); the stamp moved to that day. Re-pinned again
    // the same day: SummerJam 2025 listed with the festivals (#32).
    // Re-pinned 16 Oct 2026: SummerJam 2025's note reads the festival's own
    // bill for the day (owner, "do your recommendation"); the stamp moved.
    // Re-pinned 4 Nov 2026: the Apple Music Hall night (29 Oct 2026) filed
    // with the solo concerts once played; the stamp moved.
    // Re-pinned 13 Dec 2026: Rolling Loud India (12 Dec 2026) filed with the
    // festivals headlined once played; the stamp moved. Re-pinned again the
    // same day: its note names Gunna, not Skepta, beside Karan Aujla at the
    // top of the Sunday, as the festival's own page bills it; the stamp was
    // already that day.
    // Re-pinned 23 Dec 2026: the Board's research
    // (docs/sweeps/board-research-2026-12-23.md) added the festivals, guest
    // spots and concerts it found, and gave eleven rows their day; the stamp moved.
    // Re-pinned again the same day: the two nights of 19 and 22 December 2026
    // in Lagos (Black Coffee's and Davido's) filed with the other appearances.
    expect({ fingerprint: print({ festivals, otherShows, concerts }), stamp: FESTIVALS_VERIFIED_ON }).toEqual({
      fingerprint: "320667dcad258e9f",
      stamp: "2026-12-23",
    });
  });

  /** The three lists as they stood on 13 Dec 2026, before the research: what every older control below reads. */
  const was13 = shows13Dec as unknown as { festivals: typeof festivals; otherShows: typeof otherShows; concerts: typeof concerts };

  it("and every earlier edit alone moved them: the older controls, on the lists of 13 Dec 2026", () => {
    const { festivals, otherShows, concerts } = was13;
    expect(print({ festivals, otherShows, concerts })).toBe("165032618fc25b62");
    // Negative control for the Sunday edit: with the note as #569 shipped it,
    // the lists print the first 13 Dec fingerprint, so that edit alone moved them.
    const asShipped1213 = festivals.map((f) => (f.name === "Rolling Loud India" ? { ...f, note: SHIPPED_RLI_FESTIVAL_NOTE } : f));
    expect(asShipped1213.filter((f, i) => f !== festivals[i])).toHaveLength(1);
    expect(print({ festivals: asShipped1213, otherShows, concerts })).toBe("492f2a95a240a76f");
    // Negative control for the 13 Dec edit: without that row the lists print
    // the 4 Nov fingerprint, so it alone moved them. The older controls below
    // are built on these festivals.
    const festivals4Nov = festivalsBefore13Dec();
    expect(festivals4Nov.length).toBe(festivals.length - 1);
    expect(print({ festivals: festivals4Nov, otherShows, concerts })).toBe("022396b08dd48a0a");
    // Negative control for the 4 Nov edit: without that row the lists print
    // the 16 Oct fingerprint, so it alone moved them. The older controls
    // below are built on these concerts.
    const concerts16 = concerts.filter((c) => !c.location.startsWith("Apple Music Hall"));
    expect(concerts16.length).toBe(concerts.length - 1);
    expect(print({ festivals: festivals4Nov, otherShows, concerts: concerts16 })).toBe("ec1673cbda949fb1");
    // Negative control for the 16 Oct edit: the note as main shipped it
    // prints the 15 Oct fingerprint, so that edit alone moved the lists.
    const SJ_SHIPPED =
      "Billed to headline the final day (6 July 2025) — an I Told Them… Tour date, moved there that day from SparkassenPark Mönchengladbach, whose tickets were valid at the festival.";
    const asOf15 = festivals4Nov.map((f) => (f.tour ? { ...f, note: SJ_SHIPPED } : f));
    expect(print({ festivals: asOf15, otherShows, concerts: concerts16 })).toBe("41ebdfb374f1ba2a");
    // Negative control for #32: without the SummerJam 2025 row, #31's.
    expect(print({ festivals: festivals4Nov.filter((f) => !f.tour), otherShows, concerts: concerts16 })).toBe("9f8064d72a513f49");
    // Negative control for the 15 Oct edit: the lists as they stood on 14 Oct
    // print the 6 Oct fingerprint, so that edit alone moved them.
    expect(print(asOf14())).toBe("365e4a370abbac16");
  });

  /** The festivals headlined as they stood before 13 Dec 2026, when Rolling Loud India joined. */
  const festivalsBefore13Dec = () => was13.festivals.filter((f) => f.name !== "Rolling Loud India");

  /** The three lists as they stood from 6 to 14 Oct, before the owner's 15 Oct rulings. */
  const asOf14 = () => {
    const { otherShows, concerts } = was13;
    const NSJ = otherShows.find((f) => f.name === "North Sea Jazz Festival")!;
    const before32 = festivalsBefore13Dec().filter((f) => !f.tour);
    return {
      festivals: [...before32.slice(0, 3), NSJ, ...before32.slice(3)],
      otherShows: otherShows.filter((f) => f !== NSJ),
      // The concerts as they stood before the 4 Nov 2026 Apple Music Hall row.
      concerts: concerts.filter((c) => !c.location.startsWith("Apple Music Hall")),
    };
  };

  it("negative control: the rows as they stood under 'September' (before the 6 Oct 'Sep' edit) are another fingerprint", () => {
    const septAsShipped = (rows: typeof festivals) => rows.map((r) => ({ ...r, note: r.note.replace(/\b(\d{1,2} )?Sep\b/g, "$1Sept") }));
    const was = asOf14();
    expect(print({ festivals: septAsShipped(was.festivals), otherShows: septAsShipped(was.otherShows), concerts: septAsShipped(was.concerts) })).toBe(
      "b66d8bd6563fb4b7",
    );
    // So the rows changed in October, and the typed footer the site served did not.
    const shipped =
      "Festival headline sets and other major festival / one-off appearances, verified against press and festival line-ups, as of September 2026.";
    expect(shipped).not.toContain(monthOf(FESTIVALS_VERIFIED_ON));
  });
});
