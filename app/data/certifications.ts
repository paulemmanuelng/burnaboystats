// ============================================================
//  GLOBAL CERTIFICATIONS DATA
//  Sources: RIAA, BPI, Music Canada, SNEP, IFPI Sverige, NVPI, ARIA,
//  RMNZ, Promusicae, IFPI (DK/NO/CH/AT), RiSA, TCSN (TurnTable),
//  ZPAV, AFP, BVMI (Germany), FIMI (Italy), BEA (Belgium),
//  Pro-Música Brasil — cross-checked against each body's cited
//  data, re-verified June 2026. Nigeria via TurnTable (TCSN).
//  Each cert: { c: countryCode, level, x?: multiplier }; a US award of
//  10× Platinum or more: { c: "US", level: "Diamond", platinums: 19 }
// ============================================================

export type Tier = "Diamond" | "Platinum" | "Gold" | "Silver";

export interface Country {
  name: string;
  flag: string;
  body: string;
  /** The certifying body's own site — where a reader can check the plaque.
   *  The site names RIAA, BPI, SNEP and the rest on nearly every figure and
   *  linked none of them, a strange gap on a page whose whole claim is that
   *  each number is traced to the body that awarded it. Optional: only bodies
   *  whose page has been opened and confirmed are listed, because a dead link
   *  to a primary source is worse than no link. */
  url?: string;
}

export interface Cert {
  c: string;
  level: Tier;
  x?: number;
  /** A lower tier awarded on top of the main one — AMPROFON's combined
   *  "Platino & Oro" notation (4× Platinum + Gold). One plaque, not two; the
   *  multiplier stays on the main tier. Same field as AfroCert.plus in
   *  app/data/afrobeats.ts, which carries the board's only live case. */
  plus?: Tier;
  /** A US Diamond's Platinum count ("Diamante (19× Platino)"): the same field
   *  as AfroCert.platinums in app/data/afrobeats.ts, which says why. */
  platinums?: number;
  body?: string; // overrides the country's default certifying body (e.g. "RIAA Latin")
  /** Hover-text tail for a board plaque that is not a register row ("label-issued
   *  plaque", "announced on its own X account, 6 Apr 2026") — set from
   *  certProvenance() in app/data/afrobeats.ts, never typed here. */
  provenance?: string;
  /** What the plaque was read from when it is NOT a row in the body's own
   *  register — the field AfroCert in app/data/afrobeats.ts already carries,
   *  and app/lib/dataDownloads.ts plaqueSource() reads. "announcement": the
   *  certifying body's own publication, its register not yet listing the row
   *  (Dai Dai 🇩🇰 Gold was one, read on IFPI Danmark's Hitlisten chart, from 5
   *  Oct 2026 until the register listed it on 15 Oct). Absent = a register
   *  row; a label's plaque is marked by an issuer `body` instead. Until 5 Oct
   *  2026 Burna Boy's certs had no such field, so the CSV called the Danish
   *  Gold a "register" row with a register link that finds nothing (C-05).
   *  "label": a label's plaque whose issuer IS the country's listed body —
   *  Turkey, which has no register, so the label that issued "Dai Dai"'s
   *  Diamond (Sony Music Türkiye) is the body COUNTRIES names (7 Oct 2026). An issuer
   *  `body` equal to the country's own cannot mark the plaque by differing
   *  from it, so this does; it still names its issuer in `body`. */
  source?: "label" | "announcement";
  /** Where the body published it, as the copy names it ("Hitlisten, its
   *  official chart, in week 38 of 2026"). `on` only where the publication
   *  prints a date. */
  announced?: { via: string; on?: string };
}

export interface Release {
  title: string;
  credit?: string;
  year?: number;
  /** Sleeve art, hotlinked from Deezer's CDN — the same source and the same
   *  500x500 rendition the board's 656 covers use, so the compare page does not
   *  serve two different image sizes side by side.
   *
   *  Matched by artist AND title, never title alone, and every match required
   *  Burna Boy to be a credited contributor on the Deezer record. Three releases
   *  are deliberately WITHOUT art because Deezer carries no legitimate copy:
   *  "Be Honest" and "Tshwala Bam (Remix)" return only 8-Bit Arcade chiptune and
   *  karaoke re-recordings, whose titles contain the real artists' names and
   *  therefore sail through a substring check, and "Do I" returns only Phyno's
   *  remix, not a Burna lead. ("B.D'or" was a fourth until 18 Sep 2026, when the
   *  plaque turned out to be Burna Boy's own "B. D'OR" ft. Wizkid, which Deezer
   *  does carry.) Undefined is the
   *  correct answer there — a tribute sleeve would be a visible lie. */
  cover?: string;
  certs: Cert[];
}

export const COUNTRIES: Record<string, Country> = {
  US: { name: "United States", flag: "🇺🇸", body: "RIAA", url: "https://www.riaa.com/gold-platinum/" },
  UK: { name: "United Kingdom", flag: "🇬🇧", body: "BPI", url: "https://certified-awards.bpi.co.uk/" },
  CA: { name: "Canada", flag: "🇨🇦", body: "Music Canada", url: "https://musiccanada.com/gold-platinum/" },
  FR: { name: "France", flag: "🇫🇷", body: "SNEP", url: "https://snepmusique.com/les-certifications/" },
  DE: { name: "Germany", flag: "🇩🇪", body: "BVMI", url: "https://www.musikindustrie.de/" },
  IT: { name: "Italy", flag: "🇮🇹", body: "FIMI", url: "https://www.fimi.it/" },
  // BEA renamed to BRMA and publishes no register; Ultratop keeps the Belgian roster.
  BE: { name: "Belgium", flag: "🇧🇪", body: "Ultratop", url: "https://www.ultratop.be/fr/or-platine" },
  // http:// only — https times out, which is what made earlier sweeps call it dead.
  // Sweden's certifier is IFPI Sverige (Paul, 24 Sep 2026). GLF is named only
  // as the operator of the register the plaques are read in, Grammotex, which
  // is where the link goes — see the provenance caveat below.
  SE: { name: "Sweden", flag: "🇸🇪", body: "IFPI Sverige", url: "http://www.grammotex.se/catalogue.php?lang=en" },
  NL: { name: "Netherlands", flag: "🇳🇱", body: "NVPI", url: "https://www.goudplatina.nl/database" },
  AU: { name: "Australia", flag: "🇦🇺", body: "ARIA", url: "https://www.aria.com.au/accreditations" },
  // RMNZ's own certification register is RadioScope's search (its footer:
  // "Recorded Music New Zealand Limited"); the Aotearoa Music Charts archive
  // linked here until 14 Oct 2026, on the belief that RMNZ had no standalone
  // register, holds the charts, not the awards (sweep of 14 Oct 2026).
  NZ: { name: "New Zealand", flag: "🇳🇿", body: "RMNZ", url: "https://www.radioscope.co.nz/2024/00/00/single-cert-search/" },
  ES: { name: "Spain", flag: "🇪🇸", body: "Promusicae", url: "https://www.elportaldemusica.es/" },
  DK: { name: "Denmark", flag: "🇩🇰", body: "IFPI Denmark", url: "http://ifpi.dk/certificeringer-0" },
  NO: { name: "Norway", flag: "🇳🇴", body: "IFPI Norway", url: "https://ifpi.no/trofeoversikt/" },
  // Swiss certification is REQUEST-BASED, like TCSN: ifpi.ch publishes thresholds only
  // and charges CHF 75 + VAT for a GfK check, so absence never implies uncertified.
  // The awarded roster sits on hitparade.ch, which is behind a Cloudflare bot-wall.
  // "IFPI Switzerland", in the "IFPI <country>" form of every other national
  // group here: plain "IFPI" also names the umbrella body, which /compare/in
  // quotes for Greece on the same page (debug pass 5 Oct 2026, core-08).
  CH: { name: "Switzerland", flag: "🇨🇭", body: "IFPI Switzerland", url: "https://www.ifpi.ch/edelmetallpruefung" },
  AT: { name: "Austria", flag: "🇦🇹", body: "IFPI Austria", url: "https://ifpi.at/auszeichnungen/" },
  HU: { name: "Hungary", flag: "🇭🇺", body: "MAHASZ", url: "https://slagerlistak.hu/arany-es-platinalemezek/adatbazis" },
  // ČNS IFPI publishes no standalone award list: the tier is printed inside the
  // weekly chart row ("Zlatý singl" / "Platinový singl"), so it is visible only
  // while a title is in that week's Top 100. Chart 43 is Slovakia, 30 Czechia.
  SK: { name: "Slovakia", flag: "🇸🇰", body: "ČNS IFPI (Slovakia)", url: "https://ifpicr.cz/hitparada/43" },
  CZ: { name: "Czech Republic", flag: "🇨🇿", body: "ČNS IFPI (Czechia)", url: "https://ifpicr.cz/hitparada/30" },
  PL: { name: "Poland", flag: "🇵🇱", body: "ZPAV", url: "https://www.olis.pl/charts/oficjalna-lista-wyroznien" },
  // The register is the weekly TOP's "Gal." (Galardão) column — OU = Ouro,
  // PL…9PL = Platina — published as one PDF per week under this index. AFP's own
  // site afp.org.pt is dead (Wayback stops in Jan 2016), and audiogest.pt's home
  // page carries no certification data, so this is the link that reaches it.
  // Awards to titles NOT charting that week never appear here; those are
  // announced monthly on facebook.com/audiogest. See docs/sourcing/RESUME.md.
  PT: { name: "Portugal", flag: "🇵🇹", body: "AFP", url: "https://www.audiogest.pt/tabelas-oficiais-de-vendas-?lang=pt" },
  // Greece publishes certifications only as an unlabelled "Award" column (G / P /
  // 2P / 3P / D) inside the weekly international digital singles chart, and the
  // file is overwritten each week — so a title is checkable only while it charts.
  GR: { name: "Greece", flag: "🇬🇷", body: "IFPI Greece", url: "https://ifpi.gr/digital_ien.html" },
  ZA: { name: "South Africa", flag: "🇿🇦", body: "RiSA", url: "https://risa.org.za/" },
  // TCSN's public register (turntablecharts.com/certification) is REQUEST-based
  // and paid — "certification is not automatic" — so it will never mirror every
  // award, and absence from it proves nothing. Silver IS a real TCSN tier (their
  // application form: "Silver, Gold, Platinum or Multi-Platinum") even though
  // the register currently displays no Silver awards for anyone. Do not "clean
  // up" NG entries against the register — see PR #97 and its correction comment.
  // Those quotes are the page as read in Aug–Sep 2026. Between 30 Sep and 27 Oct
  // 2026 TurnTable rebuilt it: the date column now reads "Eligibility Date" (was
  // "Certified Date"), the Display tab is gone, and the Application tab, which
  // takes requests by email, publishes the thresholds instead of the old form —
  // singles 1 unit = 150 streams, Silver 25,000 / Gold 50,000 / Platinum 100,000
  // units; albums (an EP included) 1 unit = 1,500 streams, Silver 12,500 /
  // Gold 25,000 / Platinum 50,000 (certThresholds.ts prices both). Every row
  // still shows "Claim plaque", none "Certified". The 500 rows served have not
  // changed since Feb 2026: they are the first 500 of the 21 Feb 2026 list, which
  // sorts by batch stamp and then id, not tier, so a row added under the current
  // stamp is never shown, at any tier; and no state has held an album row since
  // its two-row launch state of Feb 2023 (Wizkid's "Made in Lagos"). Since 14 Nov
  // 2026 (Paul's ruling) TurnTable's own news articles count as the body's
  // announcement where the register shows no row or a lower tier; the board's ten
  // such plaques, on nine records, carry `source: "announcement"`
  // (docs/sweeps/targeted-sweep-2026-11-14.md).
  NG: { name: "Nigeria", flag: "🇳🇬", body: "TurnTable (TCSN)", url: "https://turntablecharts.com/certification" },
  BR: { name: "Brazil", flag: "🇧🇷", body: "Pro-Música Brasil", url: "https://pro-musicabr.org.br/certificados/" },
  // "Música" with its accent, as the body and the threshold notes spell it
  // (debug pass 5 Oct 2026, core-08: the hero said "Pro Musica" above a note
  // saying "Pro Música").
  CO: { name: "Colombia", flag: "🇨🇴", body: "Pro Música Colombia", url: "https://pro-musica.co/" },
  // Turkey has NO certification register for singles or streaming. Mü-Yap, the
  // IFPI national group, runs only its yearly Mü-Yap Music Awards (mainly
  // albums) and mu-yap.org has no certifications page; tr.wikipedia's
  // certification list has no Turkey singles row. Turkish single plaques are
  // LABEL-ISSUED: Sony Music Türkiye awards its own Diamond, Platinum and Gold
  // from Spotify, TikTok and YouTube data and publishes no register and no
  // threshold table. So the body here is that label — the issuer of "Dai Dai"'s
  // Diamond and the only label to publish a Turkish level — but NOT the issuer
  // of every Turkish plaque: Tyla's "Water" 3× Diamond is Epic Records' (owner's
  // ruling, 7 Oct 2026: label-issued Turkey plaques count, Tyla's included).
  // Each plaque names its own issuer in `body` and is marked `source: "label"`,
  // so no copy calls it a register row and every chip prints its issuer.
  // The link is the label's own site (robots.txt allows all; read 7 Oct 2026):
  // there is no register to link, and it is the closest honest link there is.
  TR: { name: "Turkey", flag: "🇹🇷", body: "Sony Music Türkiye", url: "https://www.sonymusic.com.tr/" },
};

export const albums: Release[] = [
  { title: "African Giant", year: 2019, certs: [
    { c: "FR", level: "Platinum" }, { c: "UK", level: "Gold" }, { c: "SE", level: "Gold" },
    { c: "CA", level: "Gold" }, { c: "NL", level: "Gold" }, { c: "CH", level: "Gold" },
    { c: "DK", level: "Gold" },
  ] },
  // NO "Love, Damini" SONG plaque in Nigeria — refuted 2 Oct 2026. TCSN's first
  // capture (Wayback 20230214120546, two rows) prints id 1 "Love, Damini | Burna
  // Boy | Single | Spaceship | Silver | 2022-11-20": a pre-launch placeholder,
  // gone by 6 Mar 2023, dated before TCSN's 20 Feb 2023 launch, and absent from
  // the uncapped 2,477-row Feb 2026 register and the live page. Paul ruled the
  // row would mean the title track, but it does not stand as an award, so
  // nothing is added. The album's NG 5x Platinum is unaffected (13 Aug ruling).
  // docs/sweeps/sweep-2026-10-02.md; tests/sweep20261002.test.ts holds it off.
  { title: "Love, Damini", year: 2022, certs: [
    { c: "CA", level: "Platinum" }, { c: "UK", level: "Gold" }, { c: "SE", level: "Gold" },
    { c: "FR", level: "Gold" }, { c: "NL", level: "Gold" }, { c: "DK", level: "Platinum" },
    { c: "NZ", level: "Platinum" }, { c: "NG", level: "Platinum", x: 5 },
  ] },
  { title: "I Told Them…", year: 2023, cover: "https://cdn-images.dzcdn.net/images/cover/1120c9c53e59dcbaffb9d7f77908db16/500x500-000000-80-0-0.jpg", certs: [
    { c: "UK", level: "Gold" }, { c: "CA", level: "Gold" }, { c: "NZ", level: "Gold" }, { c: "NG", level: "Platinum" },
  ] },
  { title: "Twice as Tall", year: 2020, certs: [
    { c: "UK", level: "Silver" },
  ] },
];

  // SWEDEN. Ifpi Sverige stopped publishing an awarded-certification register
  // after 2004, which is why these rows sat unsourced for so long. The tiers are
  // now backed by records in Grammotex, the Swedish record industry's own trade
  // database, which carries a "Guld/Platina" line per article giving tier,
  // certificate number and award date. Record pages are PUBLIC at
  //   http://sys2.grammotex.se/netdata/grp006.MBR/artdata?sart=<id>
  // (HTTP only -- https times out, which is what made earlier sweeps call the
  // site dead and conclude, wrongly, that Swedish certs were unverifiable).
  // Only the SEARCH is login-walled, so ids must come from a trade account.
  //
  // READ 27 Aug 2026, all four awarded 2023-08-16:
  //   On the Low      Platinum  cert. no. 10448  (ISRC USAT21812249)
  //   Ye ("Yeh")      Platinum  cert. no. 10450  (ISRC USAT21800327)
  //   African Giant   Guld      cert. no. 10452  (album)
  //   Gbona           Guld      cert. no. 10453  (sart=9225432, read directly)
  // 10449 and 10451 fall inside the same run and are unaccounted for.
  //
  // PROVENANCE CAVEAT, and it matters. Grammotex is badged to Grammofon-
  // leverantorernas Forening (GLF), which is NOT the same legal person as Ifpi
  // Sverige: separate organisationsnummer (GLF 769601-2397, an ekonomisk
  // forening; Ifpi Svenska Gruppen 802005-0186, an ideell forening) and
  // separate legal forms. They share the switchboard 08-735 97 50, which
  // evidences a shared secretariat, NOT shared identity -- an earlier version of
  // this comment inferred exactly that and was wrong. GLF ran the official
  // Swedish charts from 1975 until those duties passed to Ifpi Sverige, and
  // sv.wikipedia records GLF as having ceased in 2021, yet these certificates
  // are dated 2023. So the Guld/Platina field is the industry's own record of a
  // certification, not demonstrably the certifying body's own register entry.
  //
  // The TIERS are nonetheless the best-evidenced Swedish rows this file has
  // ever carried: Ye, African Giant and Gbona already held these exact tiers
  // before Grammotex was read, and On the Low's Platinum is independently
  // asserted elsewhere. Treat the certificate numbers as strong corroboration
  // and not yet as a body reading. Closing it properly means one email to
  // Ifpi Sverige's certification desk.

