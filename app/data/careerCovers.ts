/**
 * A cover for the albums and EPs in data/careers.ts that have no entry in
 * careerTracklists.ts because Apple Music doesn't list their standard edition,
 * by artist and by the release's title there. Each is the release's own sleeve
 * on a store page under the artist's name, read on 23 December 2026. The
 * Career Records page shows it without a list of songs.
 *
 * A release that no store carries has no entry and keeps its letter. Burna Boy's
 * 2011 mixtapes Burn Identity and Burn Notice, and Mr Eazi's 2013 mixtape About
 * to Blow, are on neither Apple Music nor Deezer.
 */
export const careerCovers: Readonly<Record<string, Readonly<Record<string, string>> | undefined>> = {
  "burna-boy": {
    // Apple Music and Spotify list only its deluxe edition, and the sleeve says so under the title.
    // It is the same picture as this site's own Albums page (data/albums.ts, from Spotify).
    "L.I.F.E: Leaving an Impact for Eternity": "https://i.scdn.co/image/ab67616d0000b273e3497b75e40ffc5bfffce8cf",
  },
  olamide: {
    // With Phyno. It is on Deezer (album 248917322, barcode 632181474402) but not on Apple Music.
    "2 Kings": "https://cdn-images.dzcdn.net/images/cover/310ab91f7a2be9ba8bf81a32eb1346a1/500x500-000000-80-0-0.jpg",
  },
};
