// Tours & live — names, dates and box-office grosses.
// Gross / ticket figures are reported by Billboard Boxscore & Pollstar (the
// numbers TouringData aggregates), cross-checked against press, June 2026.
// `shows` lists documented dates (venue · city · capacity). Capacities are the
// venues' standard listed capacities. Where a full itinerary was never publicly
// documented (early tours) or a routing changed (cancellations), only confirmed
// shows are listed — `partial: true` flags those, as it does a run whose list
// here leaves known nights out (`partialNote` says so, Love, Damini).

// No value import from ./tourRevenue here: this file reaches client bundles
// (MobileTours, and CertExplorer/TracklistDialog through albumPages), and
// tourRevenue carries every row's `source` note, which is data only. The live
// moments, whose Stade de France line reads its gross off that board, live in
// ./liveMoments (server-only) — tests/tourRevenueServerOnly.test.ts holds it.

export interface Show {
  date: string;
  venue: string;
  city: string;
  country: string;
  cap?: number;
}

export interface Tour {
  name: string;
  years: string;
  gross?: string;
  tickets?: string;
  shows?: number;
  /**
   * Optional label for the right-hand column under the gross. Set it only where
   * a date count would undersell the run — everything else derives one from
   * `tickets`/`shows` or `dates.length`, so no count is ever written by hand.
   */
  meta?: string;
  note: string;
  record?: boolean;
  dates?: Show[];
  partial?: boolean;
  /**
   * Why a `partial` run is partial, in the words of the note under its dates,
   * where the stock reason ("the full itinerary was never publicly
   * documented") is not true. The Love, Damini Tour was announced in full; it
   * is partial only because the list here leaves nights out. Set, the note
   * keeps the date count and the capacities sentence around it (lib/tourMeta).
   */
  partialNote?: string;
}

/** The day the tour data — this file and the map's own country lines
 *  (performedCountries.ts) — last changed, for the sitemap's lastmod on
 *  /records/tours and /records/tours/map. Their content has no feed entry of
 *  its own: Dublin's 3Arena night joined Space Drift on 4 Oct 2026 while both
 *  routes still advertised 25 Sep and 15 Aug (debug pass 4 Oct, D-04). Bump it
 *  with any edit to the dates, tours or map lines; tests/debug1004Data.test.tsx
 *  ("TOURS_EDITED_ON moves with the tour data") fingerprints the data and
 *  fails until it is moved.
 *  5 Oct 2026: Love, Damini marked `partial`, Ireland's map line (C-07).
 *  6 Oct 2026: the 5 Oct debug pass's edits, which landed a day later — the
 *  Fillmore filed under Silver Spring, MD, the Lagos concerts row that
 *  repeated a Space Drift date removed, the Coachella, Brixton and
 *  NFL-kick-off wording, and the map's spellings. main already said 10-05
 *  before they were committed, so leaving it there would not have moved
 *  either route's lastmod (review of that PR). The same day, from the records
 *  lane of that pass: five festival and concert notes' short month written
 *  "Sep", the site's spelling, not "Sept" (core-19). And from the owner's
 *  rulings on that pass: the No Sign of Weakness note says "its four shows",
 *  not "four arena shows" — Melbourne's Sidney Myer Music Bowl is outdoors
 *  (tourscars-21).
 *  10 Oct 2026: the NFL halftime show at Stade de France and the Apple Music
 *  Hall night marked `noBoxOffice` (Paul, "defaults"), so once played they
 *  read just "Played" on /records/tours; the same day the page's World Cup
 *  Final row reads First, not Record.
 *  14 Oct 2026: the Apple Music Hall note's doors time, 6 pm → 6:30 pm, as its
 *  own page now prints it.
 *  15 Oct 2026: North Sea Jazz 2026 filed with the other appearances, not
 *  the festivals headlined (owner, #31); SummerJam 2025 listed with the
 *  festivals as well as under I Told Them… (#32).
 *  16 Oct 2026: SummerJam 2025's billing read off the festival's own bill for
 *  the day (owner, "do your recommendation"): top of the Sunday bill.
 *  21 Oct 2026: Rolling Loud India (Saturday 12 Dec 2026, Mumbai) joins the
 *  announced shows (owner, "burna headlining rolling loud in india"); the
 *  Apple Music Hall note's on-sale line now reads as its own page prints it.
 *  22 Oct 2026: the Apple Music Hall night sold out the day it went on sale,
 *  read on DICE's own event page, the ticketer the venue's Tickets button
 *  opens; its note and short line say so, and it gets no Tickets ↗.
 *  4 Nov 2026: both October shows were played and leave the announced list —
 *  the Apple Music Hall night to `concerts`, the NFL Paris Game halftime show
 *  to the live moments (data/liveMoments.ts), beside the NBA All-Star and
 *  World Cup Final halftime shows.
 *  13 Nov 2026: No Sign of Weakness gets its tour total, $9.09M from 101,301
 *  tickets over 17 reported shows (TouringData's X posts of 13 Nov 2026).
 *  13 Dec 2026: Rolling Loud India, Saturday 12 Dec 2026, was played and
 *  leaves the announced list for `festivals`, as the deadline alarm asked;
 *  India joins the countries he has performed in (data/performedCountries.ts).
 *  The same day its note names Gunna, not Skepta, beside Karan Aujla at the
 *  top of the Sunday, as the festival's own page now bills that day.
 *  31 Dec 2026: Love, Damini's gross is its reported box office, $8.11M from
 *  95,476 tickets over 7 reported shows (TouringData's #Update of 20 Dec
 *  2023), not a press sum of $11.8M (owner: "for the tour gross only box
 *  office counts").
 *  31 Dec 2026, later: Love, Damini lists its Dallas night (12 Apr 2023),
 *  and Space Drift carries its reported box office, $3.30M from 36,255
 *  tickets over 3 of its 14 shows (TouringData's 3/14 total; owner: "Fix
 *  both"). */
export const TOURS_EDITED_ON = "2026-12-31";