// Burna Boy's own (lead) singles.
export const singles: Release[] = [
  // Billed "Shakira & Burna Boy" — Deezer's contributor list for every edition
  // reads ["Shakira", "Burna Boy"], Wikipedia's infobox says "Shakira and Burna
  // Boy", and Billboard writes it with an ampersand. The "X" this once carried
  // was a site invention and the only credit here not in the "A & B" / "A ft. B"
  // form the rest of the file uses.
  //
  // The US plaque is the site's ONLY Latin-program award, and the program is not
  // interchangeable with the main one: RIAA Latin (Premios de Oro y Platino)
  // certifies at 30,000 units for Oro, 60,000 for Platino and 120,000 for 2x —
  // against 500,000 and 1,000,000 for the standard awards — and needs a
  // recording that is at least 51% Spanish. So its 19x Platino (the US plaque at
  // the end of this list) is 1,140,000 units (19 x 60,000), NOT 19,000,000,
  // which is why `body` overrides it to "RIAA Latin" and the explorer paints a
  // program marker beside the tier. Never total it against standard-programme
  // plaques as if the tiers meant the same thing.
  //
  // The step before it, 6x, was RIAA's own statement: its verified @riaa_awards
  // Instagram post of 23 Sep 2026, 20:24 UTC (instagram.com/p/DdpKVUjjFVf,
  // "RIAA's 2026 Songs of the Summer"), slide 3, badge "RIAA LATIN PLATINUM 6X",
  // while the database still read "2X PLATINO, July 9, 2026" (award 451299).
  // Paul, 24 Sep 2026: add it. The certHistory row for it stays as history.
  { title: "Dai Dai", credit: "Shakira & Burna Boy", year: 2026, cover: "https://cdn-images.dzcdn.net/images/cover/a7f9bae0243c512059298a68d09f45a1/500x500-000000-80-0-0.jpg", certs: [
    // FR upgraded Platinum -> Diamond, read in SNEP's own register
    // (snepmusique.com/les-certifications/?interprete=Shakira): "Singles | DAI DAI |
    // SHAKIRA & BURNA BOY | SONY MUSIC LATIN / SONY MUSIC ENTERTAINMENT | Diamant",
    // date de constat 27/08/2026, three months from release. One plaque per title
    // per country at its CURRENT tier, so the Diamond replaces the Platinum.
    // (Colombia, which sat at the head of this line, moved to the end of the
    // list with its 7 Oct 2026 upgrade — see there.)
    // (Czechia, which sat between Greece and Italy, moved to the end of the
    // list with its 21 Oct 2026 upgrade — see there.)
    { c: "FR", level: "Diamond" }, { c: "HU", level: "Platinum" }, { c: "SK", level: "Platinum" }, { c: "GR", level: "Platinum" },
    // (Italy, which sat here after Greece, moved to the end of the list with
    // its week-49 2026 upgrade — see there.)
    // (Poland, which sat between Italy and Austria, moved to the end of the
    // list with its 22 Oct 2026 upgrade — see there.)
    // IFPI Austria's own Gold & Platin database, searched by title on 3 Sep 2026:
    // "Shakira & Burna Boy | Dai Dai | Single | PLATIN | Sony | 03.09.2026",
    // one row and the credit matches. Austrian Platinum for a single is 30,000.
    { c: "AT", level: "Platinum" },
    // (Belgium, which sat here between Austria and Sweden, moved to the end of
    // the list with its 24 Nov 2026 upgrade — see there.)
    // Grammotex record for "SHAKIRA & BURNA BOY — DAI DAI" (ISRC USQX92602558, sart
    // 15311162): "Guld/Platina: Platina - cert.nr 11317 - 2026-09-18", read 20 Sep
    // 2026 at sys2.grammotex.se/netdata/grp006.MBR/artdata?sart=15311162 (http only).
    // The record carried no Guld/Platina line on 27 Aug (docs/sourcing/SWEDEN-FINAL.md).
    { c: "SE", level: "Platinum" },
    // Music Canada's database (musiccanada.com/gold-platinum, read 22 Sep 2026):
    // "September 21, 2026 · Double Platinum Single · Shakira, Burna Boy · Dai Dai ·
    // Sony Music Latin / Sony Music Entertainment Canada Inc." — the only row for
    // the title, so it went straight to 2× (160,000 units at the body's levels).
    { c: "CA", level: "Platinum", x: 2 },
    // BVMI's own Gold-/Platin-Datenbank, searched by title on 23 Sep 2026
    // (musikindustrie.de …/datenbank/?action=suche&strTitel=Dai+Dai): "Shakira &
    // Burna Boy | Dai Dai | 2026 | Single | 1x Gold | Sony Music Entertainment
    // Germany GmbH | Epic" — one row, and the credit matches. A German single's
    // Gold is 300,000 units since 30 June 2023.
    { c: "DE", level: "Gold" },
    // UK upgraded Silver -> Gold, read off the BPI register's own award card
    // (Paul's screenshot, 28 Sep 2026, of the card as @BurnaBoyStats posted it):
    // "SHAKIRA & BURNA BOY | DAI DAI | Format Single | ATLANTIC/SONY MUSIC CG |
    // Latest Certification 25.09.2026 | Released 15.05.2026 | Award Gold". The
    // register's robots.txt bars all bots, so UK plaques are read by hand.
    // One plaque per title per country at its CURRENT tier; moved to the end of
    // the list with the upgrade, as the newest award.
    { c: "UK", level: "Gold" },
    // ES upgraded Platinum -> 2x Platinum, read 28 Sep 2026 in Promusicae's own
    // award register (elportaldemusica.es/awards/index, artist "SHAKIRA / BURNA
    // BOY"): "CANCIONES | DAI DAI | 2 × Discos de Platino | Año 2026 | Semana 39",
    // above the 1× Platino of week 30 and the Oro of week 27. Moved to the end
    // of the list with the upgrade, as the newest award.
    { c: "ES", level: "Platinum", x: 2 },
    // DK Gold, read 15 Oct 2026 in IFPI Danmark's own register
    // (http://ifpi.dk/certificeringer-0, page 0 of the default order): "29.09.2026.
    // | Shakira, Burna Boy | Dai Dai | Sony Music | Track | Guld", <time
    // datetime="2026-09-29T12:00:00Z">. The register's artist field names Burna
    // Boy; one Dai Dai row, no higher Danish tier. A register row since that
    // read, so `source: "announcement"` and its `announced` are gone (the 5 Oct
    // comment said to drop both when IFPI Danmark listed it).
    // The Gold was first read on 4 Oct 2026 on Hitlisten, the body's official
    // chart: Track Top-40 "Uge 38 - 2026", "SHAKIRA & BURNA BOY | DAI DAI | SONY
    // MUSIC | GULD" at No. 32 (Uge 37: no badge), while the register ran only to
    // 22.09.2026 — its rows lag the chart, as RIAA's database lagged its own 6X
    // post (see the US plaque). Danish single Gold is 45,000 units (4.5M streams
    // at 100 a unit). Eighteenth country.
    { c: "DK", level: "Gold" },
    // CO upgraded Gold -> Platinum, LABEL-ISSUED (owner's ruling, 7 Oct 2026).
    // Colombia ran no national certifier for years — ASINCOL closed around 2008 —
    // so Colombian "disco de oro" announcements were label-issued, and the Gold
    // this replaces was Sony Music Colombia's (24 Sep 2026 ruling). Pro Música
    // Colombia (the IFPI national group) DOES publish a register, but its roster
    // runs only to Aug 2024 and so cannot speak to a 2026 award either way.
    // The Platinum is read off Sony Music's "FIFA World Cup Official Song 2026"
    // plaque for Dai Dai (Sony Music Latin-Iberia), presented to Shakira at Live
    // Nation Music Land, Madrid, early Oct 2026, photographed with her: its
    // PLATINUM column lists Colombia (owner's screenshots, 6–7 Oct 2026; the
    // photos are not committed). The issuer is named as the plaque names it,
    // Sony Music — the plaque does not say which Sony company made the Colombian
    // award. One plaque per title per country at its CURRENT tier, so the
    // Platinum replaces the Gold; moved to the end of the list with the upgrade.
    // Still unpriced on /compare: Colombia publishes no unit level (the
    // ["CO/single"] pin in tests/compareReconciliation.test.ts is unchanged).
    { c: "CO", level: "Platinum", body: "Sony Music" },
    // TR Diamond, LABEL-ISSUED (owner's ruling, 7 Oct 2026: "label-issued Turkey
    // plaques count"). Turkey has no register (COUNTRIES.TR). Three pieces of
    // evidence, all seen in the owner's screenshots, none committed:
    //   (a) the same Sony Music plaque as Colombia's above — its DIAMOND column
    //       reads "Brazil, France, Turkey";
    //   (b) Shakira's own certifications graphic — Diamond: brasil, france, turkey;
    //   (c) Sony Music Türkiye's own graphic, credited to "Shakira and Sony Music
    //       Türkiye", reported on 7 Oct 2026 as "certified DIAMOND SINGLE for
    //       75,000 units sold in Türkiye".
    // Issuer Sony Music Türkiye, 2026. 75,000 units is the label's own figure,
    // and the one /compare prices a Turkish Diamond at (CERT_THRESHOLDS.TR).
    // Nineteenth country for the song; his first Diamond outside France.
    { c: "TR", level: "Diamond", body: "Sony Music Türkiye", source: "label" },
    // US upgraded 6x -> 19x Platino (RIAA Latin), read 7 Oct 2026 in RIAA's own
    // database (riaa.com/gold-platinum/?tab_active=default-award&se=dai+dai):
    // award 454813, "SHAKIRA & BURNA BOY | DAI DAI | SONY LATIN | SINGLE |
    // October 6, 2026", badge la_19_big.png, alt "badge LA level 19", title "1X
    // Diamante" — the band Latin levels 10-19 sit in (20-29 read "2X Diamante"
    // on other artists' rows), so the badge title is the band, not the level.
    // The row's own timeline (showTimeline(454813), admin-ajax action
    // load_detail_from_recent_timeline) prints the level in words: "Current
    // Certification | October 6, 2026 | 19X PLATINO", first certification "July
    // 9, 2026 | ORO", steps 19X PLATINO / 2X PLATINO / PLATINO / ORO. It lists
    // no 6X step; the 6x was RIAA's own post (see the comment above this row).
    // Stored as a Diamond with its Platino count, like the board's other US
    // awards of 10x and over (Paul, 16 Dec 2026; the note in afrobeats.ts above
    // "A US AWARD OF 10× PLATINUM OR MORE"): the label reads "Diamante (19×
    // Platino)", RIAA's own title and level, and /compare prices it 19 x 60,000,
    // not at one Diamante (600,000). Platinum x19 until then. A US award, from
    // the RIAA's Latin programme — not a Latin American one. One plaque per
    // title per country at its CURRENT tier, so the 19x replaces the 6x; moved
    // to the end of the list with the upgrade, as the newest award.
    { c: "US", level: "Diamond", platinums: 19, body: "RIAA Latin" },
    // CZ upgraded Gold -> Platinum, read 21 Oct 2026 on ČNS IFPI's own CZ -
    // SINGLES DIGITAL - TOP 100 (https://ifpicr.cz/hitparada/30, "42. týden
    // 2026", the current issue): No. 29, "Dai Dai | SHAKIRA & BURNA BOY - SONY
    // MUSIC | Platinový singl | Počet kol: 19 | Nejvýše: 1" (title page
    // /hitparada/30/shakira-burna-boy/dai-dai/180018). Week 41 (weekId 3040,
    // re-read the same day) still prints "Zlatý singl", so the badge is new in
    // week 42. The chart prints no award date or certificate number; 5,000,000
    // subscription streams is the Platinum threshold in ČNS IFPI's rules. One
    // plaque per title per country at its CURRENT tier, so the Platinum
    // replaces the Gold; moved to the end of the list with the upgrade, as the
    // newest award.
    { c: "CZ", level: "Platinum" },
    // PL upgraded Gold -> Platinum, read 22 Oct 2026 in ZPAV's own award
    // register via olis.pl's API (POST /api/search, category 3 = "oficjalna
    // lista wyróżnień", subcategory 7 = "platynowe płyty"): "Shakira, Burna Boy
    // | Dai Dai | Sony Music Entertainment | singiel", date_1 2026-10-21 and
    // date_2..date_7 empty, so 1× (Platynowa Płyta), in the 21.10.2026 batch
    // (posted 22 Oct, 10:05). The public list
    // (olis.pl/charts/oficjalna-lista-wyroznien/platynowe-plyty) prints the
    // same row, "data przyznania 21.10.2026". The Gold, the step below, is the
    // złote płyty row dated 26.08.2026; the diamentowe płyty list carries no
    // Dai Dai row. ZPAV's current rules price a Platinum single at 250,000 zł,
    // which /compare converts at 2 zł a single (certThresholds PL). One plaque
    // per title per country at its CURRENT tier, so the Platinum replaces the
    // Gold; moved to the end of the list with the upgrade, as the newest award.
    { c: "PL", level: "Platinum" },
    // PT upgraded 2x Platinum -> 3x Platinum, read 4 Nov 2026 in AFP/Audiogest's
    // own weekly TOP, "Semana 44 de 2026, 23/10/2026 até 29/10/2026"
    // (file_2026-11-04-11-05-29.pdf from audiogest.pt/tops-semanais-2026, posted
    // 4 Nov and downloaded by hand): "11 10 1 24 3PL Dai Dai Shakira & Burna Boy
    // SONY/WARNER (50/50)" in both the Top 200 Singles and the Top 200 Streams.
    // The 2x was read 29 Sep in the Semana 39 TOP (file_2026-09-29-11-56-20.pdf):
    // "4 4 1 19 2PL Dai Dai Shakira & Burna Boy SONY/WARNER (50/50)", where week
    // 38 read PL. Weeks 40-43 were not read, so the 3x is dated by the week-44
    // read. One plaque per title per country at its CURRENT tier, so the 3x
    // replaces the 2x; moved to the end of the list with the upgrade, as the
    // newest award.
    { c: "PT", level: "Platinum", x: 3 },
    // NZ Gold, read 18 Nov 2026 in RMNZ's own register, RadioScope's single
    // certification search (radioscope.co.nz/2024/00/00/single-cert-search/,
    // TablePress table 2052): "Shakira And Burna Boy | Dai Dai | Gold |
    // 2026-10-22", the register's only Dai Dai row and its only step, so no
    // lower tier stands below it. The 22 Oct batch was posted after the 11 Nov
    // sweep read the register, whose newest row then was dated 8 Oct. Fan posts
    // on X (17 Nov) were the lead; the register row is the source
    // (docs/sweeps/targeted-sweep-2026-11-18.md). RMNZ's single Gold is 15,000
    // units. Twentieth country for the song; New Zealand was already his.
    { c: "NZ", level: "Gold" },
    // BE upgraded Gold -> Platinum, read 9 Dec 2026 on Ultratop's 2026 singles
    // award list (ultratop.be/nl/goud-platina/2026/singles), the roster Ultratop
    // publishes for BRMA: "Shakira x Burna Boy | Dai dai | 10/08/2026: Goud |
    // 24/11/2026: Platina". The page sits behind a Cloudflare bot check that
    // this site's tooling never completes, so, like the Gold (read 19 Sep 2026),
    // it was read from Paul's own browser: his screenshot of the body's page,
    // URL in frame. The list's only Wayback capture since November (9 Nov 2026)
    // predates the award. BRMA's single Platinum is 40,000 units. One plaque per
    // title per country at its CURRENT tier, so the Platinum replaces the Gold;
    // moved to the end of the list with the upgrade, as the newest award.
    { c: "BE", level: "Platinum" },
    // IT upgraded Gold -> Platinum, read 9 Dec 2026 in FIMI's own register, the
    // search behind fimi.it/top-of-the-music/certificazioni/ (POST
    // fimi.it/ajax/filter-certificazioni.php, formato=2, year 2026, "Dai Dai"):
    // "DAI DAI | SHAKIRA & BURNA BOY | COLUMBIA / ATLANTIC | SME | platino 1° |
    // Settimana 49 | Anno 2026 | Singoli Online", above the week-33 "oro" row
    // read 17 Aug 2026. The register prints a week, not a day. FIMI's single
    // Platinum is 200,000 units. One plaque per title per country at its
    // CURRENT tier, so the Platinum replaces the Gold; moved to the end of the
    // list with the upgrade, as the newest award.
    { c: "IT", level: "Platinum" },
    // ZA 2x Platinum, LABEL-ISSUED (owner's ruling, 23 Dec 2026). The same Sony
    // Music "FIFA World Cup Official Song 2026" plaque as Colombia's and
    // Turkey's above: its 2x PLATINUM column lists South Africa (owner's
    // screenshots, 6-7 Oct 2026; the photos are not committed). RiSA's register
    // held no Dai Dai row under his name when the owner last searched it, on 2
    // Oct 2026, and its robots.txt bars this site's reader, so the label's own
    // plaque stands, as it does for "All Eyes on Me" and for Tyla. The issuer is
    // named as the plaque names it, Sony Music. Twenty-first country for the
    // song; South Africa was already his.
    { c: "ZA", level: "Platinum", x: 2, body: "Sony Music" },
  ] },
  { title: "Last Last", year: 2022, certs: [
    { c: "CA", level: "Platinum", x: 4 }, { c: "NZ", level: "Platinum", x: 3 }, { c: "UK", level: "Platinum", x: 2 },
    { c: "NG", level: "Platinum", x: 5 }, { c: "US", level: "Platinum" }, { c: "AU", level: "Platinum" },
    { c: "FR", level: "Diamond" }, { c: "SE", level: "Platinum" }, { c: "CH", level: "Platinum" },
    { c: "AT", level: "Gold" }, { c: "DK", level: "Gold" },
    // ZA Platinum — taken off on 21 Nov 2026, on the owner's word: "remove the
    // south africa last last cert for now...keep it out of the site until i
    // find a source". It came in on 1 Jul 2026 (commit b0f36ae9, "Certifications
    // by year: add 2023") with no register or source named. RiSA's register,
    // read in full on 17 Sep 2026, holds no "Last Last" row under any credit
    // (docs/audits/freshness-2026-09/audit-batch4a-verdicts.json); it stayed
    // then on his veto (batch 4a, PR #283). To restore it once a source turns
    // up: `{ c: "ZA", level: "Platinum" }` back here, the 2023 row in
    // certHistory below, and the feed line (docs/sourcing/RETRACTIONS.md, 14).
    // PT Platinum, awarded in October 2026: AFP/Audiogest's own monthly card of
    // the month's Platinum awards, slide 9 of 13 of its post of 21 Nov 2026 on
    // instagram.com/audiogest (the same card is on its Facebook page), captioned
    // "Preparado para conhecer que hits alcançaram o Galardão de Platina no mês
    // passado?" — so last month, October 2026. The card reads "1ª PLATINA | Last
    // Last | Burna Boy | Warner Music". Read by Paul by hand, from his
    // screenshots of 21 Nov 2026 (refresh-1111/certs-1121/
    // pt-last-last-audiogest-instagram-21nov.webp and
    // pt-last-last-audiogest-facebook-card.webp;
    // docs/sweeps/targeted-sweep-2026-11-21.md). AFP's single Platinum is 25,000
    // units since 1 Jan 2024. A new plaque: the file held no Portuguese row for
    // the song at any tier. Portugal was already his. Moved to the end of the
    // list as the newest award.
    { c: "PT", level: "Platinum" },
  ] },
  // Read body-by-body on 27 Aug 2026 — SNEP, Music Canada, BPI, IFPI Schweiz,
  // RIAA, ARIA, IFPI Danmark and TCSN each in their own register. The tiers
  // already here all held except Nigeria, which the TCSN register gives as GOLD,
  // not Silver. Sweden is new, from GLF/Grammotex: Platinum, certificate no.
  // 10448, awarded 2023-08-16.
  //  FR  SNEP "date de constat" 14/07/2022; SNEP publishes no unit count.
  //  UK  BPI publishes the escalation: Silver 16 Oct 2020, Gold 7 Apr 2023,
  //      Platinum 23 Jan 2026. Its register needs an HX-Request header now.
  //  CH  swisscharts.com mirror; IFPI Schweiz calls it non-exhaustive and
  //      label-issued, and publishes a YEAR only (2023).
  //  NG  TCSN archive. Its "Feb 6, 2025" stamp is shared by 1,274 entries — a
  //      migration batch date, not an award date, so no dated-log row.
  //  NZ  NOT re-read, and it should not be quietly treated as if it were.
  //      Recorded Music NZ does publish certifications, but as a field on a
  //      CHART ROW (aotearoamusiccharts.co.nz embeds
  //      "certification":{"nz":…,"type":…,"multiple":…} per row) rather than as
  //      a standalone register. "On the Low" has no New Zealand chart entry, so
  //      there is no row for the marker to hang on — structurally the same
  //      problem as Sweden. The Platinum here predates this sweep and stands.
  { title: "On the Low", year: 2018, certs: [
    { c: "FR", level: "Diamond" }, { c: "CA", level: "Platinum", x: 2 }, { c: "UK", level: "Platinum" },
    { c: "NZ", level: "Platinum" }, { c: "CH", level: "Platinum" }, { c: "SE", level: "Platinum" },
    { c: "US", level: "Gold" }, { c: "AU", level: "Gold" }, { c: "DK", level: "Gold" },
    { c: "NG", level: "Gold" },
    // PT Gold, awarded 2 Jun 2021 (logged as 2 Jun 2026 until 25 Nov 2026; see
    // the end of this note). First read in AFP/Audiogest's emailed reply to a
    // fan's enquiry, signed by its Operations Specialist and relayed by Paul on
    // 23 Nov 2026 as a 9.8 s screen recording
    // (refresh-1111/certs-1123/paul-video-1000011087.mp4, and its frame
    // paul-video-1000011087-frame.png): "The following certifications have been
    // awarded: - On the Low: Gold (2 June 2026) - For My Hand: Platinum (12 July
    // 2024) - Last Last: Platinum (2 October 2026)". The reply names no artist;
    // the three titles are his, and "Last Last"'s Platinum is the one
    // Audiogest's October card prints as "Last Last | Burna Boy" (above). The
    // body's own written answer, not a register row (Portugal keeps none) and
    // not a published post; counted as Paul ruled on 21 Nov 2026 for
    // Audiogest's emailed answers (docs/sweeps/targeted-sweep-2026-11-23.md).
    // AFP's single Gold is 12,000 units since 1 Jan 2024. A new plaque: the
    // file held no Portuguese row for the song. Portugal was already his.
    // 25 Nov 2026: Audiogest's full list of every certification it has issued
    // for Burna Boy, emailed to the same fan by its Operations Specialist and
    // relayed by Paul as a screen recording
    // (refresh-1111/certs-1125/pt-audiogest-burna-full-list-video.mp4), prints
    // "1 | Gold | ON THE LOW | BURNA BOY | 02/06/2021" in its Issue Date column.
    // The table is the body's own record, and its old-style capitals match its
    // other 2020-2021 rows ("JERUSALEMA", "OWN IT"), so 2021 is the year and the
    // reply's "2026" a slip. Level unchanged
    // (docs/sweeps/targeted-sweep-2026-11-25.md).
    { c: "PT", level: "Gold" },
  ] },
  // NG is GOLD since 23 Sep 2026: TCSN's own register, read in the raw Wayback
  // capture of 21 Feb 2026 (20260221224010id_), holds id 1956 "Ye | Burna Boy |
  // Single | Gold", superseding the Silver (id 970) the site carried. The live
  // page serves only the first 500 rows of that batch; this row is below the
  // cap. docs/sweeps/sweep-2026-09-23.md.
  { title: "Ye", year: 2018, certs: [
    { c: "US", level: "Platinum" }, { c: "UK", level: "Platinum" }, { c: "SE", level: "Platinum" },
    { c: "CA", level: "Platinum" }, { c: "NZ", level: "Platinum" }, { c: "FR", level: "Platinum" },
    { c: "CH", level: "Platinum" }, { c: "NG", level: "Gold" },
  ] },
  { title: "For My Hand", credit: "feat. Ed Sheeran", year: 2022, cover: "https://cdn-images.dzcdn.net/images/cover/b1a616ee2bb150d5293c0d732ae4d516/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Platinum", x: 4 }, { c: "CA", level: "Platinum", x: 2 }, { c: "UK", level: "Platinum" },
    { c: "SE", level: "Platinum" }, { c: "DK", level: "Platinum" }, { c: "FR", level: "Gold" },
    { c: "AU", level: "Gold" }, { c: "NZ", level: "Gold" }, { c: "CH", level: "Gold" },
    // PT Platinum, awarded 12 Jul 2024: the same Audiogest email as "On the
    // Low"'s Portuguese Gold above, "For My Hand: Platinum (12 July 2024)"
    // (docs/sweeps/targeted-sweep-2026-11-23.md). AFP's single Platinum is
    // 25,000 units since 1 Jan 2024. A new plaque: the file held no Portuguese
    // row for the song at any tier. Portugal was already his.
    { c: "PT", level: "Platinum" },
  ] },
  { title: "City Boys", year: 2023, certs: [
    { c: "NG", level: "Platinum", x: 4 }, { c: "CA", level: "Platinum" }, { c: "FR", level: "Platinum" },
    { c: "UK", level: "Gold" }, { c: "US", level: "Gold" }, { c: "NZ", level: "Gold" }, { c: "PT", level: "Gold" },
  ] },
  { title: "Gbona", year: 2018, cover: "https://cdn-images.dzcdn.net/images/cover/f270e126a51295c0042411f529b2f9d6/500x500-000000-80-0-0.jpg", certs: [
    { c: "FR", level: "Diamond" }, { c: "CA", level: "Platinum" }, { c: "CH", level: "Platinum" },
    { c: "SE", level: "Gold" }, { c: "DK", level: "Gold" }, { c: "NZ", level: "Gold" }, { c: "UK", level: "Gold" },
    // PT Gold -> Platinum, issued 12 Jul 2024: Audiogest's full list for Burna
    // Boy, 25 Nov 2026, "1 | Platinum | Gbona | Burna Boy | 12/07/2024" (see "On
    // the Low"). An upgrade, so the count holds; the Gold stays in the log (2022).
    { c: "PT", level: "Platinum" },
  ] },
  { title: "It's Plenty", year: 2022, cover: "https://cdn-images.dzcdn.net/images/cover/b1a616ee2bb150d5293c0d732ae4d516/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Platinum", x: 3 }, { c: "CA", level: "Platinum" }, { c: "NZ", level: "Platinum" },
    { c: "FR", level: "Gold" }, { c: "UK", level: "Silver" },
  ] },
  { title: "Alone", year: 2022, certs: [
    { c: "NG", level: "Platinum" }, { c: "US", level: "Gold" }, { c: "NZ", level: "Gold" },
    { c: "FR", level: "Gold" }, { c: "UK", level: "Silver" },
    // PT Gold from AFP/Audiogest's own monthly award card — "Alone / Burna Boy /
    // Universal", a gold disc — as reposted by @Toluwase_x on 30 Sep 2026 (Paul's
    // screenshot); Paul confirmed the same card on Audiogest's own Facebook post
    // the same day. AFP publishes its cards only on Audiogest's Facebook and
    // Instagram, which bar automated reads. Off-chart: the
    // week-39 TOP (18-24 Sep) carries no "Alone" row, so no weekly file could badge it.
    { c: "PT", level: "Gold" },
  ] },
  { title: "Anybody", year: 2019, cover: "https://cdn-images.dzcdn.net/images/cover/b4efa5d273887ff67773697206c618bc/500x500-000000-80-0-0.jpg", certs: [
    { c: "CA", level: "Gold" }, { c: "FR", level: "Gold" }, { c: "CH", level: "Gold" }, { c: "UK", level: "Silver" },
  ] },
  { title: "Sittin' on Top of the World", credit: "feat. 21 Savage", year: 2023, cover: "https://cdn-images.dzcdn.net/images/cover/5f6dd9dc9d90dd4eb6001f5413aec4b8/500x500-000000-80-0-0.jpg", certs: [
    { c: "CA", level: "Gold" }, { c: "NZ", level: "Gold" }, { c: "NG", level: "Gold" }, { c: "UK", level: "Silver" },
  ] },
  { title: "Real Life", credit: "feat. Stormzy", year: 2020, cover: "https://cdn-images.dzcdn.net/images/cover/fd271b2967aa9a67f7cb23f956c58b10/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Platinum" }, { c: "AU", level: "Gold" }, { c: "NZ", level: "Gold" }, { c: "UK", level: "Silver" },
  ] },
  { title: "Gum Body", credit: "feat. Jorja Smith", year: 2019, cover: "https://cdn-images.dzcdn.net/images/cover/3cfb4e9b823e7c1c610382ee27cb7575/500x500-000000-80-0-0.jpg", certs: [
    { c: "CA", level: "Gold" }, { c: "UK", level: "Silver" },
  ] },
  { title: "Tested, Approved & Trusted", year: 2023, cover: "https://cdn-images.dzcdn.net/images/cover/1120c9c53e59dcbaffb9d7f77908db16/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Platinum" }, { c: "CA", level: "Gold" }, { c: "NZ", level: "Gold" },
  ] },
  { title: "Kilometre", year: 2021, cover: "https://cdn-images.dzcdn.net/images/cover/ec97a71561e02e3ce53effc898eb5786/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Platinum" }, { c: "CA", level: "Gold" },
  ] },
  { title: "Higher", year: 2024, cover: "https://cdn-images.dzcdn.net/images/cover/a01a6cc7f3c7d316f597492e03caa8fe/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Platinum", x: 4 },
  ] },
  { title: "Common Person", year: 2022, cover: "https://cdn-images.dzcdn.net/images/cover/b1a616ee2bb150d5293c0d732ae4d516/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Platinum", x: 3 },
  ] },
  // Sleeve added 23 Sep 2026 — the row had none: Deezer's single 760108371.
  { title: "TaTaTa", credit: "feat. Travis Scott", year: 2025, cover: "https://cdn-images.dzcdn.net/images/cover/370a2314959d2766aad3d693279f0220/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Platinum" },
  ] },
  { title: "Update", year: 2025, cover: "https://cdn-images.dzcdn.net/images/cover/ff3c52d12ace7d1e6d256b73e163edcb/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Platinum" },
  ] },
  { title: "Love", year: 2025, cover: "https://cdn-images.dzcdn.net/images/cover/9dda72a8a76755ea87382bf0a6f8eab7/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Platinum", x: 3 },
  ] },
  { title: "Dem Dey", year: 2025, cover: "https://cdn-images.dzcdn.net/images/cover/af66f2a3785c256727e0a2b234a3b90a/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Gold" },
  ] },
  // Year and credit were copied from the neighbours this row arrived with: the
  // Feb 2026 TCSN batch is four No Sign of Weakness tracks (2025, uncredited)
  // plus Giza, which is neither. "Giza (feat. Seyi Vibez)" is an I Told Them…
  // track — albums.ts dates that album 2023 — and the credit was already on the
  // chart row and on this file's own certHistory entry below. 2026 is the AWARD
  // year and belongs there, not here; this field is the release year.
  { title: "Giza", credit: "feat. Seyi Vibez", year: 2023, cover: "https://cdn-images.dzcdn.net/images/cover/1120c9c53e59dcbaffb9d7f77908db16/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Platinum", x: 3 },
  ] },
  // NOT Burna Boy's own record, and it sat here uncredited, as one, until 10
  // Sep 2026. Confirmed at two sources, one of them the body that issued the
  // plaque:
  //   • TCSN's own register (turntablecharts.com/certification) files the row as
  //     "Do I | Phyno & Burna Boy | Single | PLATINUM" — Phyno first-billed.
  //   • Spotify's recording (7yKjDDd9w01nFEOD5adoHq) reads "Phyno, Burna Boy ·
  //     Do I (Remix) · Song · 2023"; kworb asterisks it as a featured credit.
  // The title stays "Do I" because that is how the register that awarded the
  // plaque writes it — the site follows the certifying body on cert data.
  //
  // It is a SINGLE, a co-lead: "Do I - Remix" is on his own Spotify release
  // "Do I (Remix)", and Rule C (Paul, 7 Oct 2026; app/data/songRoles.ts) files
  // a song on the artist's own release as their lead, whatever the billing
  // order — as it does "Dai Dai" above and "WGFT" below.
  { title: "Do I", credit: "Phyno & Burna Boy", year: 2023, cover: "https://cdn-images.dzcdn.net/images/cover/060b1718eafdeecf3642fb53b072d2e8/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Platinum" },
  ] },
  { title: "Different Size", credit: "feat. Victony", year: 2022, cover: "https://cdn-images.dzcdn.net/images/cover/b1a616ee2bb150d5293c0d732ae4d516/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Platinum" },
  ] },
  // Burna Boy's own Love, Damini track with Popcaan as the guest — "feat."
  // names the guests on a release he leads (lib/api.ts CREDIT_NOTE), Music
  // Canada's row reads "Burna Boy — Toni-Ann Singh", and charts.ts files it
  // under singles. It sat in `features` until 5 Oct 2026 (records-01), so the
  // lead-credits views on /certifications and /compare dropped its 2 plaques.
  { title: "Toni-Ann Singh", credit: "feat. Popcaan", year: 2022, cover: "https://cdn-images.dzcdn.net/images/cover/b1a616ee2bb150d5293c0d732ae4d516/500x500-000000-80-0-0.jpg", certs: [
    { c: "CA", level: "Gold" }, { c: "NG", level: "Silver" },
  ] },
  { title: "Big 7", year: 2023, cover: "https://cdn-images.dzcdn.net/images/cover/f5f99a13558a35bbec024b3587357300/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Platinum" },
  ] },
  { title: "Way Too Big", year: 2020, cover: "https://cdn-images.dzcdn.net/images/cover/fd271b2967aa9a67f7cb23f956c58b10/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Platinum" },
  ] },
  { title: "23", year: 2020, certs: [
    { c: "NG", level: "Platinum" },
  ] },
  { title: "Dey Play", year: 2023, cover: "https://cdn-images.dzcdn.net/images/cover/1120c9c53e59dcbaffb9d7f77908db16/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Platinum" },
  ] },
  { title: "On Form", year: 2023, cover: "https://cdn-images.dzcdn.net/images/cover/1120c9c53e59dcbaffb9d7f77908db16/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Platinum" },
  ] },
  { title: "Bundle by Bundle", year: 2024, cover: "https://cdn-images.dzcdn.net/images/cover/210cc4c59e508f189c0f69ae6d01ba14/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Platinum" },
  ] },
  // Filed under "B.D'or — Bramsito ft. Burna Boy, 2019" (the French single)
  // from the June 2026 build until 18 Sep 2026. TCSN's register has no such row:
  // its plaque is "B. D'Or — Burna Boy ft. Wizkid", Single, Platinum, certified
  // 8 Jun 2023 (id 184; re-listed 5 Jan and 6 Feb 2025) — Burna Boy's own 2021
  // single, which the Nigeria sweep found at No. 2. RETRACTIONS #12.
  { title: "B. D'OR", credit: "feat. Wizkid", year: 2021, cover: "https://cdn-images.dzcdn.net/images/cover/22ffd179c90c11da9bbb429c9c13d4a4/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Platinum" },
  ] },
  { title: "Question", credit: "feat. Don Jazzy", year: 2021, cover: "https://cdn-images.dzcdn.net/images/cover/f1ded2f2f5b80c9b054ee9f742cce6fd/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Gold" },
  ] },
  { title: "Want It All", credit: "feat. Polo G", year: 2021, cover: "https://cdn-images.dzcdn.net/images/cover/65652c3850bfa36fcf7fe016ffe792f3/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Gold" },
  ] },
  { title: "Cloak & Dagger", credit: "feat. J Hus", year: 2022, cover: "https://cdn-images.dzcdn.net/images/cover/b1a616ee2bb150d5293c0d732ae4d516/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Gold" },
  ] },
  { title: "Normal", year: 2023, cover: "https://cdn-images.dzcdn.net/images/cover/1120c9c53e59dcbaffb9d7f77908db16/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Gold" },
  ] },
  { title: "Science", year: 2022, cover: "https://cdn-images.dzcdn.net/images/cover/b1a616ee2bb150d5293c0d732ae4d516/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Gold" },
  ] },
  { title: "Vanilla", year: 2022, cover: "https://cdn-images.dzcdn.net/images/cover/b1a616ee2bb150d5293c0d732ae4d516/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Gold" },
  ] },
  { title: "Jagele", year: 2022, cover: "https://cdn-images.dzcdn.net/images/cover/b1a616ee2bb150d5293c0d732ae4d516/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Gold" },
  ] },
  { title: "I Told Them", credit: "feat. GZA", year: 2023, cover: "https://cdn-images.dzcdn.net/images/cover/1120c9c53e59dcbaffb9d7f77908db16/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Gold" },
  ] },
  { title: "Rollercoaster", credit: "feat. J Balvin", year: 2022, cover: "https://cdn-images.dzcdn.net/images/cover/7048ff78d00d6c89e075a75b37cd6380/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Gold" },
  ] },
  { title: "Cheat on Me", credit: "feat. Dave", year: 2023, cover: "https://cdn-images.dzcdn.net/images/cover/1120c9c53e59dcbaffb9d7f77908db16/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Gold" }, { c: "UK", level: "Silver" },
  ] },
  // No Sign of Weakness tracks (2025), added 23 Sep 2026 — the four Golds here
  // and the four Silvers below. TCSN's own register, read in the raw Wayback
  // capture of 21 Feb 2026 (20260221224010id_; ids 2116, 2038, 1996, 2101),
  // which the live page's 500-row cap cuts off. No award date is published: the
  // rows arrived between 8 and 21 Feb 2026, so the dated log carries them as
  // 2026 with no day. Sleeve: the album's (Deezer 784874611), as "Dem Dey"
  // uses, for the tracks that were only ever album tracks. "Sweet Love" was
  // released as a single on 1 May 2025 with its own sleeve, so it carries that
  // one, the way "Update" and "Love" do; "Change Your Mind"'s single reuses the
  // album picture, so the album sleeve stands (cover check, 23 Sep 2026).
  // docs/sweeps/sweep-2026-09-23.md, docs/sourcing/BURNA-FINDINGS.md.
  { title: "No Panic", year: 2025, cover: "https://cdn-images.dzcdn.net/images/cover/af66f2a3785c256727e0a2b234a3b90a/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Gold" },
  ] },
  { title: "Buy You Life", year: 2025, cover: "https://cdn-images.dzcdn.net/images/cover/af66f2a3785c256727e0a2b234a3b90a/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Gold" },
  ] },
  { title: "28 Grams", year: 2025, cover: "https://cdn-images.dzcdn.net/images/cover/af66f2a3785c256727e0a2b234a3b90a/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Gold" },
  ] },
  { title: "Born Winner", year: 2025, cover: "https://cdn-images.dzcdn.net/images/cover/af66f2a3785c256727e0a2b234a3b90a/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Gold" },
  ] },
  { title: "Wild Dreams", credit: "feat. Khalid", year: 2022, cover: "https://cdn-images.dzcdn.net/images/cover/b1a616ee2bb150d5293c0d732ae4d516/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Silver" },
  ] },
  { title: "Glory", credit: "feat. Ladysmith Black Mambazo", year: 2022, cover: "https://cdn-images.dzcdn.net/images/cover/b1a616ee2bb150d5293c0d732ae4d516/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Silver" },
  ] },
  { title: "Solid", credit: "feat. Blxst & Kehlani", year: 2022, cover: "https://cdn-images.dzcdn.net/images/cover/b1a616ee2bb150d5293c0d732ae4d516/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Silver" },
  ] },
  { title: "Dirty Secrets", year: 2022, cover: "https://cdn-images.dzcdn.net/images/cover/b1a616ee2bb150d5293c0d732ae4d516/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Silver" },
  ] },
  { title: "Whiskey", year: 2022, cover: "https://cdn-images.dzcdn.net/images/cover/b1a616ee2bb150d5293c0d732ae4d516/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Silver" },
  ] },
  { title: "Bank On It", year: 2020, cover: "https://cdn-images.dzcdn.net/images/cover/fd271b2967aa9a67f7cb23f956c58b10/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Silver" },
    // NZ Gold, read 9 Dec 2026 in RMNZ's own register, RadioScope's single
    // certification search (radioscope.co.nz/2024/00/00/single-cert-search/,
    // TablePress table 2052): "Burna Boy | Bank On It | Gold | 2026-12-03", the
    // register's only Bank On It row and its only step, so no lower tier stands
    // below it. The 3 Dec batch was posted after the 18 Nov read. A fan post on
    // X (4 Dec) was the lead; the register row is the source
    // (docs/sweeps/targeted-sweep-2026-12-09.md). RMNZ's single Gold is 15,000
    // units. The song's first plaque outside Nigeria; New Zealand was already his.
    { c: "NZ", level: "Gold" },
  ] },
  { title: "If I'm Lying", year: 2023, cover: "https://cdn-images.dzcdn.net/images/cover/1120c9c53e59dcbaffb9d7f77908db16/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Silver" },
  ] },
  { title: "No Fit Vex", year: 2020, cover: "https://cdn-images.dzcdn.net/images/cover/fd271b2967aa9a67f7cb23f956c58b10/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Silver" },
  ] },
  { title: "Thanks", credit: "feat. J. Cole", year: 2023, cover: "https://cdn-images.dzcdn.net/images/cover/1120c9c53e59dcbaffb9d7f77908db16/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Silver" },
  ] },
  { title: "Onyeka (Baby)", year: 2020, cover: "https://cdn-images.dzcdn.net/images/cover/fd271b2967aa9a67f7cb23f956c58b10/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Silver" },
  ] },
  { title: "How Bad Could It Be", year: 2022, cover: "https://cdn-images.dzcdn.net/images/cover/b1a616ee2bb150d5293c0d732ae4d516/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Silver" },
  ] },
  { title: "Level Up", year: 2020, cover: "https://cdn-images.dzcdn.net/images/cover/fd271b2967aa9a67f7cb23f956c58b10/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Silver" },
  ] },
  { title: "Wonderful", year: 2020, cover: "https://cdn-images.dzcdn.net/images/cover/2fff7aefcfa8eaed5d2843521c2b0d55/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Silver" },
  ] },
  { title: "Virgil", year: 2023, cover: "https://cdn-images.dzcdn.net/images/cover/1120c9c53e59dcbaffb9d7f77908db16/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Silver" },
  ] },
  // The TITLE TRACK, not the album. TCSN id 2247 reads "No Sign Of Weakness |
  // Burna Boy | Single | Silver", and every row of that February batch is a
  // single. The album of the same name holds no certification and is not in
  // `albums` above — so every title-keyed join (the album page, the homepage
  // album cards, the ledger's page links, search, /compare) must look in the
  // array for its own kind. tests/certs.test.ts holds the two apart.
  { title: "No Sign of Weakness", year: 2025, cover: "https://cdn-images.dzcdn.net/images/cover/af66f2a3785c256727e0a2b234a3b90a/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Silver" },
  ] },
  // TCSN ids 2316 ("Burna Boy ft. Shaboozey"), 2423 ("Burna Boy ft. Mick
  // Jagger") and 2522 ("Sweet Love (Burna Boy)" — the parenthesis is TCSN's
  // owner tag; no other "Sweet Love" row exists).
  { title: "Change Your Mind", credit: "feat. Shaboozey", year: 2025, cover: "https://cdn-images.dzcdn.net/images/cover/af66f2a3785c256727e0a2b234a3b90a/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Silver" },
  ] },
  { title: "Empty Chairs", credit: "feat. Mick Jagger", year: 2025, cover: "https://cdn-images.dzcdn.net/images/cover/af66f2a3785c256727e0a2b234a3b90a/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Silver" },
  ] },
  { title: "Sweet Love", year: 2025, cover: "https://cdn-images.dzcdn.net/images/cover/144e7407b7ce92a7a741d3fceaf8ccb8/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Silver" },
  ] },
  { title: "Collateral Damage", year: 2019, cover: "https://cdn-images.dzcdn.net/images/cover/3cfb4e9b823e7c1c610382ee27cb7575/500x500-000000-80-0-0.jpg", certs: [
    { c: "FR", level: "Gold" },
  ] },
  { title: "Secret", credit: "feat. Jeremih & Serani", year: 2019, cover: "https://cdn-images.dzcdn.net/images/cover/3cfb4e9b823e7c1c610382ee27cb7575/500x500-000000-80-0-0.jpg", certs: [
    { c: "UK", level: "Silver" },
  ] },
  // UK Silver, read off the BPI register's own award card by Paul by hand (his
  // screenshot of bpi.co.uk, 13 Nov 2026): "BURNA BOY | SEKKLE DOWN | Format
  // Single | ATLANTIC | Latest Certification 13.11.2026 | Released 11.12.2017 |
  // Award Silver". The register's robots.txt bars all bots, so UK plaques are
  // read by hand. His first plaque for the song. Titled and credited as Spotify
  // prints his single, "Sekkle Down (feat. J Hus)" (2017); it is track 4 of
  // Outside, so the cover resolver gives it that album's sleeve, as "Ye" has.
  // docs/sweeps/targeted-sweep-2026-11-13.md.
  { title: "Sekkle Down", credit: "feat. J Hus", year: 2017, certs: [
    { c: "UK", level: "Silver" },
  ] },
  // ── His leads on another act's record, or a co-billed one (Rule C) ──────
  // Each of these sits on a release in Burna Boy's OWN Spotify discography —
  // his single of it, or his album — so it is one of his lead releases and sits
  // under Singles (Rule C, Paul, 7 Oct 2026: the way ChartMasters files it;
  // app/data/songRoles.ts). The billing is kept as stored — "WGFT" still reads
  // "Gunna ft. Burna Boy" — and the co-lead tag comes from songRoles, never
  // from this credit line. All ten were filed under `features` until 7 Oct 2026.
  { title: "My Oasis", credit: "Sam Smith ft. Burna Boy", year: 2020, cover: "https://cdn-images.dzcdn.net/images/cover/b34fa153a6137126a0c37972033c79fc/500x500-000000-80-0-0.jpg", certs: [
    // UK is SILVER, read at BPI's own register on 16 Sep 2026: "SAM SMITH FT
    // BURNA BOY | MY OASIS | Most Recent Certification Silver | 22 August 2025 |
    // Certification history: 22 August 2025 Silver" — one award, no Gold. It
    // was Silver here until 1 Jul 2026, when a typed 2025 event list bumped it.
    { c: "BR", level: "Platinum" }, { c: "AU", level: "Gold" }, { c: "CA", level: "Gold" }, { c: "UK", level: "Silver" },
  ] },
  { title: "Play Play", credit: "J Hus ft. Burna Boy", year: 2020, cover: "https://cdn-images.dzcdn.net/images/cover/fd4f0303fd35a1ecdfaa76ea1a4e29a4/500x500-000000-80-0-0.jpg", certs: [
    { c: "UK", level: "Platinum" },
    // NZ Gold, read 2 Jan 2027 in RMNZ's own register, RadioScope's single
    // certification search (radioscope.co.nz/2024/00/00/single-cert-search/,
    // TablePress table 2052): "J Hus feat. Burna Boy | Play Play | Gold |
    // 2026-12-17", the register's only Play Play row and its only step, so no
    // lower tier stands below it. The 17 Dec batch was posted after the 22 Dec
    // read. A fan post on X (2 Jan) was the lead; the register row is the source
    // (docs/sweeps/targeted-sweep-2027-01-02.md). RMNZ's single Gold is 15,000
    // units. The song's first plaque outside the UK; New Zealand was already his.
    { c: "NZ", level: "Gold" },
  ] },
  // Credited as TCSN prints it, "Tshwala Bam | TitoM, Yuppe & Burna Boy ft.
  // S.N.E" (docs/sourcing/results/burna-raw.json), as charts.ts does (Paul,
  // 6 Oct 2026, records-02). Its section is Rule C's (Paul, 7 Oct 2026):
  // "Tshwala Bam (feat. S.N.E)" is on his own Spotify release of that name, so
  // it is his lead, a co-lead.
  { title: "Tshwala Bam (Remix)", credit: "TitoM, Yuppe & Burna Boy ft. S.N.E", year: 2024, certs: [
    { c: "NG", level: "Platinum", x: 4 },
  ] },
  { title: "Second Sermon (Remix)", credit: "Black Sherif ft. Burna Boy", year: 2021, cover: "https://cdn-images.dzcdn.net/images/cover/6d35385e5b10cc9daea1e7c8dfdf5cff/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Platinum" },
  ] },
  { title: "WGFT", credit: "Gunna ft. Burna Boy", year: 2025, certs: [
    { c: "NZ", level: "Platinum" }, { c: "UK", level: "Gold" },
    // AFP/Audiogest Ouro, March 2026 batch — read off Audiogest's own award
    // card ("Wgft / Gunna feat. Burna Boy / Warner Music"), which is where
    // Portugal announces awards to titles that were not charting when the
    // plaque landed. It charted Portugal for four weeks in Feb 2026 with the
    // Gal. column blank throughout and left before the award, so no weekly TOP
    // carries it and the 2026 annual is unpublished.
    { c: "PT", level: "Gold" },
    // TCSN (TurnTable) Platinum, 100,000 units — via the song's certification
    // table sourced to TCSN's database. No announcement date published, so it
    // sits here and not in the dated log.
    { c: "NG", level: "Platinum" },
  ] },
  // NG Silver since 23 Sep 2026: TCSN id 2562, "4 Kampe Ii | Joe Dwet File &
  // Burna Boy | Single | Silver", read in the register's 21 Feb 2026 capture.
  // The register bills it "A & B"; the credit stays the release's billing,
  // "Joé Dwèt Filé ft. Burna Boy". Rule C files it his lead, the French Gold
  // with it: the single "4 Kampé II" is in his own Spotify discography.
  { title: "4 Kampé II", credit: "Joé Dwèt Filé ft. Burna Boy", year: 2025, cover: "https://cdn-images.dzcdn.net/images/cover/9817ac9ada270ea7c1f56753c0cabf33/500x500-000000-80-0-0.jpg", certs: [
    { c: "FR", level: "Gold" }, { c: "NG", level: "Silver" },
  ] },
  // One credit across certifications.ts, charts.ts and awards.ts (Paul,
  // 6 Oct 2026, records-02): the full line TurnTable prints. Rule C files it
  // his lead: the remix single is in his own Spotify discography.
  { title: "Yaba Buluku (Remix)", credit: "DJ Tárico & Burna Boy ft. Preck & Nelson Tivane", year: 2021, cover: "https://cdn-images.dzcdn.net/images/cover/838ae1b6384d70287eb799afdb50512c/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Gold" },
  ] },
  // Byron Messia's record — the credit charts.ts carries, with the lead act
  // Official Charts prints ("TALIBANS by BYRON MESSIA", read 24 Sep 2026). It
  // read "with Byron Messia" here, which by the credit convention (lib/api.ts
  // CREDIT_NOTE) passed it off as a release Burna Boy leads (F-10, Paul, 24
  // Sep 2026); that billing ruling holds. Its ROLE is Rule C's: "Talibans II"
  // is a bonus track on his own I Told Them…, so a co-lead. The dated log
  // below carries the same credit.
  { title: "Talibans II", credit: "Byron Messia ft. Burna Boy", year: 2023, cover: "https://cdn-images.dzcdn.net/images/cover/249b9a8dd169969947e57d554945f48b/500x500-000000-80-0-0.jpg", certs: [
    { c: "CA", level: "Gold" }, { c: "NG", level: "Platinum" },
  ] },
  { title: "Rollin'", credit: "Mist ft. Burna Boy", year: 2021, cover: "https://cdn-images.dzcdn.net/images/cover/123c9286e946a0ad60a4126acbee6f60/500x500-000000-80-0-0.jpg", certs: [
    { c: "UK", level: "Silver" },
  ] },
  // BNXN's record, a co-lead by Rule C (the "Lenu (Remix)" single is in his own
  // Spotify discography): Deezer's release page for this cover
  // (album 139323502, Spaceship) dates it 16 Apr 2020 and lists both artists;
  // TCSN's row reads "BNXN & Burna Boy". Read 24 Sep 2026. No Fit Vex and
  // Level Up above are Twice as Tall cuts (Deezer album 166840522, 2020).
  { title: "Lenu (Remix)", credit: "BNXN ft. Burna Boy", year: 2020, cover: "https://cdn-images.dzcdn.net/images/cover/aef7ccf16f0481793eea256ab167aa88/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Silver" },
  ] },
];

