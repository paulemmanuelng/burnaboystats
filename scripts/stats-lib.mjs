// Pure helpers for the stats monitor — no I/O, so they're unit-testable
// (see tests/statsMonitor.test.ts). The runner (check-stats.mjs) does the
// fetching and wires these together.

// Parse a stat string into a number: handles thousands commas ("52,355,445")
// and K/M/B suffixes ("52.36M", "1.9B").
export function parseNum(input) {
  if (typeof input === "number") return input;
  if (input == null) return NaN;
  const cleaned = String(input).replace(/,/g, "").trim();
  const m = cleaned.match(/^([\d.]+)\s*([KMB])?$/i);
  if (m) {
    let n = parseFloat(m[1]);
    const suffix = (m[2] || "").toUpperCase();
    if (suffix === "K") n *= 1e3;
    else if (suffix === "M") n *= 1e6;
    else if (suffix === "B") n *= 1e9;
    return n;
  }
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : NaN;
}

// Relative change between a baseline and a live value (0.03 = 3%). Guards /0.
export function relativeDrift(baseline, live) {
  if (!baseline) return Infinity;
  return Math.abs(live - baseline) / baseline;
}

// Extract the numbers from a kworb "listeners" table row for a Spotify artist.
// The row is: #, Artist, Listeners, Daily +/-, Peak(rank), PkListeners. We find
// the artist id, read the comma-grouped numbers that follow it (2-digit ranks
// are skipped by the {3,} length floor), and read the leading rank from the
// cell just before the artist link.
export function extractKworbListeners(html, artistId) {
  const idx = html.indexOf(artistId);
  if (idx === -1) return null;
  const before = html.slice(Math.max(0, idx - 160), idx);
  const rankMatch = before.match(/(\d+)\D*$/);
  const window = html.slice(idx, idx + 500);
  const nums = (window.match(/\d[\d,]{3,}/g) || []).map((x) => parseNum(x));
  if (nums.length === 0) return null;
  return {
    rank: rankMatch ? parseInt(rankMatch[1], 10) : null,
    monthlyListeners: nums[0],
    peakListeners: nums.length >= 3 ? nums[2] : nums[0],
  };
}

// The cumulative-streams grand total on a kworb artist page is the largest
// comma-grouped number (it sums every song). We require the comma format so we
// never pick up raw/unformatted digit strings elsewhere in the markup.
export function extractKworbTotalStreams(html) {
  const nums = (html.match(/\d{1,3}(?:,\d{3})+/g) || []).map((x) => parseNum(x));
  if (nums.length === 0) return NaN;
  return Math.max(...nums);
}