export const tours: Tour[] = [
  {
    name: "No Sign of Weakness Tour",
    years: "2025–26",
    gross: "$9.09M",
    tickets: "101,301",
    // Shows box office was reported for, not dates.length (as I Told Them…).
    //
    // TouringData's tour report (X posts of 13 Nov 2026, read from the owner's
    // screenshot; burna-read.md): "$9,086,866 Revenue ($534,522 avg.) /
    // 101,301 Tickets Sold (5,959 avg.) / $89.70 Average Price / 17/21
    // Reported Shows" — 17 of 21 shows reported. It reconciles exactly: North
    // America 13/13 ($5,963,243 / 70,355; its twelve venue rows, Toronto's two
    // nights as one) plus Oceania 4 ($3,123,623 / 30,946; TD's post of 14 Mar
    // 2026). Europe's four January 2026 nights are the unreported four.
    // TD's 21 leave out TD Garden, Boston (3 Dec 2025), listed below because
    // it was played — Legit.ng and Notjustok (both 4 Dec 2025) report him on
    // stage there; the late-November reports that Boston was cancelled also
    // named Washington, New York and Atlanta, all three of which TD reports
    // as played. tests/nsowNorthAmerica.test.ts pins the arithmetic.
    shows: 17,
    note: "His most expansive run yet — a genuine world tour across Oceania (Oct 2025), North America (Nov–Dec 2025) and Europe (Jan 2026), performed largely on a 360° in-the-round stage. He became the first Nigerian artist to headline Red Rocks, and the Oceania leg alone grossed $3.12M from 30,946 tickets across its four shows — the most for an African artist there.",
    dates: [
      { date: "Oct 16, 2025", venue: "Sidney Myer Music Bowl", city: "Melbourne", country: "Australia", cap: 12000 },
      { date: "Oct 18, 2025", venue: "Qudos Bank Arena", city: "Sydney", country: "Australia", cap: 21000 },
      { date: "Oct 20, 2025", venue: "Brisbane Entertainment Centre", city: "Brisbane", country: "Australia", cap: 13500 },
      { date: "Oct 24, 2025", venue: "RAC Arena", city: "Perth", country: "Australia", cap: 15500 },
      { date: "Nov 12, 2025", venue: "Red Rocks Amphitheatre", city: "Morrison, CO", country: "USA", cap: 9525 },
      { date: "Nov 16, 2025", venue: "Climate Pledge Arena", city: "Seattle", country: "USA", cap: 18100 },
      { date: "Nov 18, 2025", venue: "Oakland Arena", city: "Oakland", country: "USA", cap: 19500 },
      { date: "Nov 19, 2025", venue: "Intuit Dome", city: "Inglewood", country: "USA", cap: 18000 },
      { date: "Nov 22, 2025", venue: "Toyota Center", city: "Houston", country: "USA", cap: 18055 },
      { date: "Nov 24, 2025", venue: "American Airlines Center", city: "Dallas", country: "USA", cap: 20000 },
      { date: "Dec 3, 2025", venue: "TD Garden", city: "Boston", country: "USA", cap: 19580 },
      { date: "Dec 5, 2025", venue: "Capital One Arena", city: "Washington, D.C.", country: "USA", cap: 20356 },
      { date: "Dec 6, 2025", venue: "UBS Arena", city: "Elmont, NY", country: "USA", cap: 19000 },
      { date: "Dec 8, 2025", venue: "State Farm Arena", city: "Atlanta", country: "USA", cap: 21000 },
      { date: "Dec 12, 2025", venue: "Prudential Center", city: "Newark", country: "USA", cap: 19500 },
      { date: "Dec 15, 2025", venue: "Bell Centre", city: "Montreal", country: "Canada", cap: 21302 },
      { date: "Dec 17, 2025", venue: "Scotiabank Arena", city: "Toronto", country: "Canada", cap: 19800 },
      { date: "Dec 18, 2025", venue: "Scotiabank Arena", city: "Toronto", country: "Canada", cap: 19800 },
      { date: "Jan 15, 2026", venue: "Avicii Arena", city: "Stockholm", country: "Sweden", cap: 13850 },
      { date: "Jan 17, 2026", venue: "Royal Arena", city: "Copenhagen", country: "Denmark", cap: 16000 },
      { date: "Jan 20, 2026", venue: "Hallenstadion", city: "Zurich", country: "Switzerland", cap: 15000 },
      { date: "Jan 23, 2026", venue: "ING Arena", city: "Brussels", country: "Belgium", cap: 15000 },
    ],
  },
  {
    name: "I Told Them… Tour",
    years: "2023–25",
    gross: "$30.46M",
    tickets: "302,801",
    // Shows box office was reported for — the itinerary below lists more dates
    // than that, so this is not dates.length and must not be set from it.
    //
    // Verified against Touring Data's tour report (29 Dec 2025), which totals
    // $30,463,574 from 302,801 tickets over 22 reports: North America 16 shows
    // ($15,192,820 / 152,378) plus Europe 6 ($15,270,754 / 150,423). The two
    // regions sum to 22, which is the check that says 22 is the reported count
    // and not a stale copy of an older itinerary.
    //
    // The board's 22 nights add up to $30,452,307 / 303,432, not this total
    // (debug pass 5 Oct 2026, tourscars-02) — and both are TouringData's own
    // figures. Europe's six nights equal its Europe total exactly. Every North
    // America night matches TD's per-show posts and its tour table (read
    // 29 Dec 2025, archived 5 Feb 2026) to the dollar and the ticket, the four
    // of its 13 Jun 2024 post included (owner's screenshot); yet that post's
    // running total moved by $3,809,864 / 31,940, not the rows' $3,798,597 /
    // 32,571. The same day TD put Canada at "69,219 tickets sold in 6 shows",
    // while its six Canadian rows sum to 69,850: the 631 tickets are the whole
    // gap, so TD's aggregate carries one Canadian night differently from the
    // night's own row. TD publishes no corrected row, so neither side is
    // changed here: the rows stay as TD posted each night, this total as TD
    // totals the tour. tests/debug1005Tours.test.tsx pins the arithmetic.
    shows: 22,
    record: true,
    note: "The highest-grossing tour by an African artist in history — $30.46M from 302,801 tickets across 22 shows in North America and Europe, averaging about $1.4M a night. It also included the record-breaking London Stadium concert.",
    dates: [
      { date: "Nov 3, 2023", venue: "BMO Stadium", city: "Los Angeles", country: "USA", cap: 22000 },
      { date: "Nov 5, 2023", venue: "Climate Pledge Arena", city: "Seattle", country: "USA", cap: 18100 },
      { date: "Nov 7, 2023", venue: "Rogers Arena", city: "Vancouver", country: "Canada", cap: 18910 },
      { date: "Nov 9, 2023", venue: "Rogers Place", city: "Edmonton", country: "Canada", cap: 18500 },
      // Three announced dates were CANCELLED and are not listed: Denver, Ball
      // Arena, 12 Nov 2023 (ballarena.com event card, Wayback 20231111051153:
      // status "cancelled"); Minneapolis, Target Center, 18 Feb 2024, and
      // Columbus, Nationwide Arena, 22 Feb 2024 (Ticketmaster artist page
      // schema.org data, Wayback 20231225190950 and 20240213104847:
      // "EventCancelled"). The 16 North American dates left here match Touring
      // Data's 16 North American shows.
      { date: "Nov 17, 2023", venue: "Toyota Center", city: "Houston", country: "USA", cap: 18055 },
      { date: "Nov 18, 2023", venue: "Moody Center", city: "Austin", country: "USA", cap: 15000 },
      { date: "Dec 9, 2023", venue: "Mercedes-Benz Arena", city: "Berlin", country: "Germany" },
      { date: "Dec 10, 2023", venue: "Lanxess Arena", city: "Cologne", country: "Germany" },
      { date: "Dec 12, 2023", venue: "Sportpaleis", city: "Antwerp", country: "Belgium" },
      { date: "Feb 21, 2024", venue: "Wintrust Arena", city: "Chicago", country: "USA", cap: 10387 },
      { date: "Feb 24, 2024", venue: "Scotiabank Arena", city: "Toronto", country: "Canada", cap: 19800 },
      { date: "Feb 25, 2024", venue: "Scotiabank Arena", city: "Toronto", country: "Canada", cap: 19800 },
      { date: "Feb 28, 2024", venue: "Bell Centre", city: "Montreal", country: "Canada", cap: 21302 },
      { date: "Feb 29, 2024", venue: "Bell Centre", city: "Montreal", country: "Canada", cap: 21302 },
      { date: "Mar 2, 2024", venue: "TD Garden", city: "Boston", country: "USA", cap: 19580 },
      { date: "Mar 7, 2024", venue: "Capital One Arena", city: "Washington, D.C.", country: "USA", cap: 20356 },
      { date: "Mar 9, 2024", venue: "State Farm Arena", city: "Atlanta", country: "USA", cap: 21000 },
      { date: "Mar 11, 2024", venue: "Amalie Arena", city: "Tampa, FL", country: "USA" },
      { date: "Mar 12, 2024", venue: "Hard Rock Live", city: "Hollywood, FL", country: "USA", cap: 7000 },
      { date: "Jun 29, 2024", venue: "London Stadium", city: "London", country: "UK", cap: 80000 },
      { date: "Apr 18, 2025", venue: "Stade de France", city: "Paris", country: "France", cap: 80000 },
      { date: "Apr 21, 2025", venue: "Co-op Live", city: "Manchester", country: "UK", cap: 23000 },
      // The Mönchengladbach date moved to SummerJam the same day
      // (sparkassenpark.de event page, Wayback 20250718173700: "will be moving
      // to Summerjam Festival in Cologne on the same day (July 6, 2025)");
      // setlist.fm has the set at Fühlinger See.
      { date: "Jul 6, 2025", venue: "SummerJam Festival", city: "Cologne", country: "Germany" },
      // Postponed from 5 July: the venue's page reads "Ersatztermin für den
      // 05.07.2025 Freitag, 15. Aug. 2025" (waldbuehne-berlin.de, Wayback
      // 20250703173412), and its Hall of Fame lists the 15.08.2025 show.
      { date: "Aug 15, 2025", venue: "Waldbühne", city: "Berlin", country: "Germany", cap: 22000 },
    ],
  },
  {
    name: "Love, Damini Tour",
    years: "2022–23",
    gross: "$8.11M",
    tickets: "95,476",
    // Shows box office was reported for, not dates.length (as I Told Them…).
    //
    // TouringData's X posts (LOVE, DAMINI, 3 Aug 2022 to 20 Dec 2023, read
    // from the owner's screenshots; love-damini-read.md): its #Update of
    // 20 Dec 2023 totals $8,107,361 from 95,476 tickets, 7 of 22 shows
    // reported — the board's seven Love, Damini rows in tourRevenue.ts to the
    // dollar and the ticket, each TD running total (1/7 to 7/22) on the way.
    // It read "$11.8M" from 21 Jun to 31 Dec 2026 (1795df22): BusinessDay's
    // sum (16 Feb 2024, citing ChartsAfrica) of eight concerts over two
    // years, not this tour's box office. A tour's gross is reported box
    // office only (owner, 31 Dec 2026); tests/tourGrossIsBoxOffice.test.ts
    // holds every tour's gross to its board rows. With tickets and shows set,
    // the line under the gross derives from them, so the "Stadium era" label
    // it carried is gone (lib/tourMeta).
    shows: 7,
    // Confirmed dates only (C-07, 5 Oct 2026): the list below omits at least
    // his second 3Arena night, Dublin, Dec 2022 (see Space Drift below), so
    // /api/v1/tours must not publish it as complete.
    // Its itinerary was announced in full, so the note under its dates says
    // only that the list is not the whole run (C-07 review, 5 Oct 2026: the
    // stock "never publicly documented" was false here).
    partial: true,
    partialNote: "Not every night of the run is listed here.",
    note: "The stadium-era run behind the album — off the back of his Madison Square Garden debut, it made him the first African artist to headline a UK stadium (London Stadium) and to sell out a US stadium (Citi Field). Box office was reported for 7 of its 22 shows, neither stadium night among them: $8.11M from 95,476 tickets.",
    dates: [
      { date: "Jul 17, 2022", venue: "Tipsy All White Beach Party", city: "Bridgetown", country: "Barbados" },
      { date: "Jul 21, 2022", venue: "Aretha Franklin Amphitheatre", city: "Detroit", country: "USA", cap: 6000 },
      { date: "Jul 22, 2022", venue: "The Armory", city: "Minneapolis", country: "USA", cap: 8400 },
      { date: "Jul 23, 2022", venue: "Huntington Bank Pavilion at Northerly Island", city: "Chicago", country: "USA", cap: 30000 },
      { date: "Jul 24, 2022", venue: "Toyota Center", city: "Houston", country: "USA", cap: 18055 },
      { date: "Jul 27, 2022", venue: "The Pavilion at Toyota Music Factory", city: "Irving", country: "USA", cap: 8000 },
      { date: "Jul 29, 2022", venue: "Leader Bank Pavilion", city: "Boston", country: "USA", cap: 5000 },
      { date: "Jul 30, 2022", venue: "Osheaga Festival", city: "Montreal", country: "Canada" },
      { date: "Jul 31, 2022", venue: "State Farm Arena", city: "Atlanta", country: "USA", cap: 21000 },
      { date: "Nov 30, 2022", venue: "Hallenstadion", city: "Zurich", country: "Switzerland", cap: 15000 },
      { date: "Dec 8, 2022", venue: "Capital One Arena", city: "Washington, D.C.", country: "USA", cap: 20356 },
      { date: "Dec 9, 2022", venue: "Addition Financial Arena", city: "Orlando", country: "USA" },
      { date: "Apr 8, 2023", venue: "Oakland Arena", city: "Oakland", country: "USA", cap: 19500 },
      // Added 31 Dec 2026 (owner: "Fix both"). TouringData's LOVE, DAMINI post
      // of 16 Jun 2023, read from the owner's screenshot (love-damini-read.md):
      // American Airlines Center, Dallas, 12 Apr 2023, 6,050 tickets (79.41%),
      // $559,332, the board's row in tourRevenue.ts. No cap: the venue's listed
      // capacity was not read.
      { date: "Apr 12, 2023", venue: "American Airlines Center", city: "Dallas", country: "USA" },
      // https://www.defense-92.fr/musique/burna-boy-dechaine-la-paris-la-defense-arena-76437
      // https://notjustok.com/news/moments-from-burna-boys-concert-in-france/
      // Read 22 and 23 Dec 2026.
      { date: "May 20, 2023", venue: "Paris La Défense Arena", city: "Paris", country: "France", cap: 40000 },
      { date: "Jun 3, 2023", venue: "London Stadium", city: "London", country: "UK", cap: 80000 },
      { date: "Jul 8, 2023", venue: "Citi Field", city: "New York", country: "USA", cap: 41922 },
    ],
  },
  {
    name: "Space Drift World Tour",
    years: "2021–22",
    gross: "$3.30M",
    tickets: "36,255",
    // Shows box office was reported for, not dates.length (as I Told Them…).
    //
    // TouringData's SPACE DRIFT posts (25 and 27 May 2022, read from the
    // owner's screenshots; burna-read.md): its 3/14 total is $3,302,776 from
    // 36,255 tickets, the board's three Space Drift rows in tourRevenue.ts
    // (Madison Square Garden, The O2 Arena, 3Arena) to the dollar and the
    // ticket. Added 31 Dec 2026 (owner: "Fix both") under the owner's rule
    // that a tour's gross is its reported box office;
    // tests/tourGrossIsBoxOffice.test.ts holds it to its rows.
    shows: 3,
    note: "His first run as a Grammy winner — a pandemic-forced repackaging of the shelved Twice as Tall tour into a new global trek celebrating both the African Giant and Twice as Tall eras. Highlights: his O2 Arena headline debut, becoming the first African artist to headline the Hollywood Bowl, an Amsterdam night that sold out the Ziggo Dome in 19 minutes — making him the first African artist ever to sell out the venue — a Lagos homecoming, and a Madison Square Garden finale — the first Nigerian artist to sell out the venue. Box office was reported for 3 of its 14 shows: $3.30M from 36,255 tickets.",
    partial: true,
    dates: [
      { date: "Aug 27, 2021", venue: "The O2 Arena", city: "London", country: "UK", cap: 20000 },
      { date: "Oct 8, 2021", venue: "Hollywood Bowl", city: "Los Angeles", country: "USA", cap: 17500 },
      // https://notjustok.com/article/burna-boy-arena-headline-europe-north-america/
      // Read 22 and 23 Dec 2026.
      { date: "Nov 6, 2021", venue: "Hovet", city: "Stockholm", country: "Sweden" },
      { date: "Nov 10, 2021", venue: "Accor Arena", city: "Paris", country: "France", cap: 20300 },
      // https://notjustok.com/article/burna-boy-arena-headline-europe-north-america/
      // Read 22 and 23 Dec 2026.
      { date: "Nov 27, 2021", venue: "Barclays Arena", city: "Hamburg", country: "Germany" },
      { date: "Dec 27, 2021", venue: "Eko Convention Centre (The Live Experience)", city: "Lagos", country: "Nigeria" },
      // Added 4 Oct 2026 (owner's ruling on bo-08). Date: setlist.fm's 3Arena
      // set of 17 Mar 2022; the night's box office is TouringData's SPACE DRIFT
      // post of 27 May 2022 (7,504 tickets, 94.92%, $378,802 — the row in
      // tourRevenue.ts, which says why it is the March night). Cap is the
      // venue's listed capacity with standing, 13,000 (9,300 seated), like
      // every other cap here; TD's 94.92% describes that night's own layout.
      // His second 3Arena night, 4 Dec 2022, belongs to the Love, Damini run,
      // whose dates above do not list it (that run is `partial` for it). Until
      // it is listed, the map's Ireland line names the year only, as the
      // documented count beside it has one date (C-07, 5 Oct 2026). If it is
      // added, the On This Day gross join matches the tour as well as the venue
      // and year (onThisDay.ts, tourKey), so the March gross cannot land on
      // 4 December (tests/onThisDayJoinHazard.test.ts simulates it).
      { date: "Mar 17, 2022", venue: "3Arena", city: "Dublin", country: "Ireland", cap: 13000 },
      { date: "Mar 18, 2022", venue: "Geneva Arena", city: "Geneva", country: "Switzerland", cap: 9500 },
      // https://notjustok.com/article/burna-boy-arena-headline-europe-north-america/
      // Read 22 and 23 Dec 2026.
      { date: "Mar 20, 2022", venue: "AO Arena", city: "Manchester", country: "UK", cap: 21000 },
      // https://notjustok.com/news/burna-boy-first-nigerian-artiste-to-sell-out-accor-arena/
      // https://notjustok.com/article/burna-boy-arena-headline-europe-north-america/
      // Read 22 and 23 Dec 2026.
      { date: "Mar 21, 2022", venue: "Accor Arena", city: "Paris", country: "France", cap: 20300 },
      { date: "Apr 12, 2022", venue: "Rotterdam Ahoy", city: "Rotterdam", country: "Netherlands", cap: 16000 },
      { date: "Apr 14, 2022", venue: "Ziggo Dome", city: "Amsterdam", country: "Netherlands", cap: 17000 },
      { date: "Apr 28, 2022", venue: "Madison Square Garden (One Night in Space)", city: "New York", country: "USA", cap: 20000 },
    ],
  },
  {
    name: "African Giant Tour",
    years: "2019",
    note: "The run behind the Grammy-nominated African Giant. After spring US dates in Boston (1 April 2019) and at the Apollo Theater in Harlem (5 April), its main leg — the African Giant Returns Tour — swept theatres and clubs across Canada, the US and Europe from August to November 2019, widening his worldwide audience ahead of the stadium era.",
    dates: [
      // The spring 2019 US run (OkayAfrica, 12 Feb 2019, announced a Boston
      // stop). Date from listings only: Songkick "2019-04-01 Burna Boy @
      // Brighton Music Hall, Boston" and do617.com/events/2019/4/1.
      { date: "Apr 1, 2019", venue: "Brighton Music Hall", city: "Boston", country: "USA", cap: 480 },
      // https://www.okayafrica.com/burna-boy-african-giant-tour-concert-show-nyc-apollo-theatre/
      // https://news.pollstar.com/2021/11/03/bringing-burna-boy-to-the-bowl-duke-concept-builds-the-u-s-into-a-viable-touring-market-for-top-african-talent/
      // Read 22 and 23 Dec 2026.
      { date: "Apr 5, 2019", venue: "Apollo Theater", city: "New York", country: "USA" },
      // Postponed from 11 Aug: the venue's page (olympiamontreal.com, Wayback
      // 20190921130435) reads "The event originally scheduled for August 11 is
      // postponed to this Thursday, August 15!"
      { date: "Aug 15, 2019", venue: "L'Olympia", city: "Montreal", country: "Canada", cap: 2300 },
      { date: "Aug 16, 2019", venue: "Union Hall", city: "Edmonton", country: "Canada" },
      { date: "Aug 17, 2019", venue: "Vogue Theatre", city: "Vancouver", country: "Canada", cap: 1150 },
      // Called off on the night of Friday 9 Aug and played Sunday 18 Aug: NOW
      // Magazine, 19 Aug 2019 ("at Rebel, Sunday, August 18"); setlist.fm has
      // the Rebel set on 18 Aug 2019.
      { date: "Aug 18, 2019", venue: "Rebel", city: "Toronto", country: "Canada", cap: 2500 },
      { date: "Aug 28, 2019", venue: "House of Blues", city: "San Diego", country: "USA", cap: 1100 },
      { date: "Aug 29, 2019", venue: "The Wiltern", city: "Los Angeles", country: "USA", cap: 1850 },
      { date: "Sep 4, 2019", venue: "Summit", city: "Denver", country: "USA" },
      { date: "Sep 8, 2019", venue: "House of Blues", city: "Chicago", country: "USA", cap: 1300 },
      { date: "Sep 10, 2019", venue: "Buckhead Theatre", city: "Atlanta", country: "USA", cap: 2500 },
      { date: "Sep 13, 2019", venue: "Theatre of Living Arts", city: "Philadelphia", country: "USA", cap: 1000 },
      // Filed under its own town, as the box-office board files the same venue
      // (tourRevenue.ts, Tiwa Savage) and as this file files Elmont, Inglewood
      // and Newark: it sat under "Washington, D.C." until 5 Oct 2026.
      { date: "Sep 15, 2019", venue: "The Fillmore", city: "Silver Spring, MD", country: "USA", cap: 2000 },
      { date: "Sep 20, 2019", venue: "The Fillmore", city: "San Francisco", country: "USA", cap: 1150 },
      { date: "Oct 20, 2019", venue: "Palais 12", city: "Brussels", country: "Belgium" },
      { date: "Oct 24, 2019", venue: "AFAS Live", city: "Amsterdam", country: "Netherlands", cap: 6000 },
      { date: "Oct 25, 2019", venue: "Columbiahalle", city: "Berlin", country: "Germany" },
      { date: "Nov 3, 2019", venue: "The SSE Arena, Wembley", city: "London", country: "UK", cap: 12500 },
      { date: "Nov 6, 2019", venue: "Albert Hall", city: "Manchester", country: "UK", cap: 2500 },
      { date: "Nov 9, 2019", venue: "O2 Academy", city: "Leicester", country: "UK", cap: 1450 },
    ],
  },
  {
    name: "Life on the Outside Tour",
    years: "2018",
    meta: "First world tour",
    note: "His first international headline tour, behind Outside — his Atlantic Records debut. An intimate club-and-theatre run across North America in early summer, then a sold-out UK leg in the autumn, its biggest night a packed O2 Academy Brixton — growing his audience beyond Nigeria, just before the African Giant era.",
    dates: [
      { date: "May 30, 2018", venue: "Howard Theatre", city: "Washington, D.C.", country: "USA", cap: 1100 },
      // Underground Arts, not The Foundry: the tour poster has "5/31
      // PHILADELPHIA, PA UNDERGROUND ARTS", and the venue's own event page
      // (undergroundarts.org, Wayback 20190722212150) reads "Burna Boy Thu.
      // May 31, 2018 ... Underground Arts". No cap: 450 was The Foundry's.
      { date: "May 31, 2018", venue: "Underground Arts", city: "Philadelphia", country: "USA" },
      { date: "Jun 2, 2018", venue: "Gramercy Theatre", city: "New York", country: "USA", cap: 650 },
      // The official tour poster (BrooklynVegan, 4 May 2018) and Songkick have
      // "6/8 CHICAGO, IL BOTTOM LOUNGE" and "6/16 LOS ANGELES, CA UNION
      // NIGHTCLUB". Boston is the 1 Apr 2019 show (African Giant Tour above).
      // Toronto 5 Jun, Oakland 8 Jun and Dallas 17 Jun 2018 are on neither
      // source and are not listed: his Toronto debut was 18 Aug 2019 (NOW
      // Magazine, 19 Aug 2019), and on 8 Jun he was in Chicago.
      { date: "Jun 8, 2018", venue: "Bottom Lounge", city: "Chicago", country: "USA" },
      // Poster: "6/12 SEATTLE, WA THE CROCODILE". The venue's home page
      // (thecrocodile.com, Wayback 20180425232450) lists "Burna Boy Tue 6/12",
      // and the Seattle Times (5 Oct 2022) says he played the Crocodile's old
      // location in 2018. No cap: it gives about 400, Songkick 560.
      { date: "Jun 12, 2018", venue: "The Crocodile", city: "Seattle", country: "USA" },
      { date: "Jun 14, 2018", venue: "House of Blues (Bronze Peacock)", city: "Houston", country: "USA" },
      { date: "Jun 16, 2018", venue: "Union Nightclub", city: "Los Angeles", country: "USA" },
      // No September UK dates. The Garage, Glasgow (20 Sep), O2 Academy
      // Newcastle (22 Sep), O2 Academy Leeds (23 Sep) and the O2 Ritz,
      // Manchester (24 Sep) are not listed: each venue's own 2018 calendar has
      // another act or nothing that night and no Burna Boy (Garage iCal, Wayback
      // 20180905022939; academymusicgroup.com, Wayback 20180922030236,
      // 20180918144713 and 20180916090449), and Songkick has none of them.
      { date: "Oct 7, 2018", venue: "O2 Academy Brixton", city: "London", country: "UK", cap: 4900 },
      { date: "Oct 24, 2018", venue: "Thekla", city: "Bristol", country: "UK", cap: 400 },
      { date: "Oct 25, 2018", venue: "O2 Academy 2", city: "Birmingham", country: "UK", cap: 600 },
    ],
  },
];

