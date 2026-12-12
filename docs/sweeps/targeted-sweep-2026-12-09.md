# Targeted register read — 9 December 2026 (Wednesday)

Certifications, plus one chart word. The leads were three posts on X that the
owner sent as screenshots. A fan post is a lead, never a source.

| Lead | Claim |
|---|---|
| @BurnaBoyStats, 4 Dec 2026 | *Bank On It* 🇳🇿 Gold, 2026-12-03 |
| @BurnaBoyStats, 8 Dec 2026 | *Dai Dai* 🇧🇪 Platinum, 24/11/2026 |
| @mobstarrs1, 29 Nov 2026 | *No Love* (Ninho feat. Ayra Starr) 🇫🇷 Diamond |
| the owner, in chat, later on 9 Dec 2026 | *Dai Dai* 🇮🇹 Platinum |

**Status:**
- One new plaque, Burna Boy's: *Bank On It* 🇳🇿 Gold. **Applied.**
- One upgrade, Burna Boy's: *Dai Dai* 🇧🇪 Gold → Platinum. **Applied.**
- One board upgrade, Ayra Starr's: *No Love* 🇫🇷 Gold → Diamond, from SNEP's
  own post, on the owner's ruling. **Applied.**
- Later the same day, one more upgrade, Burna Boy's: *Dai Dai* 🇮🇹 Gold →
  Platinum, read in FIMI's register (see "Later on 9 Dec: FIMI" below).
  **Applied.**

## RMNZ (New Zealand): read in full since the last read

RadioScope's two certification tables, read with the honest UA:
- table 2052 (singles), from `radioscope.co.nz/2024/00/00/single-cert-search/`;
- table 2051 (albums), from `/2024/00/00/album-cert-search/`.

Both were read newest first, back to the 12 Nov batch where the 18 Nov read
ended (`targeted-sweep-2026-11-18.md`). Three batches have been posted since:

| Batch | Single rows | Album rows |
|---|---|---|
| 2026-11-19 | 64 | 7 |
| 2026-11-26 | 58 | 15 |
| 2026-12-03 | 65 | 14 |
| **Total** | **187** | **36** |

Every row was matched on artist for Burna Boy, the nineteen board artists and
Shakira. One row matched:

- "Burna Boy | Bank On It | Gold | 2026-12-03". A title search for *Bank On
  It* returns only this row, so no lower tier stands below it. RMNZ's single
  Gold is 15,000 units (`app/data/certThresholds.ts`).

There was no other row for the twenty artists.

| code | register | newest batch read | result |
|---|---|---|---|
| NZ | RMNZ via RadioScope: TablePress tables 2052 (singles) and 2051 (albums), ordered by Date Certified, newest first, the newest 400 rows of each; and table 2052's own search for "Bank On It" | the batch of 3 Dec 2026 (65 single and 14 album rows), then 26 Nov and 19 Nov, down to the 12 Nov batch the 18 Nov read ended on | "Burna Boy \| Bank On It \| Gold \| 2026-12-03", applied; no other row for the twenty board artists |

## Ultratop (Belgium): the owner's hand check

Ultratop publishes BRMA's awards. Its pages sit behind a Cloudflare "verify
you are human" check that this site's tooling never completes. The owner
opened `https://www.ultratop.be/nl/goud-platina/2026/singles` in his own
browser on 9 Dec 2026 and sent a screenshot with the URL in frame. It shows:

> Shakira x Burna Boy / Dai dai / 10/08/2026: Goud / 24/11/2026: Platina

That is the read. The Gold row is the one read on 19 Sep 2026. The list's
only Wayback capture since November (9 Nov 2026) predates the award. BRMA's
single Platinum is 40,000 units.

This was a check of one row, not a read of the whole list, so Belgium is not
logged in `TARGETED_REGISTER_READS`.

## SNEP (France): *No Love*, a conflict inside the body

SNEP's register (`snepmusique.com/les-certifications/`), read 9 Dec 2026:
- a title search for *No Love* gives four rows. Three are Dinos's *No Love*
  (Or 01/07/2021, Platine 08/09/2022, and the Diamant with Marie Plassard,
  27/02/2025);
