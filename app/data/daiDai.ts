import { statBoxes, HIGHLIGHT, rankOf } from "./africasBiggest";
// "Dai Dai"'s two live figures, in one place.
//
// These used to be declared inside app/dai-dai/page.tsx, which was fine while
// exactly one page showed them. The Spanish edition at /dai-dai/es shows the
// same numbers, and the stats bot rewrites these strings hourly — a second
// copy in another file would simply be missed by the bot and start lying
// within a day. One home, two readers, no drift.
//
// Both are bot-written (scripts/watched-metrics.json targets THIS file now):
// dai-dai-video-views and spotify-streams-dai-dai.

// Views of the official "Dai Dai" video (youtube.com/watch?v=fcnDmrtj6Sk),
// shown in whole millions — rewritten only when the figure ticks over another
// million, so the page changes exactly when the number does.
export const DAI_DAI_VIDEO_VIEWS = "1.58B";

// Total Spotify streams for "Dai Dai" — same live pipeline as the video count.
export const DAI_DAI_SPOTIFY_STREAMS = "639M";

// ---------------------------------------------------------------------------
// The billion-views milestone, read from the leaderboard that ranks it — the
// "fastest to a billion" board on /records/africas-biggest — so the Dai Dai
// page's card and that board can never disagree. Ranks are competition
// ranks (a tie shares one); "joint 5th" / "5.º (empatado)" are spelled per
// edition here, derived, so both cards move the day the board does.
const billionBoard = statBoxes.find((b) => b.id === "fastest-to-a-billion-youtube");
const billionEntries = billionBoard?.entries ?? [];
const ownIndex = billionEntries.findIndex((e) => e.name === HIGHLIGHT);
export const DAI_DAI_1B_DAYS = parseInt(billionEntries[ownIndex]?.value ?? "0", 10);
export const daiDaiBillionRank = ownIndex < 0 ? 0 : rankOf(billionEntries, ownIndex);
export const daiDaiBillionTied =
  billionEntries.filter((e) => parseInt(e.value ?? "", 10) === DAI_DAI_1B_DAYS).length > 1;
const ordinalEn = (n: number) => `${n}${["th", "st", "nd", "rd"][(n % 100 > 10 && n % 100 < 14) || n % 10 > 3 ? 0 : n % 10]}`;
export const DAI_DAI_1B_RANK_EN = `${daiDaiBillionTied ? "joint " : ""}${ordinalEn(daiDaiBillionRank)}`;
export const DAI_DAI_1B_RANK_ES = `${daiDaiBillionRank}.º${daiDaiBillionTied ? " (empatado)" : ""}`;

// ---------------------------------------------------------------------------
// The Spotify Global Daily Top Songs run.
//
// FOUR figures, and they are NOT interchangeable — conflating them is what went
// wrong here on 29 Aug 2026. The site has always published the STREAK, and a
// "correction" that quietly swapped in the TOTAL then rewrote a dated log entry
// that had been right. See RETRACTIONS.md #5.
//
// The same conflation then ran the other way, and survived four months. This
// file used to read the updates feed's six dated day-counts — 10 Aug 82,
// 11 Aug 83, 14 Aug 86, 15 Aug 87, 18 Aug 90, 21 Aug 93 — as STREAKS, concluded
// they implied a 21 May day one, and explained the one-day gap against
// Spotify's own Streak column as a transcription drift. They are not streaks.
// They are TOTAL days on chart, and every one of them is exact once the song is
// six days off rather than one:
//
//   chart    feed   streak   total (1 day off)   total (6 days off)
//   10 Aug     82       81                  87                  82  ✓
//   11 Aug     83       82                  88                  83  ✓
//   14 Aug     86       85                  91                  86  ✓
//   15 Aug     87       86                  92                  87  ✓
//   18 Aug     90       89                  95                  90  ✓
//   21 Aug     93       92                  98                  93  ✓
//
// Read as streaks they are all wrong by one, which is what produced the drift
// there was then a paragraph explaining. Read as totals they are all right, and
// they have been quietly stating DAYS_OFF = 6 since August.
export const DAI_DAI_SPOTIFY_DEBUT = "2026-05-15"; // entered at No. 114 on release day, Friday 15 May
/**
 * Spotify's OWN columns, read off the Daily Top Songs Global chart dated
 * 2 Nov 2026 (the newest Spotify had published when read): Dai Dai — No. 59,
 * Prev 50, Peak 1, **Streak 165**, 1,596,294 streams, and in the expanded row
 * **Total days on chart 166**, first entry 15 May 2026 at No. 114. Read on
 * 4 Nov 2026 at charts.spotify.com itself
 * (charts/view/regional-global-daily/2026-11-02, and /latest serving the same
 * chart, in the desktop app's browser pane). kworb.net's copy of the same
 * chart (global_daily.html, "Global - 2026/11/02") prints the same row to the
 * stream: No. 59, -9, Days 166, Pk 1 (x37), 1,596,294. The thirteen charts
 * between the read below and this one, 20 Oct–1 Nov, are on kworb's history
 * of the song (track/0kosUz0jePvjiz4ctmR6wL.html): 51, 44, 46, 38, 29, 34,
 * 47, 49, 54, 55, 53, 56, 50 — on the chart every day, so 151 + 14 = 165 and
 * 152 + 14 = 166, the two figures Spotify prints.
 * docs/sourcing/DAI-DAI-READINGS-2026-11-04.md has every reading.
 *
 * The read before it, 19 Oct 2026: No. 50,
 * Prev 36, Peak 1, **Streak 151**, 1,798,325 streams, and in the expanded row
 * **Total days on chart 152**, first entry 15 May 2026 at No. 114. Read on
 * 21 Oct 2026 at charts.spotify.com itself
 * (charts/view/regional-global-daily/2026-10-19, and /latest serving the same
 * chart, in the desktop app's browser pane; robots.txt still answers 404).
 * kworb.net's copy of the same chart (global_daily.html, "Global -
 * 2026/10/19") prints the same row to the stream: No. 50, -14, Days 152, Pk 1
 * (x37), 1,798,325. The five charts since the read below, 15–19 Oct, are on
 * kworb's history of the song (track/0kosUz0jePvjiz4ctmR6wL.html): 38, 42,
 * 26, 36, 50 — on the chart every day, so 146 + 5 = 151 and 147 + 5 = 152,
 * the two figures Spotify prints.
 * docs/sourcing/DAI-DAI-READINGS-2026-10-21.md has every reading.
 *
 * Before that, 14 Oct 2026: No. 36, Prev 38, Peak 1, Streak 146,
 * 1,978,364 streams, and in the expanded row Total days on chart 147, first
 * entry 15 May 2026 at No. 114. Read on 15 Oct 2026 at charts.spotify.com itself
 * (charts/view/regional-global-daily/2026-10-14, in the desktop app's browser
 * pane; the chart is drawn client-side, and its robots.txt answers 404).
 * kworb.net's copy of the same chart (global_daily.html, "Global -
 * 2026/10/14") prints the same row to the stream: No. 36, +2, Days 147, Pk 1
 * (x37), 1,978,364. The eleven charts since the read below, 4–14 Oct, are on
 * kworb's history of the song (track/0kosUz0jePvjiz4ctmR6wL.html): 18, 29,
 * 31, 33, 37, 29, 21, 29, 36, 38, 36 — on the chart every day, so 135 + 11 =
 * 146 and 136 + 11 = 147, the two figures Spotify prints.
 * docs/sourcing/DAI-DAI-READINGS-2026-10-15.md has every reading.
 *
 * Before that, 3 Oct 2026: No. 10, Prev 25, Peak 1, Streak 135,
 * 2,652,451 streams. Read on 4 Oct 2026 from Spotify Charts' own table as it
 * appears in the screenshot Paul sent of @WITTIEWIZ's post about that chart — the dated
 * screenshot of Spotify's own UI that tests/spotifyRun.test.ts names as a
 * read. kworb.net's copy of the same chart (global_daily.html, "Global -
 * 2026/10/03") prints the same row to the stream: No. 10, +15, Days 136,
 * Pk 1 (x37), 2,652,451.
 *
 * **Total days on chart 136** is NOT in that screenshot (the expanded row is
 * not shown), so it is not a body read; it is forced by one. Spotify's own
 * expanded row said 123 on the 20 Sep chart, and its Streak column has run
 * unbroken from 122 to 135 since, so all 13 charts in between count:
 * 123 + 13 = 136. kworb's Days column (global_daily_totals.html, 136) is the
 * independent check, so DAYS_OFF still has an anchor outside this file.
 *
 * And before those, 20 Sep 2026 (charts.spotify.com, read 21 Sep — the
 * chart page opens without a login): No. 11, Prev 7, Peak 1, Streak 122,
 * 2,433,811 streams, and in the expanded row Total days on chart 123, first entry
 * 15 May 2026 at No. 114, release 14 May 2026 (Spotify prints the day before
 * for a Friday drop; the song was released on Friday 15 May, the date of
 * Billboard's release story). The 19 Sep chart, read the
 * same evening: No. 7, Prev 15, Streak 121, 2,934,986 — the return to the top
 * ten. The reads before it — the 15 Sep chart (No. 20, Prev 20, Streak 117,
 * 2,430,949, Total 118), the 14 Sep chart (No. 20, Prev 9, Streak 116, 2,423,416, Total 117),
 * the 13 Sep chart (No. 9, Prev 4, Streak 115, 2,580,521, Total 116) and the
 * 7 Sep chart (No. 11, Prev 6, Streak 109, 2,631,577, Total 110) — are on the
 * same archive, by date in the URL.
 *
 * The total is the important addition. Every other figure here is derived from
 * two dates and DAYS_OFF, so DAYS_OFF could be wrong without any arithmetic
 * complaining — and it was. Spotify prints the total itself, which pins the one
 * number nothing on this side could check.
 */