// Views for one video on kworb's per-artist YouTube page. Rows are
// "<title></td><td>views</td>"; we match the row whose title contains
// `matchTitle` (case-insensitive) and read its view count. Exact-ish matching
// matters: an artist has "[Official Music Video]", "[Official Audio]" and
// "[Lyric Video]" rows for the same song with wildly different counts.
export function extractKworbYouTubeVideo(html, matchTitle) {
  const needle = String(matchTitle).toLowerCase();
  for (const row of html.match(/<tr[^>]*>[\s\S]*?<\/tr>/g) || []) {
    const cells = [...row.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map((m) =>
      m[1].replace(/<[^>]+>/g, "").trim()
    );
    if (cells.length < 2) continue;
    if (cells[0].toLowerCase().includes(needle)) return parseNum(cells[1]);
  }
  return NaN;
}

// Total Spotify streams for ONE song on kworb's per-artist songs page. Rows are
// "<title></td><td>total</td><td>daily</td>"; we match the title cell exactly so
// "Ye" can't match "Ye [Official Audio]"-style variants or a longer title.
// One artist's own kworb page (kworb.net/spotify/artist/<id>_songs.html): the
// page's date stamp, the catalogue total and the day's streams, read together.
//
// A running-year total is the SUM OF DAILIES keyed by the page's own date. Not
// the change in the cumulative total: kworb absorbs catalogue it had not been
// tracking (between the 27 Aug and 9 Sep 2026 archived tables Tems' total rose
// 138M while her days summed to 74M), and a cumulative counts that as streamed.
// Not dailies keyed by the bot's run date either: kworb regenerates each
// artist's page on its own schedule (the same moment on 12 Sep 2026 showed
// Burna Boy stamped 2026/09/11 and Tems 2026/09/10), so a run-date gate added
// Burna Boy's 27 Aug, 29 Aug and 2 Sep twice and never added 28 Aug, 31 Aug
// or 9 Sep — and did worse to the artists whose pages move less regularly.
// The stamp is the key: one date, one daily, however many times it is read.
//
// Page shape (verified 12 Sep 2026):
//   Last updated: 2026/09/11<br>
//   <tr><td class="text">Streams</td><td>10,859,476,411</td>…
//   <tr><td class="text">Daily</td><td>7,828,573</td>…
// Returns { date: "2026-09-11", total, daily } or null when the stamp or the
// daily is missing — a figure without its date is not a reading.
export function extractKworbArtistPage(html) {
  const stamp = String(html).match(/Last updated:\s*(\d{4})\/(\d{2})\/(\d{2})/);
  const daily = String(html).match(/<td class="text">Daily<\/td><td>([\d,]+)<\/td>/);
  if (!stamp || !daily) return null;
  const streams = String(html).match(/<td class="text">Streams<\/td><td>([\d,]+)<\/td>/);
  return {
    date: `${stamp[1]}-${stamp[2]}-${stamp[3]}`,
    total: streams ? parseNum(streams[1]) : NaN,
    daily: parseNum(daily[1]),
  };
}

// ---------------------------------------------------------------------------
// LEDGER METRICS — a running total kept as a checkpoint plus dated dailies.
//
//   checkpoint: { date, value }   the total through `date`
//   readings:   { "YYYY-MM-DD": daily, … }   days after the checkpoint
//
// The total through a later date is the checkpoint plus every daily from the
// day after it, and it exists only where no day is missing in between: a hole
// is a hole, never a zero. A group of ledgers publishes together, on the newest
// date every member covers, so a board that says its figures are read together
// stays true on the day one page lags.

export function nextDay(iso) {
  const t = new Date(`${iso}T00:00:00Z`);
  t.setUTCDate(t.getUTCDate() + 1);
  return t.toISOString().slice(0, 10);
}

// The last date a ledger covers without a hole, starting at its checkpoint.
export function coveredThrough(checkpoint, readings) {
  let last = checkpoint.date;
  for (let d = nextDay(last); isDaily((readings ?? {})[d]); d = nextDay(d)) last = d;
  return last;
}

// Days after the checkpoint that are missing below the newest reading — the
// holes that stop a ledger advancing. Reported, never skipped over.
export function ledgerGaps(checkpoint, readings) {
  const dates = Object.keys(readings ?? {}).filter((d) => d > checkpoint.date).sort();
  if (!dates.length) return [];
  const newest = dates[dates.length - 1];
  const gaps = [];
  for (let d = nextDay(checkpoint.date); d < newest; d = nextDay(d)) if (!(d in readings)) gaps.push(d);
  return gaps;
}

// A day's streams is a positive number or it is not a reading. Zero is not a
// day these artists have, and a null typed by hand would sum as zero — a hole
// dressed as a day, which is the one thing a ledger must never contain.
const isDaily = (v, max = Infinity) => typeof v === "number" && Number.isFinite(v) && v > 0 && v <= max;

// Record one dated daily on a ledger. Returns the readings to keep and whether
// anything was recorded — and why not, when not. The page's own date is the
// key: a day on or before the checkpoint is already inside it; a day already
// recorded stays as first read; a daily that fails the gate is refused, so a
// mis-parse cannot enter a running total for the year.
export function recordReading(checkpoint, readings, reading, dailyMax = Infinity) {
  const kept = { ...(readings ?? {}) };
  if (!reading || !/^\d{4}-\d{2}-\d{2}$/.test(String(reading.date))) return { readings: kept, recorded: false, reason: "no dated reading" };
  if (reading.date <= checkpoint.date) return { readings: kept, recorded: false, reason: `the ${reading.date} page is inside the checkpoint` };
  if (reading.date in kept) return { readings: kept, recorded: false, reason: `${reading.date} already recorded` };
  if (!isDaily(reading.daily, dailyMax)) {
    return { readings: kept, recorded: false, reason: `implausible daily ${String(reading.daily)} on the ${reading.date} page — not recorded` };
  }
  kept[reading.date] = reading.daily;
  return { readings: kept, recorded: true };
}

// A day kworb skipped for an artist, filled from the page's own arithmetic.
//
// kworb regenerates some artists' pages irregularly: Tems' went from a
// 2026/09/08 stamp straight to 2026/09/10, and the 09/10 page's Daily was one
// day's streams while its total had moved two days' worth. A daily-sum ledger
// would hold a hole at 09/09 for ever — and hold the whole group with it.
// The page carries the missing figure: between two stamps the total moved by
// every day in between, so the skipped days' streams are the movement minus
// the stamped day's own Daily. It is derived, not read, and is only accepted
// when it looks like a day: each skipped day must land within 0.5–1.5× the
// two stamped dailies around it, so a catalogue jump inside the gap (kworb
// absorbing a title it had not tracked) leaves the hole for a hand instead.
//
// The movement is shared by EVERY stamp between the two pages, wherever the
// checkpoint falls. A re-anchor can put the checkpoint past the last page
// kworb served (14 Oct 2026: Tems' checkpoint on 13 Oct, her lastStamp on her
// frozen 12 Oct page), and then the skipped stamps on or before the
// checkpoint are already inside it: they take their share of the movement
// but are not filled. Dividing it only among the days after the checkpoint
// would hand them that share too — a whole extra day for Tems once her page
// skips two or more stamps, small enough to pass the gate. A skipped day
// already read keeps its reading and its streams come off the movement first.
//
// `prev` and `next` are stamps: { date, total, daily }. Returns the readings
// to keep and the dates filled, or a reason when nothing could be.
export function fillSkippedDays(checkpoint, readings, prev, next, dailyMax = Infinity) {
  const kept = { ...(readings ?? {}) };
  if (!prev || !next || !(next.date > prev.date)) return { readings: kept, filled: [] };
  const skipped = [];
  for (let d = nextDay(prev.date); d < next.date; d = nextDay(d)) skipped.push(d);
  const read = skipped.filter((d) => d > checkpoint.date && isDaily(kept[d]));
  const unread = skipped.filter((d) => !read.includes(d)); // inside the checkpoint, or a hole
  const missing = unread.filter((d) => d > checkpoint.date);
  if (!missing.length) return { readings: kept, filled: [] };
  if (!(next.total > prev.total) || !isDaily(next.daily)) return { readings: kept, filled: [], reason: "no usable totals on the two stamps" };
  const gap = next.total - prev.total - next.daily - read.reduce((s, d) => s + kept[d], 0);
  const per = gap / unread.length;
  const around = [prev.daily, next.daily].filter((v) => isDaily(v));
  const ref = around.reduce((s, v) => s + v, 0) / around.length;
  if (!isDaily(per, dailyMax) || per < 0.5 * ref || per > 1.5 * ref) {
    return { readings: kept, filled: [], reason: `the total moved ${Math.round(gap).toLocaleString("en-US")} over ${unread.length} skipped day(s)${unread.length > missing.length ? ` (${unread.length - missing.length} inside the checkpoint)` : ""}, not a day's streams beside ${Math.round(ref).toLocaleString("en-US")} — left as a hole` };
  }
  for (const d of missing) kept[d] = Math.round(per);
  return { readings: kept, filled: missing };
}

// The total through `date`, or null if the ledger does not cover it — a
// covered day whose daily is not a positive number is a hole, not a zero.
export function ledgerValue(checkpoint, readings, date) {
  if (date < checkpoint.date || date > coveredThrough(checkpoint, readings)) return null;
  let sum = checkpoint.value;
  for (let d = nextDay(checkpoint.date); d <= date; d = nextDay(d)) {
    if (!isDaily(readings[d])) return null;
    sum += readings[d];
  }
  return sum;
}

// The newest date every member of a group covers, and each member's total on
// it. `members` is [{ id, checkpoint, readings }]. Null while any member cannot
// reach a common date — the group then publishes nothing new.
export function alignLedgers(members) {
  if (!members.length) return null;
  let date = null;
  for (const m of members) {
    const t = coveredThrough(m.checkpoint, m.readings);
    date = date == null || t < date ? t : date;
  }
  const values = {};
  for (const m of members) {
    const v = ledgerValue(m.checkpoint, m.readings, date);
    if (v == null) return null; // a member re-checkpointed past the others
    values[m.id] = v;
  }
  return { date, values };
}

// Which rows of a ranked list are level with the row above them: a gap of
// less than `within` is inside the method's resolution — a count anchored to
// a tracker's post carries about a day's streams of uncertainty at each end
// of its window — so the board shows them joint rather than call a lead it
// cannot support. Ties chain: three rows each within `within` of the next are
// one level group, and the note prints the whole spread beside them.
// `rows` is [{ id, value }] in descending order; returns the ids to mark.
export function tiedRows(rows, within) {
  const tied = new Set();
  if (!(within > 0)) return tied;
  for (let i = 1; i < rows.length; i++) {
    if (rows[i - 1].value - rows[i].value < within) tied.add(rows[i].id);
  }
  return tied;
}

// Roll a ledger forward once its total through `date` has been published:
// the checkpoint moves to that date and the dailies it absorbed are dropped.
// The day-by-day record stays in git; the file stays small.
export function rollLedger(checkpoint, readings, date, value) {
  const kept = Object.fromEntries(Object.entries(readings ?? {}).filter(([d]) => d > date));
  return { checkpoint: { date, value }, readings: kept };
}

export function extractKworbSongStreams(html, title) {
  const want = String(title).trim().toLowerCase();
  for (const row of html.match(/<tr[^>]*>[\s\S]*?<\/tr>/g) || []) {
    const cells = [...row.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map((m) =>
      m[1].replace(/<[^>]+>/g, "").trim()
    );
    if (cells.length < 2) continue;
    // kworb marks "as featured artist" rows with a leading "* ".
    const title = cells[0].replace(/^\*\s*/, "").trim().toLowerCase();
    if (title === want) return parseNum(cells[1]);
  }
  return NaN;
}

// ── kworb songs table (the 500M board) ─────────────────────────────────────
// Every row of one artist's kworb songs page (kworb.net/spotify/artist/<id>_songs.html)
// with the page's own date stamp — the whole table, where the readers above take
// one cell. Row shape (verified 7 Oct 2026):
//   <tr><td class="text"><div>* <a href="https://open.spotify.com/track/<id>" …>Title</a></div></td><td>1,421,706,123</td><td>612,345</td></tr>
// The leading "* " is kworb's mark for a row where the page's artist is not
// billed first. Returns { date: "2026-10-06", songs: [{ id, title, streams,
// kworbStar }] } or null when the page has no stamp or no rows: a reshaped page
// must read as a failure, never as an artist with no songs.
const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
function decodeEntities(s) {
  return String(s).replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (whole, e) => {
    if (e[0] === "#") {
      const code = e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : whole;
    }
    return ENTITIES[e.toLowerCase()] ?? whole;
  });
}
export function extractKworbSongsTable(html) {
  const s = String(html ?? "");
  const stamp = s.match(/Last updated:\s*(\d{4})\/(\d{2})\/(\d{2})/);
  if (!stamp) return null;
  const songs = [];
  const row =
    /<tr><td class="text"><div>(\*\s*)?<a href="https:\/\/open\.spotify\.com\/track\/([A-Za-z0-9]+)"[^>]*>([\s\S]*?)<\/a><\/div><\/td><td>([\d,]+)<\/td>/g;
  for (const m of s.matchAll(row)) {
    songs.push({
      id: m[2],
      title: stripInvisible(decodeEntities(m[3].replace(/<[^>]+>/g, ""))).trim().normalize("NFC"),
      streams: parseNum(m[4]),
      kworbStar: Boolean(m[1]),
    });
  }
  if (!songs.length) return null;
  return { date: `${stamp[1]}-${stamp[2]}-${stamp[3]}`, songs };
}

// The board's one-recording rule, for the scripts: recordingKey500 and
// SAME_RECORDING_TOLERANCE_500 in app/data/african500m.ts, which the board
// counts by and the app's TypeScript keeps out of reach of a plain node script.
// tests/african500mOneRecording.test.ts holds the two to the same keys on every
// title the board's data carries. Two rows are one recording when their keys
// match and their counts sit within 1% of the higher.
export const recordingKey500m = (title) =>
  String(title)
    .replace(/\s*\[[^\]]*\bOfficial\b[^\]]*\]/g, "")
    .replace(/\s{2,}/g, " ")
    .trim()
    .replace(/[([]\s*(?:feat\.?|ft\.?|featuring)\s[^)\]]*[)\]]/gi, " ")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