export interface LiveMoment {
  year: string;
  /**
   * The day it happened, ISO "YYYY-MM-DD" — set only where the text itself
   * names the day, and never on a moment that is also a dated tour show above
   * (London Stadium, Citi Field, Madison Square Garden, Stade de France, Red
   * Rocks): /on-this-day reads the show's own date and joins the moment to it,
   * so a second date here would list the same night twice.
   */
  date?: string;
  title: string;
  text: string;
  /** An African-industry record (the London Stadium gross): the ink outline
   *  "Record" tag on /records/tours, and On This Day ranks the night up. */
  record?: boolean;
  /**
   * A first, not a record — "the first African artist to do so": the ink
   * outline "First" flag on /records/tours, the timeline's `first` treatment
   * (Job 0 colour roles, J0-6 with fix 5), and On This Day ranks it as it
   * ranks a record. Set ONLY where firsts.ts lists the same milestone
   * (tests/liveMomentFirst.test.tsx holds the map). The World Cup Final
   * halftime show carried `record` until 10 Oct 2026 (Paul: "defaults").
   */
  first?: true;
}

/**
 * Shows announced but not yet played.
 *
 * The rest of this file is the record of what has happened; this is the one
 * forward-looking list, kept separate so nothing downstream can mistake a
 * plan for a result — an announced show has no gross, no attendance and no
 * place in any total.
 *
 * Deliberately no MusicEvent JSON-LD: schema.org requires a startDate, and
 * inventing one to satisfy a rich result would be publishing a date the
 * artist has not given. It earns its markup the day a date is announced.
 */
export interface UpcomingShow {
  venue: string;
  city: string;
  country: string;
  /** As announced — a bare year until a date exists. */
  when: string;
  cap?: number;
  note: string;
  /**
   * The note in one line, for the phone layout (MobileTours.tsx), where three
   * full notes ran the announced box to 730px on a 375px screen and pushed the
   * tours off it (Paul, 1 Oct 2026). Desktop prints the full note while the
   * show is to come, and this line once its day has gone by (the "Played"
   * box), since the note is the announcement. No claim here that the note
   * does not make, and none that is only true before the night.
   */
  short: string;
  /** Where the announcement came from, named on the page. */
  source: string;
  /**
   * No box-office report will ever come for this night (Paul, "defaults",
   * 10 Oct 2026): the NFL's halftime show is part of a game, not a ticketed
   * concert, and Apple Music Hall's is a 600-capacity livestreamed room.
   * Rolling Loud India (21 Oct 2026) is a festival slot: a festival's gross,
   * where one is reported at all, is the whole event's, never his, and the
   * festival lists below carry none.
   * Once its day has gone by it reads just "Played", with no "awaiting a
   * box-office report" line (lib/announcedShows splitPlayed), on both
   * layouts. It still moves into the record by hand the day after
   * (tests/announcedShows.test.tsx rings for it), with nothing to wait for.
   */
  noBoxOffice?: true;
  /**
   * The show's own on-sale page, once tickets are on sale (J3-12, design
   * review 8 Oct 2026, fixes 65 and 73). Set it only from the page itself,
   * with a "read {date}" comment beside it, never a guessed or generic
   * ticketing URL. With it the show gets "Tickets ↗": the soonest such show's
   * is the screen's one gold fill on both layouts, and the page's own action
   * drops to an outline (lib/announcedShows ticketsShow). None is set:
   * Apple Music Hall's DICE page, read 22 Oct 2026, is sold out ("Join the
   * wait list for tickets"), so there is nothing to buy and no Tickets ↗ (a
   * wait list is not a ticket); the halftime show has no ticket of his own; London Stadium has no date. Rolling Loud India's two-day festival passes ARE on sale on its
   * District page (read 21 Oct 2026), but setting it there moves the screen's
   * one gold fill from the box-office board to a ticket seller, a visible
   * change held for the owner's yes. It was played on 12 Dec 2026 without one.
   */
  onSale?: string;
}

export const upcomingShows: UpcomingShow[] = [
  {
    venue: "London Stadium",
    city: "London",
    country: "UK",
    when: "2027",
    cap: 80000,
    note: "A return to the 80,000-capacity stadium he was the first African artist ever to headline — his third time there, after the sold-out 2023 debut and the 2024 night that set the African concert box-office record. No date announced yet.",
    // x.com/burnaboy/status/2084371889254727698, 9:12 PM 3 Aug 2026: "So excited
    // for 2027! London Stadium III and Much More announcements for y'all."
    // Non-breaking spaces: "No date yet." wraps as one, not "No / date yet."
    short: "His third night there, after 2023 and 2024. No\u00a0date\u00a0yet.",
    source: "Announced by Burna Boy on X, 3 August 2026",
  },
];

// Festivals & one-off shows (year-level; not single-venue tour dates).
// Personal headline tours are NOT listed here — they live in `tours` above.
export interface Festival {
  year: string;
  /**
   * The day he played, ISO "YYYY-MM-DD" — set only where the note names that
   * day (a range like "7–8 September", or a month alone, stays undated). The
   * note keeps its own wording; tests/onThisDay.test.ts checks the two agree.
   */
  date?: string;
  name: string;
  location: string;
  note: string;
  /**
   * The routed tour this set was also a date of: it is in that tour's `dates`
   * too (/records/tours), so the map counts the night once, as the tour date
   * (lib/tourMapData rule 2), and On This Day carries it as the tour night.
   * Set only where the owner has ruled the night belongs on Festivals & Shows
   * as well (SummerJam 2025, 15 Oct 2026, #32); any other row that repeats a
   * tour date fails tests/tourMapData.test.ts.
   */
  tour?: string;
}

