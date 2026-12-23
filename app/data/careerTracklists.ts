import tracklists from "./careerTracklists.json";

/**
 * The cover and the songs of the albums and EPs in data/careers.ts, by artist
 * and by the release's title there. Both are Apple Music's own listing of the
 * standard edition, read on 22 December 2026: a song's guests are named beside
 * its title, never inside it. A release Apple Music doesn't list has no entry,
 * and its row goes out without a cover and without songs.
 */
export type CareerTracklist = {
  /** Its number on Apple Music, which is the address of its page there. */
  apple: number;
  /** Its cover there. */
  cover: string;
  /** Its songs in order, each with the other artists on it. */
  songs: readonly { title: string; with?: string }[];
};

export const careerTracklists: Readonly<Record<string, Readonly<Record<string, CareerTracklist | undefined>> | undefined>> = tracklists;
