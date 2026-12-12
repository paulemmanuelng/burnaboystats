# Targeted register read — 12 December 2026 (Saturday)

Certifications only, for Burna Boy and all nineteen board artists. On 12 Dec
Paul asked for everything about Burna Boy that had not been updated since the
last update. So every register this session can read was read for what it had
published since its last logged read:

- **The Thursday set**, last read 20 Nov (`targeted-sweep-2026-11-20.md`;
  Music Canada also 23 Nov, IFPI Danmark also 25 Nov). This is IFPI Greece,
  ZPAV, IFPI Austria and IFPI Danmark, plus the registers that award on any
  day: RIAA, Music Canada, Pro-Música Brasil, IFPI Schweiz, MAHASZ, IFPI
  Norge and NVPI.
- **The Tuesday set**, last read 11 Nov (SNEP also 13 Nov). This is SNEP,
  Promusicae, ČNS IFPI for Czechia and Slovakia, and IFPI Sverige.
- **BVMI's database**, last read 11 Nov.

How the registers were read:

- Every curl read used the honest user agent,
  `burnaboystats-research/1.0 (+https://burnaboystats.com)`.
- Each host's robots.txt was read in its own step first, and its crawl delay
  was kept.
- Nothing was spoofed or logged into.
- One register, ZPAV, redirected this read's API request (see its row). It
  was read in the built-in browser instead, the way a person reads it.
- The raw captures are in the session scratchpad (`reg1212/`, `se1212/`,
  `de1212/`).

**Status: nothing new for Burna Boy or any of the nineteen. No plaque changes.**

Every row that names one of the twenty is already on the site at the
register's tier. So is every row for a title one of them is credited on.
`CERTS_VERIFIED_ON` moves to 2026-12-12. The day is logged in
`TARGETED_REGISTER_READS` with the seventeen codes read: US, CA, BR, NL, CH,
HU, GR, PL, AT, DK, NO, FR, ES, CZ, SK, SE and DE.