// Songs where Burna Boy is featured, by Rule C (Paul, 7 Oct 2026; app/data/
// songRoles.ts): the song is on no release of his own on Spotify and he is not
// first-listed on it — "Location", Dave ft. Burna Boy — or, where Spotify has
// no track with him, the billing says so ("AKA ft. Burna Boy, …").
// tests/songRoles.test.ts holds this array and `singles` to the roles.
export const features: Release[] = [
  { title: "Location", credit: "Dave ft. Burna Boy", year: 2019, cover: "https://cdn-images.dzcdn.net/images/cover/ad058398e5f4643b846532fe27cfd2f1/500x500-000000-80-0-0.jpg", certs: [
    { c: "UK", level: "Platinum", x: 5 }, { c: "NZ", level: "Platinum", x: 3 }, { c: "CH", level: "Platinum", x: 2 }, { c: "ZA", level: "Platinum", x: 2 },
    { c: "FR", level: "Diamond" }, { c: "CA", level: "Platinum" }, { c: "NO", level: "Platinum" }, { c: "NL", level: "Platinum" },
    { c: "DK", level: "Platinum" }, { c: "US", level: "Gold" },
    { c: "DE", level: "Gold" }, { c: "NG", level: "Platinum" }, { c: "SE", level: "Platinum" },
    // PT Gold -> 2x Platinum, issued 12 Jul 2024: Audiogest's full list for
    // Burna Boy, 25 Nov 2026, "2 | Platinum | Location | Dave feat. Burna Boy |
    // 12/07/2024" (see "On the Low"). An upgrade, so the count holds; the Gold
    // stays in the log (2020).
    { c: "PT", level: "Platinum", x: 2 },
  ] },
  { title: "We Pray", credit: "Coldplay ft. Burna Boy & others", year: 2024, cover: "https://cdn-images.dzcdn.net/images/cover/8f63a01593c329798544895109f36f8c/500x500-000000-80-0-0.jpg", certs: [
    { c: "FR", level: "Platinum" }, { c: "ES", level: "Platinum" }, { c: "PL", level: "Platinum" }, { c: "UK", level: "Gold" },
    { c: "AU", level: "Gold" }, { c: "NZ", level: "Gold" }, { c: "AT", level: "Gold" }, { c: "PT", level: "Gold" },
  ] },
  // CA Gold (2 Oct 2026): Music Canada's only row reads "Jorja Smith | Be
  // Honest" (Gold, 20.01.2020), without Burna Boy's name. Counted on Paul's
  // ruling: it is the only recording of "Be Honest", and he is on it. A plain
  // note, no ⚠ (Paul: "only one be honest and one raindance exist"). Recorded
  // in docs/sweeps/sweep-2026-10-02.md.
  { title: "Be Honest", credit: "Jorja Smith ft. Burna Boy", year: 2019, certs: [
    { c: "FR", level: "Diamond" }, { c: "AU", level: "Platinum" }, { c: "UK", level: "Platinum" },
    { c: "NZ", level: "Platinum" }, { c: "CA", level: "Gold" }, { c: "DK", level: "Gold" },
  ] },
  { title: "Own It", credit: "Stormzy ft. Ed Sheeran & Burna Boy", year: 2019, cover: "https://cdn-images.dzcdn.net/images/cover/0a54050a9f976757a64095e18885b099/500x500-000000-80-0-0.jpg", certs: [
    { c: "UK", level: "Platinum", x: 3 }, { c: "NZ", level: "Platinum" }, { c: "DK", level: "Platinum" },
    { c: "AU", level: "Gold" }, { c: "BR", level: "Gold" }, { c: "PT", level: "Gold" },
  ] },
  // One credit for this record across certifications.ts, charts.ts and
  // songs.ts (Paul, 6 Oct 2026, records-02): the billing every register that
  // certifies it for Burna Boy prints — SNEP, FIMI, BVMI and IFPI Austria all
  // read "Master KG feat. Burna Boy & Nomcebo Zikode".
  { title: "Jerusalema (Remix)", credit: "Master KG ft. Burna Boy & Nomcebo Zikode", year: 2020, certs: [
    { c: "FR", level: "Diamond" }, { c: "IT", level: "Platinum", x: 4 }, { c: "BE", level: "Platinum", x: 2 },
    { c: "DE", level: "Platinum" }, { c: "PT", level: "Platinum", x: 2 }, { c: "AT", level: "Gold" },
  ] },
  // Switzerland is GOLD, not Platinum — corrected 11 Sep 2026 after the compare
  // page surfaced that this row and Wizkid's board row priced the same recording
  // differently. Three independent reads of IFPI Schweiz's register (the
  // Edelmetall lists on hitparade.ch / swisscharts.com, 2020–2026, and Wayback
  // captures from Feb 2024 and Jan 2026) all print one row: "Wizkid feat. Burna
  // Boy | Ginger | Single | Sony | Gold | 2023", badge award_gold.svg. No
  // Platinum row exists in any year. Wizkid's row was right; this one was not.
  // Every OTHER Swiss plaque here was checked against the same lists and matches.
  // "No Stress" (Made in Lagos track 8) is NOT here by design: RiSA's register
  // prints "Wizkid feat. Burna Boy | No Stress | 11 Sep, 2023 | Platinum" (read
  // 17 Sep 2026), but the recording's own credits are Wizkid solo — Burna Boy
  // features on Ginger only — so the exclusion rests on the credits, not on the
  // register (the Bad Influence ruling). docs/sourcing/RETRACTIONS.md #2 and
  // BOARD-FINDINGS.md carry the correction.
  { title: "Ginger", credit: "Wizkid ft. Burna Boy", year: 2020, cover: "https://cdn-images.dzcdn.net/images/cover/ee712ec0084d50159ae6564de833ce12/500x500-000000-80-0-0.jpg", certs: [
    { c: "ZA", level: "Platinum", x: 2 }, { c: "NG", level: "Platinum" }, { c: "US", level: "Gold" },
    { c: "CH", level: "Gold" }, { c: "UK", level: "Silver" },
    // CA upgraded Gold -> Platinum, read 20 Nov 2026 in Music Canada's own
    // register (https://musiccanada.com/gold-platinum/?_gp_search=wizkid):
    // "November 20, 2026 | Platinum Single | Wizkid, Burna Boy | Ginger | RCA
    // Records / Sony Music Entertainment Canada Inc.", WP REST award 90134
    // (musiccanada.com/wp-json/wp/v2/award; mc_award_total 83,129 units). The
    // superseded row, "December 13, 2022 | Gold Single | Wizkid | Ginger (ft.
    // Burna Boy)", is still listed (docs/sweeps/targeted-sweep-2026-11-20.md).
    // Music Canada's single Platinum is 80,000 units. One plaque per title per
    // country at its CURRENT tier, so the Platinum replaces the Gold; moved to
    // the end of the list with the upgrade, as the newest award.
    { c: "CA", level: "Platinum" },
  ] },
  { title: "Donne-moi l'accord", credit: "Dadju ft. Burna Boy", year: 2019, cover: "https://cdn-images.dzcdn.net/images/cover/046cf3983b563fea65147732eeb653c2/500x500-000000-80-0-0.jpg", certs: [
    { c: "FR", level: "Platinum" },
  ] },
  { title: "Sungba (Remix)", credit: "Asake ft. Burna Boy", year: 2022, cover: "https://cdn-images.dzcdn.net/images/cover/671d8a1ee4c2d4ca3e7c32877bbfee6a/500x500-000000-80-0-0.jpg", certs: [
    { c: "NG", level: "Platinum", x: 4 }, { c: "UK", level: "Silver" },
  ] },
  { title: "Simmer", credit: "Mahalia ft. Burna Boy", year: 2019, cover: "https://cdn-images.dzcdn.net/images/cover/eceac2149053e31a54687b05e125c93d/500x500-000000-80-0-0.jpg", certs: [
    { c: "UK", level: "Gold" }, { c: "CA", level: "Gold" },
  ] },
  { title: "Loved by You", credit: "Justin Bieber ft. Burna Boy", year: 2021, cover: "https://cdn-images.dzcdn.net/images/cover/87468622c8e7ac9dce7b541be136aa4c/500x500-000000-80-0-0.jpg", certs: [
    { c: "AU", level: "Gold" }, { c: "BR", level: "Gold" },
  ] },
  { title: "Enjoy Yourself (Remix)", credit: "Pop Smoke ft. Burna Boy", year: 2020, cover: "https://cdn-images.dzcdn.net/images/cover/337e152ccbf267774a30a08fbceae106/500x500-000000-80-0-0.jpg", certs: [
    { c: "NZ", level: "Gold" }, { c: "AU", level: "Gold" },
  ] },
  // ZA Gold from the 19 Jun 2026 import with no body read on file: RiSA's
  // register (risa-prod.trafficmanager.net, read 17 Sep 2026) returns no row for
  // ?title=Badd. Kept, per Paul's ruling on register-absent plaques (batch 4a,
  // Last Last ZA) — flagged, not removed. That Last Last plaque itself came off
  // on 21 Nov 2026, on his word, until he finds a source; this Gold stays.
  { title: "Baddest", credit: "AKA ft. Burna Boy, Khuli Chana & Yanga Chief", year: 2019, cover: "https://cdn-images.dzcdn.net/images/cover/b86f99833d3100ad7eb753ec6966e3aa/500x500-000000-80-0-0.jpg", certs: [
    { c: "ZA", level: "Gold" },
  ] },
  // A LABEL plaque, not a register row: Sony Music Entertainment Africa's
  // 390,000-unit award, Dec 2020, shared by AKA (commit da460d95). RiSA's ladder
  // is Gold / Platinum / Double / Multi and its register (read 17 Sep 2026)
  // holds no row for this title, so 19× = 390,000 ÷ the pre-2024 Platinum of
  // 20,000; /compare prices it at today's 40,000 under the ‡ rule.
  // `body` names the ISSUER (debug pass, 3 Oct 2026): without it the CSV, the
  // API and the methodology called this a RiSA register row. Spelled as the
  // board spells Tyla's and Tems's plaques from the same label. Not a priced
  // programme, so it still prices at RiSA's levels (certUnits.programOf).
  { title: "All Eyes on Me", credit: "AKA ft. Burna Boy, Da L.E.S & JR", year: 2014, cover: "https://cdn-images.dzcdn.net/images/cover/51a425dcf87f37e33159744d5685471d/500x500-000000-80-0-0.jpg", certs: [
    { c: "ZA", level: "Platinum", x: 19, body: "Sony Music Africa" },
  ] },
];