export const SAME_RECORDING_500M = 0.01;

// The rows that count, one per recording, the board's way (oneRecording500):
// highest first, and a lower row is folded away when it shares a key with a
// kept row and sits within 1% of it.
export function oneRecording500m(songs) {
  const kept = [];
  for (const s of [...(songs ?? [])].sort((x, y) => y.streams - x.streams)) {
    const key = recordingKey500m(s.title);
    if (!kept.some((k) => recordingKey500m(k.title) === key && k.streams - s.streams <= k.streams * SAME_RECORDING_500M)) kept.push(s);
  }
  return kept;
}

// The sanity gate for one artist's 500M-board reading, against what the last
// run kept. Spotify play counts only climb, so a song that is lower than it was,
// or that has left the page while it sat past the board's floor, is a mis-read
// or a reshaped page — not news — and the previous reading stands. So does a page
// dated before the one already kept. A climb of more than `maxRise` (as a
// fraction) since the last reading is refused the same way: kworb's documented
// failure is a sudden mis-read, and no song gains half its total between two
// runs. Readings are { updated: "2026-10-06", songs: [{ id, title, streams }] }.
// Returns { ok: true } or { ok: false, reason }.
//
// One exception to "left the page": a lower copy of a recording the board
// counts once. Spotify can carry one recording under two track ids, and kworb
// lists both; the board counts the higher row and folds the other in as its
// copy (oneRecording500 in app/data/african500m.ts). When kworb drops that
// lower copy while the counted row stays, the board's count does not move, so
// the gate does not hold the page back. By 12 Dec 2026 Amaarae's page had
// dropped "SAD GIRLZ LUV MONEY - Remix" (4iGXJxCrsmyfHZlvvp4aUK, frozen at
// 633,238,425) and kept "SAD GIRLZ LUV MONEY Remix (feat. Kali Uchis and
// Moliy)" (0ABKtkw5dRWJwHH5Q3dbws, still climbing): the 500M step failed
// every run from 12 Dec 09:38 UTC. The counted row itself gets every check
// below when the loop reaches it.
/**
 * A career streams reading's kworb totals by page date: the last `keep` dates
 * the run has seen, so a ChartMasters reading through a day can be paired with
 * kworb's total on its page stamped the next day (app/data/careerStreamsAnchors.ts).
 */
export function totalsByDay(previous, date, total, keep = 14) {
  const all = { ...(previous ?? {}), [date]: total };
  return Object.fromEntries(Object.keys(all).sort().slice(-keep).map((d) => [d, all[d]]));
}

/** The day after an ISO date. */
export const dayAfter = (iso) => new Date(Date.parse(`${iso}T00:00:00Z`) + 86_400_000).toISOString().slice(0, 10);

/**
 * kworb's total on the day after a ChartMasters reading's last day
 * (app/data/careerStreamsAnchors.json), pinned to the artist's row once a run
 * has read that page, so the pairing outlasts the dates totalsByDay keeps.
 * None where the row types kworb's total itself, or for a newer reading's day.
 */
export function pairedTotal(anchor, totals, previous) {
  if (anchor === undefined || anchor.kworb !== undefined) return undefined;
  const day = dayAfter(anchor.through);
  if (totals?.[day] !== undefined) return { day, total: totals[day] };
  return previous?.day === day ? previous : undefined;
}

export function gate500mReading(prev, next, { maxRise = 0.5, maxStreams = 2e10 } = {}) {
  if (!next || !/^\d{4}-\d{2}-\d{2}$/.test(String(next.updated))) return { ok: false, reason: "no dated reading" };
  for (const s of next.songs ?? []) {
    if (!Number.isFinite(s.streams) || s.streams <= 0 || s.streams > maxStreams) {
      return { ok: false, reason: `implausible count ${s.streams} for "${s.title}"` };
    }
    // Spotify track ids are 22 characters; anything else is a mis-read row.
    if (!/^[A-Za-z0-9]{22}$/.test(String(s.id))) return { ok: false, reason: `malformed track id "${s.id}" for "${s.title}"` };
  }
  if (!prev) return { ok: true };
  if (next.updated < prev.updated) return { ok: false, reason: `page dated ${next.updated}, older than the kept ${prev.updated}` };
  // By id, then by title: kworb sometimes swaps the track id a song is listed
  // under for another copy of the same recording, and that is not a vanished song.
  const now = new Map((next.songs ?? []).map((s) => [s.id, s]));
  const byTitle = new Map((next.songs ?? []).map((s) => [s.title, s]));
  for (const p of prev.songs ?? []) {
    const n = now.get(p.id) ?? byTitle.get(p.title);
    if (!n) {
      const countedRow = (prev.songs ?? []).find(
        (q) =>
          q !== p &&
          q.streams >= p.streams &&
          q.streams - p.streams <= q.streams * SAME_RECORDING_500M &&
          recordingKey500m(q.title) === recordingKey500m(p.title) &&
          (now.has(q.id) || byTitle.has(q.title)),
      );
      if (countedRow) continue;
      return { ok: false, reason: `"${p.title}" (${p.streams.toLocaleString("en-US")}) is no longer on the page` };
    }
    if (n.streams < p.streams) {
      return { ok: false, reason: `"${p.title}" fell from ${p.streams.toLocaleString("en-US")} to ${n.streams.toLocaleString("en-US")}` };
    }
    if (n.streams > p.streams * (1 + maxRise)) {
      return { ok: false, reason: `"${p.title}" jumped from ${p.streams.toLocaleString("en-US")} to ${n.streams.toLocaleString("en-US")}` };
    }
  }
  return { ok: true };
}