/** The day the festival lists below — `festivals`, `otherShows` and
 *  `concerts`, the rows /records/tours/festivals prints — last changed: 6 Oct
 *  2026, the Coachella note and the "Sep" spellings of the 5 Oct debug pass
 *  (7fe93147, 7d4a0094). The page's method footer prints its month ("as of
 *  October 2026"); it was typed "September 2026" and did not move with those
 *  edits (live debug 15 Oct 2026, festivals-01). Move it with any edit to the
 *  three lists; tests/liveDebug1015bTours.test.tsx fingerprints them and fails
 *  until it is moved.
 *  15 Oct 2026: North Sea Jazz 2026 moved from `festivals` to `otherShows`
 *  (owner, #31), and SummerJam 2025, an I Told Them… Tour date, listed in
 *  `festivals` as well (#32).
 *  16 Oct 2026: SummerJam 2025's note reads the festival's own bill for the
 *  day, top of the Sunday bill, not a press preview's "set to headline".
 *  4 Nov 2026: the Apple Music Hall night of 29 Oct 2026 filed with the solo
 *  concerts, from the announced shows, once played.
 *  13 Dec 2026: Rolling Loud India, Saturday 12 Dec 2026, filed with the
 *  festivals headlined, from the announced shows, once played. */
export const FESTIVALS_VERIFIED_ON = "2026-12-23";

// Festivals Burna Boy has HEADLINED (topped the bill).
export const festivals: Festival[] = [
  { year: "2023", name: "St Kitts Music Festival", location: "St Kitts & Nevis", note: "The event's first-ever African headlining artist, anchoring the multi-day lineup." },
  { year: "2024", name: "Mawazine Festival", location: "Rabat, Morocco", note: "Headlined the OLM Souissi main stage at one of the world's largest festivals, on a 2024 bill that also featured Nicki Minaj, Kylie Minogue and Camila Cabello." },
  { year: "2025", name: "Flow Festival", location: "Helsinki, Finland", note: "A Main Stage headliner in August 2025, topping one of the three nights — on a bill with Charli XCX, FKA twigs, Little Simz and Air." },
  { year: "2019", name: "Afro Nation", location: "Portimão, Portugal", note: "A headliner at the festival's inaugural edition, sharing the Saturday bill with Davido (Wizkid closed Sunday). He came back the next day to sing Ye during Mist's set." },
  { year: "2022", date: "2022-07-03", name: "Afro Nation", location: "Portimão, Portugal", note: "Closed the festival (3 July) with what press called a headline performance, after Davido and Wizkid topped the earlier nights." },
  { year: "2023", date: "2023-06-28", name: "Afro Nation", location: "Portimão, Portugal", note: "Headlined the opening night (28 June), with Wizkid and Asake the following night and 50 Cent and Davido closing the festival." },
  { year: "2023", date: "2023-05-27", name: "Afro Nation", location: "Miami, US", note: "Closed day one of the festival's Miami debut (27 May 2023), with Wizkid headlining day two." },
  { year: "2023", date: "2023-08-19", name: "Afro Nation", location: "Detroit, US", note: "Closed day one (19 August 2023) with an hour-long set, alongside fellow headliner Davido, who closed day two." },
  { year: "2025", date: "2025-07-11", name: "Afro Nation", location: "Portimão, Portugal", note: "A main-stage headliner of the world's biggest Afrobeats festival (5th edition, 11 July 2025), topping the bill alongside Davido and Mary J. Blige." },
  { year: "2026", date: "2026-07-03", name: "Afro Nation", location: "Portimão, Portugal", note: "Headliner of the main “Lit Stage,” topping the opening night (3 July) alongside Tyla — with Asake and Wizkid headlining the nights after." },
  // Written as a future commitment ("Headlining…", no date) and left that way
  // for five weeks after the set happened — the only entry on this list a
  // reader could not place in time, because every other 2026 festival names its
  // day. It played on Friday 31 July 2026: a date the festival ADDED after the
  // original Saturday–Sunday weekend sold out, which is what "first-ever
  // Friday" means, and which is also why it needs saying — an unheld
  // headline slot and a played one read identically without the date.
  { year: "2026", date: "2026-07-31", name: "Reggae Land", location: "Milton Keynes, UK", note: "Headlined the festival's first-ever Friday (31 July 2026) — a date added after the original Saturday–Sunday weekend sold out — before 35,000 at the 65,000-capacity National Bowl, topping a bill with Masicka, Christopher Martin and Julian Marley. The three days drew more than 135,000." },
  // Played Saturday 12 Dec 2026 and filed here from the announced shows on
  // 13 Dec 2026, as that row's own comment said ("Played, it moves to
  // `festivals`"). The bill is the festival's own: its ticket page on District,
  // district.in/events/rolling-loud-india-2026-buy-tickets (rollingloud.com/india,
  // robots: allowed, 301s there), read 21 Oct 2026, whose lineup poster sets
  // "SATURDAY, 12 DECEMBER" over BURNA BOY · METRO BOOMIN, first and largest,
  // and "SUNDAY, 13 DECEMBER" over KARAN AUJLA · SKEPTA; re-read 4 Nov 2026 for
  // the ground, "Loud Park, Kharghar, Navi Mumbai". Re-read 13 Dec 2026: the
  // page's Day 02 lineup now opens KARAN AUJLA, GUNNA, SCHOOLBOY Q, and Skepta
  // is off the bill (his name is left only in a DJ's bio); the Free Press
  // Journal's festival guide, updated 12:16 pm IST on 12 Dec 2026, names Karan
  // Aujla and Gunna as the Sunday's headliners. The note follows that bill.
  // The night, read 13 Dec 2026:
  // the Free Press Journal's report, datelined "Kharghar, December 12, 2026" and
  // posted at 10:10 pm IST that night (freepressjournal.in/lifestyle/legends-
  // never-die-burna-boy-pays-tribute-to-late-punjabi-singer-sidhu-moose-wala-at-
  // rolling-loud-india-2026), says he "made his much-awaited India debut" there
  // and played Dai Dai, Ye, On The Low and Location. It was the only report of
  // the set itself when this was filed. His first show in India: that report,
  // and the lineup press of 19 Oct 2026 (Hollywood Reporter India, "his first
  // appearance in India"; Time Out India). No gross: a festival's, where one is
  // reported at all, is the whole event's, never his (Paul, "defaults", 10 Oct
  // 2026).
  { year: "2026", date: "2026-12-12", name: "Rolling Loud India", location: "Loud Park, Kharghar, Navi Mumbai, India", note: "Top of the opening day's bill (Saturday 12 December 2026), with Metro Boomin, at Rolling Loud's second Indian edition — his first show in India, with Karan Aujla and Gunna heading the Sunday." },
  { year: "2025", date: "2025-12-19", name: "GTCO Music Concert", location: "Accra, Ghana", note: "A headline act at the free second edition (19 Dec 2025) before 30,000+ at the Accra Sports Stadium — on a stacked pan-African bill with Shatta Wale, Sarkodie, Ayra Starr, Patoranking, Fireboy DML, Joeboy, King Promise and R2Bees." },
  { year: "2025", date: "2025-03-01", name: "MadfunXperience", location: "Nairobi, Kenya", note: "Headlined the Uhuru Gardens show (1 Mar 2025) with his full band, The Outsiders — joined on stage by Sauti Sol, with Bensoul, Charisma and Vigro Deep supporting." },
  { year: "2022", name: "DStv Delicious Festival", location: "Johannesburg, South Africa", note: "Headlined the main stage at the food-and-music festival (Kyalami, Sep 2022), on a bill that also featured Babyface, Digable Planets and Stereo MCs." },
  { year: "2016", date: "2016-12-22", name: "NATIVELAND Festival", location: "Muri Okunola Park, Lagos", note: "A headliner of the inaugural NATIVELAND (22 Dec 2016), The NATIVE magazine's flagship Lagos festival — on a bill with Skepta, YCEE and Maleek Berry." },
  { year: "2025", date: "2025-10-11", name: "Afrosoul Festival", location: "Go Media Stadium, Auckland", note: "Headlined the inaugural Afrosoul (11 Oct 2025) — the first African artist to headline a stadium concert in New Zealand, opening his Oceania run." },
  { year: "2022", name: "World Creole Music Festival", location: "Windsor Park Stadium, Roseau, Dominica", note: "Headlined night two of Dominica's flagship festival (Oct 2022)." },
  { year: "2024", date: "2024-07-26", name: "Sunny Hill Festival", location: "Pristina, Kosovo", note: "Headlined the second night (Friday 26 July 2024) of Kosovo's biggest festival, in its first edition at the new Bërnicë site — wrapped in the Kosovo flag throughout." },
  { year: "2024", name: "Stell'Air Festival", location: "Abidjan, Côte d'Ivoire", note: "Drew about 20,000 during AFCON 2024 (Jan 2024)." },
  { year: "2022", name: "Festi Dakar", location: "Grand Théâtre, Dakar, Senegal", note: "Closed the festival's third edition (Feb 2022) — his first Dakar concert." },
  { year: "2023", date: "2023-06-29", name: "Roskilde Festival", location: "Roskilde, Denmark", note: "Closed the Orange Stage on Thursday night (29 June 2023) — a headline slot in the same rotation as Kendrick Lamar (Wednesday), Blur (Friday) and closing headliner Lizzo." },
  { year: "2022", name: "TOMAC Festival", location: "Plymouth Recreation Ground, Tobago", note: "Headlined Tobago's Music, Arts & Culture festival through torrential rain (Oct 2022)." },
  { year: "2021", name: "SNF Nostos Festival", location: "Athens, Greece", note: "His Greece debut (Aug 2021)." },
  { year: "2025", date: "2025-08-02", name: "Coca-Cola Food Fest", location: "Tribeca Mall, Mauritius", note: "Billed as the biggest live show Mauritius had ever seen (2 Aug 2025)." },
  { year: "2026", date: "2026-08-14", name: "Luna Loca launch", location: "O Beach Ibiza, San Antonio, Spain", note: "Headlined the global launch of Luna Loca, a pool-party live-music concept, on Friday 14 August 2026 — his first performance in Ibiza, with Steel Banglez on the decks." },
  { year: "2024", date: "2024-05-31", name: "We Love Green Festival", location: "Bois de Vincennes, Paris, France", note: "Headlined the festival (31 May) — telling the crowd “my second home is a place called Paris,” on a bill with Justice and L'Impératrice." },
  // Also an I Told Them… Tour date (above), listed here too (owner, 15 Oct
  // 2026, #32), sourced as that row is: the SparkassenPark Mönchengladbach
  // event page (Wayback 20250718173700: the 6 July show "will be moving to
  // Summerjam Festival in Cologne on the same day", Mönchengladbach tickets
  // valid there) and setlist.fm's set at Fühlinger See. The billing is the
  // festival's own (owner, 16 Oct 2026; it was a press preview's): its bill
  // for Sunday 06.07.25, posted 26 June 2025 at
  // summerjam.de/en/news/Sunday_post_725.html (Wayback 20250716014310; the
  // poster, /daten/dm/jpg/221/1/webbild/221_1750966682_204658.jpg, is still
  // served on summerjam.de), sets BURNA BOY first and largest, over BEENIE MAN
  // and MORGAN HERITAGE. Its line-up by day of 9 April 2025 had DAVIDO at the
  // top of that day; it announced Burna Boy on 20 June 2025 (news post 705).
  { year: "2025", date: "2025-07-06", name: "SummerJam Festival", location: "Fühlinger See, Cologne, Germany", note: "Top of the bill on the final day (Sunday 6 July 2025), over Beenie Man and Morgan Heritage — an I Told Them… Tour date, moved there that day from SparkassenPark Mönchengladbach, whose tickets were valid at the festival.", tour: "I Told Them… Tour" },
  { year: "2024", date: "2024-07-07", name: "SummerJam Festival", location: "Fühlinger See, Cologne, Germany", note: "Headlined the 37th edition (7 July)." },
  { year: "2024", date: "2024-07-18", name: "Gurtenfestival", location: "Bern, Switzerland", note: "Headlined the Thursday (18 July) before 18,000 — the organisers' own count for his night at a festival capped at 20,000 a day, which drew 73,000 entries over its four days — on a bill with Peter Fox and Justice." },
  { year: "2024", date: "2024-07-23", name: "Paléo Festival", location: "Nyon, Switzerland", note: "Headlined one of the world's biggest festivals (23 July) — all 200,000 tickets for the week sold out in 21 minutes, on a bill with Sean Paul, Patti Smith and Khruangbin." },
  { year: "2024", name: "Lollapalooza Berlin", location: "Olympiastadion & Olympiapark, Berlin, Germany", note: "A headliner (7–8 September) alongside Sam Smith and Martin Garrix." },
  { year: "2024", date: "2024-02-17", name: "Spilligate Festival", location: "Fort Charlotte, Nassau, Bahamas", note: "Headlined the festival (17 February) — originally booked for December 2023 but postponed." },
  // https://thenativemag.com/diplo-headlines-gidi-fest/
  // https://culturecustodian.com/gidifest-2017-pictures/
  // Read 22 and 23 Dec 2026.
  { year: "2017", date: "2017-04-15", name: "Gidi Fest", location: "Eko Atlantic, Lagos", note: "One of the headliners (15 April 2017), with Diplo and Davido." },
  // https://www.jamaicaobserver.com/2020/01/14/alkaline-burna-boy-and-wizkid-sizzle-at-first-ever-afro-nation-ghana/
  // https://www.myjoyonline.com/opinion-afronation-shook-accra-gave-us-surreal-global-entertainment-experience/
  // Read 22 and 23 Dec 2026.
  { year: "2019", date: "2019-12-27", name: "Afro Nation", location: "Accra, Ghana", note: "Headlined a day of the festival's first Ghana edition (27 December 2019), at Laboma Beach, with Wizkid, Davido and Shatta Wale heading the others." },
  // https://notjustok.com/news/watch-burna-boy-in-sacramento-video/
  // https://ca.finance.yahoo.com/news/lost-riddim-festival-organizers-bring-120000915.html
  // Read 22 and 23 Dec 2026.
  { year: "2021", date: "2021-10-03", name: "Lost in Riddim", location: "Railyards District, Sacramento, USA", note: "Headlined the second day (3 October 2021)." },
  // https://www.okayafrica.com/afropunk-brooklyn-festival-review
  // Read 22 and 23 Dec 2026.
  { year: "2022", date: "2022-09-11", name: "Afropunk Brooklyn", location: "Commodore Barry Park, New York, USA", note: "Headlined the second day (11 September 2022)." },
  // https://mg.co.za/friday/2023-01-28-an-african-extravaganza/
  // https://notjustok.com/news/ayra-starr-calls-out-afrochella-after-falling-on-stage/
  // Read 22 and 23 Dec 2026.
  { year: "2022", date: "2022-12-29", name: "Afrochella", location: "El-Wak Sports Stadium, Accra", note: "Played the second night (29 December 2022), after missing the first." },
  // https://www.thenationalnews.com/arts-culture/music-stage/2023/08/05/burna-boy-at-the-big-slap-festival-in-sweden-in-pictures
  // https://www.mynewsdesk.com/se/allthingslivesweden/pressreleases/big-slap-festival-full-line-up-2023-slaeppt-3239171
  // Read 22 and 23 Dec 2026.
  { year: "2023", date: "2023-08-04", name: "Big Slap", location: "Malmö, Sweden", note: "Headlined the Friday (4 August 2023)." },
];