- the fourth is "Singles | NO LOVE | NINHO FEAT. AYRA STARR | REC. 118 / JEFE
  PRODUCTIONS / WARNER MUSIC FRANCE | Or | Date de sortie 30/06/2023 | Date de
  constat 19/09/2024" (CSS class `icon-or`);
- an artist search for Ayra Starr gives five rows: *Rush* Diamant, *Hypé*
  Diamant, *Santa* Or, *No Love* Or and *Commas* Or. That is unchanged since
  the 4 Nov read.

The Wayback capture of 14 Dec 2024 (`/les-certifications/page/2/?interprete=ninho`)
shows the same *No Love* row at Or.

SNEP's own verified X account (@snep) posted on 23 Sep 2024, as the fan's
quote-post shows. The owner sent screenshots of it on 9 Dec 2026:

> Le titre « No love » de Ninho feat. Ayra Starr est certifié Single Diamant ! 💎
> 50 000 000 équivalents streams

It came with SNEP's card: "CERTIFICATION 2024 · ARTISTES · SINGLE · NINHO
FEAT. AYRA STARR · NO LOVE · DIAMANT snep · SINGLE DIAMANT · 50 000 000 EQ.
STREAMS".

The register's row and the post are the same weekly batch. 19/09/2024 was a
Thursday, and SNEP publishes each Monday a batch dated the Thursday before; 23
Sep 2024 was that Monday. So SNEP's register and its own announcement disagree
on the tier of one certification.

The rule before today (3 Oct 2026) counted a body's own post only where its
register MISSES the row. Asked, **the owner ruled "Show Diamond now"**. The
plaque is stored as `{ c: "FR", level: "Diamond", source: "announcement",
announced: { via: "its own X account", on: "2024-09-23" } }`, the same marker
as Tyla's album *Tyla* 🇫🇷 Or. The ruling is recorded in the `source` doc
comment in `app/data/afrobeats.ts` and in `AFROBEATS_VERIFIED_ON_35`.

This reverses the 15 Aug 2026 removal noted in
`ayra-starr-certifications-v1.md`. The fan lists' "Diamond" was SNEP's own
word, not a mix-up with Dinos's record.

## Billboard Hot 100: the owner's word

Billboard answers this site's tools with 402, so each chart needs the owner's
word. Asked whether any African act is charting on the Hot 100 dated 12 Dec
2026, published Tuesday 8 Dec, he answered "No African act on it".

`HOT100_CHART_DATE` moves to 2026-12-12 and `HOT100_READ_ON` to 2026-12-09.
No row moves (Tems 162 weeks, Burna Boy 73). The chart dated 5 Dec was not
read on its own, as 21 Nov was not.

## What changes

**Burna Boy**, measured before and after the edit from
`app/data/certifications.ts`:

| Measure | Before | After |
|---|---|---|
| Plaques | 255 | 256 |
| Diamond | 8 | 8 |
| Platinum | 110 | 111 |
| Gold | 102 | 102 |
| Silver | 35 | 35 |
| Countries | 27 | 27 |

Gold holds because Belgium's Gold left it while *Bank On It*'s Gold joined.
Neither plaque adds a country.

**The songs.**
- *Dai Dai* stays at 20 plaques in 20 countries. Its "Platinum in N more" rail
  note (`daiDaiPlatinumMore`) goes from 11 to 12. Belgium moves to the end of
  its list, as the newest award.
- *Bank On It* goes from 1 plaque (🇳🇬 Silver) to 2, the first outside
  Nigeria.

**The dated log** goes from 205 to 207 events, 79 to 81 of them international
ones in 2026.

**/compare** prices the New Zealand Gold at 15,000 units and Belgium at
40,000, BRMA's Platinum, up from its Gold of 20,000.

**/updates** has two lines dated 9 Dec, both `big`.

**Ayra Starr** holds 47 plaques in 13 countries. Her Diamonds go from 2 to 3,
her Golds from 17 to 16, and her off-register (announcement) plaques rise by
one.