// The filing check for one artist's 500M-board reading, after the gate above.
// The roster (app/data/african500m.artists.json) files a song lead or featured
// under its kworb TITLE, and two kworb changes would quietly unfile one:
//  - on a page borrowed from another act (Freshlyground off Shakira's), a kept
//    song whose title the roster does not file. It was picked up by its track
//    id, so kworb has renamed it;
//  - on any page, a song filed under its old title that kworb now lists, under
//    the same track id, by a title the roster does not file.
// Either would publish a credit nobody filed, and the board's tests — which the
// stats bot runs before it commits — would then fail and hold back EVERY figure
// in that commit, Burna Boy's own included. So the previous reading stands and
// the step goes red until the roster files the new title.
// `artist` is the roster entry; readings are as for gate500mReading.
// Returns { ok: true } or { ok: false, reason }.
export function check500mFilings(artist, prev, next) {
  const roles = artist?.roles ?? {};
  const filed = (title) => Object.hasOwn(roles, title);
  if (artist?.page) {
    const loose = (next?.songs ?? []).find((s) => !filed(s.title));
    if (loose) {
      return {
        ok: false,
        reason: `"${loose.title}" on the borrowed page ${artist.page} has no filed role — file its new title in african500m.artists.json`,
      };
    }
  }
  const was = new Map((prev?.songs ?? []).filter((s) => filed(s.title)).map((s) => [s.id, s.title]));
  for (const s of next?.songs ?? []) {
    const old = was.get(s.id);
    if (old !== undefined && old !== s.title && !filed(s.title)) {
      return { ok: false, reason: `"${old}" is now listed as "${s.title}" — file the new title in african500m.artists.json` };
    }
  }
  return { ok: true };
}

// The roster's dated readings (app/data/african500m.artists.json `readings`)
// against one artist's fresh kworb songs. A reading is a play count read off
// Spotify's own track page, which kworb trails by a day or two ("Dai Dai":
// 501,627,594 on Spotify on 8 Oct 2026, 499,449,618 on kworb's page of 6 Oct).
// The board counts each track at the higher of the two — withReadings500 in
// app/data/african500m.ts, which tests/african500m.test.tsx holds this to — so
// this run cannot take a reading back, and once kworb passes it kworb's count
// shows and the reading is ignored. Matched by track id, then by title, as the
// gate matches. The readings live in the hand-kept roster, never in the
// snapshot, so the gate above never sees one as a fall.
// Returns { songs, stands: [{ reading, kworb }], passed: [{ reading, kworb }] },
// `kworb` null when the page does not list the track.
export function apply500mReadings(songs, readings) {
  const out = (songs ?? []).map((s) => ({ ...s }));
  const stands = [];
  const passed = [];
  for (const r of readings ?? []) {
    let at = out.findIndex((s) => s.id === r.id);
    if (at < 0) at = out.findIndex((s) => s.title === r.title);
    if (at < 0) {
      out.push({ id: r.id, title: r.title, streams: r.streams, kworbStar: false });
      stands.push({ reading: r, kworb: null });
    } else if (r.streams > out[at].streams) {
      stands.push({ reading: r, kworb: out[at].streams });
      out[at] = { ...out[at], streams: r.streams };
    } else passed.push({ reading: r, kworb: out[at].streams });
  }
  return { songs: out, stands, passed };
}

// The "Total views:" figure on the same page.
export function extractKworbYouTubeTotal(html) {
  const m = html.match(/Total views:[\s\S]{0,120}?([\d,]{7,})/);
  return m ? parseNum(m[1]) : NaN;
}

// Pull the follower total from Spotify's official artist API response.
// GET https://api.spotify.com/v1/artists/{id} → { followers: { total: N }, ... }.
export function extractSpotifyFollowers(json) {
  const n = json?.followers?.total;
  return typeof n === "number" ? n : NaN;
}

// The safety gate for values published live with no human review. Returns true
// only if a live value is plausible: a real number, inside an absolute range,
// and within `maxJump` of the baseline. The jump guard is the key protection —
// kworb's documented failure mode is a sudden mis-read (e.g. reading a rank as a
// listener count), which shows up as a huge % swing and gets rejected here so it
// never reaches the site. A rejected value is skipped, not published.
export function withinSanity(baseline, live, { maxJump = 0.15, maxDelta, min = 0, max = Infinity } = {}) {
  if (live == null || Number.isNaN(live) || live < min || live > max) return false;
  // maxDelta is an ABSOLUTE bound, for quantities where a percentage is
  // meaningless — a chart rank being the case here. The rank metric configured
  // `maxJump: 10` meaning "ten places", but maxJump is a FRACTION of the
  // baseline: |live - 46| / 46 > 10 needs live > 506, while `max: 500` already
  // rejects anything above 500. No reachable value could fail that guard, so
  // the rank was published unguarded by the loosest extractor in the file.
  if (maxDelta != null) return Math.abs(live - baseline) <= maxDelta;
  if (baseline && Math.abs(live - baseline) / baseline > maxJump) return false;
  return true;
}

// Pull a YouTube video's view count out of the watch page's embedded JSON.
// YouTube renders the visible count client-side, but the raw number is in the
// ytInitialData blob as `"viewCount":"533033080"` — read that, not the UI text.
export function extractYouTubeViews(html) {
  // Preferred: the raw integer in the player/initial data.
  const raw = html.match(/"viewCount":"(\d+)"/);
  if (raw) return parseInt(raw[1], 10);
  // Fallback (what CI/datacenter IPs often get): the "533,033,080 views"
  // simpleText form — strip the commas.
  const simple = html.match(/"simpleText":"([\d,]+) views?"/);
  if (simple) return parseInt(simple[1].replace(/,/g, ""), 10);
  return NaN;
}

// Append a dated point to a trend series array, so the site's history deepens
// on its own instead of staying a handful of hand-added points. Idempotent: if
// `date` is already present in that series it's a no-op, so re-running the same
// day never duplicates. Returns { text, applied }.
export function appendTrendPoint(text, anchor, date, value) {
  const start = text.indexOf(anchor);
  if (start === -1) return { text, applied: false, reason: "anchor not found" };
  const close = text.indexOf("\n];", start);
  if (close === -1) return { text, applied: false, reason: "series end not found" };
  const body = text.slice(start, close);
  if (body.includes(`"${date}"`)) return { text, applied: false, reason: "date already present" };
  const line = `  { date: "${date}", value: ${value} },`;
  return { text: text.slice(0, close) + "\n" + line + text.slice(close), applied: true };
}