export const DAI_DAI_SPOTIFY_BODY_READ = {
  date: "2026-11-02",
  streak: 165,
  totalDaysOnChart: 166,
  debutPosition: 114,
  /** The row's own Peak column on that chart: "Peak 1". The story's chapter
   *  06 figure prints it rather than typing "No. 1". */
  peak: 1,
} as const;
export const DAI_DAI_SPOTIFY_STREAK_SINCE = "2026-05-22"; // 165 days back from the 2 Nov body read (151 from 19 Oct, 146 from 14 Oct, 135 from 3 Oct, 122 from 20 Sep)
export const DAI_DAI_SPOTIFY_CONFIRMED_THROUGH = "2026-11-02";
/**
 * Days it has dropped off the chart, ever. SIX, all of them in 16-21 May.
 *
 * This read 1 from May until 9 Sep 2026, sourced to live tracking and stated in
 * both editions as "on it every day but one since". It is forced the other way
 * by Spotify's own two columns: 15 May to 7 Sep inclusive is 116 days, the
 * chart says the song has spent 110 of them on it, and 116 - 110 = 6 (and on
 * the 15 Sep chart, 124 days against a total of 118: still 6). The feed ledger
 * above says the same thing six more times.
 *
 * So the shape of the run changes, though none of the published totals do: the
 * song entered at No. 114 on 15 May, fell straight back off for six days, and
 * returned on 22 May to the streak it has held since. It was never "on it every
 * day but one".
 */
export const DAI_DAI_SPOTIFY_DAYS_OFF = 6;