// Other festivals & one-off shows he performed at (NOT as the headliner).
export const otherShows: Festival[] = [
  // The NATIVE's weekend-one review: he "strolled unto the Coachella main
  // stage" (Sunday 14 Apr 2019, 4:15 pm).
  { year: "2019", date: "2019-04-14", name: "Coachella", location: "Indio, USA", note: "His Coachella debut, on the main Coachella Stage on both Sundays (14 April 2019 and 21 April)." },
  { year: "2021", date: "2021-09-26", name: "Governors Ball Music Festival", location: "New York, USA", note: "A Sunday main-stage set at Citi Field (26 September 2021), on a bill headlined by Post Malone." },
  { year: "2021", date: "2021-09-25", name: "Global Citizen Live", location: "New York, USA", note: "Performed on the Great Lawn in Central Park (25 Sep 2021), ahead of headliners Coldplay, Billie Eilish and Jennifer Lopez." },
  // "On a bigger stage than his 2019 debut" until 5 Oct 2026 — nothing is
  // bigger than the main Coachella Stage he played in 2019, and no source here
  // names the 2023 stage.
  { year: "2023", name: "Coachella", location: "Indio, USA", note: "Returned to Coachella in 2023 for his second appearance." },
  { year: "2024", date: "2024-06-30", name: "Glastonbury Festival", location: "Worthy Farm, UK", note: "A primetime Pyramid Stage set (30 June 2024), immediately before Sunday headliner SZA, on a bill topped by Dua Lipa and Coldplay." },
  { year: "2025", date: "2025-07-13", name: "Wireless Festival", location: "London, UK", note: "A top-billed name on the Sunday line-up at Finsbury Park (13 July 2025), on a bill headlined by Drake — who headlined all three days." },
  { year: "2025", date: "2025-09-06", name: "The Town", location: "São Paulo, Brazil", note: "His first show in Brazil — a Skyline Stage set at the giant São Paulo festival (Autódromo de Interlagos, 6 Sep 2025), on a day topped by headliner Travis Scott, before a roughly 100,000-strong daily crowd." },
  { year: "2019", date: "2019-11-15", name: "One Africa Music Fest", location: "Dubai, UAE", note: "A featured act at the Afrobeats festival's Dubai edition (Festival Arena, 15 Nov 2019), on a bill led by Wizkid and also featuring Davido, Tiwa Savage, Tekno, Teni and 2Baba, hosted by Banky W." },
  { year: "2024", name: "Untold Festival", location: "Cluj-Napoca, Romania", note: "Performed at one of Europe's biggest festivals (Aug 2024) — his Romania debut." },
  { year: "2024", date: "2024-09-08", name: "Superbloom Festival", location: "Munich, Germany", note: "A set at the Munich festival in the Olympiapark (8 Sep 2024)." },
  { year: "2024", name: "MEO Kalorama", location: "Lisbon, Portugal", note: "A set at the Lisbon festival in Parque da Bela Vista (Aug 2024)." },
  { year: "2024", name: "Stavern Festival", location: "Stavern, Norway", note: "His Norway debut — a festival set in summer 2024." },
  { year: "2025", date: "2025-04-27", name: "New Orleans Jazz & Heritage Festival", location: "New Orleans, USA", note: "A Congo Square Stage set at the legendary Jazz Fest (27 April 2025)." },
  // Filed under "headlined" until 15 Oct 2026, though its note only ever said
  // "a marquee name … alongside headliners": the Saturday line-up (the March
  // 2026 announcement, festivalinfo.nl's Saturday review) has him on the bill
  // and no source calls him the headliner of a multi-stage festival (owner,
  // 15 Oct 2026, #31; live debug festivals-02).
  { year: "2026", date: "2026-07-11", name: "North Sea Jazz Festival", location: "Rotterdam, Netherlands", note: "A marquee name on the Saturday (11 July) bill of the festival's landmark 50th edition at Rotterdam Ahoy, alongside headliners including John Legend & The Roots, Diana Krall, Charlie Puth and Thundercat." },
  // https://www.bellanaija.com/2013/11/bn-exclusive-my-most-embarrasing-moment-is-falling-off-stage-fun-facts-about-channel-o-africa-music-video-awards-nominee-burna-boy/
  // Read 22 and 23 Dec 2026.
  { year: "2010", name: "Calabar Carnival", location: "Calabar", note: "The first stage he played, by his own account (December 2010)." },
  // https://notjustok.com/article/afrobeats-the-business/peedi-picasso-aristokrat-afrobeats-the-business/
  // Read 22 and 23 Dec 2026.
  { year: "2011", name: "A night with Davido", location: "Play Nightclub, Port Harcourt", note: "He and Davido shared the bill in 2011, and recorded Trumpet the same day." },
  // https://www.bellanaija.com/2012/09/partying-with-music-stars-photos-from-the-hennessy-artistry-club-tour-in-lagos-join-dammy-krane-flowssick-today-at-aura-lounge/
  // Read 22 and 23 Dec 2026.
  { year: "2012", name: "Hennessy Artistry Club Tour", location: "Lagos", note: "A guest on the club tour in 2012, with Rayce, Dammy Krane and LOS." },
  // https://www.bellanaija.com/2012/02/experience-the-best-of-music-from-new-edition-banky-w-omawumi-eldee-more-at-live-in-concert-with-the-new-edition-in-lagos-port-harcourt/
  // https://www.bellanaija.com/2012/08/who-is-burna-boy/
  // Read 22 and 23 Dec 2026.
  { year: "2012", date: "2012-03-11", name: "New Edition with Bobby Brown", location: "Polo Club, Port Harcourt", note: "On stage at the American group's Port Harcourt show (11 March 2012), with eLDee and Modenine." },
  // https://www.bellanaija.com/2012/08/the-stars-are-out-in-the-garden-city-photos-of-naeto-c-denrele-toolz-chidinma-chuddy-k-waje-timi-dakolo-more-at-the-aztech-arcum-opening-concert/
  // Read 22 and 23 Dec 2026.
  { year: "2012", date: "2012-08-25", name: "Aztech Arcum opening concert", location: "Aztech Arcum, Port Harcourt", note: "On the bill that opened the hall (25 August 2012), with Chidinma, Chuddy K and Rayce." },
  // https://www.bellanaija.com/2012/10/femi-kuti-asa-2face-idibia-tiwa-savage-wizkid-a-host-of-stars-perform-at-felabration-2012-photos-videos-of-highlight-moments/
  // Read 22 and 23 Dec 2026.
  { year: "2012", name: "Felabration", location: "New Afrika Shrine, Lagos", note: "A set at the yearly festival in Fela Kuti's memory (October 2012)." },
  // https://www.bellanaija.com/2013/11/bn-exclusive-my-most-embarrasing-moment-is-falling-off-stage-fun-facts-about-channel-o-africa-music-video-awards-nominee-burna-boy/
  // https://www.bellanaija.com/2012/10/bn-red-carpet-fab-the-2012-headies-hip-hop-world-awards/
  // Read 22 and 23 Dec 2026.
  { year: "2012", date: "2012-10-20", name: "The Headies", location: "Eko Hotel & Suites, Lagos", note: "A set at the awards (20 October 2012). He fell off the stage, which he later called his most embarrassing moment." },
  // https://www.bellanaija.com/2012/12/dj-sose-burna-boy-entertain-the-ladies-as-they-step-out-in-style-for-the-snapp-launch-party-in-benin-photos/
  // Read 22 and 23 Dec 2026.
  { year: "2012", date: "2012-11-30", name: "SNAPP launch party", location: "Benin City", note: "Played the party at the Indigo and Lincx clubs (30 November 2012)." },
  // https://www.bellanaija.com/2013/01/bn-red-carpet-fab-2012-music-meets-runway/
  // https://www.bellanaija.com/2012/12/2012-music-meets-runway-nkili-meets-burna-boy/
  // Read 22 and 23 Dec 2026.
  { year: "2012", date: "2012-12-24", name: "Music Meets Runway", location: "Eko Hotel & Suites, Lagos", note: "Played for the label Nkili at the fashion and music show (24 December 2012)." },
  // https://ynaija.com/mi-abaga-burna-boy-go-on-stage-at-the-nneka-lagos-tour-photos/
  // Read 22 and 23 Dec 2026.
  { year: "2012", date: "2012-12-31", name: "LoudNProud Live: Nneka and Friends", location: "Ayo Bankole Art Centre, Lagos", note: "Joined Nneka with M.I on the last stop of the tour (31 December 2012)." },
  // https://www.bellanaija.com/2013/01/champagne-fashion-music-horses-photos-of-eku-edewor-burna-boy-temi-dollface-olisa-adibua-more-at-the-lagos-polo-clubs-annual-presidents-cup-tournament/
  // Read 22 and 23 Dec 2026.
  { year: "2013", name: "Lagos Polo Club President's Cup", location: "Lagos Polo Club, Lagos", note: "Played the evening, with BlackMagic (January 2013)." },
  // https://www.bellanaija.com/2013/02/its-iyanya-photos-of-m-i-burna-boy-wande-coal-vector-more-at-the-kukere-masters-abuja-iyanya-vs-desire-album-launch/
  // Read 22 and 23 Dec 2026.
  { year: "2013", date: "2013-02-24", name: "Iyanya vs Desire album launch", location: "Abuja International Conference Centre, Abuja", note: "A guest set at Iyanya's album launch (24 February 2013)." },
  // https://www.bellanaija.com/2013/04/bn-music-presents-i-spent-a-day-in-l-marshalls-entourage-the-experience/
  // Read 22 and 23 Dec 2026.
  { year: "2013", date: "2013-04-03", name: "Industry Nite", location: "GET Arena, Lagos", note: "A guest set (3 April 2013)." },
  // https://www.bellanaija.com/2013/05/ice-prince-bovi-praiz-burna-boy-more-at-the-2013-abuja-young-entrepreneurs-awards-all-the-exclusive-photos-scoop/
  // Read 22 and 23 Dec 2026.
  { year: "2013", date: "2013-04-19", name: "Abuja Young Entrepreneurs Awards", location: "Abuja International Conference Centre, Abuja", note: "Performed at the ceremony, with Ice Prince (19 April 2013)." },
  // https://www.bellanaija.com/2013/08/bn-exclusive-p-square-funke-akindele-lynxxx-ini-edo-naeto-c-omawumi-more-superstars-at-the-glo-slide-bounce-event-in-lagos-all-the-must-see-photos-scoop/
  // Read 22 and 23 Dec 2026.
  { year: "2013", date: "2013-08-10", name: "Glo Slide and Bounce", location: "Oriental Hotel, Lagos", note: "A set at the phone network's concert (10 August 2013)." },
  // https://www.bellanaija.com/2013/09/celebs-battle-on-the-basketball-court-view-shots-of-mi-tiwa-savage-dbanj-burna-boy-more-at-the-dstv-basketball-throwdown-in-lagos/
  // Read 22 and 23 Dec 2026.
  { year: "2013", date: "2013-09-14", name: "DStv Basketball Throwdown", location: "University of Lagos, Lagos", note: "A set in the sports hall (14 September 2013), with Olamide also on the bill." },
  // https://www.bellanaija.com/2013/10/party-of-the-year-photos-of-dbanj-toolz-naeto-c-omowunmi-akinnifesi-may-d-tonto-dikeh-beverly-osu-more-at-the-2013-hennessy-artistry-finale-in-lagos/
  // Read 22 and 23 Dec 2026.
  { year: "2013", date: "2013-10-19", name: "Hennessy Artistry finale", location: "Federal Palace Hotel, Lagos", note: "On a bill with 2Face Idibia and Naeto C (19 October 2013)." },
  // https://www.bellanaija.com/2013/10/inspired-by-abami-eda-burna-boy-closes-felabration-2013-in-his-underwear-photos/
  // Read 22 and 23 Dec 2026.
  { year: "2013", date: "2013-10-20", name: "Felabration", location: "New Afrika Shrine, Lagos", note: "Played the closing night (20 October 2013)." },
  // https://www.bellanaija.com/2013/11/guinness-presents-colourfulworldofmore-concert-in-lagos-photos-of-dbanj-chidinma-p-square-wizkid-flavour-burna-boy-more/
  // Read 22 and 23 Dec 2026.
  { year: "2013", date: "2013-11-03", name: "Guinness Colourful World of More", location: "Eko Convention Centre, Lagos", note: "On a bill with D'banj, P-Square, Wizkid and Davido (3 November 2013)." },
  // https://mg.co.za/friday/2013-12-02-africa-s-musical-greats-gather-for-channel-o-awards/
  // Read 22 and 23 Dec 2026.
  { year: "2013", date: "2013-11-30", name: "Channel O Africa Music Video Awards", location: "Walter Sisulu Square, Soweto, South Africa", note: "Performed at the ceremony (30 November 2013)." },
  // https://www.bellanaija.com/2013/12/ik-osakioduwa-osas-ighodaro-burna-boy-mai-atafo-davido-dj-sose-more-stars-come-out-for-the-fayrouz-loriginal-event-in-lagos/
  // Read 22 and 23 Dec 2026.
  { year: "2013", date: "2013-12-18", name: "Fayrouz Party for the Originals", location: "Oriental Hotel, Lagos", note: "Opened the show (18 December 2013)." },
  // https://www.bellanaija.com/2015/12/win-soundcity-urban-blast-festival-2015-tickets-see-olamide-iyanya-kiss-daniel-davido-more-live/
  // Read 22 and 23 Dec 2026.
  { year: "2014", name: "Soundcity Urban Blast Festival", location: "Landmark Event Centre, Lagos", note: "On a bill with Wizkid and Wande Coal in 2014." },
  // https://www.bellanaija.com/2014/04/guinness-parties-orijinally-with-burna-boy-seyi-shay-more-at-its-orijin-drink-launch/
  // Read 22 and 23 Dec 2026.
  { year: "2014", date: "2014-04-20", name: "Orijin launch", location: "Elegushi Beach, Lagos", note: "A beach party set, with Seyi Shay and Oritse Femi (20 April 2014)." },
  // https://www.bellanaija.com/2014/06/lynxxx-fade-uti-toke-davido-lagos-party-peeps-at-the-road-to-mamas/
  // https://bhmng.com/mtv-mama-nominees-give-fans-biggest-road-mamas-concert-lagos/
  // Read 22 and 23 Dec 2026.
  { year: "2014", date: "2014-05-30", name: "Road to the MAMAs party", location: "Federal Palace Hotel, Lagos", note: "MTV Africa's Lagos party before its awards, with Mafikizolo, Davido and Olamide (30 May 2014)." },
  // https://www.bizcommunity.com/Article/196/480/114499.html
  // Read 22 and 23 Dec 2026.
  { year: "2014", date: "2014-06-07", name: "MTV Africa Music Awards", location: "Durban International Convention Centre, Durban", note: "Performed at the ceremony (7 June 2014)." },
  // https://www.bellanaija.com/2014/09/burna-boy-cynthia-morgan-more-perform-at-the-club-with-remy-martin-in-lagos-photos/
  // Read 22 and 23 Dec 2026.
  { year: "2014", name: "At the Club with Rémy Martin", location: "Lagos", note: "A club night in September 2014." },
  // https://www.bellanaija.com/2014/09/gulder-hosts-darey-art-alade-dj-xclusive-more-at-its-stillultimateparty-in-lagos/
  // Read 22 and 23 Dec 2026.
  { year: "2014", date: "2014-09-06", name: "Gulder Still Ultimate party", location: "Eko Hotel & Suites, Lagos", note: "Played the party at Oceanview (6 September 2014)." },
  // https://www.bellanaija.com/2014/12/mi-burna-boy-rock-at-martells-1st-edition-night-of-caractere/
  // Read 22 and 23 Dec 2026.
  { year: "2014", name: "Martell Night of Caractère", location: "XO Lounge, Abuja", note: "A set, with M.I (November 2014)." },
  // https://www.bellanaija.com/2015/04/first-photos-burna-boy-m-i-falz-waje-efya-bez-more-perform-at-the-star-studded-gidi-culture-festival/
  // https://www.bellanaija.com/2015/04/pepsi-co-sponsored-gidi-culture-festival-excites-lagosians-at-easter/
  // Read 22 and 23 Dec 2026.
  { year: "2015", date: "2015-04-04", name: "Gidi Culture Festival", location: "Eko Atlantic, Lagos", note: "On a bill with M.I, Falz and Waje (4 April 2015)." },
  // https://www.bellanaija.com/2015/05/photos-feel-the-fun-from-attheclubwithremy-party-with-mi-jesse-jagz-aka-burna-boy-reminisce-more/
  // Read 22 and 23 Dec 2026.
  { year: "2015", date: "2015-04-25", name: "Rémy Martin party", location: "Oceanview Marquee, Lagos", note: "On a bill with M.I, AKA and Ice Prince (25 April 2015)." },
  // https://www.bellanaija.com/2015/06/smirnoff-lights-up-industry-nite-in-grand-style-with-dj-spinall/
  // Read 22 and 23 Dec 2026.
  { year: "2015", name: "Industry Nite with DJ Spinall", location: "Lagos", note: "A guest at DJ Spinall's night (June 2015)." },
  // https://www.sowetan.co.za/entertainment/2015-07-19-the-winners-at-the-2015-mamas/
  // https://www.standardmedia.co.ke/entertainment/news/article/2000169729/full-list-of-mtv-mama-award-winners
  // Read 22 and 23 Dec 2026.
  { year: "2015", date: "2015-07-18", name: "MTV Africa Music Awards", location: "Durban International Convention Centre, Durban", note: "Performed at the ceremony (18 July 2015)." },
  // https://www.nbplc.com/benin-on-fire-as-mi-cynthia-morgan-wande-coal-burna-boy-others-grab-headlines-at-star-music-trek/
  // Read 22 and 23 Dec 2026.
  { year: "2015", date: "2015-08-15", name: "Star Music Trek", location: "Samuel Ogbemudia Stadium, Benin City", note: "A stop of the beer brand's tour of Nigeria (15 August 2015)." },
  // https://www.nbplc.com/2face-cynthia-morgan-burna-boy-mi-sound-sultan-others-round-off-star-music-trek-2015-in-style-at-stunning-lagos-finale/
  // Read 22 and 23 Dec 2026.
  { year: "2015", date: "2015-08-29", name: "Star Music Trek finale", location: "Gbagada Open Field, Lagos", note: "Closed the night (29 August 2015)." },
  // https://www.bellanaija.com/2015/12/etisalat-ambassador-olamide-caps-2015-with-electrifying-concert-olic2/
  // Read 22 and 23 Dec 2026.
  { year: "2015", date: "2015-12-27", name: "Olamide Live in Concert 2", location: "Eko Convention Centre, Lagos", note: "A guest at Olamide's concert (27 December 2015)." },
  // https://www.bellanaija.com/2016/02/light-colour-and-so-much-fun-as-lagos-meets-thespecialone-guinness-africa-special/
  // Read 22 and 23 Dec 2026.
  { year: "2016", date: "2016-02-20", name: "Guinness Africa Special launch", location: "GET Arena, Lagos", note: "A set at the launch party (20 February 2016)." },
  // https://www.bellanaija.com/2016/05/burna-boy-pays-tribute-to-his-famous-grandfather-benson-idonije-at-the-lagos-international-jazz-festival/
  // Read 22 and 23 Dec 2026.
  { year: "2016", date: "2016-04-30", name: "Lagos International Jazz Festival", location: "Lagos", note: "A few songs for his grandfather, Benson Idonije (30 April 2016)." },
  // https://www.nbplc.com/2face-ice-prince-cynthia-morgan-wande-coal-burna-boy-shut-down-makurdi/
  // https://www.thisdaylive.com/2016/09/25/how-makurdi-received-star-music-trekabuja-is-next/
  // Read 22 and 23 Dec 2026.
  { year: "2016", name: "Star Music The Trek", location: "IBB Square, Makurdi", note: "Played the tour's opening concert (September 2016)." },
  // https://www.pulse.ng/story/pulse-list-2016-top-5-nigerian-concerts-of-the-year-2024080302182060793
  // Read 22 and 23 Dec 2026.
  { year: "2016", date: "2016-09-01", name: "Jidenna: Classic Man Concert", location: "Lagos", note: "A guest at Jidenna's concert (1 September 2016)." },
  // https://www.bellanaija.com/2016/10/when-star-music-shook-calabar-see-photos-of-phyno-m-i-sound-sultan-chidinma-cynthia-morgan-burna-boy/
  // Read 22 and 23 Dec 2026.
  { year: "2016", date: "2016-10-22", name: "Star Music The Trek", location: "Municipal Gardens, Calabar", note: "The tour's Calabar stop (22 October 2016)." },
  // https://www.bellanaija.com/2016/11/2baba-dbanj-tiwa-savage-falz-simi-olamide-others-thrill-fans-at-the-star-music-threk-2016-grand-finale-in-lagos/
  // Read 22 and 23 Dec 2026.
  { year: "2016", date: "2016-11-26", name: "Star Music The Trek finale", location: "Eagle Club, Surulere, Lagos", note: "On a bill with 2Baba, Tiwa Savage and D'banj (26 November 2016)." },
  // https://www.bellanaija.com/2017/07/wizkid-free-launch-party-sftos/
  // Read 22 and 23 Dec 2026.
  { year: "2017", date: "2017-07-10", name: "Wizkid's free album party", location: "Shoreditch, London", note: "Joined Wizkid on stage, with Skepta (10 July 2017)." },
  // https://thenativemag.com/surprise-performances-made-nativeland-talked-concert-2017/
  // https://thenativemag.com/skeptas-homecoming-return-for-the-people/
  // Read 22 and 23 Dec 2026.
  { year: "2017", name: "NATIVELAND", location: "Lagos", note: "A surprise set at The NATIVE magazine's second festival (December 2017)." },
  // https://www.mmegi.bw/lifestyle/thumbs-up-to-diamond-city-concerts-gig/news
  // Read 22 and 23 Dec 2026.
  { year: "2017", date: "2017-12-02", name: "Diamond City Concert", location: "National Stadium, Gaborone, Botswana", note: "On a bill topped by Wizkid (2 December 2017)." },
  // https://www.bellanaija.com/2018/08/jameson-connects-abuja/
  // Read 22 and 23 Dec 2026.
  { year: "2018", name: "Jameson Connects", location: "The Building, Abuja", note: "A set in August 2018." },
  // https://notjustok.com/news/mayorkun-storms-abuja-with-burna-boy-skales-more-for-mayor-of-concert/
  // Read 22 and 23 Dec 2026.
  { year: "2018", name: "Mayorkun: Mayor of Abuja", location: "Abuja", note: "A guest at Mayorkun's concert (August 2018)." },
  // https://www.bellanaija.com/2018/11/glenfiddich-mavericksnight-highlights/
  // https://www.bellanaija.com/2018/11/glenfiddich-mavericksnight-party-2/
  // Read 22 and 23 Dec 2026.
  { year: "2018", date: "2018-11-16", name: "Glenfiddich Mavericks Night", location: "The Boss Lounge, Port Harcourt", note: "The main act of the night (16 November 2018)." },
  // https://www.bellanaija.com/2018/11/festival-of-lights-burna-boy/
  // Read 22 and 23 Dec 2026.
  { year: "2018", date: "2018-11-17", name: "Festival of Lights", location: "Harrow Park, Abuja", note: "A Saturday set (17 November 2018)." },
  // https://www.bellanaija.com/2018/12/redtv-rave3-lagos-party/
  // Read 22 and 23 Dec 2026.
  { year: "2018", date: "2018-12-01", name: "REDTV Rave", location: "Lagos", note: "A set at its third edition (1 December 2018)." },
  // https://www.bellanaija.com/2018/12/at-the-club-with-remy-martin-grand-finale/
  // Read 22 and 23 Dec 2026.
  { year: "2018", date: "2018-12-06", name: "At the Club with Rémy Martin, grand finale", location: "Nigeria", note: "With Teni, Maleek Berry and Mr Eazi (6 December 2018)." },
  // https://notjustok.com/events/olamide-timaya-falz-davido-burna-boy-and-more-shut-down-lagos-with-the-hennessy-artistry-2018-finale-concert/
  // Read 22 and 23 Dec 2026.
  { year: "2018", date: "2018-12-08", name: "Hennessy Artistry finale", location: "Balmoral Convention Centre, Lagos", note: "On a bill with Davido, Timaya and Olamide (8 December 2018)." },
  // https://notjustok.com/news/epic-performance-of-classics-hits-burnas-surprise-all-at-king-coal-in-concert/
  // Read 22 and 23 Dec 2026.
  { year: "2018", date: "2018-12-14", name: "Wande Coal: King Coal in Concert", location: "Eko Convention Centre, Lagos", note: "A surprise guest at Wande Coal's concert (14 December 2018)." },
  // https://www.qed.ng/tiwa-savage-falz-olamide-burna-boy-davido-shine-at-bafest-2018/
  // https://www.bellanaija.com/2018/12/born-in-africa-festival-recap/
  // Read 22 and 23 Dec 2026.
  { year: "2018", date: "2018-12-16", name: "Born in Africa Festival", location: "Eko Atlantic City, Lagos", note: "On a bill with Olamide, Davido and Tiwa Savage (16 December 2018)." },
  // https://www.bellanaija.com/2018/12/from-his-entrance-to-guest-appearances-of-his-daughters-the-davido-live-concert-was-a-total-shutdown-experience-we-have-all-the-photos/
  // Read 22 and 23 Dec 2026.
  { year: "2018", date: "2018-12-27", name: "Davido Live in Concert", location: "Eko Atlantic City, Lagos", note: "A guest at Davido's concert (27 December 2018), the night after his own." },
  // https://www.bellanaija.com/2019/04/caribbean-concert-abuja/
  // Read 22 and 23 Dec 2026.
  { year: "2019", date: "2019-03-24", name: "Caribbean Concert", location: "Transcorp Hilton, Abuja", note: "A set, with Zlatan (24 March 2019)." },
  // https://www.bellanaija.com/2019/07/big-brother-naija-2019/
  // https://notjustok.com/article/burna-boys-most-valuable-endorsement-deals/
  // Read 22 and 23 Dec 2026.
  { year: "2019", date: "2019-06-30", name: "Big Brother Naija launch show", location: "Lagos", note: "Performed at the opening of its fourth season, with Teni (30 June 2019)." },
  // https://www.musicinafrica.net/node/47364
  // https://numero.com/culture/musique/solange-ibeyi-janelle-monae-decouvrez-la-programmation-du-festival-afropunk/
  // Read 22 and 23 Dec 2026.
  { year: "2019", name: "Afropunk Paris", location: "La Seine Musicale, Paris", note: "A set at the festival (July 2019)." },
  // https://www.bellanaija.com/2019/10/access-bank-design-fashion-week/
  // Read 22 and 23 Dec 2026.
  { year: "2019", date: "2019-10-05", name: "Design Fashion Africa finale", location: "Eko Hotel & Suites, Lagos", note: "A set, with Tiwa Savage (5 October 2019)." },
  // https://www.okayafrica.com/wizkid-starboy-fest-2019-o2-arena-london
  // https://notjustok.com/?p=317320
  // Read 22 and 23 Dec 2026.
  { year: "2019", date: "2019-10-19", name: "Starboy Fest", location: "The O2 Arena, London", note: "A surprise guest at Wizkid's festival (19 October 2019), where he sang Ye and Anybody." },
  // https://notjustok.com/news/see-how-burna-boy-be-killin-dem-sha-at-cardis-show-%f0%9f%98%8e/
  // https://notjustok.com/news/watch-cardi-bs-performance-that-shut-down-lagos-it-was-mad-o/
  // Read 22 and 23 Dec 2026.
  { year: "2019", date: "2019-12-07", name: "Livespot X Festival", location: "Lagos", note: "On the bill of Cardi B's Lagos show (7 December 2019)." },
  // https://www.bellanaija.com/2019/12/access-bank-livespot-260-bafest/
  // https://notjustok.com/news/watch-rare-video-of-why-burna-boy-angrily-walked-out-of-the-stage-during-performance-at-bafest/
  // Read 22 and 23 Dec 2026.
  { year: "2019", date: "2019-12-15", name: "Born in Africa Festival", location: "Eko Atlantic City, Lagos", note: "On a bill with Flavour, Teni and Patoranking (15 December 2019)." },
  // https://notjustok.com/news/watch-highlights-of-burna-boys-last-performance-at-rhythm-unplugged-in-preparation-for-his-christmas-show-tonight/
  // https://notjustok.com/news/mae-koffee-patoranking-teni-burnaboy-thrill-fans-at-the-pepsi-rhythm-unplugged-2019/
  // Read 22 and 23 Dec 2026.
  { year: "2019", date: "2019-12-20", name: "Rhythm Unplugged", location: "Eko Convention Centre, Lagos", note: "A set at the Flytime Music Festival (20 December 2019), five days before his own night there." },
  // https://kqed.org/arts/13905586/photos-kehlani-tame-impala-bring-a-festive-close-to-outside-lands
  // Read 22 and 23 Dec 2026.
  { year: "2021", date: "2021-10-31", name: "Outside Lands", location: "Golden Gate Park, San Francisco, USA", note: "A Twin Peaks stage set on Halloween (31 October 2021)." },
  // https://notjustok.com/news/wizkid-with-burna-boy-at-o2-arena-concert/
  // https://notjustok.com/news/burna-boy-koffee-ckay-join-wizkid-at-3-day-02-arena-concert/
  // Read 22 and 23 Dec 2026.
  { year: "2021", date: "2021-12-01", name: "Wizkid: Made in Lagos Tour", location: "The O2 Arena, London", note: "Joined Wizkid on the last of three nights to sing Ginger (1 December 2021)." },
  // https://notjustok.com/events/wizkid-burna-boy-buju-headline-show-in-lagos/
  // https://notjustok.com/news/buju-shuts-down-lagos-for-his-sorry-im-late-concert/
  // Read 22 and 23 Dec 2026.
  { year: "2021", date: "2021-12-22", name: "BNXN: Sorry I'm Late", location: "Balmoral Convention Centre, Lagos", note: "A guest at BNXN's concert, as Wizkid was (22 December 2021)." },
  // https://notjustok.com/news/reaction-as-burna-boy-davido-wizkid-performed-at-tony-elumelus-party/
  // Read 22 and 23 Dec 2026.
  { year: "2021", date: "2021-12-23", name: "Tony Elumelu's Christmas party", location: "Lagos", note: "On one stage with Davido and Wizkid (23 December 2021)." },
  // https://www.dazeddigital.com/music/article/56354/1/here-are-the-6-best-moments-from-primavera-sound-2022
  // https://notjustok.com/news/burna-boy-set-the-stage-ablaze-in-barcelona/
  // Read 22 and 23 Dec 2026.
  { year: "2022", date: "2022-06-10", name: "Primavera Sound", location: "Parc del Fòrum, Barcelona, Spain", note: "A Friday set on the festival's second weekend (10 June 2022)." },
  // https://www.nme.com/photos/burna-boy-live-at-glastonbury-2022-other-stage-photos-3255636
  // https://notjustok.com/news/burna-boy-at-the-glastonbury-festival-2022/
  // Read 22 and 23 Dec 2026.
  { year: "2022", date: "2022-06-25", name: "Glastonbury Festival", location: "Worthy Farm, UK", note: "An Other Stage set (25 June 2022), just before Megan Thee Stallion." },
  // https://floodmagazine.com/114992/live-in-photos-flow-festival-2022/
  // https://www.clashmusic.com/live/live-report-flow-festival-2022/
  // Read 22 and 23 Dec 2026.
  { year: "2022", date: "2022-08-12", name: "Flow Festival", location: "Helsinki, Finland", note: "Played the opening night (12 August 2022)." },
  // https://thelineofbestfit.com/features/festivals/way-out-west-2022-comes-roaring-back-record-breaking-success
  // Read 22 and 23 Dec 2026.
  { year: "2022", date: "2022-08-13", name: "Way Out West", location: "Slottsskogen, Gothenburg, Sweden", note: "A Saturday set on the Flamingo stage (13 August 2022)." },
  // https://www.festivalinfo.nl/review/7974/Lowlands-2022-zondag/
  // Read 22 and 23 Dec 2026.
  { year: "2022", date: "2022-08-21", name: "Lowlands", location: "Biddinghuizen, Netherlands", note: "A Sunday set (21 August 2022)." },
  // https://notjustok.com/events/injured-burna-boy-made-in-america-performance/
  // Read 22 and 23 Dec 2026.
  { year: "2022", date: "2022-09-04", name: "Made in America", location: "Benjamin Franklin Parkway, Philadelphia, USA", note: "A set on the second day (4 September 2022)." },
  // https://culturecustodian.com/what-went-down-at-the-black-sherif-wizkid-and-ckay-shows-last-week/
  // https://www.myjoyonline.com/black-sherif-blows-away-uk-fans-at-debut-concert-in-london/
  // Read 22 and 23 Dec 2026.
  { year: "2022", date: "2022-11-18", name: "Black Sherif at KOKO", location: "KOKO, London", note: "Joined Black Sherif for their Second Sermon (Remix) (18 November 2022)." },
  // https://clture.org/dreamville-fest-2023-recap
  // https://www.yahoo.com/news/dreamville-festival-wraps-raleigh-second-002028209.html
  // Read 22 and 23 Dec 2026.
  { year: "2023", date: "2023-04-02", name: "Dreamville Festival", location: "Dorothea Dix Park, Raleigh, USA", note: "Played the last night (2 April 2023), before J. Cole and Drake." },
  // https://notjustok.com/news/burna-boy-davido-perform-at-tony-elumelus-all-white-party/
  // Read 22 and 23 Dec 2026.
  { year: "2023", name: "Tony Elumelu's All-White Party", location: "Lagos", note: "A set, as Davido played too (December 2023)." },
  // https://notjustok.com/news/burna-boy-and-seyi-vibez-performs-giza-at-concert-in-lagos/
  // Read 22 and 23 Dec 2026.
  { year: "2023", date: "2023-12-27", name: "Seyi Vibez live in concert", location: "Eko Convention Centre, Lagos", note: "Joined Seyi Vibez for the first performance of Giza (27 December 2023)." },
  // https://notjustok.com/article/fan-affairs/most-talked-about-celebrity-moments-of-december-2024/
  // Read 22 and 23 Dec 2026.
  { year: "2024", name: "UBA All-White Party", location: "Lagos", note: "Joined Wizkid on stage (December 2024)." },
  // https://notjustok.com/news/burna-boy-davido-and-wizkid-light-up-oandos-2024-end-of-year-party/
  // Read 22 and 23 Dec 2026.
  { year: "2024", date: "2024-12-19", name: "Oando end-of-year party", location: "Lagos", note: "A set, as Davido and Wizkid played too (19 December 2024)." },
  // https://www.zikoko.com/announcements/flytime-fest-2024-recap/
  // https://www.coca-cola.com/ng/en/media-center/rhythm-unplugged-2024
  // Read 22 and 23 Dec 2026.
  { year: "2024", date: "2024-12-22", name: "Rhythm Unplugged", location: "Eko Convention Centre, Lagos", note: "A set at Flytime Fest (22 December 2024)." },
  // https://notjustok.com/news/highlights-from-greater-lagos-countdown-2025-at-tafawa-balewa-square/
  // https://www.thisdaylive.com/2025/01/04/wizkid-others-shine-at-greater-lagos-concert/
  // Read 22 and 23 Dec 2026.
  { year: "2024", date: "2024-12-31", name: "Greater Lagos Countdown", location: "Tafawa Balewa Square, Lagos", note: "New Year's Eve (31 December 2024), with Tiwa Savage also on the bill." },
  // https://notjustok.com/news/burna-boy-thrills-thousands-at-gala-des-pieces-jaunes-event-in-paris/
  // https://notjustok.com/news/burna-boy-j-hope-bts-to-perform-at-gala-des-pieces-jaunes-2025/
  // Read 22 and 23 Dec 2026.
  { year: "2025", date: "2025-01-23", name: "Gala des Pièces Jaunes", location: "Paris La Défense Arena, Paris", note: "The French hospitals charity concert (23 January 2025)." },
  // https://lanouvelletribune.info/2025/12/weloveya-2025-cotonou-rassemble-les-foules-et-les-grandes-voix-de-lafrobeat/
  // Read 22 and 23 Dec 2026.
  { year: "2025", name: "WeLovEya Festival", location: "Place de l'Amazone, Cotonou, Benin", note: "On a bill with Gims, Davido, Wizkid and Tiwa Savage (December 2025)." },
  // https://www.vistanaij.com/news/burna-boy-asake-and-rema-join-black-coffee-on-stage-in-lagos/
  // Read 23 Dec 2026.
  { year: "2026", date: "2026-12-19", name: "THIS IS ME, with Black Coffee", location: "Eko Atlantic, Lagos", note: "A surprise guest in Black Coffee's set (19 December 2026), on stage with Asake." },
  // https://www.pulse.ng/story/flytime-fest-2026-davido-burna-boy-reunion-2026122312124853064
  // https://www.vistanaij.com/news/davido-and-burna-boy-reunite-on-stage-at-flytime-fest-video/
  // Read 23 Dec 2026.
  { year: "2026", date: "2026-12-22", name: "Flytime Fest, with Davido", location: "Eko Convention Centre, Lagos", note: "Davido's surprise guest at Flytime Fest (22 December 2026), where they sang Last Last and Anybody together." },
];