// Compare a live value to a metric's baseline and classify the result.
//   kind "drift" → flags when |change| ≥ threshold (default 5%)
//   kind "peak"  → flags only when a new all-time high is set
export function evaluateMetric(metric, liveValue) {
  if (liveValue == null || Number.isNaN(liveValue)) {
    return { ...metric, live: null, status: "unavailable" };
  }
  if (metric.baseline == null) {
    return { ...metric, live: liveValue, status: "unbaselined" };
  }
  if (metric.kind === "peak") {
    return {
      ...metric,
      live: liveValue,
      status: liveValue > metric.baseline ? "new-peak" : "ok",
    };
  }
  if (metric.kind === "rank") {
    // A chart rank: lower number is better. Flag a move of ≥ threshold places.
    const delta = Math.abs(liveValue - metric.baseline);
    return {
      ...metric,
      live: liveValue,
      delta,
      status: delta >= (metric.threshold ?? 5) ? "rank-change" : "ok",
    };
  }
  const drift = relativeDrift(metric.baseline, liveValue);
  return {
    ...metric,
    live: liveValue,
    drift,
    status: drift >= (metric.threshold ?? 0.05) ? "drift" : "ok",
  };
}

// True when a result is worth alerting a human about.
export function isActionable(status) {
  return status === "drift" || status === "new-peak" || status === "rank-change";
}

// Watch the RAW source value behind an offset metric.
//
// An offset compensates for a source undercounting by a fixed, measured amount
// (kworb's artist total misses some featured credits). That only holds while
// the set of things the source counts stays the same. When it changes, the
// offset is silently wrong in whichever direction the catalogue moved — and
// nothing downstream can tell, because every later check runs in corrected
// space where the arithmetic still looks consistent.
//
// It has already happened once: on 24 Aug 2026 kworb's raw sum fell about 17
// million (a title leaving its tracked list, not plays being un-played), the
// fixed offset carried the fall straight through, and the site published a
// career total that had gone DOWN, 10.80B to 10.78B.
//
// The tell is a discontinuity. A cumulative sum cannot fall at all unless the
// counted set changed, so any decrease is reportable on its own. A rise is
// normal, so only an implausibly large one counts — the runs are hourly and a
// normal hour adds a few hundred thousand.
//
// Returns null when there is nothing to say.
export function offsetDrift(metric, live) {
  if (metric.offset == null || live == null || Number.isNaN(live)) return null;
  const raw = live - metric.offset;
  const prev = metric.lastRawValue;
  if (prev == null) return { raw, delta: null, kind: "first-reading" };
  const delta = raw - prev;
  if (delta < 0) {
    return {
      raw, delta, kind: "shrank",
      why: `the source's raw sum FELL by ${Math.abs(delta).toLocaleString("en-US")}. A cumulative total cannot fall, so the counted set changed and the offset now UNDER-counts by that much. Re-measure it: add the drop to the offset and raise the baseline to match.`,
    };
  }
  const limit = metric.rawJumpAlert;
  if (limit != null && delta > limit) {
    return {
      raw, delta, kind: "jumped",
      why: `the source's raw sum ROSE by ${delta.toLocaleString("en-US")} in one run, far above normal growth. Titles it had dropped have probably come back, which means the offset now OVER-counts by roughly that much and the published total is running high. Re-measure it.`,
    };
  }
  return { raw, delta, kind: "ok" };
}

// Format a raw number the way a given site field displays it, so an auto-drafted
// edit matches the surrounding style exactly.
//   "M2"  → "56.52M"      (millions, 2dp — leaderboard values)
//   "M0"  → "747M"        (millions, whole)
//   "raw" → "56,517,687"  (grouped integer — prose / baselines)
//   "int" → "44"          (plain integer — ranks)
export function formatStat(n, format) {
  if (n == null || Number.isNaN(n)) return null;
  switch (format) {
    case "M2":
      return `${(n / 1e6).toFixed(2)}M`;
    case "M1":
      return `${(n / 1e6).toFixed(1)}M`;
    case "M0":
      return `${Math.round(n / 1e6)}M`;
    // Auto-scales so a 598M song and a 986K deep cut both read naturally, and
    // sub-10M keeps a decimal instead of rounding 3.7M up to "4M".
    case "compact":
      if (n >= 1e9) return `${(n / 1e9).toFixed(2)}B`;
      if (n >= 1e7) return `${Math.round(n / 1e6)}M`;
      if (n >= 1e6) return `${(n / 1e6).toFixed(1)}M`;
      if (n >= 1e3) return `${Math.round(n / 1e3)}K`;
      return String(Math.round(n));
    case "B3":
      return `${(n / 1e9).toFixed(3)}B`;
    case "raw":
      return Math.round(n).toLocaleString("en-US");
    case "int":
      return String(Math.round(n));
    default:
      return null;
  }
}

// A site target's new text for one published reading. A target is the value
// unless its `field` says otherwise; `field: "publishedOn"` writes the day the
// figure was read and published, YYYY-MM-DD, beside it, so a page can date the
// figure from a constant the same run writes (design review 8 Oct 2026, fix 23:
// SPOTIFY_STREAMS_PUBLISHED_ON, SPOTIFY_RANK_READ_ON). Both writers call this —
// apply-stat-updates.mjs with its run's UTC day, chartmasters-anchor.mjs with
// the ChartMasters read day — so a target can never be written as "null".
export function targetText(target, value, day) {
  if (target.field === "publishedOn") return /^\d{4}-\d{2}-\d{2}$/.test(day ?? "") ? day : null;
  return formatStat(value, target.format);
}

// Replace the first occurrence of `pattern` that appears AFTER `anchor` in
// `text`, leaving everything else untouched. Returns { text, applied }.
// `applied` is false when the anchor or the pattern isn't found — the caller
// then skips this target (and its baseline bump) rather than risk a bad edit.
// This is what keeps the bot from ever guessing: a structural change to the file
// simply produces a no-op the human sees flagged in the PR, never a wrong edit.
export function applyAnchoredReplace(text, anchor, pattern, replacement) {
  const anchorIdx = text.indexOf(anchor);
  if (anchorIdx === -1) return { text, applied: false, reason: "anchor not found" };
  const from = anchorIdx + anchor.length;
  const re = new RegExp(pattern);
  const rest = text.slice(from);
  const m = rest.match(re);
  if (!m) return { text, applied: false, reason: "pattern not found after anchor" };
  const at = from + m.index;
  const already = m[0] === replacement;
  const next = text.slice(0, at) + replacement + text.slice(at + m[0].length);
  return { text: next, applied: !already, changedFrom: m[0], reason: already ? "already current" : undefined };
}

// ---------------------------------------------------------------------------
// STALENESS ALARM
//
// A dead extractor is loud — it returns NaN and gets reported "unavailable".
// The dangerous failure is quieter: the fetch keeps working and keeps yielding
// a plausible number, but the number stops moving because the source changed
// shape. An unchanged figure reports "ok", so that looks identical to a stable
// stat and can hide for weeks (it already did once here, when double-escaped
// patterns meant edits silently never applied).
//
// So each metric records `lastChanged` — the last time its value actually
// moved — and anything that should be moving but hasn't gets flagged.
//
// Metrics that are legitimately static are exempt: a `peak` only moves on a new
// all-time high and a `rank` can sit still for weeks. Both would cry wolf.
// Set `stalenessDays: null` on any other metric that is expected to sit still.
export const DEFAULT_STALENESS_DAYS = 3;