| code | register | how it was read | newest batch read | result |
|---|---|---|---|---|
| US | RIAA, riaa.com/gold-platinum | The certification-date filter (`release_date_toggle=1&from=2026-11-20&to=2026-12-12`) and its "Show More" pages 2–10 (the admin-ajax POST): 300 rows, newest first. Then the name search for "burna boy" | certification date December 11, 2026. The 300 rows run from December 11 back to November 18 (ids default_456152 to default_457393), past the 20 Nov read's newest row, default_456297 | 0. No row in the 300 names Burna Boy or a board artist, or a title they are credited on. The name search lists his 8 titles. The newest is *Dai Dai* (Shakira & Burna Boy), October 6, 2026, as on the site |
| CA | Music Canada, musiccanada.com | Requests at least 30 s apart (robots.txt sets Crawl-delay 30): the WP REST award list modified after 23 Nov (X-WP-Total 20); the newest 40 awards by id (X-WP-Total 32,084, up from 32,064 on 20 Nov); the register's search for "burna boy" | December 11, 2026: ids 90240–90251, all Cody Johnson | 0 new. The 20 rows changed since 23 Nov hold two board rows: Wizkid's *Joro* and *Brown Skin Girl*, both Platinum on November 23, 2026 and applied that day. The rest are Cody Johnson ×13, Jay Scøtt, Don Toliver's *ATM*, Bella Kay, Clay and Friends, and K Money. His newest row on the search is *Ginger* (Wizkid, Burna Boy), Platinum, November 20, 2026, on the site |
| BR | Pro-Música Brasil, pro-musicabr.org.br/home/certificados/ | Pages 1–3 of the default listing, newest first, 40 cards a page (`curl -L` to the canonical `/home/certificados/page/N/`) | "(15363 resultados)", up from 15,269 on 20 Nov. The 20 Nov read's top card, Palavra Cantada's *Canções de Brincar*, is now 96th, so 95 cards sit above it | 0. None of the 95 names Burna Boy or a board artist. Two match only on a title of his, and both are other artists' songs: System Of A Down's *Question!* and Japa's *Ye* |
| NL | NVPI, goudplatina.nl | One GET of `/api/filter` with `take=200`, newest first by createdAt | 81 rows created between 10 Dec 05:00 and 11 Dec 05:00 UTC, the first since 28 Aug. The newest is CHO's *Knock Knock 4* | 0. count/total is 6,574 (6,493 on 20 Nov, so +81). None of the 81 names one of the twenty |
| CH | IFPI Schweiz, via the Swiss Hitparade's own site (swisscharts.com/edelmetall) | One GET of `/edelmetall/2026` (robots.txt: `User-agent: *`, `Allow: /`), with its award cards parsed | 38 cards for 2026 (37 on 20 Nov) | 0. The only board card is Tyla's *Chanel*, Single, Gold, which is on the board |
| HU | MAHASZ, slagerlistak.hu (arany- és platinalemezek adatbázis) | One GET of `/arany-es-platinalemezek/adatbazis/2026`, with its rows parsed | 392 rows for 2026 (327 on 20 Nov) | 0. "Shakira x Burna Boy / Dai Dai" is still Platinum with no multiplier, as on the site. One row matches only on a title of his: DESH, Young Fly and KKevin's *Rollin'*, another song |
| GR | IFPI Greece, the Award column of its digital charts (ifpi.gr) | Weeks 46, 47 and 48 of 2026. Week 48 from the live `digital_ien.html` and `digital_en.html` (Last-Modified Wed 9 Dec 2026 06:21 GMT). Weeks 46 and 47 had been replaced before this read, so they came from raw Wayback captures: week 46 for both charts (26 Nov 2026), week 47 for the local chart only (4 Dec 2026) | week 48/2026, posted 9 Dec | 0. The international chart in week 46 lists "Tems, Dave \| Raindance (feat. Tems) \| 2P" (No. 17) and "Shakira, Burna Boy \| Dai Dai \| P" (No. 51). In week 48 it lists *Raindance* at 2P (No. 25), and *Dai Dai* is out of the top 100. Both tiers are on the site. The local chart has no tracked row. **Gap: week 47's international chart has no capture** |
| PL | ZPAV, via olis.pl (oficjalna lista wyróżnień) | olis.pl's API answered this read's POST with a 302 to google.com. The POST carried the honest user agent and the XHR and CSRF headers, but not the Referer that `docs/sourcing/POLAND-OLIS.md` lists. The redirect was taken as a refusal and not retried, so the API was not used. The three lists were read in the built-in browser instead: Gold, Platinum and Diamond, each opened at "zobacz pełną listę" (its newest 100 rows), with every row's artist and title checked | Gold: 2 Dec (16 rows) and 9 Dec (7). Platinum: 2 Dec (10) and 9 Dec (2). Diamond: one row dated 13 Nov, added after the 20 Nov read | 0. There are 36 rows since 20 Nov (23 Gold, 12 Platinum, 1 Diamond), none by a tracked artist. The tracked rows in the windows are unchanged and on the site: *Dai Dai* Gold (26.08.2026) and Platinum (21.10.2026) |
| AT | IFPI Austria, ifpi.at/auszeichnungen | The newest 200 rows, `?fwp_per_page=200` (FacetWP total_rows 6,078; 6,059 on 20 Nov) | 10.12.2026: twelve rows, among them Linkin Park ×4 and Coldplay's *Viva La Vida* | 0. The 19 rows dated after 18.11.2026 (10.12 ×12, 03.12 ×6, 24.11 ×1) match the +19 in total_rows, and none is by a tracked artist. Both tracked rows in the window are on the site: *Dai Dai* PLATIN (03.09.2026) and Tyla's *Water* PLATIN (05.08.2026) |
| DK | IFPI Danmark, ifpi.dk/certificeringer-0 | Over http as before: `?page=0` and `?page=1`, 100 rows newest first | 02.12.2026 (29 rows) and 24.11.2026 (23), both posted since the 25 Nov read | 0. Neither batch has a tracked row. The only tracked row on the two pages is Rema's *Calm Down* at 2xPlatin (19.11.2026), applied on 25 Nov |
| NO | IFPI Norge, ifpi.no/trofe/trofeoversikt | Page 1 (100 rows, newest first) and `?pg=30` for the total. Then its own search, `?searchterm=`, 2 s apart, for the twenty names, Buju, and the lead acts Dave, Shakira, Coldplay and Don Toliver | 07/12/2026: six Delara singles | 0. Page 1 has 17 rows dated after 19/11/2026, none by a tracked artist. The list is now about 2,914 rows (29 pages of 100 plus 14 on page 30; 2,890 on 20 Nov). No search returns a row dated after 19/11/2026. Every row returned for a board record is on the site at the tier its trophy icon shows. The Nivå column is a multiplier, not the tier. The rows: *Location* Platina 1x, *Boom* Platina 2x, *Calm Down* Platina, *Water* Platina 1x, *Tyla+* Gull 1x |
| FR | SNEP, snepmusique.com/les-certifications/ | Pages 1–3 of the list, newest constat first (`/page/N/`, with the trailing slash). Then its artist search (`?interprete=`), 3 s apart, for the twenty names, Buju and Shakira | constats 04/12/2026 (43 rows), 27/11 (32), 20/11 (43), 13/11 (29) and 12/11 (1): 148 rows since the 06/11/2026 batch where the 13 Nov read ended | 0. None of the 148 rows is by a tracked artist. Tiakola and Jorja Smith's *Jet Lag* (Or, 27/11) and Dave and Central Cee's *Sprinter* (Diamant, 04/12) are not the board's. No artist search returns a constat after 06/11/2026. Burna Boy's 21 rows cover his 19 French records, and the newest tier of each matches the site. The newest is *Dai Dai*, Diamant (27/08/2026) |
| ES | Promusicae, elportaldemusica.es awards | Its year and week filters for 2026 weeks 46 to 50, every page (ten awards a page), and the title search for *Dai Dai* | week 49 (16 awards), week 48 (37), week 47 (25) and week 46 (19); week 50 is not yet posted | 0. The 97 awards hold none by a tracked artist. Shakira's *Bésame* (with Alejandro Sanz, week 46) and *Agua* (with Maluma, week 48) are not board records. *Dai Dai* is still 2 × Platino (week 39) |
| CZ | ČNS IFPI chart 30 (ifpicr.cz/hitparada/30) | Weeks 46–49 of 2026 by `?weekId=` (weekIds 3045–3048), all 100 rows each. Week 50 (3049) has no rows yet | week 49 of 2026 | *Dai Dai*, "Platinový singl", at Nos. 42, 46, 59 and 94, already on the site. No other Burna Boy or board row |
| SK | ČNS IFPI chart 43 (ifpicr.cz/hitparada/43) | The same weeks and weekIds, all 100 rows each. Week 50 has no rows yet | week 49 of 2026 | *Dai Dai*, "Platinový singl", at Nos. 18, 16, 16 and 27, already on the site. No other Burna Boy or board row |
| SE | IFPI Sverige, sys2.ifpi.se, read record by record | Sverigetopplistan's search (robots.txt: `Allow: /`) for 28 names: the 27 of 4 Nov plus Tiakola. Then every record found, together with the 50 read on 11 Nov, was re-read at sys2.ifpi.se (no robots.txt, HTTP 404), 2 s apart | the register's records as of 12 Dec | 0. The searches found 24 matching records, all among the 50. No record's Guld/Platina line has changed since 11 Nov |
| DE | BVMI, the Gold-/Platin-Datenbank at musikindustrie.de (POST form, `action=suche`, every select at "alle") | 23 names (the 22 of 11 Nov plus Tiakola), every result page, 3 s apart | 2026 | 0. No row was added or changed for the twenty since 11 Nov. The 2026 rows are the same four: Dave ft. Burna Boy's *Location* Gold, Dave & Tems's *Raindance* Gold, Shakira & Burna Boy's *Dai Dai* Gold, and Ardian Bujupi & Fero47's *Wie im Traum*, which matched on "Buju" and is not the board's. The 11 Nov read kept only the first page of Shakira's 39 rows; this read has all of them |