// ------------------------------------------------------------
//  CERTIFICATIONS BY YEAR — a dated log of individual certification
//  announcements (as opposed to the "current tier" snapshot above).
//  A release can appear more than once in the same year if it was
//  certified at more than one tier that year (e.g. Gold then Platinum).
//  Source: @BurnaBoyStats' own certification-tracking, cross-checked
//  against the current-tier snapshot above.
// ------------------------------------------------------------

export interface CertEvent {
  title: string;
  credit?: string;
  album?: boolean;
  country: string;
  level: Tier;
  x?: number;
  /** As Cert.platinums: an event at 10× Platinum or more in the US. */
  platinums?: number;
  year: number;
  /**
   * The award date as the body's own register prints it, ISO "YYYY-MM-DD" —
   * the day of the award, never the day it was read or logged here. Set ONLY
   * where a register read recorded it (the comment beside the row, or the
   * release row's, names the read; the Wayback-only SNEP dates and the RMNZ
   * remix date are in docs/sweeps/sweep-2026-09-23.md). Everything else is
   * year-only, and stays that way until a register shows the day: /on-this-day
   * lists a plaque on its anniversary only when this is set. `year` must agree.
   */
  date?: string;
  body?: string; // overrides the country's default certifying body (e.g. "RIAA Latin")
}