/** Metrics whose kind means "no change" is normal rather than suspicious. */
const STATIC_BY_NATURE = new Set(["peak", "rank"]);

export function staleMetrics(metrics, now = new Date()) {
  const out = [];
  for (const m of metrics) {
    if (!m.live) continue; // monitor-only metrics write nothing to check
    if (m.stalenessDays === null) continue; // explicitly opted out
    if (m.stalenessDays === undefined && STATIC_BY_NATURE.has(m.kind)) continue;
    const limit = m.stalenessDays ?? DEFAULT_STALENESS_DAYS;
    // Judge the SOURCE, not the rounded display. `lastChanged` moves only when
    // the published figure is rewritten, which for a slow-moving catalogue
    // metric can be many days apart while the feed is entirely healthy —
    // that combination fired this alarm on 17 good metrics at once.
    // `lastSeenAt` is stamped whenever the raw value differs from last run, so
    // it goes quiet only when the source has genuinely frozen.
    const marker = m.lastSeenAt ?? m.lastChanged;
    if (!marker) continue; // never recorded yet — nothing to judge against
    const days = (now.getTime() - new Date(marker).getTime()) / 86_400_000;
    if (days >= limit) out.push({ id: m.id, label: m.label, days: Math.floor(days), limit });
  }
  return out;
}

// ---------------------------------------------------------------------------
// LIVE PLATFORM CHARTS
//
// Parses kworb's artist page into per-song, per-platform, per-country live
// positions. This is PLATFORM data (Spotify/Apple/iTunes/Deezer/Shazam/YouTube
// daily country charts) — deliberately kept apart from data/charts.ts, which
// holds official national-chart peaks and feeds the site's headline totals.
// Mixing the two would inflate those totals with a different kind of number.
//
// Page shape, per song cell:
//   <div class="wrap"><b>Song</b></div>
//   <div class="spo">Spotify (10x #1):<br>
//     <div class="… spo"><a href="…/at_daily.html">#1 Austria</a>
//       <span class="change24">(=)</span></div> …
// The country code lives in the href, which is far more reliable than the
// display name (kworb writes "Turks and Caicos", "Côte d'Ivoire" etc.).
/** Spotify's WEEKLY Top Albums charts, published as their own platform: a
 *  different chart from the daily songs chart the "Spotify" rows come from,
 *  and a weekly one — app/lib/liveChartMeta.ts gives it that cadence. */
export const SPOTIFY_ALBUMS = "Spotify Albums";
const PLATFORM_CLASSES = {
  spo: "Spotify",
  app: "Apple Music",
  itu: "iTunes",
  dee: "Deezer",
  sha: "Shazam",
  you: "YouTube",
};

/** Turn kworb's "(=)", "(+12)", "(-3)", "(NE)" movement marker into a number|null. */
export function parseMovement(raw) {
  if (!raw) return null;
  const t = raw.replace(/[()]/g, "").trim();
  if (t === "=" ) return 0;
  if (t === "NE" || t === "RE") return null; // new / re-entry: no prior position
  const n = Number.parseInt(t, 10);
  return Number.isFinite(n) ? n : null;
}

export function extractLiveCharts(html) {
  const songs = [];
  for (const cell of html.match(/<td[^>]*>[\s\S]*?<\/td>/g) || []) {
    const title = cell.match(/<div class="wrap"><b>([\s\S]*?)<\/b>/)?.[1];
    if (!title) continue;
    const platforms = [];
    // Each platform header opens a run that lasts until the next header.
    const heads = [...cell.matchAll(/<div class="(spo|app|itu|dee|sha|you)">([^<(]+?)(?:\s*\(([^)]*)\))?:<br>/g)];
    for (let i = 0; i < heads.length; i++) {
      const h = heads[i];
      const body = cell.slice(h.index, i + 1 < heads.length ? heads[i + 1].index : cell.length);
      const entries = [];
      // Country pages use two-letter codes ("de_daily.html", "ww.html"), but
      // Spotify's global chart lives at "global_daily.html" — without the
      // alternation the site silently dropped Spotify worldwide placements
      // while showing Shazam's and Deezer's ("ww" happens to be two letters).
      // Album cells carry a SECOND kind of Spotify link: the weekly Top Albums
      // chart, "https://charts.spotify.com/charts/view/album-ng-weekly/latest",
      // with no ".html" and no country page of its own. The song-only pattern
      // silently dropped every one of them on all sixteen boards — Seyi Vibez's
      // page read "Spotify 15" while Spotify's own Weekly Top Albums Nigeria
      // listed seven of his albums (found 17 Sep 2026). They are a different
      // chart (weekly, albums), so they publish as their own platform.
      const albumEntries = [];
      for (const m of body.matchAll(
        /<a href="(?:[^"]*?\/([a-z]{2}|global)(?:_daily)?\.html|https:\/\/charts\.spotify\.com\/charts\/view\/album-([a-z]{2}|global)-weekly\/latest)">#(\d+) ([^<]+)<\/a>\s*(?:<span[^>]*>([^<]*)<\/span>)?/g
      )) {
        const code = m[1] ?? m[2];
        // "(NE)" and "(RE)" both mean "no previous position", so both give a
        // null movement — but they are different facts, and rendering a
        // re-entry as NEW says the record has never charted there when it has.
        // Keep which one it was. A marker missing entirely stays absent rather
        // than being read as either.
        const entry = {
          country: code === "global" ? "WW" : code.toUpperCase(),
          name: m[4].trim(),
          position: Number.parseInt(m[3], 10),
        };
        if (m[5] !== undefined) {
          entry.movement = parseMovement(m[5]);
          const flag = m[5].replace(/[()]/g, "").trim();
          if (flag === "NE") entry.status = "new";
          else if (flag === "RE") entry.status = "re";
        }
        (m[2] !== undefined ? albumEntries : entries).push(entry);
      }
      const byPosition = (a, b) => a.position - b.position || a.name.localeCompare(b.name);
      if (entries.length) {
        platforms.push({
          platform: PLATFORM_CLASSES[h[1]],
          numberOnes: entries.filter((e) => e.position === 1).length,
          entries: entries.sort(byPosition),
        });
      }
      if (albumEntries.length) {
        platforms.push({
          platform: SPOTIFY_ALBUMS,
          numberOnes: albumEntries.filter((e) => e.position === 1).length,
          entries: albumEntries.sort(byPosition),
        });
      }
    }
    if (platforms.length) {
      songs.push({
        // NFC: kworb serves some titles decomposed ("Oriade" + a combining
        // acute), and Satori draws the accent detached on the OG card.
        title: stripInvisible(title.replace(/&amp;/g, "&")).trim().normalize("NFC"),
        platforms: platforms.sort((a, b) => b.entries.length - a.entries.length),
      });
    }
  }
  // kworb lists duplicate rows by default (it ships a "No dupes" toggle), so the
  // same release can appear more than once. Merge by title and keep the best
  // position per country, or a song's totals get double-counted.
  const merged = new Map();
  for (const song of songs) {
    const prev = merged.get(song.title);
    if (!prev) { merged.set(song.title, song); continue; }
    for (const p of song.platforms) {
      const target = prev.platforms.find((x) => x.platform === p.platform);
      if (!target) { prev.platforms.push(p); continue; }
      for (const e of p.entries) {
        const seen = target.entries.find((x) => x.country === e.country);
        if (!seen) target.entries.push(e);
        else if (e.position < seen.position) Object.assign(seen, e);
      }
      target.entries.sort((a, b) => a.position - b.position || a.name.localeCompare(b.name));
      target.numberOnes = target.entries.filter((e) => e.position === 1).length;
    }
  }

  // Albums arrive titled "Album: X" — split them out so the page can show
  // songs and albums separately rather than mixing formats in one list.
  const out = [...merged.values()].map((s) => {
    const isAlbum = /^Album:\s*/i.test(s.title);
    return { ...s, title: s.title.replace(/^Album:\s*/i, ""), kind: isAlbum ? "album" : "song" };
  });

  // Most-charted first — that is the headline the page leads with.
  const reach = (s) => s.platforms.reduce((n, p) => n + p.entries.length, 0);
  return out.sort((a, b) => reach(b) - reach(a));
}

