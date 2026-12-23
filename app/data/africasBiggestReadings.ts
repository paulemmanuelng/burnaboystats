/**
 * Readings behind three leaderboards of the Africa's Biggest feed
 * (app/lib/boardFeeds/africasBiggest.ts) that /records/africas-biggest shows
 * from older sources. Each is read at a page anyone can open, on the day
 * given, so the feed can name its source and date. This page itself is
 * unchanged by them.
 */

/** A first week on Spotify for an album, as reported. */
export interface FirstWeekRow {
  name: string;
  album: string;
  /** Streams of the album's songs in its first week. */
  streams: number;
}

/**
 * The biggest first weeks on Spotify for an album by an African artist. Only
 * the record and the record it broke are published on a page we could check:
 * HypeTribe's report of M$NEY's first week gives both figures. The order
 * below them is not published by any source we could open, so the feed shows
 * these two and no more.
 * https://hypetribeng.com/asake-mney-biggest-african-album-debut-spotify-history/
 */
export const FIRST_WEEK_READING = {
  source: "HypeTribe",
  readOn: "2026-12-23",
  rows: [
    { name: "Asake", album: "M$NEY", streams: 55.98e6 },
    { name: "Wizkid", album: "Morayo", streams: 52.8e6 },
  ] satisfies FirstWeekRow[],
} as const;

/** One artist's monthly audience, as YouTube Music prints it. */
export interface AudienceRow {
  name: string;
  flag: string;
  /** People, at the precision the page prints ("582M", "9.38M"). */
  audience: number;
}

/**
 * Today's "monthly audience" on each artist's page at YouTube Music
 * (music.youtube.com, the artist card of a search), read for the African
 * artists with the largest audiences we know of, Board artists or not. A
 * running figure, not a peak: it rises and falls with each release.
 */
export const YOUTUBE_AUDIENCE_READING = {
  source: "YouTube Music",
  readOn: "2026-12-23",
  rows: [
    { name: "Burna Boy", flag: "🇳🇬", audience: 582e6 },
    { name: "Rema", flag: "🇳🇬", audience: 188e6 },
    { name: "Tyla", flag: "🇿🇦", audience: 115e6 },
    { name: "CKay", flag: "🇳🇬", audience: 114e6 },
    { name: "MOLIY", flag: "🇬🇭", audience: 112e6 },
    { name: "Saad Lamjarred", flag: "🇲🇦", audience: 86.3e6 },
    { name: "Tems", flag: "🇳🇬", audience: 60.5e6 },
    { name: "Amr Diab", flag: "🇪🇬", audience: 58.2e6 },
    { name: "Ayra Starr", flag: "🇳🇬", audience: 29.7e6 },
    { name: "Mohamed Ramadan", flag: "🇪🇬", audience: 28.1e6 },
    { name: "Amaarae", flag: "🇬🇭", audience: 26.3e6 },
    { name: "Tamer Hosny", flag: "🇪🇬", audience: 23e6 },
    { name: "Davido", flag: "🇳🇬", audience: 20.2e6 },
    { name: "Wizkid", flag: "🇳🇬", audience: 16.6e6 },
    { name: "Soolking", flag: "🇩🇿", audience: 15e6 },
    { name: "Kizz Daniel", flag: "🇳🇬", audience: 14e6 },
    { name: "Omah Lay", flag: "🇳🇬", audience: 12e6 },
    { name: "Asake", flag: "🇳🇬", audience: 11.1e6 },
    { name: "Wegz", flag: "🇪🇬", audience: 10.8e6 },
    { name: "Diamond Platnumz", flag: "🇹🇿", audience: 10.4e6 },
    { name: "Libianca", flag: "🇨🇲", audience: 10.3e6 },
    { name: "Hassan Shakosh", flag: "🇪🇬", audience: 9.38e6 },
    { name: "Fireboy DML", flag: "🇳🇬", audience: 8.3e6 },
    { name: "Seether", flag: "🇿🇦", audience: 6.21e6 },
    { name: "ElGrandeToto", flag: "🇲🇦", audience: 5.82e6 },
    { name: "Black Coffee", flag: "🇿🇦", audience: 4.04e6 },
    { name: "Black Sherif", flag: "🇬🇭", audience: 2.63e6 },
  ] satisfies AudienceRow[],
} as const;

/**
 * Spotify's own chart archive starts on 1 January 2017, and the highest-song
 * leaderboard counts from there. "One Dance" (Drake, with Wizkid and Kyla)
 * is No. 5 on that first chart, its best place in the archive; in 2016,
 * before it, the song had 101 days at No. 1 (kworb's totals of Spotify's
 * global daily chart).
 */
export const SPOTIFY_ARCHIVE_START = "2017-01-01";
export const ONE_DANCE_2016_DAYS_AT_NO1 = 101;
export const SPOTIFY_SONG_PEAKS_READ_ON = "2026-12-23";