## Limits of this read

What each read can show has limits. They are stated here so that a later read
does not take a zero for more than it is.

- **IFPI Greece.** The week-47 international chart was replaced before any
  read, and the Wayback Machine holds no capture of it. An award shown only in
  that week cannot be seen. Weeks 46 and 48 show *Raindance* and *Dai Dai* at
  the tiers on the site. The chart also shows an award only for a song on
  that week's chart, and *Dai Dai* had left the international top 100 by
  week 48.
- **ZPAV.** olis.pl's API redirected this read's POST to google.com. The POST
  had no Referer header, so this does not show that the API now refuses the
  documented recipe. The redirect was taken as a refusal and not retried, and
  the public lists were read in the built-in browser. Each list's full view
  shows only its newest 100 rows. A new step on a record would show as a new
  date on its row, and no tracked row carries a date after 21.10.2026.
- **SNEP.** Its pages shift rows between requests when many share a constat
  date: page 2 repeated rows from pages 1 and 3. So the page read alone does
  not prove completeness. The artist searches do: none returns a constat
  after 06/11/2026.
- **IFPI Schweiz.** The page lists cards by artist, not by date, so the one
  card added since 20 Nov is not identified. The only board card is
  unchanged.
- **Pro-Música Brasil.** The count rose by 94 while 95 cards sit above the
  20 Nov top card, so one card may have been removed or re-filed. Neither
  changes a board row. Pro-Música Brasil and **MAHASZ** print no award dates,
  so coverage for both rests on counts and positions.
- **RIAA.** The filter's "Show More" pages run back past its start date, to
  18 Nov. The window overlaps the 20 Nov read rather than stopping at it.
- **IFPI Sverige.** Sverigetopplistan's weekly charts (41, 54, 94 and 215)
  were not read this time; the records were.
- **Not read in this pass.** TurnTable (NG), last read 14 Nov, was not read.
  The BPI, ARIA, RiSA, Audiogest, Ultratop, AFP and Sony Music Türkiye stay
  the owner's hand checks.
- **Not yet posted.** Promusicae and ČNS IFPI had not posted week 50, and
  IFPI Greece had not posted week 49.