// ---------------------------------------------------------------------------
// COUNTRY-CHART BACKFILL
//
// kworb's artist page attaches a placement to an artist by matching the chart
// row's credit string. Deezer and YouTube both publish only the LEAD credit —
// "Shakira - Dai Dai", no featured artists — so a record Burna Boy is featured
// on never gets attached to him on that page. The damage was severe: 2 Deezer
// placements listed where there are 58, and 6 YouTube where there are ~127.
//
// Fix: read those country charts directly and merge what belongs to him.
// Matching uses an explicit credit list rather than title alone, because a bare
// title match ("Location", "Real Life") would sweep in unrelated songs that
// happen to share a name.
const CREDIT_ALIASES = [
  { artist: "Shakira", title: "Dai Dai", release: "Dai Dai" },
];

/** Burna Boy's own matcher, kept as the default so existing callers behave
 *  exactly as before. Other artists pass their own via `who`. */
const DEFAULT_WHO = { credit: /burna\s*boy/i, aliases: CREDIT_ALIASES };

/**
 * The charts we sweep directly. Both page types put position in column 0,
 * movement in column 1 and the credit in column 2, so one row parser serves
 * both; only the index, the URL shape and the title line differ.
 */
export const CHART_SWEEPS = [
  {
    platform: "Deezer",
    index: "https://kworb.net/charts/",
    url: (cc) => `https://kworb.net/charts/deezer/${cc}.html`,
    codesFrom: (html) => [
      ...new Set([...html.matchAll(/\/charts\/deezer\/([a-z]{2})\.html/g)].map((m) => m[1])),
    ],
    title: /<title>\s*Deezer Top Songs - ([^<]*?)\s*<\/title>/,
  },
  {
    platform: "YouTube",
    index: "https://kworb.net/youtube/insights/",
    url: (cc) => `https://kworb.net/youtube/insights/${cc}.html`,
    // This index links relatively ("ng.html"), not by full path.
    codesFrom: (html) => [
      ...new Set([...html.matchAll(/href="([a-z]{2})\.html"/g)].map((m) => m[1])),
    ],
    title: /<title>\s*YouTube Weekly Chart - ([^<]*?)\s*<\/title>/,
    // A weekly chart behind 134 pages. Re-reading it every hour would be ~3,200
    // needless requests a day against a free service, so sweep it every 6h and
    // carry the data between runs.
    everyHours: 6,
  },
];

/**
 * Pull one artist's rows out of one country chart.
 * Returns [{ platform, release, country, name, position, movement, status? }].
 */
export function extractCountryChart(html, code, spec, who = DEFAULT_WHO) {
  const name = html.match(spec.title)?.[1]?.trim();
  if (!name) return []; // not the page we expected — don't guess at its shape
  const country = code.toUpperCase();
  const out = [];
  // Rows carry classes on these pages ("<tr class='newpeak'>"), so match the
  // tag with attributes. Splitting on a literal "<tr>" silently returns only
  // the header row, which is exactly how the YouTube sweep first read as zero.
  for (const row of html.match(/<tr[^>]*>[\s\S]*?<\/tr>/g) || []) {
    const cells = [...row.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map((m) =>
      m[1].replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").trim()
    );
    if (cells.length < 3) continue;
    const [pos, move, credit] = cells;
    const position = Number.parseInt(pos, 10);
    if (!Number.isFinite(position)) continue;

    const split = credit.indexOf(" - ");
    const artist = split < 0 ? "" : credit.slice(0, split).trim();
    const title = (split < 0 ? credit : credit.slice(split + 3)).trim();

    let release = null;
    if (who.credit.test(artist)) release = title;
    else {
      // titleKey, not a raw lowercase compare. The country charts bill a
      // featured record to its lead AND print the feature in the title —
      // "Don Toliver - Secondhand (feat. Rema)" — while an alias names the
      // record as the artist page does, "Secondhand". An exact match therefore
      // never fired, and every featured placement on a SWEPT platform (Deezer,
      // YouTube) was silently dropped for every artist on the board: Rema's
      // Secondhand was sitting at Deezer #2 in Slovenia and #46 in Senegal
      // while his page showed no Deezer for it at all.
      //
      // titleKey is the same normaliser mergeChartPlacements already uses for
      // exactly this mismatch, and it folds away only casing, punctuation and
      // featured credits — a remix or instrumental still charts separately.
      const alias = (who.aliases ?? []).find(
        (a) =>
          a.artist.toLowerCase() === artist.toLowerCase() &&
          titleKey(a.title) === titleKey(title)
      );
      if (alias) release = alias.release;
    }
    if (!release) continue;

    const flag = move.replace(/[()]/g, "").trim().toUpperCase();
    const hit = { platform: spec.platform, release, country, name, position, movement: parseMovement(move) };
    if (flag === "NEW" || flag === "NE") hit.status = "new";
    else if (flag === "RE") hit.status = "re";
    out.push(hit);
  }
  return out;
}

/**
 * A title without the invisible characters kworb sometimes serves inside it.
 * Its artist pages printed "Getting Paid (feat. Asake, Wizkid, Skillibeng)"
 * with U+200B zero-width spaces before "(", inside "feat" and before ")", and
 * no pattern that needs "(feat" to be contiguous could see the credit: the
 * same record opened a second row on Wizkid's and Asake's live boards, beside
 * "Happiness (feat. Asake, Gunna)" carrying them too (debug pass, 5 Oct 2026).
 * Zero-width space, non-joiner, joiner, word joiner and the BOM.
 */
export function stripInvisible(title) {
  return String(title).replace(/[\u200B-\u200D\u2060\uFEFF]/g, "");
}

/**
 * Matching key for a release title. The artist page and the country charts
 * name the same record differently — "On the Low" vs "On The Low", "For My
 * Hand" vs "For My Hand (feat. Ed Sheeran)" — and matching on the raw string
 * created a second copy of the song, splitting its placements across two rows.
 *
 * Only casing, punctuation and featured-artist credits are normalised away.
 * Version suffixes stay significant: "Dai Dai (Instrumental)" and "Dai Dai
 * (Clean Bandit Remix)" chart separately and must not fold into "Dai Dai".
 */
export function titleKey(title) {
  return stripInvisible(title)
    .replace(/\s*[([](?:feat|ft|with|w\/)\.?\s[^)\]]*[)\]]/gi, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

/**
 * The name to ask Deezer for when looking up a release's sleeve
 * (build-live-charts.mjs). The featured credit comes off, as it always did,
 * and so does Apple's storefront suffix.
 *
 * Apple names a collection "Eclipse - EP" or "WWP - Single". Kworb's iTunes and
 * Apple Music album charts print that name, so the board's album rows carry
 * it. Deezer files the same record as plain "Eclipse". The strict query,
 * `album:"Eclipse - EP"`, could never match. Only the loose plain-text fallback
 * sometimes did, and that is how the board files of 5 Oct 2026 came to hold
 * five EPs with a sleeve. On the 6 Oct 2026 18:24 UTC run, 13 of the board's 15
 * unresolved releases were " - EP" titles. Oxlade's board shrank to four
 * releases with "Eclipse - EP" unresolved: 3/4 is under the artwork floor, and
 * three runs in a row of the stats job (four a day) failed without publishing.
 *
 * Only the search changes. The row keeps its title, so the cover carry-forward
 * (keyed by kind and title) and every chart match stay as they were. The
 * suffix is matched only as " - EP" or " - Single" at the very end. A title
 * that merely ends in those letters, or names its own version after a dash
 * ("Ku Lo Sa - A COLORS SHOW", "Ako - Live in London"), is left alone.
 */
export function coverSearchTitle(title) {
  return stripInvisible(title)
    .replace(/\s*[([](?:feat|ft|with|w\/)\.?\s[^)\]]*[)\]]/gi, "")
    .trim()
    .replace(/\s+-\s+(?:EP|Single)$/i, "")
    .trim();
}