**Stamps:**
- `CERTS_VERIFIED_ON` moves to 2026-12-09;
- `TARGETED_REGISTER_READS` gains `{ on: "2026-12-09", codes: ["NZ"] }`;
- Ayra Starr's `verifiedOn` moves to `AFROBEATS_VERIFIED_ON_35`
  (2026-12-09).

## Later on 9 Dec: FIMI (Italy), read in full since the last read

The owner wrote "dai dai is now platinum in italy". His word is the lead; the
register is the source.

FIMI's robots.txt (`*`, `Disallow:` empty) allows every reader. It was read
first, on its own. The register is the search behind
`fimi.it/top-of-the-music/certificazioni/`:
`POST fimi.it/ajax/filter-certificazioni.php`, the same endpoint as the 4 Nov
and 11 Nov reads, with the honest UA.

**The title search** (`formato=2`, year 2026, `searchtext=Dai Dai`) gives two
rows:

| Titolo | Artista | Etichetta | Distributore | Certificato | Settimana | Anno | Data di rilascio | Sezione |
|---|---|---|---|---|---|---|---|---|
| DAI DAI | SHAKIRA & BURNA BOY | COLUMBIA / ATLANTIC | SME | platino (1°) | 49 | 2026 | 15.05.2026 | Singoli Online |
| DAI DAI | SHAKIRA & BURNA BOY | COLUMBIA/ATLANTIC | SME | oro (1°) | 33 | 2026 | 15.05.2026 | Singoli Online |

The week-33 Oro is the row read on 17 Aug 2026. "Data di rilascio" is the
single's release date, not the award's. The register prints the week of the
award, not a day, so the plaque carries no `date`. FIMI's single Platinum is
200,000 units (`app/data/certThresholds.ts`).

**The weekly batches.** The last logged FIMI read was 11 Nov, which read weeks
45 and 46; week 46 had not yet been posted then. So this read took every
batch from week 46 to week 50 of 2026, for both formats: `formato=1` (Album e
compilation) and `formato=2` (Singoli).

| Week | Albums | Singles |
|---|---|---|
| 46 | 8 | 7 |
| 47 | 12 | 10 |
| 48 | 7 | 7 |
| 49 | 12 | 6 |
| 50 | none yet | none yet |
| **Total** | **39** | **30** |

Every row's artist and title fields were searched for Burna Boy, the nineteen
board artists and Shakira. The only row that matched is *Dai Dai*'s platino, week 49.
The other five singles in week 49 are Geolier feat. Anuel AA, Artie 5ive,
Anthony, Rauw Alejandro and Key-Key.

| code | register | newest batch read | result |
|---|---|---|---|
| IT | FIMI, POST fimi.it/ajax/filter-certificazioni.php: weeks 46–50 of 2026, both formats, and the 2026 title search for "Dai Dai" | week 49 (12 album and 6 single awards); week 50: none yet | "DAI DAI \| SHAKIRA & BURNA BOY \| platino 1° \| Settimana 49", applied; no other row for the twenty board artists |

### What changes with FIMI

**Burna Boy**, measured before and after this edit from
`app/data/certifications.ts`:

| Measure | Before | After |
|---|---|---|
| Plaques | 256 | 256 |
| Diamond | 8 | 8 |
| Platinum | 111 | 112 |
| Gold | 102 | 101 |
| Silver | 35 | 35 |
| Countries | 27 | 27 |

This is an upgrade, so the plaque count holds.

- ***Dai Dai*** stays at 20 plaques in 20 countries. Its "Platinum in N more"
  note (`daiDaiPlatinumMore`) goes from 12 to 13. Italy moves to the end of its
  list, as the newest award.
- **The dated log** goes from 207 to 208 events, 81 to 82 of them
  international ones in 2026. The upgrade row carries no day.
- **/compare** prices Italy at 200,000 units, FIMI's Platinum, up from its Gold
  of 100,000.
- **/updates** has three lines dated 9 Dec, all `big`. The new one is at the
  top.
- **Stamps:** `TARGETED_REGISTER_READS`' 9 Dec entry becomes `codes: ["NZ",
  "IT"]`. `CERTS_VERIFIED_ON` is already 2026-12-09.