export const certHistory: CertEvent[] = [
  // TCSN (Nigeria) register, read directly at turntablecharts.com/certification
  // on 12 Aug 2026 — the relaunch batch is dated 6 Feb 2026. Four new plaques
  // and four upgrades; upgrade rows APPEND (the earlier tier's row stays).
  { title: "TaTaTa", credit: "feat. Travis Scott", country: "NG", level: "Platinum", year: 2026 },
  { title: "Update", country: "NG", level: "Platinum", year: 2026 },
  { title: "Love", country: "NG", level: "Platinum", x: 3, year: 2026 },
  { title: "Dem Dey", country: "NG", level: "Gold", year: 2026 },
  { title: "Giza", credit: "feat. Seyi Vibez", country: "NG", level: "Platinum", x: 3, year: 2026 },
  { title: "Bundle by Bundle", country: "NG", level: "Platinum", year: 2026 },
  { title: "Location", credit: "Dave ft. Burna Boy", country: "NG", level: "Platinum", year: 2026 },
  { title: "Talibans II", credit: "Byron Messia ft. Burna Boy", country: "NG", level: "Platinum", year: 2026 },
  // The same February 2026 TCSN batch, read 23 Sep 2026 in the register's own
  // 21 Feb 2026 capture — below the live page's 500-row cap, which is why the
  // 12 Aug read above never saw them. Year 2026, no day: the rows arrived
  // between 8 and 21 Feb 2026 and TCSN publishes no award date. Ye's Gold is an
  // upgrade from a Silver never logged here; the other nine are new plaques.
  { title: "Ye", country: "NG", level: "Gold", year: 2026 },
  { title: "No Panic", country: "NG", level: "Gold", year: 2026 },
  { title: "Buy You Life", country: "NG", level: "Gold", year: 2026 },
  { title: "28 Grams", country: "NG", level: "Gold", year: 2026 },
  { title: "Born Winner", country: "NG", level: "Gold", year: 2026 },
  { title: "No Sign of Weakness", country: "NG", level: "Silver", year: 2026 },
  { title: "Change Your Mind", credit: "feat. Shaboozey", country: "NG", level: "Silver", year: 2026 },
  { title: "Empty Chairs", credit: "feat. Mick Jagger", country: "NG", level: "Silver", year: 2026 },
  { title: "Sweet Love", country: "NG", level: "Silver", year: 2026 },
  { title: "4 Kampé II", credit: "Joé Dwèt Filé ft. Burna Boy", country: "NG", level: "Silver", year: 2026 },
  // APPEND upgrades, never rewrite them. This is a log of award EVENTS, not of
  // current status: when a release moves Gold → Platinum, the Gold stays and the
  // Platinum is added as its own row. The page says so in its own words ("a
  // release can appear twice in a year if it was certified at two tiers"), and
  // the per-release `certs` arrays above are what track current level.
  // "Dai Dai" in Spain was rewritten in place on 27 Jul 2026, which silently
  // deleted a real award and left 2026 one short; restored 11 Aug 2026.
  { title: "Location", credit: "Dave ft. Burna Boy", country: "NL", level: "Platinum", year: 2026 },
  { title: "We Pray", credit: "Coldplay ft. Burna Boy & others", country: "ES", level: "Platinum", year: 2026 },
  { title: "Love, Damini", album: true, country: "CA", level: "Platinum", year: 2026 },
  { title: "I Told Them…", album: true, country: "CA", level: "Gold", year: 2026 },
  { title: "Last Last", country: "CA", level: "Platinum", x: 4, year: 2026 },
  { title: "For My Hand", credit: "feat. Ed Sheeran", country: "CA", level: "Platinum", x: 2, year: 2026 },
  { title: "It's Plenty", country: "CA", level: "Platinum", year: 2026 },
  { title: "Kilometre", country: "CA", level: "Gold", year: 2026 },
  { title: "Toni-Ann Singh", credit: "feat. Popcaan", country: "CA", level: "Gold", year: 2026 },
  { title: "Alone", country: "US", level: "Gold", year: 2026 },
  { title: "On the Low", country: "UK", level: "Platinum", year: 2026, date: "2026-01-23" }, // BPI escalation, on the release row
  { title: "On the Low", country: "CA", level: "Platinum", x: 2, year: 2026 },
  { title: "Gbona", country: "CA", level: "Platinum", year: 2026 },
  { title: "City Boys", country: "CA", level: "Platinum", year: 2026 },
  { title: "Talibans II", credit: "Byron Messia ft. Burna Boy", country: "CA", level: "Gold", year: 2026 },
  { title: "Tested, Approved & Trusted", country: "CA", level: "Gold", year: 2026 },
  { title: "Sittin' on Top of the World", credit: "feat. 21 Savage", country: "CA", level: "Gold", year: 2026 },
  { title: "Gbona", country: "DK", level: "Gold", year: 2026 },
  { title: "WGFT", credit: "Gunna ft. Burna Boy", country: "NZ", level: "Gold", year: 2026 },
  { title: "On the Low", country: "NZ", level: "Platinum", year: 2026 },
  { title: "Last Last", country: "NZ", level: "Platinum", x: 3, year: 2026, date: "2026-03-05" }, // RMNZ, read 16 Sep 2026 (see the 2023 rows)
  { title: "Twice as Tall", album: true, country: "UK", level: "Silver", year: 2026, date: "2026-03-06" }, // BPI, per the African Giant note below
  { title: "Location", credit: "Dave ft. Burna Boy", country: "NZ", level: "Platinum", x: 3, year: 2026 },
  { title: "It's Plenty", country: "NZ", level: "Platinum", year: 2026 },
  { title: "4 Kampé II", credit: "Joé Dwèt Filé ft. Burna Boy", country: "FR", level: "Gold", year: 2026 },
  { title: "WGFT", credit: "Gunna ft. Burna Boy", country: "UK", level: "Gold", year: 2026 },
  { title: "Location", credit: "Dave ft. Burna Boy", country: "FR", level: "Diamond", year: 2026 },
  { title: "Location", credit: "Dave ft. Burna Boy", country: "NO", level: "Platinum", year: 2026 },
  { title: "Location", credit: "Dave ft. Burna Boy", country: "DE", level: "Gold", year: 2026 },
  { title: "WGFT", credit: "Gunna ft. Burna Boy", country: "NZ", level: "Platinum", year: 2026 },
  { title: "Gbona", country: "NZ", level: "Gold", year: 2026 },
  { title: "We Pray", credit: "Coldplay ft. Burna Boy & others", country: "PL", level: "Platinum", year: 2026 },
  // BPI title page, read 16 Sep 2026: "Certification history 01 May 2026 Gold |
  // 10 January 2025 Silver". The release row already carried the Gold; the log
  // had only the Silver step.
  { title: "We Pray", credit: "Coldplay ft. Burna Boy & others", country: "UK", level: "Gold", year: 2026, date: "2026-05-01" },
  { title: "Dai Dai", credit: "Shakira & Burna Boy", country: "US", level: "Platinum", x: 2, year: 2026, date: "2026-07-09", body: "RIAA Latin" }, // RIAA database: "2X PLATINO, July 9, 2026"
  // RIAA's @riaa_awards post, 23 Sep 2026: "RIAA LATIN PLATINUM 6X" (see the
  // release row). The database had not yet logged the step on 24 Sep, and its
  // timeline read on 7 Oct goes 2X -> 19X with no 6X; the row stays as the
  // step RIAA's own post announced (the 19x is the 7 Oct row at the end).
  { title: "Dai Dai", credit: "Shakira & Burna Boy", country: "US", level: "Platinum", x: 6, year: 2026, body: "RIAA Latin" },
  { title: "Dai Dai", credit: "Shakira & Burna Boy", country: "CO", level: "Gold", year: 2026, body: "Sony Music Colombia" },
  { title: "Dai Dai", credit: "Shakira & Burna Boy", country: "ES", level: "Gold", year: 2026 },
  { title: "Dai Dai", credit: "Shakira & Burna Boy", country: "FR", level: "Gold", year: 2026, date: "2026-07-09" }, // SNEP, Wayback capture (sweep-2026-09-23.md)
  { title: "Dai Dai", credit: "Shakira & Burna Boy", country: "HU", level: "Gold", year: 2026 },
  { title: "Dai Dai", credit: "Shakira & Burna Boy", country: "SK", level: "Gold", year: 2026 },
  { title: "Dai Dai", credit: "Shakira & Burna Boy", country: "PT", level: "Gold", year: 2026 },
  { title: "Dai Dai", credit: "Shakira & Burna Boy", country: "GR", level: "Gold", year: 2026 },
  { title: "Location", credit: "Dave ft. Burna Boy", country: "ZA", level: "Platinum", x: 2, year: 2026 },
  { title: "Gbona", country: "FR", level: "Diamond", year: 2026 },

  { title: "We Pray", credit: "Coldplay ft. Burna Boy & others", country: "UK", level: "Silver", year: 2025, date: "2025-01-10" }, // BPI title page, read 16 Sep 2026
  { title: "Simmer", credit: "Mahalia ft. Burna Boy", country: "CA", level: "Gold", year: 2025 },
  { title: "We Pray", credit: "Coldplay ft. Burna Boy & others", country: "FR", level: "Gold", year: 2025, date: "2025-01-16" }, // SNEP, Wayback capture (sweep-2026-09-23.md)
  { title: "Anybody", country: "FR", level: "Gold", year: 2025 },
  { title: "On the Low", country: "DK", level: "Gold", year: 2025 },
  { title: "We Pray", credit: "Coldplay ft. Burna Boy & others", country: "PT", level: "Gold", year: 2025, date: "2025-01-29" }, // Audiogest's full list, 25 Nov 2026: "29/01/2025"
  { title: "City Boys", country: "UK", level: "Gold", year: 2025 },
  { title: "Donne-moi l'accord", credit: "Dadju ft. Burna Boy", country: "FR", level: "Platinum", year: 2025 },
  { title: "Location", credit: "Dave ft. Burna Boy", country: "UK", level: "Platinum", x: 5, year: 2025, date: "2025-05-23" }, // BPI ladder, see the 4x row
  { title: "Last Last", country: "AT", level: "Gold", year: 2025 },
  { title: "We Pray", credit: "Coldplay ft. Burna Boy & others", country: "AT", level: "Gold", year: 2025 },
  { title: "City Boys", country: "FR", level: "Platinum", year: 2025 },
  { title: "We Pray", credit: "Coldplay ft. Burna Boy & others", country: "FR", level: "Platinum", year: 2025 },
  { title: "Cheat on Me", credit: "feat. Dave", country: "UK", level: "Silver", year: 2025 },
  { title: "It's Plenty", country: "FR", level: "Gold", year: 2025 },
  { title: "Secret", credit: "feat. Jeremih & Serani", country: "UK", level: "Silver", year: 2025 },
  { title: "Enjoy Yourself (Remix)", credit: "Pop Smoke ft. Burna Boy", country: "NZ", level: "Gold", year: 2025, date: "2025-01-23" }, // RMNZ (sweep-2026-09-23.md)
  { title: "Tested, Approved & Trusted", country: "NZ", level: "Gold", year: 2025 },
  { title: "Real Life", credit: "feat. Stormzy", country: "NZ", level: "Gold", year: 2025 },
  { title: "Love, Damini", album: true, country: "NZ", level: "Platinum", year: 2025 },
  { title: "We Pray", credit: "Coldplay ft. Burna Boy & others", country: "PL", level: "Gold", year: 2025 },
  { title: "My Oasis", credit: "Sam Smith ft. Burna Boy", country: "UK", level: "Silver", year: 2025, date: "2025-08-22" }, // BPI: 22 Aug 2025 Silver, read 16 Sep 2026
  { title: "City Boys", country: "US", level: "Gold", year: 2025 },
  { title: "Real Life", credit: "feat. Stormzy", country: "AU", level: "Gold", year: 2025 },
  { title: "We Pray", credit: "Coldplay ft. Burna Boy & others", country: "AU", level: "Gold", year: 2025 },
  { title: "I Told Them…", album: true, country: "NZ", level: "Gold", year: 2025 },
  { title: "Alone", country: "NZ", level: "Gold", year: 2025 },
  { title: "We Pray", credit: "Coldplay ft. Burna Boy & others", country: "NZ", level: "Gold", year: 2025 },
  { title: "WGFT", credit: "Gunna ft. Burna Boy", country: "UK", level: "Silver", year: 2025 },

  { title: "We Pray", credit: "Coldplay ft. Burna Boy & others", country: "ES", level: "Gold", year: 2024 },
  { title: "Love, Damini", album: true, country: "DK", level: "Platinum", year: 2024 },
  { title: "I Told Them…", album: true, country: "UK", level: "Gold", year: 2024 },
  { title: "African Giant", album: true, country: "CH", level: "Gold", year: 2024 },
  { title: "Anybody", country: "CH", level: "Gold", year: 2024 },
  { title: "Location", credit: "Dave ft. Burna Boy", country: "US", level: "Gold", year: 2024 },
  { title: "Last Last", country: "UK", level: "Platinum", x: 2, year: 2024 },
  { title: "Ye", country: "FR", level: "Platinum", year: 2024 },
  { title: "Sittin' on Top of the World", credit: "feat. 21 Savage", country: "UK", level: "Silver", year: 2024 },
  { title: "Play Play", credit: "J Hus ft. Burna Boy", country: "UK", level: "Platinum", year: 2024 },
  { title: "For My Hand", credit: "feat. Ed Sheeran", country: "UK", level: "Platinum", year: 2024 },
  { title: "Last Last", country: "DK", level: "Gold", year: 2024 },
  { title: "Be Honest", credit: "Jorja Smith ft. Burna Boy", country: "DK", level: "Gold", year: 2024 },
  { title: "It's Plenty", country: "UK", level: "Silver", year: 2024 },
  { title: "African Giant", album: true, country: "FR", level: "Platinum", year: 2024 },
  { title: "Rollin'", credit: "Mist ft. Burna Boy", country: "UK", level: "Silver", year: 2024 },
  { title: "Alone", country: "UK", level: "Silver", year: 2024 },
  { title: "City Boys", country: "FR", level: "Gold", year: 2024 },
  { title: "City Boys", country: "UK", level: "Silver", year: 2024 },
  // On the release row since the snapshot, never logged: RMNZ (RadioScope
  // table 2052) "Burna Boy | City Boys | Gold | 2024-06-13", read 17 Sep 2026.
  { title: "City Boys", country: "NZ", level: "Gold", year: 2024, date: "2024-06-13" },
  // Logged 23 Nov 2026 — Portugal Platinum for "For My Hand", a new plaque.
  // AFP/Audiogest's emailed reply to a fan, relayed by Paul: "For My Hand:
  // Platinum (12 July 2024)" (see the release row).
  { title: "For My Hand", credit: "feat. Ed Sheeran", country: "PT", level: "Platinum", year: 2024, date: "2024-07-12" }, // Audiogest: "Platinum (12 July 2024)"

  // "On the Low" awards that were confirmed at the body on 27 Aug 2026 but had
  // never been logged here. The UK/CA/DK/AU/NZ rows were already present above.
  { title: "On the Low", country: "CH", level: "Platinum", year: 2023 },
  { title: "On the Low", country: "FR", level: "Diamond", year: 2022, date: "2022-07-14" }, // SNEP date de constat, on the release row
  { title: "On the Low", country: "US", level: "Gold", year: 2022 },
  { title: "On the Low", country: "UK", level: "Silver", year: 2020, date: "2020-10-16" }, // BPI escalation, on the release row

  // "African Giant" in the UK — read at BPI's own register on 14 Sep 2026
  // (certified-awards.bpi.co.uk/format/3/artist/4398/title/13134, certification
  // history: Silver 18 September 2020, Gold 22 July 2022). The release row
  // already carried the Gold; neither award event had ever been logged here.
  // The Silver was his first BPI-certified ALBUM (Love, Damini's Silver came
  // 10 Feb 2023, I Told Them's 22 Dec 2023, Twice as Tall's 6 Mar 2026) — not
  // his first BPI award, and NOT "the first certified Nigerian album": Sade's
  // Diamond Life was BPI 4× Platinum by 1987 and Keziah Jones's Blufunk was
  // SNEP Double Or on 27/06/2000. The "22 September 2020" that circulates is
  // the date of the press coverage, not the award.
  { title: "African Giant", album: true, country: "UK", level: "Silver", year: 2020, date: "2020-09-18" },
  { title: "African Giant", album: true, country: "UK", level: "Gold", year: 2022, date: "2022-07-22" },

  // GLF/Grammotex, read 27 Aug 2026. All four certified 2023-08-16.
  { title: "On the Low", country: "SE", level: "Platinum", year: 2023, date: "2023-08-16" },
  { title: "Ye", country: "SE", level: "Platinum", year: 2023, date: "2023-08-16" },
  { title: "African Giant", album: true, country: "SE", level: "Gold", year: 2023, date: "2023-08-16" },
  { title: "Gbona", country: "SE", level: "Gold", year: 2023, date: "2023-08-16" },
  // SNEP's register (read 16 Sep 2026) holds ONE Last Last row: "Diamant | Date
  // de constat 02/11/2023" — no Or or Platine step, so the 2023 event is the
  // Diamond itself, which this log had typed as Platinum.
  { title: "Last Last", country: "FR", level: "Diamond", year: 2023, date: "2023-11-02" },
  // RMNZ (RadioScope, read 16 Sep 2026): Gold 2022-09-08, Plat x1 2022-12-08,
  // Plat x2 2023-12-21, Plat x3 2026-03-05. The 2023 event is the 2× Platinum;
  // the Gold and first Platinum are 2022 rows, below.
  { title: "Last Last", country: "NZ", level: "Platinum", x: 2, year: 2023, date: "2023-12-21" },
  { title: "Own It", credit: "Stormzy ft. Ed Sheeran & Burna Boy", country: "UK", level: "Platinum", x: 3, year: 2023 },
  { title: "Ye", country: "US", level: "Platinum", year: 2023 },
  { title: "Location", credit: "Dave ft. Burna Boy", country: "DK", level: "Platinum", year: 2023 },
  { title: "Gbona", country: "PT", level: "Gold", year: 2022 },
  { title: "Last Last", country: "NZ", level: "Platinum", year: 2022, date: "2022-12-08" }, // RMNZ 2022-12-08
  { title: "Last Last", country: "NZ", level: "Gold", year: 2022, date: "2022-09-08" }, // RMNZ 2022-09-08
  { title: "Love, Damini", album: true, country: "UK", level: "Silver", year: 2023, date: "2023-02-10" },
  // BPI title/9614: certification history "22 December 2023 — Silver" (read
  // 18 Sep 2026); the log had it under 2024.
  { title: "I Told Them…", album: true, country: "UK", level: "Silver", year: 2023, date: "2023-12-22" },
  // BPI album page, read 16 Sep 2026: "01 December 2023 Gold | 10 February
  // 2023 Silver" — the Gold step was on the release row but never in this log.
  { title: "Love, Damini", album: true, country: "UK", level: "Gold", year: 2023, date: "2023-12-01" },
  // SNEP register, read 16 Sep 2026: "ALONE | BURNA BOY | Or | Date de constat
  // 26/10/2023" — on the release row, absent from this log until now.
  { title: "Alone", country: "FR", level: "Gold", year: 2023, date: "2023-10-26" },
  { title: "Gbona", country: "UK", level: "Gold", year: 2026 },
  { title: "Love, Damini", album: true, country: "DK", level: "Gold", year: 2023 },
  { title: "Love, Damini", album: true, country: "NL", level: "Gold", year: 2022, date: "2022-11-03" }, // NVPI: "3-11-2022", read 16 Sep 2026
  { title: "Last Last", country: "US", level: "Platinum", year: 2023 },
  { title: "Collateral Damage", country: "FR", level: "Gold", year: 2023 },
  { title: "On the Low", country: "UK", level: "Gold", year: 2023, date: "2023-04-07" }, // BPI escalation, on the release row
  { title: "For My Hand", credit: "feat. Ed Sheeran", country: "UK", level: "Gold", year: 2023 },
  // BPI's title page (re-read 23 Sep 2026) prints the ladder: 07 Jun 2019 Gold,
  // 02 Aug 2019 Platinum, 10 Apr 2020 2x, 08 Oct 2021 3x, 05 May 2023 4x,
  // 23 May 2025 5x. The 2023 event is the 4x PLATINUM; this row said "4x Gold".
  { title: "Location", credit: "Dave ft. Burna Boy", country: "UK", level: "Platinum", x: 4, year: 2023, date: "2023-05-05" },
  { title: "For My Hand", credit: "feat. Ed Sheeran", country: "CA", level: "Platinum", year: 2023 },
  { title: "Gum Body", credit: "feat. Jorja Smith", country: "CA", level: "Gold", year: 2023 },
  { title: "Love, Damini", album: true, country: "CA", level: "Gold", year: 2023 },
  { title: "Last Last", country: "CA", level: "Platinum", x: 2, year: 2023 },
  { title: "It's Plenty", country: "CA", level: "Gold", year: 2023 },
  { title: "Location", credit: "Dave ft. Burna Boy", country: "FR", level: "Platinum", year: 2023, date: "2023-05-18" }, // SNEP, Wayback capture (sweep-2026-09-23.md)
  { title: "Be Honest", credit: "Jorja Smith ft. Burna Boy", country: "AU", level: "Platinum", year: 2023 },
  { title: "Anybody", country: "UK", level: "Silver", year: 2023 },
  { title: "Ginger", credit: "Wizkid ft. Burna Boy", country: "UK", level: "Silver", year: 2023 },
  { title: "Simmer", credit: "Mahalia ft. Burna Boy", country: "UK", level: "Gold", year: 2023 },
  { title: "Ye", country: "UK", level: "Platinum", year: 2023 },
  { title: "Location", credit: "Dave ft. Burna Boy", country: "CH", level: "Platinum", x: 2, year: 2023 },
  { title: "African Giant", album: true, country: "DK", level: "Gold", year: 2023 },
  { title: "Love, Damini", album: true, country: "SE", level: "Gold", year: 2023 },
  { title: "Love, Damini", album: true, country: "FR", level: "Gold", year: 2023 },
  { title: "Ginger", credit: "Wizkid ft. Burna Boy", country: "CH", level: "Gold", year: 2023 }, // was logged Platinum; the register prints Gold — see the release row
  { title: "Last Last", country: "AU", level: "Platinum", year: 2023 },
  { title: "On the Low", country: "AU", level: "Gold", year: 2023 },
  { title: "For My Hand", credit: "feat. Ed Sheeran", country: "AU", level: "Gold", year: 2023 },
  // IFPI Schweiz's Edelmetall card: Jahr 2023, Platin — the log said Gold (17 Sep 2026).
  { title: "Gbona", country: "CH", level: "Platinum", year: 2023 },
  // "Last Last" ZA Platinum, 2023 — taken off on 21 Nov 2026 with its release
  // row, on the owner's word, until he finds a source (see the release row: no
  // register or source was ever named, and RiSA's register holds no row). To
  // restore: { title: "Last Last", country: "ZA", level: "Platinum", year: 2023 }.
  { title: "Last Last", country: "CH", level: "Platinum", year: 2023 },
  { title: "Ye", country: "CH", level: "Platinum", year: 2023 },
  { title: "For My Hand", credit: "feat. Ed Sheeran", country: "CH", level: "Gold", year: 2023 },
  { title: "My Oasis", credit: "Sam Smith ft. Burna Boy", country: "AU", level: "Gold", year: 2023 },
  { title: "Dai Dai", credit: "Shakira & Burna Boy", country: "ES", level: "Platinum", year: 2026 },
  // Promusicae's register, read 28 Sep 2026: "2 × Discos de Platino", 2026 week
  // 39 (see the release row). The Platino above stays: this log appends.
  { title: "Dai Dai", credit: "Shakira & Burna Boy", country: "ES", level: "Platinum", x: 2, year: 2026 },
  { title: "Dai Dai", credit: "Shakira & Burna Boy", country: "FR", level: "Platinum", year: 2026 },
  { title: "Location", credit: "Dave ft. Burna Boy", country: "SE", level: "Platinum", year: 2026 },
  { title: "Dai Dai", credit: "Shakira & Burna Boy", country: "SK", level: "Platinum", year: 2026 },
  // Gold→Platinum upgrade, verified in AFP/Audiogest's own week-31 2026 PDF
  // (Top 200 Singles, pos. 1, Gal. "PL", 11th week on top).
  { title: "Dai Dai", credit: "Shakira & Burna Boy", country: "PT", level: "Platinum", year: 2026 },
  // AFP/Audiogest's week-39 TOP, read 29 Sep 2026: "2PL" (see the release row).
  // The Platina above stays: this log appends.
  { title: "Dai Dai", credit: "Shakira & Burna Boy", country: "PT", level: "Platinum", x: 2, year: 2026 },
  // AFP/Audiogest's week-44 TOP, read 4 Nov 2026: "3PL" (see the release row).
  // The 2x above stays: this log appends.
  { title: "Dai Dai", credit: "Shakira & Burna Boy", country: "PT", level: "Platinum", x: 3, year: 2026, date: "2026-10-27" }, // Audiogest's full list, 25 Nov 2026: "3 | Platinum | 27/10/2026"
  // Announced by the BRIT Awards' own account (#BRITcertified), 7 Aug 2026.
  { title: "Dai Dai", credit: "Shakira & Burna Boy", country: "UK", level: "Silver", year: 2026 },
  // Silver -> Gold on the BPI register's award card, "Latest Certification
  // 25.09.2026" (see the release row). The Silver above stays: this log appends.
  { title: "Dai Dai", credit: "Shakira & Burna Boy", country: "UK", level: "Gold", year: 2026, date: "2026-09-25" },
  // 225th: gold badge ("Zlatý singl") on ČNS IFPI's own Singles Digital Top 100,
  // week 32/2026. The row prints no count; 2.5M subscription streams is the Gold
  // threshold in ČNS IFPI's rules (Platinum 5M). Re-read 16 Sep 2026, week
  // 37/2026: still "Zlatý singl" at No. 13 — a reported upgrade was not on the body.
  // Platinum from week 42/2026 (read 21 Oct 2026): the row at the end of this log.
  { title: "Dai Dai", credit: "Shakira & Burna Boy", country: "CZ", level: "Gold", year: 2026 },
  // Gold→Platinum upgrade — verified at MAHASZ's own register search
  // (slagerlistak.hu/arany-es-platinalemezek/kereso) 14 Aug 2026, which returns
  // the row under Platinalemez and nothing under Aranylemez. An upgrade, so the
  // worldwide plaque total stays put while Platinum crosses 100; the HU Gold
  // row above stays, per the append-never-rewrite rule.
  { title: "Dai Dai", credit: "Shakira & Burna Boy", country: "HU", level: "Platinum", year: 2026 },
  // FIMI week 33/2026 — read at the register's own search endpoint
  // (fimi.it/ajax/filter-certificazioni.php, formato=2&year=2026): "DAI DAI /
  // SHAKIRA & BURNA BOY / COLUMBIA-ATLANTIC / oro / Singoli Online". Burna's
  // second Italian certification, after Jerusalema (Remix)'s 4x Platinum.
  { title: "Dai Dai", credit: "Shakira & Burna Boy", country: "IT", level: "Gold", year: 2026 },

  // AFP/Audiogest (Portugal), verified at the body 27 Aug 2026. Portugal has no
  // standalone award register, but the ANNUAL "TOP AFP/AUDIOGEST" reports carry
  // the same "Gal." column as the weeklies and run thousands of positions deep,
  // so they serve as one. Two calibrations make them datable: the column is
  // frozen at the period end -- 11 titles awarded OU between 8 Jan and 11 Mar
  // 2021 are all still blank in the TOP Anual 2020, published 26 Mar 2021 -- and
  // a title missing from a report may simply sit below its cut, since the annuals
  // vary from 200 to 10000 deep. Never charting is not evidence either way: the
  // weekly Top 200 only badges titles it already lists.
  //   "Own It"   blank in TOP Anual 2019 (2824) -> OU in TOP Anual 2020 (244)
  //   "Location" blank in TOP Anual 2019 (698)  -> OU in TOP Anual 2020 (568);
  //              Khalid's "Location" sits blank three lines below at 571, so this
  //              is matched on the credit, not the title
  //   "Gbona"    blank through TOP Anual 2020 (1940) -> OU in TOP Anual 2022
  //              (1555). The 2021 annual stops at 1000, so 2021 and 2022 cannot
  //              be split; the year recorded here is the later bound, and the
  //              2023 previously recorded was not supportable.
  //   "We Pray"  OU in the Semana 08 de 2025 weekly (168), week of 14-20 Feb
  //              2025 -- the one of the four that the weeklies do settle.
  { title: "Own It", credit: "Stormzy ft. Ed Sheeran & Burna Boy", country: "PT", level: "Gold", year: 2020, date: "2020-09-07" }, // Audiogest's full list, 25 Nov 2026: "07/09/2020"
  { title: "Location", credit: "Dave ft. Burna Boy", country: "PT", level: "Gold", year: 2020 },

  // AFP/Audiogest's March 2026 monthly batch, read off Audiogest's own award
  // cards on 28 Aug 2026. Portugal announces off-chart awards this way and
  // nowhere else: "Wgft" never carried a Gal. badge in the four weeks it
  // charted, so neither the weekly TOP nor an annual could ever have shown it.
  // AFP prints the title "Wgft", not "WGFT".
  { title: "WGFT", credit: "Gunna ft. Burna Boy", country: "PT", level: "Gold", year: 2026, date: "2026-03-17" }, // Audiogest's full list, 25 Nov 2026: "17/03/2026"
  // AFP/Audiogest's APRIL 2026 monthly batch ("Galardões de Ouro de Abril de
  // 2026", Audiogest's Facebook post of 11 May 2026: "City Boys / Burna Boy /
  // Warner Music"), read 18 Sep 2026 from Paul's screenshots of the post —
  // logged out, facebook.com serves only the newest ~10 photos, so the April
  // card was out of reach when the March one was read on 28 Aug. The song was
  // not charting in Portugal in 2026, so no weekly TOP could have badged it.
  { title: "City Boys", country: "PT", level: "Gold", year: 2026, date: "2026-04-02" }, // Audiogest's full list, 25 Nov 2026: "02/04/2026"
  // AFP/Audiogest's award card for "Alone" (Burna Boy / Universal, Ouro), on
  // Audiogest's Facebook, read 30 Sep 2026 (see the release row). No batch date.
  { title: "Alone", country: "PT", level: "Gold", year: 2026, date: "2026-08-21" }, // Audiogest's full list, 25 Nov 2026: "21/08/2026"

  // 31 Aug 2026 — both of these were on the RELEASE and missing from this log,
  // so the by-year figures ran two short. The site's own updates feed recorded
  // them the day they happened ("A French Diamond and a Polish Gold on the same
  // day"): SNEP upgraded "Dai Dai" from Platinum to Diamant at 50 million
  // equivalent streams, and ZPAV entered it on Poland's złote płyty list.
  //
  // France APPENDS, per the append-never-rewrite rule — the Gold and Platinum
  // rows above stay, so this country now logs three events for one plaque.
  // Poland had no row here at all.
  { title: "Dai Dai", credit: "Shakira & Burna Boy", country: "FR", level: "Diamond", year: 2026, date: "2026-08-27" }, // SNEP date de constat, on the release row
  // Platinum from 21 Oct 2026 (ZPAV's register, read 22 Oct 2026): the row at the end of this log.
  { title: "Dai Dai", credit: "Shakira & Burna Boy", country: "PL", level: "Gold", year: 2026 },
  // Same day, read at the body: IFPI Austria's Gold & Platin database returns
  // "Shakira & Burna Boy | Dai Dai | Single | PLATIN | Sony | 03.09.2026".
  { title: "Dai Dai", credit: "Shakira & Burna Boy", country: "AT", level: "Platinum", year: 2026, date: "2026-09-03" },
  // Greece, Gold -> Platinum, read 16 Sep 2026 at IFPI Greece's own chart page
  // (ifpi.gr/digital_ien.html — Digital Singles Chart (International), Week
  // 36/2026): row 1, "Shakira, Burna Boy | Dai Dai | Sony-Warner |
  // USQX92602560 | P | 1 | 13 | 1 | 2026_35". The Award column is unlabelled;
  // "P" is the tier above the "G" the site carried. An upgrade, so the
  // worldwide total stays put; the GR Gold row above stays. The page is
  // overwritten weekly, so the row is preserved in docs/sourcing/GREECE-2026-W36.md.
  { title: "Dai Dai", credit: "Shakira & Burna Boy", country: "GR", level: "Platinum", year: 2026 },
  // 19 Sep 2026 — Belgium. Ultratop's 2026 singles award list prints "Shakira x
  // Burna Boy / Dai dai / 10/08/2026: Goud". Ultratop is the only publisher of
  // BRMA's awards and sits behind a Cloudflare "verify you are human" wall that
  // this site's tooling never completes, so the row was read from Paul's own
  // browser (ultratop.be/nl/goud-platina/2026/singles). Fourteenth country.
  { title: "Dai Dai", credit: "Shakira & Burna Boy", country: "BE", level: "Gold", year: 2026, date: "2026-08-10" },
  // 20 Sep 2026 — Sweden. Grammotex (the GLF/Ifpi Sverige register, http only):
  // "SHAKIRA & BURNA BOY — DAI DAI", Platina, cert.nr 11317, awarded 2026-09-18.
  // The record id came from Sverigetopplistan's own chart markup (data-sart=
  // 15311162), so the record was opened directly; no Guld step is listed.
  // Fifteenth country. Provenance caveat as for every Swedish row (GLF ≠ Ifpi).
  { title: "Dai Dai", credit: "Shakira & Burna Boy", country: "SE", level: "Platinum", year: 2026, date: "2026-09-18" },
  // 22 Sep 2026 — Canada. Music Canada's own database: "September 21, 2026 ·
  // Double Platinum Single · Shakira, Burna Boy · Dai Dai · Sony Music Latin /
  // Sony Music Entertainment Canada Inc." One row, straight to 2×. Sixteenth
  // country for the song.
  { title: "Dai Dai", credit: "Shakira & Burna Boy", country: "CA", level: "Platinum", x: 2, year: 2026, date: "2026-09-21" },
  // 23 Sep 2026 — Germany. BVMI's own database: "Shakira & Burna Boy | Dai Dai |
  // 2026 | Single | 1x Gold | Sony Music Entertainment Germany GmbH | Epic".
  // Seventeenth country for the song.
  { title: "Dai Dai", credit: "Shakira & Burna Boy", country: "DE", level: "Gold", year: 2026 },
  // 4 Oct 2026 — Denmark. First read on Hitlisten, IFPI Danmark's own Track
  // Top-40, "Uge 38 - 2026": "SHAKIRA & BURNA BOY | DAI DAI | SONY MUSIC | GULD"
  // (week 37: no badge). Dated 15 Oct 2026 from IFPI Danmark's own register
  // (http://ifpi.dk/certificeringer-0): "29.09.2026. | Shakira, Burna Boy | Dai
  // Dai | Sony Music | Track | Guld". Eighteenth country for the song.
  { title: "Dai Dai", credit: "Shakira & Burna Boy", country: "DK", level: "Gold", year: 2026, date: "2026-09-29" },
  // 7 Oct 2026 — Colombia, Gold → Platinum, and Turkey, Diamond: both label-
  // issued (owner's ruling, 7 Oct 2026), read off Sony Music's "FIFA World Cup
  // Official Song 2026" plaque presented to Shakira in Madrid in early October
  // (PLATINUM: Colombia; DIAMOND: Brazil, France, Turkey) and, for Turkey, Sony
  // Music Türkiye's own "DIAMOND SINGLE … 75,000 units" graphic. No award date
  // is printed, so neither row carries a `date`; the Gold row above stays as
  // the step it was. Nineteenth country for the song (Turkey).
  { title: "Dai Dai", credit: "Shakira & Burna Boy", country: "CO", level: "Platinum", year: 2026, body: "Sony Music" },
  { title: "Dai Dai", credit: "Shakira & Burna Boy", country: "TR", level: "Diamond", year: 2026, body: "Sony Music Türkiye" },
  // 7 Oct 2026 — US, RIAA Latin 6x -> 19x Platino. RIAA's own database, award
  // 454813: "SHAKIRA & BURNA BOY | DAI DAI | SONY LATIN | SINGLE | October 6,
  // 2026", badge "LA level 19"; its timeline: "October 6, 2026 | 19X PLATINO"
  // (see the release row). An upgrade, so the plaque count holds; the 2x and
  // 6x rows above stay. 10x and over reads Diamante (Paul, 16 Dec 2026).
  { title: "Dai Dai", credit: "Shakira & Burna Boy", country: "US", level: "Diamond", platinums: 19, year: 2026, date: "2026-10-06", body: "RIAA Latin" }, // RIAA database: "19X PLATINO, October 6, 2026"
  // 21 Oct 2026 — Czechia, Gold -> Platinum. ČNS IFPI's own CZ Singles Digital
  // Top 100, week 42/2026 (ifpicr.cz/hitparada/30): "Dai Dai | SHAKIRA & BURNA
  // BOY - SONY MUSIC | Platinový singl", No. 29; week 41 read "Zlatý singl"
  // (see the release row). The chart prints no award date, so no `date`. An
  // upgrade, so the plaque count holds; the CZ Gold row above stays.
  { title: "Dai Dai", credit: "Shakira & Burna Boy", country: "CZ", level: "Platinum", year: 2026 },
  // 22 Oct 2026 — Poland, Gold -> Platinum. ZPAV's own platynowe płyty list
  // (olis.pl/api/search, subcategory 7): "Shakira, Burna Boy | Dai Dai | Sony
  // Music Entertainment | singiel", date_1 2026-10-21, the 1× step (see the
  // release row). An upgrade, so the plaque count holds; the PL Gold row above
  // stays.
  { title: "Dai Dai", credit: "Shakira & Burna Boy", country: "PL", level: "Platinum", year: 2026, date: "2026-10-21" }, // ZPAV: "data przyznania 21.10.2026"
  // 13 Nov 2026 — UK Silver for "Sekkle Down" (feat. J Hus), a new plaque. The
  // BPI register's own award card, "Latest Certification 13.11.2026 | Award
  // Silver", read by Paul by hand (see the release row).
  { title: "Sekkle Down", credit: "feat. J Hus", country: "UK", level: "Silver", year: 2026, date: "2026-11-13" }, // BPI: "Latest Certification 13.11.2026"
  // 18 Nov 2026 — New Zealand Gold for "Dai Dai", a new plaque. RMNZ's own
  // register (RadioScope table 2052): "Shakira And Burna Boy | Dai Dai | Gold |
  // 2026-10-22", its only Dai Dai row (see the release row). Dated by the
  // register; the batch was posted after the 11 Nov read.
  { title: "Dai Dai", credit: "Shakira & Burna Boy", country: "NZ", level: "Gold", year: 2026, date: "2026-10-22" }, // RMNZ: "Dai Dai | Gold | 2026-10-22"
  // 20 Nov 2026 — Canada, Gold -> Platinum for "Ginger" (Wizkid ft. Burna Boy).
  // Music Canada's own register: "November 20, 2026 | Platinum Single |
  // Wizkid, Burna Boy | Ginger" (see the release row). An upgrade, so the
  // plaque count holds. The Gold step, "December 13, 2022", has no row in this
  // log.
  { title: "Ginger", credit: "Wizkid ft. Burna Boy", country: "CA", level: "Platinum", year: 2026, date: "2026-11-20" }, // Music Canada: "November 20, 2026 | Platinum Single"
  // 21 Nov 2026 — Portugal Platinum for "Last Last", a new plaque, awarded in
  // October 2026. AFP/Audiogest's card of October's Platinum awards, posted 21
  // Nov 2026: "1ª PLATINA | Last Last | Burna Boy | Warner Music" (see the
  // release row). The card prints no day; the day is from Audiogest's emailed
  // reply to a fan, relayed by Paul on 23 Nov 2026: "Last Last: Platinum (2
  // October 2026)" (see "On the Low"'s release row).
  { title: "Last Last", country: "PT", level: "Platinum", year: 2026, date: "2026-10-02" }, // Audiogest: "Platinum (2 October 2026)"
  // 23 Nov 2026 — Portugal Gold for "On the Low", a new plaque. The reply said
  // "On the Low: Gold (2 June 2026)"; Audiogest's full list of 25 Nov 2026
  // prints the issue date 02/06/2021, so the row sits in 2021 (see the release
  // row).
  { title: "On the Low", country: "PT", level: "Gold", year: 2021, date: "2021-06-02" }, // Audiogest's full list: "02/06/2021"
  // 25 Nov 2026 — Audiogest's full list of every certification it has issued
  // for Burna Boy (see "On the Low"'s release row): two upgrades, both issued
  // 12 Jul 2024. Upgrade rows append, so the earlier Golds (2022, 2020) stay.
  { title: "Gbona", country: "PT", level: "Platinum", year: 2024, date: "2024-07-12" }, // Audiogest: "12/07/2024"
  { title: "Location", credit: "Dave ft. Burna Boy", country: "PT", level: "Platinum", x: 2, year: 2024, date: "2024-07-12" }, // Audiogest: "12/07/2024"
  // 9 Dec 2026 — Belgium, Gold -> Platinum for "Dai Dai". Ultratop's 2026
  // singles list, read in Paul's own browser: "Shakira x Burna Boy | Dai dai |
  // 10/08/2026: Goud | 24/11/2026: Platina" (see the release row). An upgrade,
  // so the plaque count holds; upgrade rows append, so the Gold row stays.
  { title: "Dai Dai", credit: "Shakira & Burna Boy", country: "BE", level: "Platinum", year: 2026, date: "2026-11-24" }, // Ultratop: "24/11/2026: Platina"
  // 9 Dec 2026 — New Zealand Gold for "Bank On It", a new plaque. RMNZ's own
  // register (RadioScope table 2052): "Burna Boy | Bank On It | Gold |
  // 2026-12-03", its only Bank On It row (see the release row). Dated by the
  // register; the batch was posted after the 18 Nov read.
  { title: "Bank On It", country: "NZ", level: "Gold", year: 2026, date: "2026-12-03" }, // RMNZ: "Bank On It | Gold | 2026-12-03"
  // 9 Dec 2026 — Italy, Gold -> Platinum for "Dai Dai". FIMI's own register:
  // "DAI DAI | SHAKIRA & BURNA BOY | platino 1° | Settimana 49 | Anno 2026"
  // (see the release row). The register prints a week, not a day, so no
  // `date`. An upgrade, so the plaque count holds; upgrade rows append, so the
  // Gold row (week 33) stays.
  { title: "Dai Dai", credit: "Shakira & Burna Boy", country: "IT", level: "Platinum", year: 2026 },
  // 23 Dec 2026 — South Africa, 2x Platinum for "Dai Dai", on the Sony Music
  // plaque of early October (see the release row; owner's ruling). A new
  // plaque. No award date is printed, so no `date`.
  { title: "Dai Dai", credit: "Shakira & Burna Boy", country: "ZA", level: "Platinum", x: 2, year: 2026, body: "Sony Music" },
  // 2 Jan 2027 — New Zealand, Gold for "Play Play" (J Hus ft. Burna Boy). RMNZ's
  // own register: "J Hus feat. Burna Boy | Play Play | Gold | 2026-12-17" (see
  // the release row). Dated by the register, so it counts in 2026, not 2027; the
  // batch was posted after the 22 Dec read. A new plaque.
  { title: "Play Play", credit: "J Hus ft. Burna Boy", country: "NZ", level: "Gold", year: 2026, date: "2026-12-17" }, // RMNZ: "Play Play | Gold | 2026-12-17"
];