/**
 * Fold swept rows into the releases parsed from the artist page, mutating in
 * place. A country can legitimately appear twice (Deezer occasionally carries
 * two IDs for one track — Slovakia had it at both #1 and #54), so the best
 * position wins, matching how the artist-page duplicates are merged above.
 */
export function mergeChartPlacements(releases, rows) {
  const touched = new Set();
  for (const row of rows) {
    let release = releases.find(
      (r) => titleKey(r.title) === titleKey(row.release) && r.kind !== "album"
    );
    if (!release) {
      release = { title: stripInvisible(row.release), kind: "song", platforms: [] };
      releases.push(release);
    }
    let block = release.platforms.find((p) => p.platform === row.platform);
    if (!block) {
      block = { platform: row.platform, numberOnes: 0, entries: [] };
      release.platforms.push(block);
    }
    touched.add(block);
    const entry = {
      country: row.country,
      name: row.name,
      position: row.position,
      movement: row.movement,
    };
    if (row.status) entry.status = row.status;
    const seen = block.entries.find((e) => e.country === row.country);
    if (!seen) block.entries.push(entry);
    else if (entry.position < seen.position) Object.assign(seen, entry);
  }

  for (const block of touched) {
    block.entries.sort((a, b) => a.position - b.position || a.name.localeCompare(b.name));
    block.numberOnes = block.entries.filter((e) => e.position === 1).length;
  }
  for (const r of releases) r.platforms.sort((a, b) => b.entries.length - a.entries.length);
  const reach = (r) => r.platforms.reduce((n, p) => n + p.entries.length, 0);
  return releases.sort((a, b) => reach(b) - reach(a));
}

/**
 * The releases still on at least one chart. The carry-forward and the fresh
 * sweep both strip a platform whose entries are gone, but nothing dropped a
 * release left with none, so "Own It" was published with `"platforms": []` —
 * counted as a charting release (39 for 38), listed as "0 charts" with an
 * expander that opened nothing (5 Oct 2026, core-01; bot commits of 16 Sep,
 * 23 Sep and 4 Oct carried the same shape).
 */
export function withPlacements(releases) {
  return releases.filter((r) => r.platforms.some((p) => p.entries.length > 0));
}

/**
 * Country names the platform feeds still print under a name the country has
 * dropped, and the name the site prints. kworb copies Spotify's and Apple's
 * country lists verbatim, so "Swaziland" (Eswatini since 2018) sat in eight
 * live boards' grids (live debug 15 Oct 2026, cb-7). Keyed on the feed's exact
 * spelling; the ISO code is untouched.
 */
export const COUNTRY_NAME_FIXES = Object.freeze({ Swaziland: "Eswatini" });

/** Every entry's country name through COUNTRY_NAME_FIXES, in place; applied
 *  as the files are written, so fresh, swept and carried rows all pass. */
export function normaliseCountryNames(releases) {
  for (const r of releases)
    for (const p of r.platforms)
      for (const e of p.entries) if (Object.hasOwn(COUNTRY_NAME_FIXES, e.name)) e.name = COUNTRY_NAME_FIXES[e.name];
  return releases;
}

// ── Cover art ──────────────────────────────────────────────────────────────
// d41d8cd98f00b204e9800998ecf8427e is the MD5 of the empty string, and Deezer
// serves it as "no cover": a release whose sleeve Deezer has dropped answers
// 302 TO that hash, and the redirect lands on a grey placeholder. Following
// redirects hides it, so the check asks without following them and takes only
// a 200 carrying a real image's bytes. The same rule as cover-fill.mjs's
// coverUrl. Wizkid's "Superstar" row on /afrobeats/wizkid/live was a grey
// square until 24 Sep 2026: build-live-charts.mjs took `cover_big` on trust,
// and its carry-forward then kept the dead hash on every run.
export const DEEZER_NO_COVER = "d41d8cd98f00b204e9800998ecf8427e";

/** Whether `url` serves real artwork. Two tries, because one 302 can be the
 *  CDN under load rather than a missing sleeve (cover-fill.mjs saw exactly
 *  that). Never throws: artwork is optional, and an unreadable answer means
 *  "no art", which leaves the monogram. */
export async function servesCoverArt(url, { fetchImpl = fetch, headers = {}, retryMs = 1000 } = {}) {
  if (typeof url !== "string" || !url || url.includes(DEEZER_NO_COVER)) return false;
  for (const attempt of [1, 2]) {
    try {
      const res = await fetchImpl(url, { headers, redirect: "manual" });
      if (res.status === 200 && (await res.arrayBuffer()).byteLength >= 5000) return true;
    } catch {
      /* retried below */
    }
    if (attempt === 1 && retryMs) await new Promise((ok) => setTimeout(ok, retryMs));
  }
  return false;
}

// ── Certification watches ──────────────────────────────────────────────────
// A cert watch polls a register's own search endpoint and reports when a row
// for the watched release appears. `html` is the fragment the register
// returns; a hit means "a human should verify the tier at the register and
// add the certification" — the watch never decides the tier itself.
export function certWatchStatus(html, pattern) {
  if (typeof html !== "string" || !html.trim()) return "unavailable";
  if (html.includes("Nessuna certificazione")) return "not-found";
  return html.toLowerCase().includes(pattern.toLowerCase()) ? "found" : "not-found";
}