const daysInclusive = (from: string, to: string) =>
  Math.round(
    (Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000
  ) + 1;

/** CONSECUTIVE days on the chart — the figure the site publishes. */
export const daiDaiSpotifyStraightDays = daysInclusive(
  DAI_DAI_SPOTIFY_STREAK_SINCE,
  DAI_DAI_SPOTIFY_CONFIRMED_THROUGH
);

/** TOTAL days on the chart, streak plus the days before it. A different
 *  number from the one above; never substitute one for the other. */
export const daiDaiSpotifyDaysOnChart =
  daysInclusive(DAI_DAI_SPOTIFY_DEBUT, DAI_DAI_SPOTIFY_CONFIRMED_THROUGH) -
  DAI_DAI_SPOTIFY_DAYS_OFF;

/**
 * TOTAL days spent AT No. 1 on the Spotify Global Daily chart.
 *
 * A fourth, separate number: not the streak, not days-on-chart, not
 * consecutive days at the top — the count of chart days the song has led,
 * added up across several spells.
 *
 * It lived nowhere. It was typed into twelve places in two languages —
 * page copy, the FAQ answer that is also emitted as FAQPage structured data,
 * the story rail, the share card's cache id, and africasBiggest's board note —
 * with no constant behind it and no date saying when it was counted. Its three
 * siblings above all carry an anchor and are pinned; this one was correct only
 * because someone kept remembering it.
 *
 * The anchor is what matters. Reconciled against the updates feed's own dated
 * ledger, which records each new day at No. 1 as it lands: the 31st on
 * 12 Aug, 33rd on 14 Aug, 34th on 15 Aug, 36th on 21 Aug, and the 28 Aug entry
 * confirming "37 of them at No. 1". Spotify's chart is login-gated to a
 * scraper, so like everything else here this is a record of what was read
 * off-site, not something a bot refreshes — which is exactly why it needs a
 * date.
 *
 * Then walked day by day, 14 Sep 2026, on charts.spotify.com's own archive
 * (every Daily Top Songs Global chart from 28 Jun to 13 Sep, by date in the
 * URL, signed in): 37 chart days at No. 1 in six spells — 30 Jun; 3–7 Jul;
 * 10–14 Jul; 17–30 Jul; 7–16 Aug; 21–22 Aug — and not at No. 1 on any chart
 * from 23 Aug (No. 2, Prev 1) to 13 Sep (No. 9). The feed's 37 stands, now
 * read at the body and confirmed through the 13 Sep chart.
 *
 * Carried to the 3 Oct chart on 4 Oct 2026. That chart has it at No. 10,
 * Prev 25 (Spotify's own table, in the screenshot behind BODY_READ). The twelve
 * charts before it, 21 Sep–2 Oct, are read day by day off kworb's history of
 * the song (kworb.net/spotify/track/0kosUz0jePvjiz4ctmR6wL.html, robots: Allow
 * /): 24, 26, 23, 23, 23, 14, 20, 31, 31, 28, 27, 25. So it was never at No. 1
 * and never inside the Top 10 between the 20 Sep stamp and 3 Oct, and
 * global_daily_totals still prints "Pk 1 (x37)". That history matches every
 * September chart read at charts.spotify.com to the stream (7, 13, 14, 15,
 * 19 and 20 Sep), which is what makes it usable for the gap. The 37 stands.
 *
 * Carried to the 14 Oct chart on 15 Oct 2026. Spotify's own table has it at
 * No. 36 there (Prev 38; the body read above), and kworb's history of the
 * song gives the ten charts before it, 4–13 Oct: 18, 29, 31, 33, 37, 29, 21,
 * 29, 36, 38. Never at No. 1 and never inside the Top 10 since the 3 Oct chart,
 * and global_daily_totals still prints "Pk 1 (x37)" — kworb matches Spotify's
 * 14 Oct row to the stream (1,978,364). The 37 stands.
 *
 * Carried to the 19 Oct chart on 21 Oct 2026. Spotify's own table has it at
 * No. 50 there (Prev 36; the body read above), and kworb's history of the
 * song gives the four charts before it, 15–18 Oct: 38, 42, 26, 36. Never at
 * No. 1 and never inside the Top 10 since the 14 Oct chart, and
 * global_daily_totals (through 2026/10/19) still prints "Pk 1 (x37)" — kworb
 * matches Spotify's 19 Oct row to the stream (1,798,325). The 37 stands.
 *
 * Carried to the 2 Nov chart on 4 Nov 2026. Spotify's own table has it at
 * No. 59 there (Prev 50; the body read above), and kworb's history of the
 * song gives the thirteen charts before it, 20 Oct–1 Nov: 51, 44, 46, 38, 29,
 * 34, 47, 49, 54, 55, 53, 56, 50. Never at No. 1 and never inside the Top 10
 * since the 19 Oct chart, and global_daily_totals (through 2026/11/02) still
 * prints "Pk 1 (x37)" — kworb matches Spotify's 2 Nov row to the stream
 * (1,596,294). The 37 stands.
 */
export const DAI_DAI_SPOTIFY_NO1_DAYS = 37;
export const DAI_DAI_SPOTIFY_NO1_DAYS_AS_OF = "2026-11-02"; // 2 Nov chart: No. 59; 20 Oct–1 Nov no higher than No. 29 — the 37 stands
export const DAI_DAI_SPOTIFY_NO1_FIRST_DAY = "2026-06-30";
export const DAI_DAI_SPOTIFY_NO1_LAST_DAY = "2026-08-22";

/**
 * THE SPOTIFY No. 1 RUN HAS ENDED, and 37 is therefore a FINAL total rather
 * than one still accruing.
 *
 * Reported by Paul from his own tracking on 9 Sep 2026. That is the source of
 * record for this figure and not a fallback: charts.spotify.com is login-gated
 * (its API answers 401 missing_token to an anonymous caller), so every Spotify
 * number on this site comes from a reading done off-site, and the standing rule
 * is to take those from Paul rather than from an automated kworb pull.
 *
 * The site's own last reading already pointed this way without settling it: on
 * the 28 Aug chart (updates.ts) the song sits at No. 3, so the total had
 * stopped accruing before the anchor above. What was missing was confirmation
 * that it had not gone back up in the days since. It has not.
 *
 * THE LAST DAY AT No. 1 IS THE CHART DATED 22 AUGUST 2026 — established on
 * 14 Sep 2026 by walking every daily chart from 28 Jun to 13 Sep on
 * charts.spotify.com itself (see the No. 1 total above). The chart is not
 * anonymously scrapeable, but its archive is readable by date in the URL in a
 * signed-in browser, so the run could be walked the way the YouTube run was,
 * and was. What is stated is what was read: 37 days at No. 1 in total, the
 * first on 30 June and the last on 22 August, confirmed through the chart
 * dated 13 September 2026.
 *
 * If it returns to No. 1, set this false and move the anchor — do not simply
 * add days, because the gap in between is not established either.
 */
export const DAI_DAI_SPOTIFY_NO1_RUN_ENDED = true;
/** The day the ending was confirmed, and by whom. */
export const DAI_DAI_SPOTIFY_NO1_ENDED_SEEN_ON = "2026-09-09";

/**
 * TOTAL days spent inside the global Top 10, and the chart the count was read
 * off. A total, not a streak: the song left the Top 10 for five charts (7–11
 * Sep: No. 11, 12, 14, 14, 11) and came back at No. 4 on 12 Sep.
 *
 * Was typed into both editions as a bare "72", inside a clause that then said
 * all three figures were "read the same day"; for a while they were not, and
 * the card carried two dates. 72 is sourced: the 30 Aug feed entry, reading
 * the chart dated 28 August — "its 72nd day inside the Top 10 and, by the
 * chart's own streak column, a 99th consecutive day on it". That entry is also
 * why the streak column governs here rather than the feed's other day-counts,
 * which are totals.
 *
 * Then walked day by day at charts.spotify.com on 14 Sep 2026, from the 28 Aug
 * chart (No. 3, streak 99 — the 72nd day) to the 13 Sep chart (No. 9, prev 4,
 * streak 115, 2,580,521 streams). Eleven of the sixteen charts after 28 Aug
 * had it at No. 10 or better — 29 Aug–6 Sep (2, 5, 8, 9, 9, 9, 6, 2, 6), then
 * 12 and 13 Sep (4, 9). 72 + 11 = 83. kworb's all-time tally of the same chart
 * (global_daily_totals, T10 column) reads 82 through 12 Sep: the same
 * arithmetic from the other direction, and an independent check on the 72.
 * Carry this forward only by reading the chart, and only ever as a total.
 */
// 84th on the chart dated 19 Sep 2026: No. 7 (Prev 15), 2,934,986 streams,
// read at charts.spotify.com on 21 Sep; the 20 Sep chart has it back at No. 11,
// so the count stops at 84 and the stamp at that chart. The charts in between
// (16–18 Sep: 20, 20, 15) added nothing: 83 through the 15 Sep chart, 84
// through the 19th.
// 85th on the chart dated 3 Oct 2026: No. 10 (Prev 25), 2,652,451 streams,
// read on 4 Oct off Spotify Charts' own table in the screenshot Paul sent of
// @WITTIEWIZ's post of that chart (whose text also says 85). Out of the Top 10
// for the thirteen charts before it: 20 Sep No. 11, then 21 Sep–2 Oct 24, 26,
// 23, 23, 23, 14, 20, 31, 31, 28, 27, 25 (kworb's day-by-day history of the
// song). kworb's global_daily_totals T10 column reads 85 through the 3 Oct
// chart: the independent check, as it was for the 72. 84 through the 19th,
// 85 through 3 Oct.
// Still 85 through the 14 Oct chart (read 15 Oct 2026): No. 36 on Spotify's
// own table that day, and 18, 29, 31, 33, 37, 29, 21, 29, 36, 38 on the ten
// charts before it (kworb's history of the song). kworb's T10 column reads 85.
// Still 85 through the 19 Oct chart (read 21 Oct 2026): No. 50 on Spotify's
// own table that day, and 38, 42, 26, 36 on the four charts before it (kworb's
// history of the song). kworb's T10 column reads 85 through 2026/10/19.
// Still 85 through the 2 Nov chart (read 4 Nov 2026): No. 59 on Spotify's own
// table that day, and 51, 44, 46, 38, 29, 34, 47, 49, 54, 55, 53, 56, 50 on
// the thirteen charts before it (kworb's history of the song). kworb's T10
// column reads 85 through 2026/11/02.
export const DAI_DAI_SPOTIFY_TOP10_DAYS = 85;
export const DAI_DAI_SPOTIFY_TOP10_DAYS_AS_OF = "2026-11-02";

const longDate = (iso: string, locale: "en-GB" | "es-ES") =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

/**
 * THE ANCHORS SPLIT ONCE (7–14 Sep 2026), so the card prints each figure under
 * its own date rather than one shared one; they have since re-converged on the
 * 13 Sep chart, and the two stamps print the same date until they split again.
 *
 * There used to be a single DAI_DAI_SPOTIFY_READ_ON here, defined as the OLDER
 * of the streak and No. 1 anchors, on the reasoning that a shared date could
 * then never over-state. Both anchors pointed at the same 28 Aug chart, so it
 * cost nothing and read cleanly — one sentence, one chart, one date.
 *
 * It costs something now. The streak was re-read on the 7 Sep chart and stands
 * at 109; the days-at-No. 1 total is still the 28 Aug count, because the run
 * ended in between and the last day at No. 1 was never established. Taking the
 * older would print "109 straight days, counted through the chart dated
 * 28 August" — and 109 was not true on 28 August. 99 was. Under-stating the
 * date over-states the figure, which is the failure the min() was there to
 * prevent, arriving through the door it left open.
 *
 * liveClaims.test.ts asks for exactly this when the anchors diverge: give each
 * figure its own date in the card.
 */
export const DAI_DAI_SPOTIFY_NO1_FIRST_LONG = longDate(DAI_DAI_SPOTIFY_NO1_FIRST_DAY, "en-GB");
export const DAI_DAI_SPOTIFY_NO1_FIRST_LONG_ES = longDate(DAI_DAI_SPOTIFY_NO1_FIRST_DAY, "es-ES");
export const DAI_DAI_SPOTIFY_NO1_LAST_LONG = longDate(DAI_DAI_SPOTIFY_NO1_LAST_DAY, "en-GB");
export const DAI_DAI_SPOTIFY_NO1_LAST_LONG_ES = longDate(DAI_DAI_SPOTIFY_NO1_LAST_DAY, "es-ES");
export const DAI_DAI_SPOTIFY_STREAK_READ_ON_LONG = longDate(DAI_DAI_SPOTIFY_CONFIRMED_THROUGH, "en-GB");
export const DAI_DAI_SPOTIFY_STREAK_READ_ON_LONG_ES = longDate(DAI_DAI_SPOTIFY_CONFIRMED_THROUGH, "es-ES");
/** The chart the No. 1 total and the Top 10 count both stop at — the same
 *  chart as the streak again since 14 Sep 2026 (all three read off one chart). */
export const DAI_DAI_SPOTIFY_NO1_READ_ON_LONG = longDate(DAI_DAI_SPOTIFY_NO1_DAYS_AS_OF, "en-GB");
export const DAI_DAI_SPOTIFY_NO1_READ_ON_LONG_ES = longDate(DAI_DAI_SPOTIFY_NO1_DAYS_AS_OF, "es-ES");

// ---------------------------------------------------------------------------
// The YouTube Global Daily Top Music Videos run, on the same footing and for
// the same reason.
//
// "48 days" sat on both editions for a month. It was last true on 26 July
// 2026, and the updates feed then RE-STATED it on 13 August, when the run was
// on day 66 — so this was not a figure that quietly went unmaintained, it was
// a figure that got copied forward as if freshly counted. streakParity.test.ts
// stayed green throughout, because it holds the card and the feed to EACH
// OTHER; two copies of a wrong number agree perfectly.
//
// The run was then walked day by day at charts.youtube.com — all 97 days from
// the 23 May debut to the 27 Aug chart, twice and from both directions, with
// the chart's own "days on chart" counter (18 on 9 Jun, 97 on 27 Aug) proving
// no chart day is missing from the middle. Rows were matched on video id
// fcnDmrtj6Sk, not on title: from 8 Aug a second row, "Dai dai (Live)" by
// Shakira & Beéle (mapfegnAXOg), sits on the same chart.
export const DAI_DAI_YT_NO1_SINCE = "2026-06-09"; // first day of the 80-day run
export const DAI_DAI_YT_CONFIRMED_THROUGH = "2026-08-27"; // last chart read AT No. 1
// NOT the first day at No. 1. The same walk has it at No. 1 on its debut chart,
// 23 May: 93 of its 97 days at No. 1, and the only misses were 28 and 29 May,
// 2 June and 8 June (docs/sourcing/RETRACTIONS.md). 9 June is the day after
// the last miss. Anything that says it "went to No. 1" dates from this one.
export const DAI_DAI_YT_FIRST_NO1 = "2026-05-23";

/**
 * THE RUN HAS ENDED. Read at the body on 8 Sep 2026: YouTube's Global Daily Top
 * Music Videos chart, dated 6 Sep 2026, has LISA's "SaWaDiKa" at No. 1 and
 * "Dai Dai" at No. 2 — and the chart's own Yesterday column shows the same
 * order on 5 Sep, so it was not a one-day dip.
 *
 * The exact last day at No. 1 is NOT established. charts.youtube.com renders
 * only the latest chart; its dated URLs return an empty client-side payload,
 * the same wall the TurnTable Top 50 hit. SaWaDiKa shows 4 days on chart, so it
 * took the top somewhere between 3 and 5 Sep — which brackets the ending but
 * does not date it, and this project does not publish a figure it has not read.
 *
 * So the site states what IS established: 80 days at No. 1 from 9 June through
 * the 27 Aug chart, and that the run has since ended. When the exact date is
 * known, set DAI_DAI_YT_NO1_ENDED and the prose can name it.
 */
export const DAI_DAI_YT_RUN_ENDED = false;
/** The chart that established the run was over, and what it showed. */
export const DAI_DAI_YT_ENDED_SEEN_ON = "2026-09-06";

/**
 * AND IT IS BACK. Read at the body on 9 Sep 2026: YouTube's Global Daily Top
 * Music Videos chart, dated 7 Sep 2026, has "Dai Dai" at No. 1 again — its
 * Yesterday column reads 2, which independently confirms the 6 Sep reading
 * above was right, so the ending was real and this reclaim is new. The row's
 * own "Days on chart" counter reads 108, matching this file's accounting
 * exactly (97 on the 27 Aug chart, plus eleven days). Credited "Shakira &
 * Burna Boy", which is what separates it from "Dai dai (Live)".
 *
 * THE 80 DOES NOT MOVE, and that is the whole point of the instruction above:
 * "do not simply add days, because the gap in between is not established
 * either." The song was demonstrably NOT at No. 1 on 5 or 6 September, so the
 * run from 9 June is a CLOSED count of 80 consecutive days through the 27 Aug
 * chart. What is No. 1 now is a new spell whose first day nobody has read.
 *
 * So the site states both, separately, and neither as a total: 80 straight days
 * to 27 August, and No. 1 again on the chart dated 7 September.
 */
export const DAI_DAI_YT_NO1_AGAIN_SEEN_ON = "2026-09-07";
export const DAI_DAI_YT_DAYS_ON_CHART_AT_RECLAIM = 108;

/**
 * AND THE SECOND SPELL HAS ENDED TOO. Read at the body on 16 Sep 2026:
 * YouTube's Global Daily Top Music Videos chart, dated 14 Sep 2026, has
 * "Dai Dai" at No. 2 behind a new entry. As with the first ending, the exact
 * last day of the second spell is not established (the chart renders only its
 * latest issue), so the prose says the spell ended and names the chart that
 * showed it — never a length for the second spell.
 */
export const DAI_DAI_YT_SECOND_SPELL_ENDED_SEEN_ON = "2026-09-14";

/** Consecutive days at No. 1 on YouTube's global daily music-video chart. */
export const daiDaiYouTubeDaysAtNo1 = daysInclusive(
  DAI_DAI_YT_NO1_SINCE,
  DAI_DAI_YT_CONFIRMED_THROUGH
);

// Deliberately NOT published: the video has also spent 93 days at No. 1 in
// total (only 28-29 May, 2 June and 8 June were ever missed). That is a
// different metric from the run the card describes, and swapping one number
// for the other inside a sentence that says "as the most-viewed music video
// on YouTube worldwide" is exactly the conflation this repo keeps paying for.

// ---------------------------------------------------------------------------
// The iTunes sweep: the number of countries whose iTunes songs chart "Dai Dai"
// has led.
//
// It was only ever prose ("iTunes song chart in 73 countries…") until the
// redesign of 26 Sep 2026 made it the figure of its own row in the world
// rankings list, on both editions. A display figure needs a home, so it is
// here. The read is the site's own dated log in app/data/updates.ts: 18 Aug
// 2026, "The iTunes sweep reaches 73 countries: Belarus becomes the newest",
// restated on 21 Aug ("has led the iTunes songs chart in 73 territories,
// Belarus the newest"). Nothing later in the log moves it, and no bot
// refreshes it, which is why it carries the date of that last statement.
// tests/daiDaiFigureHomes.test.ts holds it to the log.
export const DAI_DAI_ITUNES_NO1_COUNTRIES = 73;
export const DAI_DAI_ITUNES_NO1_COUNTRIES_AS_OF = "2026-08-21";

// ---------------------------------------------------------------------------
// The record's ruled lists: the seven row values the redesign of 26 Sep 2026
// still typed into both editions ("6 weeks", "58 days", "40 days", "13 weeks",
// "No. 13", "29 days", "No. 14"). One home each now, and each names the line
// that states it. tests/daiDaiFigureHomes.test.ts holds every one of them to
// that line — equal where the line states the figure itself, and "never
// behind it" where the page's figure was published after the site's own log
// last stated it (two of them), exactly as the iTunes countries figure above.
//
// None of these is refreshed by a bot. Apple, iTunes, Deezer, Mediatraffic and
// Spotify's playlist charts publish no days-at-No. 1 column, so each is a
// count someone kept, dated by the entry that last stated it.

/**
 * Weeks at No. 1 on Spotify's Global Weekly Top Songs chart. A CLOSED run.
 * The site's own log, 22 Aug 2026: "a 6th week atop the weekly list, in its
 * 13th week on it". The run closed on the chart dated 27 August (No. 3, prev
 * 1), read at charts.spotify.com by the September freshness audit
 * (docs/audits/freshness-2026-09/audit-batch1-raw.json: "The No. 1 run closed
 * at 6 weeks").
 */
export const DAI_DAI_SPOTIFY_WEEKLY_NO1_WEEKS = 6;

/**
 * The stay on that weekly chart, and the chart it is counted through. Both
 * editions typed "a 16-week stay counted through the chart dated 10 September
 * 2026" until 15 Oct 2026. Re-read that day at charts.spotify.com (Weekly Top
 * Songs Global, "October 2 - 8, 2026", the chart dated 8 October): No. 27,
 * Prev 26, Peak 1, Streak 20, and in the expanded row First entry date May 28,
 * 2026 at No. 115, Total weeks on chart 20. kworb's weekly history of the song
 * lists the same twenty charts, 2026/05/28 (No. 115) to 2026/10/08 (No. 27),
 * and the 40,283,139-stream peak week (07/23) both editions quote as 40.28M.
 * docs/sourcing/DAI-DAI-READINGS-2026-10-15.md.
 *
 * Re-read 21 Oct 2026 at charts.spotify.com (Weekly Top Songs Global,
 * "October 9 - 15, 2026", the chart dated 15 October, the newest published):
 * No. 35, Prev 27, Peak 1, Streak 21, 14,531,152 streams, and in the expanded
 * row First entry date May 28, 2026 at No. 115, Total weeks on chart 21.
 * kworb's copy (global_weekly.html, "Global - 2026/10/15") prints the same
 * row: No. 35, -8, Wks 21, Pk 1 (x6), 14,531,152; its weekly history of the
 * song runs 2026/05/28 to 2026/10/15 with no week missed, and
 * global_weekly_totals still reads Pk 1 (x6) and PkStreams 40,283,139.
 * docs/sourcing/DAI-DAI-READINGS-2026-10-21.md.
 *
 * Re-read 4 Nov 2026 at charts.spotify.com (Weekly Top Songs Global,
 * "October 23 - 29, 2026", the chart dated 29 October, the newest published):
 * No. 42, Prev 40, Peak 1, Streak 23, 12,874,475 streams, and in the expanded
 * row First entry date May 28, 2026 at No. 115, Total weeks on chart 23.
 * kworb's copy (global_weekly.html, "Global - 2026/10/29") prints the same
 * row: No. 42, -2, Wks 23, Pk 1 (x6), 12,874,475; its weekly history of the
 * song runs 2026/05/28 to 2026/10/29 with no week missed (2026/10/22: No. 40),
 * and global_weekly_totals still reads Pk 1 (x6) and PkStreams 40,283,139.
 * docs/sourcing/DAI-DAI-READINGS-2026-11-04.md.
 */
export const DAI_DAI_SPOTIFY_WEEKLY_FIRST_CHART = "2026-05-28";
export const DAI_DAI_SPOTIFY_WEEKLY_AS_OF = "2026-10-29";
export const DAI_DAI_SPOTIFY_WEEKLY_WEEKS_ON_CHART = 23;
export const DAI_DAI_SPOTIFY_WEEKLY_AS_OF_LONG = longDate(DAI_DAI_SPOTIFY_WEEKLY_AS_OF, "en-GB");
export const DAI_DAI_SPOTIFY_WEEKLY_AS_OF_LONG_ES = longDate(DAI_DAI_SPOTIFY_WEEKLY_AS_OF, "es-ES");

/**
 * Days at No. 1 on Apple Music's European songs chart. The log's last
 * statement is 57, on 19 Aug 2026 ("has now held “Dai Dai” at No. 1 for 57
 * days"); the page printed 58 from the batch of 21 Aug 2026 (commit 8fc728e9)
 * until 15 Oct 2026.
 *
 * Re-read 15 Oct 2026 on kworb's European Apple Music song chart, the chart
 * those counts were kept from (its archive for 2026/08/19 prints No. 1 (x57),
 * the log's 57 that day): the page dated 2026/10/14 has the song at No. 3,
 * Pk 1 (x69). The archive dates the end of the run: No. 1 (x69) on 2026/08/31,
 * No. 2 (x69) on 2026/09/01, and x69 on every page since. So 69 is a CLOSED
 * total, its last day at No. 1 the chart of 31 Aug; it stays ahead of the log,
 * and the test still holds it to never falling behind it.
 * docs/sourcing/DAI-DAI-READINGS-2026-10-15.md.
 *
 * Re-read 21 Oct 2026 on the same page, dated 2026/10/20: No. 6, Days 158,
 * Pk 1 (x69), and x69 on its totals page. Still closed at 69.
 * docs/sourcing/DAI-DAI-READINGS-2026-10-21.md.
 */
export const DAI_DAI_APPLE_EUROPE_NO1_DAYS = 69;

/** Days at No. 1 on the worldwide iTunes songs chart. The log, 21 Aug 2026:
 *  "by 21 August had reached a 40th on the worldwide iTunes songs chart".
 *  Re-read 15 Oct 2026 on kworb's Worldwide iTunes Song Chart dated 2026/10/14
 *  (No. 8, Pk 1 (x40)); its archive has x40 from 2026/08/20, when the song
 *  was already No. 2. A closed 40. Re-read 21 Oct 2026 on the page dated
 *  2026/10/20: No. 22, Days 159, Pk 1 (x40). */
export const DAI_DAI_ITUNES_WORLDWIDE_NO1_DAYS = 40;

/** The two sibling counts both rows quote beside those, typed ("plus 11
 *  days", "and 15 days") until 15 Oct 2026, read the same day off the same
 *  kworb pages (dated 2026/10/14): the Worldwide Apple Music Song Chart, No. 12,
 *  Pk 1 (x11); the European iTunes Song Chart, No. 7, Pk 1 (x16). The 15
 *  already trailed kworb then: its archive prints x16 on 2026/08/20.
 *  Re-read 21 Oct 2026 on the pages dated 2026/10/20: Worldwide Apple Music
 *  No. 19, Pk 1 (x11); European iTunes No. 10, Pk 1 (x16). Both unchanged. */
export const DAI_DAI_APPLE_WORLDWIDE_NO1_DAYS = 11;
export const DAI_DAI_ITUNES_EUROPE_NO1_DAYS = 16;

/**
 * The day the four counts above were last counted: the kworb charts dated
 * 20 Oct 2026, read 21 Oct (14 Oct 2026, read 15 Oct, before that; and
 * 21 Aug 2026, commit 8fc728e9, until then).
 * Both editions print it beside them, as their sibling rows print theirs:
 * until 5 Oct 2026 the Apple Music Europe and iTunes worldwide rows, and the
 * iTunes-countries row, were the only undated figures in the record's lists
 * (music-06). The iTunes-countries count keeps its own date
 * (DAI_DAI_ITUNES_NO1_COUNTRIES_AS_OF): no page kworb publishes lists a song's
 * best iTunes position country by country, so the 73 was not re-read.
 */
export const DAI_DAI_APPLE_ITUNES_DAYS_AS_OF = "2026-10-20";
export const DAI_DAI_APPLE_ITUNES_DAYS_AS_OF_LONG = longDate(DAI_DAI_APPLE_ITUNES_DAYS_AS_OF, "en-GB");
export const DAI_DAI_APPLE_ITUNES_DAYS_AS_OF_LONG_ES = longDate(DAI_DAI_APPLE_ITUNES_DAYS_AS_OF, "es-ES");
export const DAI_DAI_ITUNES_NO1_COUNTRIES_AS_OF_LONG = longDate(DAI_DAI_ITUNES_NO1_COUNTRIES_AS_OF, "en-GB");
export const DAI_DAI_ITUNES_NO1_COUNTRIES_AS_OF_LONG_ES = longDate(DAI_DAI_ITUNES_NO1_COUNTRIES_AS_OF, "es-ES");

/** Weeks at No. 1 on Mediatraffic's United World Chart. The log, 23 Sep 2026:
 *  "A 13th week atop Mediatraffic's United World Chart … in the chart week
 *  dated 26 September, on 230,000 points". */
export const DAI_DAI_UWC_NO1_WEEKS = 13;

/** The Deezer Worldwide Top 100 peak. The log, 26 Jul 2026: "a new Deezer
 *  Worldwide Top 100 peak of No. 13, charting in 57 countries"; the chart has
 *  not bettered it since (the note on the row in page.tsx). */
export const DAI_DAI_DEEZER_WORLDWIDE_PEAK = 13;

/** The day "Dai Dai" became the most-viewed music video by a Nigerian artist,
 *  passing "Calm Down" (Rema, with Selena Gomez): YouTube's own counters, both
 *  videos opened at 15:44 UTC. A snapshot of that day, never re-read. The log,
 *  23 Dec 2026, states both figures; so does the first (data/firsts.ts). */
export const DAI_DAI_NIGERIAN_VIDEO_RANK = 1;
export const DAI_DAI_NIGERIAN_VIDEO_ON = "2026-12-23";
export const DAI_DAI_NIGERIAN_VIDEO_VIEWS = 1_566_736_555;
export const DAI_DAI_NIGERIAN_VIDEO_PASSED = 1_566_311_977;
export const DAI_DAI_NIGERIAN_VIDEO_ON_LONG = longDate(DAI_DAI_NIGERIAN_VIDEO_ON, "en-GB");
export const DAI_DAI_NIGERIAN_VIDEO_ON_LONG_ES = longDate(DAI_DAI_NIGERIAN_VIDEO_ON, "es-ES");

/**
 * Days at No. 1 on Spotify's Global Music Video chart, as last counted on the
 * chart of 23 August. The log's last statement is the 28th, on 22 Aug 2026 ("A
 * 28th day at the top of Spotify's Global Music Video chart"); the 29th is the
 * batch of 25 Aug 2026 (commit a041e4f7: "The Spotify Music Video chart
 * reaches 29 days"). The chart is a daily playlist with no archive, so the
 * count is kept by hand. One day ahead of the log, held to never falling
 * behind it.
 */
export const DAI_DAI_SPOTIFY_MUSIC_VIDEO_NO1_DAYS = 29;

/**
 * Burna Boy's position on the Global Digital Artist ranking "during the run",
 * with its points. From the batch of 25 Jul 2026 (commit 3e44afd6, "Burna Boy
 * at No. 14 on the Global Digital Artist ranking (1,739 points)", read from the
 * World Music Awards breakdown). No file states it but the page. The site's
 * own log of 27 Jul 2026 has a later and better reading, "a new peak … No. 13
 * with 1,721 points", so the row is a position during the run, never the peak:
 * the test holds it to never being better than that logged peak.
 */
export const BURNA_GLOBAL_DIGITAL_ARTIST_POSITION = 14;
export const BURNA_GLOBAL_DIGITAL_ARTIST_POINTS = 1739;

// ---------------------------------------------------------------------------
// The story's dates and its figures' data (the /dai-dai redesign, 26 Sep 2026).
//
// Each of these was already in the repo — as a typed kicker, a JSON-LD field,
// a comment or a sourcing doc — and nowhere a figure could read it. They are
// transcribed here so the seven chapter figures draw from data rather than
// carrying their own copies of the same numbers.

/** Release day: Friday 15 May 2026 (Billboard's release story; see the
 *  DAI_DAI_SPOTIFY_BODY_READ note on why Spotify prints the 14th). */
export const DAI_DAI_RELEASE_DATE = "2026-05-15";

/** The first-ever FIFA World Cup Final halftime show, MetLife Stadium — the
 *  MusicEvent's startDate on both editions. */
export const DAI_DAI_HALFTIME_DATE = "2026-07-19";

/** The story's own publication date: the Article node's datePublished and the
 *  og:type "article" date, on both editions. It was typed into each page. */
export const DAI_DAI_STORY_PUBLISHED = "2026-07-16";

/** The halftime performance on YouTube (the link the hero used to carry). The
 *  story's chapter 07 shows its poster and loads the player only on a tap. */
export const DAI_DAI_HALFTIME_VIDEO_ID = "T3thHUtPdhc";

/**
 * The 37 days at No. 1 on Spotify's Global Daily Top Songs chart, as the SIX
 * spells walked day by day at charts.spotify.com on 14 Sep 2026 (the note on
 * DAI_DAI_SPOTIFY_NO1_DAYS above): 30 Jun; 3–7 Jul; 10–14 Jul; 17–30 Jul;
 * 7–16 Aug; 21–22 Aug. Inclusive chart dates.
 *
 * tests/daiDaiStoryFigures.test.tsx holds these to DAI_DAI_SPOTIFY_NO1_DAYS and
 * to the first and last days, so the strip and the prose cannot part company.
 */
export const DAI_DAI_SPOTIFY_NO1_SPELLS: readonly (readonly [from: string, to: string])[] = [
  ["2026-06-30", "2026-06-30"],
  ["2026-07-03", "2026-07-07"],
  ["2026-07-10", "2026-07-14"],
  ["2026-07-17", "2026-07-30"],
  ["2026-08-07", "2026-08-16"],
  ["2026-08-21", "2026-08-22"],
];

/**
 * The Billboard Global 200 run, one row per issue from its debut to the latest
 * issue read — 24 weeks, which is the entry's own `weeks` in charts.ts
 * (Billboard's chart-history page, read 11 Nov 2026 off the owner's
 * screenshot, prints 24 weeks on chart through the issue of 14 Nov 2026, and
 * 6 Jun to 14 Nov is 24 issues, so the song has been on every issue since its
 * debut; the issue of 17 Oct printed WEEKS ON CHART 20).
 *
 * `pos: null` means NO READING IS HELD for that issue. It is never filled from
 * a neighbouring week: the figure draws it hatched. The 5 Jul 2026 feed entry
 * ("a new peak of No. 3 … jumps six places") names no chart date, so it cannot
 * be placed on an issue and is not.
 *
 * Sources:
 * - 6 Jun debut at No. 114: docs/sourcing/DAI-DAI-RUNS-2026-08-29.md.
 * - 18 Jul – 8 Aug No. 1, 15 Aug No. 3, 22 and 29 Aug No. 1: the same doc,
 *   counted at the body.
 * - 5 Sep No. 1 (the run's seventh and last week), 12 and 19 Sep No. 3,
 *   26 Sep No. 4: the GLB note in charts.ts.
 * - 17 Oct No. 12 and 10 Oct No. 14: Billboard's own Global 200 for the week
 *   of 17 October 2026, read on 16 Oct 2026 off the owner's screenshot (a hand
 *   read: billboard.com answers this site's tools with a 402, the way the Hot
 *   100 counts in app/data/hot100Weeks.ts are read). Its "Dai Dai" row: No.
 *   12, LW 14, PEAK 1, WEEKS AT NO. 1 7, WEEKS ON CHART 20. The 17 Oct issue
 *   is the row itself; 10 Oct is its LW column.
 * - 3 Oct: no reading held. Neither the 3 Oct issue nor the 10 Oct issue
 *   (whose LW column would give it) has been read, so it stays null.
 * - 24 Oct to 14 Nov: on the chart (the 24 weeks above), positions not read,
 *   so each is null. The chart-history page prints no weekly positions.
 *
 * The replay (app/data/daiDaiRuns.ts) carries these rows only as far as the
 * newest issue any other chart there holds, so the October issues do not run
 * it past every country's last reading.
 */
export const DAI_DAI_GLOBAL_200_RUN: readonly { issue: string; pos: number | null }[] = [
  { issue: "2026-06-06", pos: 114 },
  { issue: "2026-06-13", pos: null },
  { issue: "2026-06-20", pos: null },
  { issue: "2026-06-27", pos: null },
  { issue: "2026-07-04", pos: null },
  { issue: "2026-07-11", pos: null },
  { issue: "2026-07-18", pos: 1 },
  { issue: "2026-07-25", pos: 1 },
  { issue: "2026-08-01", pos: 1 },
  { issue: "2026-08-08", pos: 1 },
  { issue: "2026-08-15", pos: 3 },
  { issue: "2026-08-22", pos: 1 },
  { issue: "2026-08-29", pos: 1 },
  { issue: "2026-09-05", pos: 1 },
  { issue: "2026-09-12", pos: 3 },
  { issue: "2026-09-19", pos: 3 },
  { issue: "2026-09-26", pos: 4 },
  { issue: "2026-10-03", pos: null },
  { issue: "2026-10-10", pos: 14 },
  { issue: "2026-10-17", pos: 12 },
  { issue: "2026-10-24", pos: null },
  { issue: "2026-10-31", pos: null },
  { issue: "2026-11-07", pos: null },
  { issue: "2026-11-14", pos: null },
];

/**
 * The Billboard Global 200 Excl. US run at No. 1, first and last issue: ten
 * straight weeks, 4 July to 5 September 2026 — the GLBX note in charts.ts
 * ("ten weeks at No.1, consecutive - 4 July to 5 September 2026 … the run is
 * final"), transcribed so chapter 02's sentence reads it rather than typing
 * it. tests/liveDebugDaiDaiStory holds its length to the entry's weeksAtPeak.
 */
export const DAI_DAI_GLOBAL_EXCL_US_NO1: readonly [from: string, to: string] = ["2026-07-04", "2026-09-05"];

/** The single's cover on Spotify's CDN (640px rung; spotifyImage/spotifySrcSet
 *  derive the others). The hero shows it on desktop, chapter 01 everywhere. */
export const DAI_DAI_COVER = "https://i.scdn.co/image/ab67616d0000b27303cadf1b3fe324c1dc710ed4";

/** The official "Dai Dai" video — the one DAI_DAI_VIDEO_VIEWS counts
 *  (scripts/watched-metrics.json, dai-dai-video-views). The record's "The
 *  video" list shows its poster and loads the player only on a tap. */
export const DAI_DAI_VIDEO_ID = "fcnDmrtj6Sk";

/**
 * The three rows of the record's national-charts table that charts.ts does not
 * hold, because by its own rules it cannot: a regional chart (the Official
 * MENA Chart covers 13 markets and is no country's chart), a radio countdown
 * (the UK's Big Top 40, on the Capital and Heart networks) and an airplay chart
 * (Billboard's Rhythmic Airplay). Each figure is transcribed from what the page
 * already published and the updates feed dated:
 *
 * - MENA: No. 1 ("tops the Official MENA Chart's Top 20", feed). The page has
 *   never stated a week count, so none is given here.
 * - Big Top 40: No. 1 for 4 weeks, the charts of 9 to 30 August 2026 (the
 *   page's card; "a 2nd atop the UK's Big Top 40" and "tops the UK's Big Top
 *   40", feed). No weeks-on-chart figure was ever read.
 * - Rhythmic Airplay: No. 1 for 2 weeks, the charts dated 5 and 12 September
 *   2026 (the page's card; "goes to No. 1 on Billboard's Rhythmic Airplay chart
 *   dated 5 September 2026", feed). No weeks-on-chart figure was ever read.
 *
 * `null` is "not stated": the table prints those words, never a guess.
 */
export const DAI_DAI_OTHER_CHARTS = {
  MENA: { chart: "Official MENA Chart Top 20", peak: 1, weeksAtNo1: null, weeksOnChart: null },
  BIG_TOP_40: { chart: "Big Top 40", peak: 1, weeksAtNo1: 4, weeksOnChart: null },
  RHYTHMIC: { chart: "Billboard Rhythmic Airplay", peak: 1, weeksAtNo1: 2, weeksOnChart: null },
} as const satisfies Record<string, { chart: string; peak: number; weeksAtNo1: number | null; weeksOnChart: number | null }>;

/**
 * The UK Official Singles Chart reading the record's UK row is counted through,
 * charts named by their closing Thursday as that row names them. Re-read
 * 15 Oct 2026 at the Official Charts Company's own song page (the "Official
 * Singles Chart" block, not the midweek "Singles Chart Update" block below it)
 * and its latest chart, "9 October 2026 - 15 October 2026": No. 43, LW 40,
 * Peak 2, Weeks 19, the run 11/06/2026 to 15/10/2026 with no week missed.
 * Both editions printed "a 17-week stay counted through the chart of 24
 * September (No. 31)" until then: the 17 was the 2 Oct sweep's count through
 * the chart of 1 October, set beside the older date (through 24 September the
 * run was 16). The weeks themselves stay in charts.ts (the UK entry's `weeks`),
 * held to these two dates by tests/liveDebug1015DaiDaiReadings.test.tsx.
 * docs/sourcing/DAI-DAI-READINGS-2026-10-15.md lists every week of the run.
 *
 * Re-read 4 Nov 2026 at the same song page: its Official Singles Chart block
 * reads "22 weeks - 11/06/2026 to 05/11/2026", No. 44 on the chart of
 * 22 October, No. 54 on 29 October and No. 45 on the newest, 5 November
 * ("30 October 2026 - 5 November 2026", published 30 Oct), no week missed;
 * the peak still No. 2, five weeks, 30 July to 27 August.
 * docs/sourcing/DAI-DAI-READINGS-2026-11-04.md lists every week of the run.
 */
export const DAI_DAI_UK_FIRST_CHART = "2026-06-11";
export const DAI_DAI_UK_LATEST_CHART = "2026-11-05";
export const DAI_DAI_UK_LATEST_POS = 45;
const dayMonth = (iso: string, locale: "en-GB" | "es-ES") =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString(locale, { day: "numeric", month: "long", timeZone: "UTC" });
export const DAI_DAI_UK_LATEST_CHART_SHORT = dayMonth(DAI_DAI_UK_LATEST_CHART, "en-GB");
export const DAI_DAI_UK_LATEST_CHART_SHORT_ES = dayMonth(DAI_DAI_UK_LATEST_CHART, "es-ES");