// Helpers
export function tierOf(level: string): "diamond" | "platinum" | "gold" | "silver" {
  if (level === "Diamond") return "diamond";
  if (level === "Platinum") return "platinum";
  if (level === "Gold") return "gold";
  return "silver";
}

export const allItems: Release[] = [...albums, ...singles, ...features];
export const certifiedReleaseCount = allItems.length;
export const countryCount = Object.keys(COUNTRIES).length;
export function totalAwards() {
  return allItems.reduce((sum, it) => sum + it.certs.length, 0);
}

/** The four tiers, highest first: the order every tier rail prints them in. */
export const TIER_ORDER: readonly Tier[] = ["Diamond", "Platinum", "Gold", "Silver"];

/** Plaques per tier across every release, highest tier first. The
 *  /certifications hero rail and the certifications embed widget both print
 *  this, so the two cannot count a tier differently. */
export function tierCounts(): { name: Tier; count: number }[] {
  return TIER_ORDER.map((name) => ({
    name,
    count: allItems.reduce((n, item) => n + item.certs.filter((c) => c.level === name).length, 0),
  }));
}

// "Dai Dai"'s OWN certifications only — so the Dai Dai page never borrows Burna
// Boy's artist-wide 2026 total. Counts distinct country certs for the song.
// The dated by-year log counts INTERNATIONAL certifications only. The logs
// for earlier years predate Nigeria's TCSN register (relaunched Feb 2026) and
// carry international awards alone, so mixing the NG events into 2026 would
// make the year-on-year comparison read high. Nigerian plaques still count
// everywhere else: the worldwide total, the country grid, every release's row.
export const intlCertHistory = certHistory.filter((e) => e.country !== "NG");

