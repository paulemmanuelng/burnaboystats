import { careers, type Career } from "../../app/data/careers";

/**
 * A career file with some of its rows swapped, for as long as `read` runs.
 *
 * A rule about shows needs particular ones: three still ahead, two played this
 * year. The files' own come and go with every report that comes in, and a test
 * that leans on them fails on a right update. So those tests bring their rows,
 * and still read the answer off the feed the pages are drawn from.
 */
export function withRows<T>(slug: string, rows: Partial<Career>, read: () => T): T {
  const files: Record<string, Career> = careers;
  const file = files[slug];
  files[slug] = { ...file, ...rows };
  try {
    return read();
  } finally {
    files[slug] = file;
  }
}