// Solo headline concerts — his own standalone shows (not festival slots, and not
// dates within a routed multi-city tour, which live in `tours` above).
export const concerts: Festival[] = [
  // Played Thursday 29 Oct 2026, filed here from the announced shows on
  // 4 Nov 2026. Read that day: Apple Music's own Music Videos page
  // (music.apple.com/us/grouping/34) opens its shelf with the card
  // "EXCLUSIVE PERFORMANCE — Watch Burna Boy bringing his giant hits to
  // London's Apple Music Hall.", which opens the station "Burna Boy: Apple
  // Music Live" (ra.6822421138), the stream the venue's own page links as
  // "Watch live" (applemusichall.com/tickets/burna-boy-29th-oct); DICE's event
  // page reads "off-sale", its sale closed at doors (2026-10-29T18:30), not
  // cancelled or postponed. The facts in the note are the announcement's:
  // 600 capacity and livestreamed (apple.com/newsroom, 21 Sep 2026), the
  // eight-show opening run (applemusichall.com, 25 Sep 2026), sold out the day
  // it went on sale (DICE, read 22 Oct 2026). No gross will be reported
  // (Paul, "defaults", 10 Oct 2026).
  { year: "2026", date: "2026-10-29", name: "Burna Boy: Apple Music Live", location: "Apple Music Hall, Battersea Power Station, London", note: "A Thursday-night show (29 October 2026) at Apple's new 600-capacity venue, livestreamed worldwide on Apple Music. He was the only African artist among the eight shows announced for its opening run, and the night sold out the day tickets went on sale." },
  { year: "2026", date: "2026-04-11", name: "Burna Boy Live in El Gouna", location: "El Gouna Conference & Cultural Center, Egypt", note: "His first-ever performance in Egypt (11 April 2026), blending hits like On the Low and Gbona with cuts from No Sign of Weakness." },
  // Friday 3 June, on stage at 22:55 local: GreedySouth's review, 4 Jun 2022
  // ("On Friday the 3rd of June, Harare's Belgravia Sports Club was host").
  { year: "2022", date: "2022-06-03", name: "Burna Boy Live in Harare", location: "Belgravia Sports Club, Zimbabwe", note: "His Zimbabwe debut (3 June 2022) — also remembered for declining to wear a ruling-party (ZANU-PF) scarf, refusing any political endorsement." },
  // "Burna Boy: The Live Experience" (Lagos, 2021) was listed here until 5 Oct
  // 2026 while also being the Space Drift date of 27 Dec 2021 — one night,
  // counted as a tour date AND a solo concert "separate from the routed
  // tours", so /records/tours and /festivals said 59 appearances and the map
  // 58. It is the tour date; Space Drift's note carries the Lagos homecoming.
  { year: "2022", date: "2022-12-18", name: "National Stadium, Kingston", location: "Jamaica", note: "His first-ever headline concert in Jamaica (18 December 2022) — about 19,000 fans, joined on stage by Popcaan and Lila Iké, planting his flag in the home of reggae and dancehall." },
  { year: "2019", date: "2019-03-22", name: "Burna Boy Xperience", location: "Sheraton Gardens, Kampala", note: "A packed Kampala headline concert (22 March 2019) — his return to Uganda after debuting at Namboole Stadium's Club MegaFest in 2014." },
  { year: "2025", name: "Burna Boy Live in Madrid", location: "FITZ, Madrid", note: "Two nights in the Spanish capital (5–6 Nov 2025)." },
  { year: "2020", date: "2020-02-07", name: "Burna Boy Live in Rome", location: "Atlantico, Rome", note: "His first-ever performance in Italy (7 Feb 2020)." },
  { year: "2024", date: "2024-05-01", name: "Unforgettable Concert", location: "Guyana National Stadium, Providence", note: "Headlined the biggest concert in Guyana's history (1 May 2024) — about 20,000 fans, the country's most expensive show ever staged." },
  { year: "2019", date: "2019-03-23", name: "Burna Boy Experience", location: "Intare Conference Arena, Kigali", note: "A sold-out Kigali headline concert (23 March 2019)." },
  { year: "2017", date: "2017-12-31", name: "Burna Boy Live in Addis Ababa", location: "Addis Ababa, Ethiopia", note: "A New Year's Eve concert (31 December 2017) welcoming in 2018 — his Ethiopia debut." },
  { year: "2022", name: "Burna Boy Live in Suriname", location: "Paramaribo", note: "His first concert in Suriname (Dec 2022)." },
  { year: "2022", date: "2022-10-28", name: "Burna Boy Live in Curaçao", location: "Festival Center Brievengat, Willemstad", note: "A Love, Damini era show (28 October 2022) that drew fans from Aruba, Bonaire and Suriname." },
  { year: "2022", name: "Burna Boy Live in Windhoek", location: "Independence Stadium, Namibia", note: "His Namibia debut (Sep 2022) — originally booked for the African Giant tour in 2020 but postponed by COVID-19 restrictions; the show finally happened two years later." },
  { year: "2024", date: "2024-05-03", name: "Taste the Rhythms with Burna Boy", location: "Vigie Playing Field, Castries, Saint Lucia", note: "A standalone promoted concert (3 May 2024) — separate from that year's official Saint Lucia Jazz & Arts Festival, whose own headliners were Air Supply, Davido and Machel Montano." },
  // https://www.bellanaija.com/2012/08/who-is-burna-boy/
  // Read 22 and 23 Dec 2026.
  { year: "2012", name: "Industry Nite with Burna Boy", location: "Lagos", note: "Headlined a night of Lagos's Industry Nite series in 2012." },
  // https://notjustok.com/article/afrobeats-the-business/peedi-picasso-aristokrat-afrobeats-the-business/
  // https://www.bellanaija.com/2012/08/who-is-burna-boy/
  // Read 22 and 23 Dec 2026.
  { year: "2012", name: "Burna Live", location: "Port Harcourt", note: "His own concert in his home town (April 2012), put on by his label, Aristokrat." },
  // https://www.bellanaija.com/?p=842561
  // Read 22 and 23 Dec 2026.
  { year: "2016", date: "2016-10-01", name: "Burna Boy: Homecoming", location: "Eventim Apollo, London", note: "His first headline show in the UK (1 October 2016), at the Hammersmith Apollo." },
  // https://www.bellanaija.com/2017/05/burna-boy-kicks-off-his-outside-us-tour-in-new-york-with-swizz-beats-jidenna-see-photos/
  // https://www.okayafrica.com/this-is-what-burna-boys-first-ever-nyc-concert-looked-like/301318
  // Read 22 and 23 Dec 2026.
  { year: "2017", date: "2017-05-06", name: "Burna Boy in New York", location: "PlayStation Theater, Times Square, New York", note: "His first concert in New York City (6 May 2017), opening his first American tour, Outside, with Swizz Beatz and Jidenna as guests." },
  // https://www.bellanaija.com/2017/06/watch-moni-talks-interview-burna-boy-d-c-concert-recap/
  // https://www.bellanaija.com/2017/05/burna-boy-us-tour-not-suspended/
  // Read 22 and 23 Dec 2026.
  { year: "2017", date: "2017-05-19", name: "Outside, US tour", location: "Howard Theatre, Washington, D.C., USA", note: "A night of his first American tour (19 May 2017)." },
  // https://notjustok.com/news/wizkid-tiwa-mr-eazi-show-up-for-burna-boys-album-release-party-in-london-photos/
  // Read 22 and 23 Dec 2026.
  { year: "2018", date: "2018-01-25", name: "Outside release party", location: "The Curtain, London", note: "The party for his album Outside (25 January 2018), where J Hus and Mabel joined him on stage." },
  // https://www.bellanaija.com/2018/12/burna-boy-concert-burna-live/
  // https://notjustok.com/news/burnalive-burna-boy-gave-a-show-worth-the-hype-more/
  // Read 22 and 23 Dec 2026.
  { year: "2018", date: "2018-12-26", name: "Burna Live", location: "Eko Convention Centre, Lagos", note: "His own concert in Lagos (26 December 2018)." },
  // https://notjustok.com/songs/videos/watch-burna-boys-epic-dramatic-stage-entrance/
  // https://notjustok.com/news/watch-the-moment-wizkid-joined-burna-boy-on-stage-to-perform-joro/
  // Read 22 and 23 Dec 2026.
  { year: "2019", date: "2019-12-25", name: "Burna Boy Live", location: "Eko Convention Centre, Lagos", note: "His own night to close the Flytime Music Festival (25 December 2019)." },
  // https://notjustok.com/news/watch-burna-boy-perform-in-the-abidjan-rain/
  // Read 22 and 23 Dec 2026.
  { year: "2020", name: "Burna Boy in Abidjan", location: "Abidjan, Côte d'Ivoire", note: "A set in the rain over the weekend of 11 and 12 January 2020." },
  // https://www.bellanaija.com/2021/03/cheering-fans-huge-concert-dssrs-award-burna-boys-port-harcourt-homecoming-in-photos/
  // https://notjustok.com/news/bose-ogulu-talks-homecoming-concert-with-ebuka/
  // Read 22 and 23 Dec 2026.
  { year: "2021", date: "2021-03-27", name: "Homecoming concert", location: "EUI Event Centre, Port Harcourt", note: "A concert in his home town (27 March 2021), the month he won his first Grammy." },
  // https://notjustok.com/news/burna-boy-extra-after-uk-show-tickets-sold-out-in-three-minutes/
  // https://www.myjoyonline.com/popcaan-shares-snippet-of-unreleased-song-with-black-sherif/
  // Read 22 and 23 Dec 2026.
  { year: "2022", date: "2022-07-13", name: "Love, Damini album show", location: "Pryzm, Kingston upon Thames", note: "A small show (13 July 2022), five days after the album came out." },
  // https://www.bellanaija.com/2023/01/burna-boy-apologises-for-the-lagos-concert/
  // Read 22 and 23 Dec 2026.
  { year: "2023", date: "2023-01-01", name: "Lagos Loves Damini", location: "Lagos", note: "His New Year's Day concert (1 January 2023). He came on at about 3 a.m." },
];