/** Burna Boy's plaques read from the certifying body's own publication rather
 *  than a register row (`source: "announcement"`) — the copy that says every
 *  award was "read at the body's own register" names these, derived, so it
 *  cannot go on saying so over one (C-05/D-02, 4 Oct 2026). */
export const announcedPlaques = allItems.flatMap((r) =>
  r.certs.filter((c) => c.source === "announcement").map((cert) => ({ release: r, cert })),
);

/** The clause the register-rule copies add while any such plaque stands:
 *  "the body's own published chart", as for Dai Dai's Hitlisten Gold from 5 to
 *  15 Oct 2026. Empty when none does (none since IFPI Danmark's register listed
 *  that Gold), and the copy reads exactly as it did before. Reword it if an
 *  announcement that is not a chart is ever added. */
export const announcedClause = (lead: string): string =>
  announcedPlaques.length ? `${lead}the body's own published chart where its register has not yet listed the certification` : "";

/** The most recent day a certifying body's own register was read for this
 *  file. Printed on the page's sources line in place of a typed "as of" month
 *  — bump it on every body read, in the same edit as the row it changes. */
export const CERTS_VERIFIED_ON = "2027-01-02";

/** The last day EVERY register behind this file was read: the 2 Oct 2026
 *  register sweep (docs/sweeps/sweep-2026-10-02.md — "Certifications only,
 *  Burna Boy and all nineteen board artists, every issuing body the site
 *  cites"). CERTS_VERIFIED_ON moves on any body read — it moved to 4 Oct on
 *  the one IFPI Danmark / Hitlisten read for "Dai Dai"'s Danish Gold, and to
 *  7 Oct on the one RIAA read for its US 19x Platino (RIAA Latin), and to
 *  15 Oct on the Thursday sweep's IFPI Danmark register read that lists that
 *  Danish Gold (29.09.2026), and to 21 Oct on the ČNS IFPI read that printed
 *  its Czech Platinum (week 42/2026), and to 22 Oct on the ZPAV read that
 *  listed its Polish Platinum (21.10.2026), and to 4 Nov on the targeted sweep of
 *  eighteen registers that found no new plaque of his, and to 11 Nov on the
 *  targeted sweep of nineteen that found none either (his "Dai Dai" stays 2×
 *  Platino in Spain at week 45; RiSA's newest rows, read by the owner's hand
 *  that day, hold none of his), and to 13 Nov on the BPI card the owner read
 *  by hand for "Sekkle Down"'s UK Silver, and to 14 Nov on TurnTable's register
 *  and news articles, which hold nothing new of his, and to 15 Nov on ARIA's
 *  year-to-date accreditation lists (downloaded by the owner), which hold none
 *  of his either, and to 18 Nov on RMNZ's register, which lists "Dai Dai"'s New
 *  Zealand Gold (2026-10-22), and to 20 Nov on the Thursday set of eleven
 *  registers, read that Friday, where Music Canada lists "Ginger" at Platinum (November 20,
 *  2026), and to 21 Nov on the BPI cards and Audiogest's card of October's
 *  Platinum awards, both read by the owner by hand, the second listing "Last
 *  Last", and to 23 Nov on Music Canada's register ("Joro" and "Brown Skin
 *  Girl", Wizkid's, at Platinum) and Audiogest's emailed reply relayed by the
 *  owner that day, which dates "On the Low"'s Portuguese Gold and "For My
 *  Hand"'s Platinum — so a pair page's "registers read" line takes
 *  this, as the board's side takes AFROBEATS_LAST_FULL_SWEEP (debug pass,
 *  5 Oct 2026). Move it with the next full sweep. */
export const CERTS_LAST_FULL_SWEEP = "2026-10-02";

/** One targeted register read: the day, and the COUNTRIES codes whose
 *  registers were read that day for Burna Boy and every board artist. */
export interface TargetedRead {
  on: string;
  codes: readonly string[];
}

/** The register reads since the last full sweep, oldest first. Since 8 Oct
 *  2026 a sweep reads only the registers that have published since the one
 *  before, each on its own publishing day (Paul): Tuesday BPI, RMNZ, IFPI
 *  Sverige, SNEP, FIMI, Promusicae and ČNS IFPI; Thursday IFPI Greece, ZPAV,
 *  IFPI Austria, IFPI Danmark and the registers that award on any day;
 *  monthly ARIA, AFP, BVMI, RiSA, TurnTable, Pro Música Colombia and Sony
 *  Music Türkiye. So no full sweep will move CERTS_LAST_FULL_SWEEP again.
 *
 *  A read is logged here whatever it found. The board's verifiedOn moves
 *  only when a read changes a plaque, so a read that found nothing new left
 *  no date on the board's side until this log (15 Oct 2026). CERTS_VERIFIED_ON
 *  is not that kind of stamp: by its own contract (above) it moves on every
 *  read of Burna Boy's registers, and every read logged here covers his. The
 *  pair pages and the /afrobeats hub print the newest day beside the full
 *  sweep's (lib/boardCadence LATEST_REGISTER_READ; Paul, 15 Oct 2026,
 *  question 2), and the hub's stamp takes it (withLatestRead). A pair page's
 *  date is the day its own figures changed, whatever was read since
 *  (lib/pageDates, 22 Dec 2026).
 *  Add the day's entry with every targeted sweep, a sweep that finds nothing
 *  included, in the same edit as any plaque it changes, and record what each
 *  register showed in docs/sweeps/targeted-sweep-<day>.md (docs/sweeps/README.md,
 *  "Targeted sweeps"). */
export const TARGETED_REGISTER_READS: readonly TargetedRead[] = [
  // The Tuesday sweep, 0 new plaques: docs/sweeps/targeted-sweep-2026-10-14.md. For
  // Slovakia, ČNS IFPI's chart 43, the surface COUNTRIES cites (ifpi.sk timed
  // out); the BPI read by Paul's hand from the newest award down to 25 Sep.
  { on: "2026-10-14", codes: ["UK", "NZ", "SE", "FR", "IT", "ES", "CZ", "SK"] },
  // The Thursday sweep: docs/sweeps/targeted-sweep-2026-10-15.md. IFPI Danmark's
  // register listed "Dai Dai"'s Gold (29.09.2026; PR #503, which moved
  // CERTS_VERIFIED_ON to this day); no new plaque elsewhere. Ultratop (BE),
  // Paul's hand check, was not read.
  { on: "2026-10-15", codes: ["GR", "PL", "AT", "DK", "US", "CA", "BR", "CH", "HU", "NO", "NL"] },
  // ČNS IFPI only, week 42/2026 of charts 30 (CZ) and 43 (SK), read in full for
  // Burna Boy and every board artist: docs/sweeps/targeted-sweep-2026-10-21.md.
  // "Dai Dai" is Platinový singl in Czechia (Gold in week 41), applied here;
  // its Slovak Platinum was already on the site; no board row on either chart.
  { on: "2026-10-21", codes: ["CZ", "SK"] },
  // ZPAV only, olis.pl/api/search, the złote, platynowe and diamentowe płyty
  // lists' newest 100 rows each, read for Burna Boy and every board artist:
  // docs/sweeps/targeted-sweep-2026-10-22.md. "Dai Dai" is on the platynowe
  // płyty list of 21.10.2026 (Gold since 26.08.2026), applied here; no board
  // row in that batch or the Gold one; no Diamond batch since 5 Aug 2026.
  { on: "2026-10-22", codes: ["PL"] },
  // Eighteen registers, read for Burna Boy and every board artist from what
  // each had published since its last logged read:
  // docs/sweeps/targeted-sweep-2026-11-04.md. No new plaque of his. Two
  // registers moved board plaques: SNEP lists Ayra Starr's "Commas" Or
  // (30/10/2026), and Promusicae (2026 week 44) and BVMI list Dave & Tems's
  // "Raindance" at Gold (AFROBEATS_VERIFIED_ON_24). RMNZ's register has added no
  // batch since 8 Oct and NVPI's none since 28 Aug; IFPI Greece's newest chart
  // is week 42. ZPAV's 4 Nov batch was not yet online; the BPI, ARIA,
  // Ultratop, RiSA and Sony Music Türkiye are the owner's hand checks. That
  // evening AFP's weekly TOP for 2026 week 44, downloaded by the owner, was read
  // in full: "Dai Dai" is 3PL, applied here (2PL since week 39); the board's two
  // rows on it, "Raindance" 3PL and "One Dance" 8PL, match.
  { on: "2026-11-04", codes: ["FR", "IT", "ES", "NZ", "SE", "CZ", "SK", "GR", "US", "CA", "BR", "AT", "DK", "CH", "HU", "NO", "NL", "DE", "PT"] },
  // Nineteen registers, read for Burna Boy and every board artist from what
  // each had published since its last logged read:
  // docs/sweeps/targeted-sweep-2026-11-11.md. No new plaque of his: Promusicae's
  // week 45 adds no "Dai Dai" award and its week-45 Top 100 Canciones still
  // prints "2x", so his Spanish plaque stays 2× Platino. One board plaque: RIAA
  // lists Ayra Starr's "Rush" at 1X Platinum (5 Nov 2026,
  // AFROBEATS_VERIFIED_ON_25). RMNZ's register has added no batch since 8 Oct
  // and NVPI's none since 28 Aug; ZPAV's batch of 4 Nov holds no board row.
  // RiSA (ZA) bars our reader (risa.org.za's robots.txt names Claude-User; the
  // origin host's copy stops at 9 Sep 2025), so the owner read it by hand the same
  // day: his screenshot of risa.org.za's list, the evidence on file in the
  // sweep's working folder (refresh-1111/risa-hand-read). Its newest rows,
  // 2026-10-21 down to 2026-10-06, hold two board plaques, Rema's "Baby (Is It
  // A Crime)" and Ayra Starr's "Last Heartbreak Song", both Gold, 2026-10-06
  // (AFROBEATS_VERIFIED_ON_26), and none of his; rows below the screenshot's
  // bottom edge were not seen. The BPI, ARIA, AFP's monthly cards, Ultratop and
  // Sony Music Türkiye are the owner's hand checks.
  { on: "2026-11-11", codes: ["FR", "IT", "ES", "CZ", "SK", "NZ", "SE", "GR", "PL", "US", "CA", "BR", "AT", "DK", "CH", "HU", "NO", "NL", "DE", "ZA"] },
  // Four registers: docs/sweeps/targeted-sweep-2026-11-13.md. The BPI (UK), read
  // by the owner by hand: his screenshot of the register's award card for
  // "Sekkle Down", Silver, "Latest Certification 13.11.2026", applied here (the
  // evidence is in the sweep's working folder, refresh-1111/certs-1113). IFPI
  // Norway, IFPI Danmark and SNEP, read for "Boom" (Major Lazer, MOTi, Ty Dolla
  // $ign, Wizkid & Kranium) after a fan post: IFPI Norway lists it at 2x
  // Platina (04/11/2026), new, applied (AFROBEATS_VERIFIED_ON_27); IFPI
  // Danmark's newest rows hold no new row (its Platin of 01.08.2017 stands) and
  // SNEP's one row is the Or of 22/06/2018, both already on the board.
  { on: "2026-11-13", codes: ["UK", "NO", "DK", "FR"] },
  // TurnTable (TCSN) only: docs/sweeps/targeted-sweep-2026-11-14.md. Its register,
  // re-read whole, has not changed since Feb 2026 (the 500 rows served are the
  // first 500 of the 21 Feb 2026 list) and holds nothing new for Burna Boy or any
  // board artist. Its news articles, ids 2041–2323 (229 readable; 54 unread), state
  // tiers for board records 25 times: 15 match the site, 10 do not, on nine
  // records. On Paul's ruling that day, TurnTable's own articles count as the
  // body's announcement, so all nine are applied, the cautious reading where two
  // articles disagree ("Fem" at Platinum) and the article's stated tier where it
  // differs from TurnTable's own formula ("Work of Art" at 9×):
  // AFROBEATS_VERIFIED_ON_28. Nothing new of his.
  { on: "2026-11-14", codes: ["NG"] },
  // ARIA only: docs/sweeps/targeted-sweep-2026-11-15.md. Its year-to-date lists
  // for 1 Jan to 31 Oct 2026, singles (499 rows, A–Z) and albums (43), which
  // the owner downloaded himself (ARIA's accreditation Dropbox is read by his
  // hand, never by an agent), every row matched on artist and on title. "Don Toliver | Secondhand | WAR | GOLD" is
  // Rema's "Secondhand" (ARIA files it under the lead act alone), applied
  // (AFROBEATS_VERIFIED_ON_29). "Raindance" (Dave, Tems) Platinum and Tyla's
  // "Chanel" Gold are already on the board. No Burna Boy, Shakira or "Dai Dai"
  // row, so "Dai Dai" held no Australian accreditation as of 31 Oct; no album
  // row for any of the twenty.
  { on: "2026-11-15", codes: ["AU"] },
  // RMNZ only: docs/sweeps/targeted-sweep-2026-11-18.md. RadioScope's tables 2052
  // (singles) and 2051 (albums), the newest rows by date down to the 8 Oct batch
  // the 11 Nov sweep ended on: five batches since, 15 Oct to 12 Nov (347 single
  // and 48 album rows), all posted after that read. "Shakira And Burna Boy | Dai
  // Dai | Gold | 2026-10-22", applied here. One more board row, Rema's "Calm
  // Down" at Plat x5 (2026-10-29; the board held 4×), applied on Paul's go of
  // 18 Nov 2026 (AFROBEATS_VERIFIED_ON_30). No other row for the twenty artists.
  { on: "2026-11-18", codes: ["NZ"] },
  // The Thursday set, eleven registers, read on Friday 20 Nov, each from what it
  // had published since 11 Nov: docs/sweeps/targeted-sweep-2026-11-20.md. Music Canada's
  // register lists "Ginger" (Wizkid, Burna Boy) at Platinum, November 20, 2026,
  // up from Gold, applied here; and two more board rows of Wizkid's the same
  // day, "Fever" Gold (new) and "Call Me Every Day" (Chris Brown, Wizkid)
  // Platinum, up from Gold (AFROBEATS_VERIFIED_ON_31). The other ten hold
  // nothing new for the twenty artists. IFPI Danmark has posted no batch dated
  // after 3 Nov; NVPI none since 28 Aug.
  { on: "2026-11-20", codes: ["GR", "PL", "AT", "DK", "US", "CA", "BR", "CH", "HU", "NO", "NL"] },
  // The BPI, read by Paul by hand on Saturday 21 Nov: his six screenshots of the
  // register sorted newest first, every award dated 20.11.2026 (49 cards) down
  // to the 13.11.2026 cards: docs/sweeps/targeted-sweep-2026-11-21.md. No card
  // for the twenty artists or a title they are credited on; the batch's one
  // Afrobeats card is Amaarae ft. Moliy's "SAD GIRLZ LUV MONEY" Gold, and
  // neither artist is on the board.
  // PT the same day, also by Paul's hand: Audiogest's card of October's
  // Platinum awards (slide 9 of 13 of its 21 Nov post), "1ª PLATINA | Last Last
  // | Burna Boy | Warner Music", applied; and Audiogest's emailed replies to a
  // fan, relayed by him, for "Essence" Gold (25 Jul 2025) and Ayra Starr's
  // "Rush" Platinum (11 Aug 2025), on his ruling (AFROBEATS_VERIFIED_ON_32).
  { on: "2026-11-21", codes: ["UK", "PT"] },
  // Monday 23 Nov: docs/sweeps/targeted-sweep-2026-11-23.md. CA: Music
  // Canada's register, read at the body from Paul's lead (his screenshot): every
  // award posted since 19 Nov (7 rows, newest first) and the search for
  // "wizkid". Its two new rows are Wizkid's "Joro" and "Brown Skin Girl" (Blue
  // Ivy, Saint Jhn, Beyoncé, Wizkid) at Platinum, November 23, 2026, each up
  // from Gold (AFROBEATS_VERIFIED_ON_33); nothing for the other nineteen.
  // PT: Audiogest's emailed replies to fans,
  // relayed by Paul and counted on his ruling of 21 Nov: Burna Boy's "On the
  // Low" Gold (2 June 2026) and "For My Hand" Platinum (12 July 2024), applied
  // here, and Rema's "Soundgasm" Gold (AFROBEATS_VERIFIED_ON_33).
  { on: "2026-11-23", codes: ["CA", "PT"] },
  // 25 Nov 2026 — Portugal: Audiogest's full list of every certification it
  // has issued for Burna Boy, plus Drake's "One Dance" (Wizkid's 8x, unchanged).
  // DK the same day: IFPI Danmark's register, pages 0 to 2 (150 rows). One batch
  // has been posted since the 20 Nov read, 19.11.2026 (28 rows). Its one board
  // row is Rema's "Calm Down" at 2xPlatin, up from Platin
  // (AFROBEATS_VERIFIED_ON_34); nothing for Burna Boy or the other eighteen.
  // docs/sweeps/targeted-sweep-2026-11-25.md.
  { on: "2026-11-25", codes: ["PT", "DK"] },
  // 9 Dec 2026 — RMNZ: RadioScope's tables 2052 (singles) and 2051 (albums),
  // their newest rows by date back to the 12 Nov batch where the 18 Nov read
  // ended. Three batches since, 19 Nov, 26 Nov and 3 Dec (187 single and 36
  // album rows), read for Burna Boy and every board artist: "Burna Boy | Bank
  // On It | Gold | 2026-12-03", applied here; no other row for the twenty.
  // Ultratop (BE) is not logged: Paul's own browser showed the 2026 singles
  // list's "Dai dai" row (24/11/2026: Platina, applied here), a hand check of
  // one row, not a read of the list. Later the same day, FIMI (IT): its
  // register's weekly batches since the 11 Nov read, weeks 46 to 49 of 2026,
  // both formats (69 awards), read for Burna Boy and every board artist: "DAI
  // DAI | SHAKIRA & BURNA BOY | platino 1° | Settimana 49", applied here; no
  // other row for the twenty; week 50 not yet posted.
  // docs/sweeps/targeted-sweep-2026-12-09.md.
  { on: "2026-12-09", codes: ["NZ", "IT"] },
  // 12 Dec 2026, on Paul's ask that day to update everything about Burna Boy
  // not updated since the last update: seventeen registers, each read from what
  // it had published since its last logged read. That is the Thursday set
  // (20 Nov), the Tuesday set (11 Nov) and BVMI (11 Nov):
  // docs/sweeps/targeted-sweep-2026-12-12.md. Nothing new for Burna Boy or any
  // board artist; every row for the twenty is already on the site at the
  // register's tier. ZPAV's olis.pl API answered this read's POST with a
  // redirect to google.com, so its three lists were read in the built-in
  // browser. IFPI Greece's week-47
  // international chart has no capture, a gap the sweep states.
  { on: "2026-12-12", codes: ["US", "CA", "BR", "NL", "CH", "HU", "GR", "PL", "AT", "DK", "NO", "FR", "ES", "CZ", "SK", "SE", "DE"] },
  // 16 Dec 2026 — IFPI Danmark's register. One batch has been posted since the
  // 12 Dec read, 08.12.2026 (42 rows). Its one board row is "Essence" (Wizkid
  // feat. Tems, Justin Bieber) at Guld, new on Wizkid's and Tems's rows
  // (AFROBEATS_VERIFIED_ON_37); nothing for Burna Boy or the other seventeen.
  // docs/sweeps/targeted-sweep-2026-12-16.md.
  { on: "2026-12-16", codes: ["DK"] },
  // 22 Dec 2026 — the Board's research: these registers read for Burna Boy and
  // every board artist, most of them matched whole from their first years. None
  // held a row the site lacked; five Nigerian certifications came from TurnTable's
  // own articles of 2024 and a misprinted credit (AFROBEATS_VERIFIED_ON_42).
  // ARIA's lists were matched on the owner's copies, to November. The BPI, RiSA,
  // AFP and Ultratop stay hand checks.
  // docs/sweeps/targeted-sweep-2026-12-22.md.
  { on: "2026-12-22", codes: ["US", "CA", "NZ", "IT", "DK", "MX", "DE", "NL", "AT", "CH", "NO", "HU", "FR", "ES", "BR", "CZ", "SK", "GR", "CAM", "CO", "NG"] },
  // 2 Jan 2027 — RMNZ's register alone. Its newest batch, dated 2026-12-17 (78
  // rows), was posted after the 22 Dec read; its one row for Burna Boy or a board
  // artist is "Play Play" (J Hus feat. Burna Boy) at Gold, new on Burna Boy's row.
  // The 10 Dec and 3 Dec batches' board rows (Master KG's "Jerusalema" Plat x1,
  // "Bank On It" Gold) were already on the site. A fan post on X was the lead.
  // docs/sweeps/targeted-sweep-2027-01-02.md.
  { on: "2027-01-02", codes: ["NZ"] },
];

/** The day this file's plaques last changed WITHOUT a register read — a
 *  plaque's provenance marked, a body or source corrected. 5 Oct 2026: "Dai
 *  Dai"'s Danish Gold marked `source: "announcement"` (C-05/D-02), which moved
 *  the methodology's exceptions and the board's off-register count while every
 *  route that prints them still said 4 Oct or older. 6 Oct 2026: two bodies'
 *  names in COUNTRIES corrected, "IFPI Switzerland" and "Pro Música Colombia"
 *  (debug pass 5 Oct, core-08, landed on the 6th), which /certifications,
 *  /compare/in, /methodology and the CSV all print. Move it with any such
 *  edit; tests/debug1004Data.test.tsx fingerprints the provenance fields and
 *  the bodies' names and fails until it is moved. The page still PRINTS
 *  CERTS_VERIFIED_ON. 7 Oct 2026: two label-issued plaques on the owner's
 *  ruling, no register read — "Dai Dai"'s Turkish Diamond (Sony Music
 *  Türkiye; Turkey added to COUNTRIES) and its Colombian Gold → Platinum
 *  (Sony Music's plaque). Also 7 Oct 2026: ten releases refiled from
 *  `features` to `singles` by Rule C (app/data/songRoles.ts) — no plaque
 *  changed, but the lead-credits view's totals and every group count did.
 *  21 Nov 2026: "Last Last"'s South African Platinum taken off on the owner's
 *  word until he finds a source — no register read, and no provenance field,
 *  so the fingerprint holds; the stamp is the read's of the same day.
 *  16 Dec 2026: "Dai Dai"'s US award prints as Diamante (19× Platino), the
 *  RIAA's 10×-and-over band named as its Diamond; no read, no plaque added.
 *  23 Dec 2026: "Dai Dai" 2× Platinum in South Africa, on the Sony Music plaque
 *  of October (owner's ruling), no register read. */
export const CERTS_EDITED_ON = "2026-12-23";

/** The date the routes that print these plaques are stamped with — the later
 *  of the read and the edit (sitemap lastmod, /certifications' dateModified). */
export const CERTS_STAMP = [CERTS_VERIFIED_ON, CERTS_EDITED_ON].sort().at(-1)!;

/** "Dai Dai" Platinum plaques beyond the US — the "Platinum in N more"
 *  rail note on the story and its Spanish twin, counted rather than typed after
 *  Greece's upgrade left the Spanish edition saying 5 while English said 6. */
export const daiDaiPlatinumMore = (allItems.find((r) => r.title === "Dai Dai")?.certs ?? []).filter(
  (c) => c.level === "Platinum" && c.c !== "US",
).length;

/** The sources line, built from COUNTRIES so a body renamed or a country added
 *  there (Ultratop for the old BEA, Greece, Colombia…) reaches the page without
 *  a retype. National IFPI groups fold into one "IFPI (Denmark, Norway, …)"
 *  item; a body that already carries its country's name ("Music Canada",
 *  "Pro-Música Brasil") prints alone. Nigeria's TCSN is listed like the rest. */
/** The body that actually issued his plaques in one country. Where every one
 *  of them names the same other issuer, that issuer is the source: Colombia's
 *  only plaque is "Dai Dai"'s Gold from Sony Music Colombia, and the sources
 *  line and the search entry named Pro Musica Colombia (its register, which
 *  lists no such award) while the row beside them said Sony (A-13, Paul,
 *  24 Sep 2026). The US keeps "RIAA": its plaques name two programmes, not one
 *  issuer. The country's own body stays in COUNTRIES, for the register link. */
export const certIssuerIn = (code: string): string => {
  const country = COUNTRIES[code];
  const issuers = new Set(allItems.flatMap((r) => r.certs.filter((x) => x.c === code).map((x) => x.body ?? country?.body)));
  return issuers.size === 1 ? ([...issuers][0] ?? country?.body ?? code) : (country?.body ?? code);
};

export const certSources = (): string => {
  const items: string[] = [];
  const ifpi: string[] = [];
  const cns: string[] = [];
  for (const [code, country] of Object.entries(COUNTRIES)) {
    const c = { ...country, body: certIssuerIn(code) };
    const acronym = c.body.match(/\(([^)]+)\)/)?.[1]; // "TurnTable (TCSN)" → TCSN
    if (/^ČNS IFPI/.test(c.body)) cns.push(c.name);
    else if (/^IFPI( |$)/.test(c.body)) ifpi.push(c.name);
    else if (c.body.toLowerCase().includes(c.name.slice(0, 3).toLowerCase())) items.push(c.body);
    else items.push(`${acronym ?? c.body} (${c.name})`);
  }
  if (ifpi.length) items.push(`IFPI (${ifpi.join(", ")})`);
  if (cns.length) items.push(`ČNS IFPI (${cns.join(", ")})`);
  return items.length > 1
    ? `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`
    : items[0] ?? "";
};

/** Every year the international log actually covers, newest first.
 *
 *  Derived, because both year rails used to hardcode [2026, 2025, 2024, 2023].
 *  The log holds 2022 and 2020 events too — including the French Diamond for
 *  "On the Low", the rarest tier on the site — and with no "All" chip they were
 *  reachable from neither layout. A literal would also have quietly stopped
 *  covering the current year on 1 Jan 2027. */
export const certHistoryYears = [...new Set(intlCertHistory.map((e) => e.year))].sort(
  (a, b) => b - a,
);

/** International certifications logged in one year: rows of the dated log, so
 *  an upgrade counts again (a Gold and a later Platinum in one country are two).
 *  Not a plaque count: copy that prints it says "certifications"
 *  (tests/liveDebug1007.test.tsx). */
export const intlCertsInYear = (year: number) =>
  intlCertHistory.filter((e) => e.year === year).length;

/** The best year before `year`, as [year, count] — or null if there is none. */
export const bestIntlYearBefore = (year: number): [number, number] | null => {
  const prior = certHistoryYears.filter((y) => y < year);
  if (!prior.length) return null;
  return prior
    .map((y) => [y, intlCertsInYear(y)] as [number, number])
    .sort((a, b) => b[1] - a[1])[0];
};

/** International certifications awarded in a given calendar year — the "most
 *  in one year" record on /records/firsts derives from this rather than
 *  freezing at the threshold it crossed. */
export const certsInYear = (year: number) =>
  intlCertHistory.filter((e) => e.year === year).length;

// The plaques the song currently holds — one per country at its highest tier,
// same convention as totalAwards(). Counted off the release list rather than
// the dated log: France's Gold-then-Platinum upgrade gives the log two rows
// for one plaque, and this figure sits beside the badge row it must match.
export const daiDaiCertCount =
  allItems.find((r) => r.title === "Dai Dai")?.certs.length ?? 0;
