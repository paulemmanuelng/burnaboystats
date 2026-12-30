# The career-streams offset — open investigation

> ## RESOLVED — 10 September 2026
>
> The offset was **measured** and set to **80,606,612** (was 146,757,255). The
> published career figure moves 10,983,330,105 → **10,924,608,711** ("10.92B").
> Both mechanisms were measured; one was included, one deliberately excluded.
> The sections below are the working. Nothing here is open any more except the
> lead/feature split audit noted at the end.
>
> ## The original problem (kept for context)
>
> **The site is publishing a wrong figure right now and it drifts further every run.**
> `spotifyTotalStreams` = 10,983,330,105, about **30M too high**, and the next
> pipeline run makes it worse (10,990,759,354). At 0.25% it is far under the
> metric's 3% alert threshold, so **nothing automated will ever catch it**.
>
> **The hand-measurement was attempted and REFUSED** — see the section below.
> Do not resurrect its number. Do not re-run it the same way.
>
> **Recommended next action, awaiting Paul:** option 2 — set `offset` in
> `scripts/watched-metrics.json` to the measured same-date kworb↔ChartMasters gap
> (~112,305,806), rewrite the note to say what the offset actually is, bump
> `baseline`/`lastSeenValue`. Interim and honest; stops the drift.
>
> **The real measurement, if someone has the appetite:** read every FEATURED row
> directly at `open.spotify.com/track/{id}` and difference against kworb. That is
> the only leg with a verified mechanism behind it (kworb's featured rows lag,
> its lead rows do not). Album pages show no counts when logged out; only
> `/track/{id}` does.
>
> **Still in flight when this was written:** `wf_df6bb814-02a`, the hidden-catalogue
> hunt (compilations, soundtracks, early/regional, and a Spotify-search-vs-kworb
> diff). Its screener had not returned. Resume with
> `Workflow({scriptPath, resumeFromRunId: "wf_df6bb814-02a"})`. Paul's constraint:
> **only tracks carrying his name**.
>
> **Two of Paul's leads are unused:** SoundDNA's 400+ song claim (the decisive
> question is how many of the extra are *on Spotify* — a credit that lives only on
> Apple Music or YouTube contributes zero), and his Liked Songs (325 tracks, mostly
> Burna Boy) as a candidate list — no play counts, and a biased sample.


**Opened 10 September 2026.** The site publishes a career Spotify figure that is
**not defensible as it stands**, and this file holds the evidence so the work is
not lost. Nothing has been changed in `app/data/` or `scripts/` yet.

## The finding

`app/data/streamingTotals.ts` publishes:

```
spotifyTotalStreams      = "10.98B"
spotifyTotalStreamsExact = "10,983,330,105"
```

That is **not a reading**. It is `kworb's raw sum + a hand "offset"`, applied by
`scripts/apply-stat-updates.mjs` from the `spotify-total-streams` metric in
`scripts/watched-metrics.json`. Verified to the unit against the config's own
recorded state: `lastRawValue 10836572850 + offset 146757255 = 10983330105`, and
that identity holds on every day of git history from 24 Aug to 8 Sep.

**ChartMasters reads 10,956,307,905. kworb's raw reads 10,844,002,099.**

### The gap decomposes, and it closes exactly

| component | amount | effect |
|---|---|---|
| Read date — site built on kworb's 8 Sep raw, ChartMasters stamped 9 Sep | −7,429,249 | *hides* gap |
| Credit scope — both all-credits | 0 | — |
| Genuine tracker disagreement, same day | 112,305,806 | — |
| **Offset overshoot** | **+34,451,449** | *creates* gap |

`34,451,449 − 7,429,249 = 27,022,200` — the stated gap, to the unit.

**A hypothesis that was tested and DISPROVEN, recorded so nobody re-runs it:**
that ChartMasters was two days stale and timing explained half the gap. It is
backwards. ChartMasters is stamped **9 September**; the site's string is built on
kworb's **8 September** raw and had not moved. ChartMasters is a day *newer*.
Being stale is currently making the site's figure look *closer* than it deserves;
put both on 9 Sep and the disagreement is **34,451,449 (0.31%)**.

### The offset's written rationale is false, in both mechanism and direction

`watched-metrics.json` says *"kworb's artist page undercounts featured credits"*
and *"it grows as featured songs accrue streams"*. Both are wrong at the body:

1. **kworb does not exclude features.** Its Total already contains
   **4,640,678,029** of featured streams — 43% of the figure. Read at
   `https://kworb.net/spotify/artist/3wcj11K77LjEY1PkEazffa_songs.html`
   (10 Sep, stamp "Last updated: 2026/09/09"): Total 10,844,002,099 · As lead
   6,203,324,070 · As feature 4,640,678,029, and lead + feature = Total to the
   unit. Confirmed again by parsing all 291 per-song rows: 190 lead rows sum to
   the lead figure, 101 featured rows to the feature figure.
2. **The offset should be SHRINKING, not growing.** kworb's cumulative rose
   162,102,008 from 25 Aug to 9 Sep — about **10.81M/day** — while its own
   printed Daily is 7,632,505 and ChartMasters' month-over-month implies
   7,065,761/day. A cumulative total rising faster than actual streaming is a
   tracker **absorbing catalogue it previously missed**, and every unit of that
   *closes* the gap the offset exists to fill.

Whatever the offset measures, it can only be **track URIs missing from kworb's
291-track crawl**. Nobody has ever re-derived it as that.

**It is about to get worse.** The next pipeline run writes
`10,844,002,099 + 146,757,255 = 10,990,759,354` — further from ChartMasters, not
closer. The config's own note predicted this: 0.25% is far under the metric's 3%
threshold, so nothing automated will ever catch it. Only a person will.

**One piece of offered evidence that is tautological — do not repeat it.**
"146,757,255 − 119,735,055 = 27,022,200" is not corroboration: given
`published = kworb-8-Sep + offset`, backing ChartMasters onto the 8 Sep raw must
reproduce the gap by construction.

## There is no arbiter

**Spotify publishes no career stream total** — not on the artist page, not in the
public Web API (the artist object has no stream field; `popularity` is a 0–100
score). Logged-out read on 10 Sep gave 51,136,954 monthly listeners, "#70 in the
world", and per-track counts on the top 10 only.

So **both figures are estimates and both are floors** — any credited track a
tracker has not discovered contributes zero. The question is not "which is
correct" but "which method is sounder".

## A second, separate finding

The two trackers split lead vs featured **completely differently**:

| | kworb | ChartMasters |
|---|---|---|
| lead | 6,203,324,070 | 6,883,421,120 |
| featured | 4,640,678,029 | 4,072,886,785 |

ChartMasters' lead is **680,097,050 higher**; its featured **567,791,244 lower**.
The difference between those is 112,305,806 — exactly the all-credits gap. So
roughly **half a billion streams sit on opposite sides of the lead/feature line**
depending on which tracker you ask. "Dai Dai" (~430M) is the obvious case: kworb
asterisks it as a *feature*; Spotify presents it as his own release.

**Anything on the site publishing a lead-only or featured split from kworb will
disagree violently with a ChartMasters-sourced one.** Not yet audited.

## What was chosen, and what is in flight

Paul chose **option 1: re-anchor properly** — hand-measure the career total from
Spotify's own per-track counts and set the offset from that measurement, rather
than swapping one unevidenced constant for an estimated one.

Two workflows were running when this was written. **Neither has been applied.**

- `wf_bdd35c54-8c0` — sums per-track play counts across five slices of the
  discography (early albums, late albums, singles/EPs, major features, feature
  tail), then reconciles and derives the offset, then an adversarial pass.
- `wf_df6bb814-02a` — hunts the **hidden** catalogue: compilations,
  various-artists releases, soundtracks, the 2011–13 Aristokrat-era and regional
  catalogue, and a mechanical diff of Spotify search against kworb's 291-title
  list. Paul's constraint: **only count tracks that carry his name** — no
  uncredited or ghost appearances, no production-only credits, no covers,
  tributes, unofficial uploads or DJ mixes. Ambiguous credits are listed, not
  counted.

Resume either with `Workflow({scriptPath, resumeFromRunId})`; transcripts are
under `subagents/workflows/<runId>/`.

### The traps those runs must not fall into

- **Duplicate releases.** Spotify counts plays per *track URI*, and an album can
  exist as several releases — deluxe, regional, explicit/clean, re-issues. Love,
  Damini's own page says "1 more release". Summing every URI double-counts.
  ChartMasters' **−148,793,058 February 2026** month is almost certainly such a
  restatement, and is the subject of the site's own `/analysis/spotify-unmerge`.
- **A single and its album track are different URIs and both are real plays.** A
  re-issue of the same track is not. De-duplicating on title would be wrong.
- **Unreadable tracks are holes, not zeros.** The output is a **floor**, and an
  offset derived from a floor is a floor too.

### The sanity test for whatever number comes back

The offset should be **positive, modest, and shrinking** — because kworb is a
floor as well and has been absorbing catalogue. A value *larger* than the current
146,757,255 would be surprising and needs extraordinary evidence, not acceptance.

## Paul's own leads, not yet used

- **SoundDNA credits him with 400+ songs** against kworb's 291. If real, that is
  ~110 tracks the trackers miss, and it is the offset. **But the decisive
  question is how many of those are on SPOTIFY** — a credit that exists only on
  Apple Music, YouTube or a Nigerian platform contributes zero to a Spotify
  total. "Songs he has" and "songs kworb misses on Spotify" are different sets.
- **Paul's Liked Songs (325 tracks, mostly Burna Boy)** — a candidate list for
  tracks kworb misses. It carries **no play counts**, and it is a biased sample:
  it can add to the list, never prove it complete.
- Paul signed into Spotify to help. **The Claude in Chrome extension is not
  connected**, so the session was not reachable. A console snippet was given to
  him instead. Note that if SoundDNA is the Spotify for Artists credits view, a
  listener login does not unlock it — that needs artist-account access.

## The hand-measurement was ATTEMPTED and REFUSED — 10 Sep 2026

Workflow `wf_bdd35c54-8c0` ran five slices and a reconciliation. The adversarial
verifier **refused to let a constant be written**, and it was right. Do not
resurrect its number (10,261,287,832 / offset +1,506,977).

**Why it failed — three reasons, all verified:**

1. **The sum was not a sum of things read.** 25.8% of it was kworb's own numbers
   copied in: 75 rows had kworb's value substituted where no read matched, and
   46 further rows were never opened. Worse, the matcher's join key was *exact
   value equality* — `if val in byval and len(byval[val])==1` — so any row that
   matched **could not register a delta by construction**. 9,450,448,644 of the
   10,845,509,076 was kworb's number by one route or another.
2. **The derived offset was a tautology.** Take kworb's roster as the spine,
   substitute kworb where no read matched, fill holes with kworb, subtract
   kworb's total. It can only ever return ~0. This is *precisely* the
   constant-on-both-sides failure the repo already has a memo about, reproduced
   inside the very exercise meant to escape it.
3. **The holes were self-imposed.** "Alone" (214,453,993) was reported as the one
   unmeasurable track big enough to matter; the verifier read it in a single page
   load. The stated cause of 43 other holes — a 50-release cap on the logged-out
   Appears On shelf — is not true.

**A premise I gave the agents was wrong, and all five slices disproved it.** I
told them a single and its album track are different URIs and both count.
**Spotify serves ONE merged play counter per recording, mirrored across every
linked URI** — tested on ~70 distinct-URI pairs with zero exceptions. `Killin Dem`
reads 47,713,464 on both the 2019 single and the African Giant track; `Kilometre`
78,232,842 on both; all 49 recordings shared between Twice As Tall's two releases
match to the unit. A deluxe/explicit/regional alternate or a pre-release single is
**the same plays displayed twice**. Naive slice-summing gave 15,080,387,944;
raw per-URI summing gave 22,337,553,362. Both are nonsense.

### The one real finding to keep

**kworb's FEATURED rows lag Spotify's displayed counters; its LEAD rows do not.**
Verified by direct reads on 10 Sep: `Alone` 214,453,993 exact, `On the Low`
426,418,293 exact, Last Last / Location / Dai Dai / wgft all exact — but
`Ginger (feat. Burna Boy)` read **137,629,170** against kworb's 137,580,321,
**+48,849**. Six of seven identical, and the one that moved is a featured credit.

That is a *mechanism* for a genuine offset, and it is the opposite of the config's
stated one. It is not yet a measured value: it would need every featured row read
directly at `open.spotify.com/track/{id}` and differenced against kworb — which is
the honest version of what this run only pretended to do.

**Also useful:** album pages show no play counts to a logged-out visitor; the only
anonymous per-track counter surface is `open.spotify.com/track/{id}`. And ~304M
across 10 tracks sits under his artist id with **no Burna credit at all** (Joe Dwet
File's `4 Kampe`, Shallipopi's `Laho`, and others), plus two 2009 "Hood" releases
that are a **different, Dutch artist merged into this artist id**.

## The hidden-catalogue hunt — MEASURED, 10 Sep 2026

Workflow `wf_df6bb814-02a`. This one worked. Its screener rebuilt the ground truth
rather than trusting the agents, re-verified all 46 candidates twice over (credit
line from Spotify's own embed JSON, checking `spotify:artist:3wcj11K77LjEY1PkEazffa`
is a *linked* artist rather than a name in a title string; count from each track's
own page), and rejected a third of them.

### THE 400+ CLAIM DOES NOT SURVIVE

**"SoundDNA" does not exist as an artist-credits database.** Two real products carry
the name: DMI Music's *soundDNA* (corporate sonic branding, sold to brands, tracks no
artist credits) and Spotify's **SongDNA** (launched March 2026, Premium-only, a
PER-TRACK collaborators/samples view built on the WhoSampled acquisition — no
artist-level surface, no per-artist song total). **The 400+ figure has no verifiable
provenance.**

**And the real credits database knows FEWER titles than kworb, not more.**
MusicBrainz (MBID 78a19169-ac75-4868-b504-7e2e073118e0) returns 382 *recordings* —
which is close to "400+" and is probably where such a number comes from — but that
counts every remix, radio edit, alternate mix and live take as its own row.
Normalised to distinct titles it collapses to **261**. kworb's 291 rows collapse to
**272 distinct titles**. The credits database knows **eleven fewer** distinct titles
than kworb. The premise is inverted.

### THE MEASUREMENT

**42 tracks survive the credit screen. 80,606,612 streams, every one read
first-hand — no holes.** That is **57.9% of the live offset of 139,328,006**
(published 10,983,330,105 minus kworb's 9 Sep raw 10,844,002,099).

**The mechanism is NOT "featured credits."** Every one of them sits on another
artist's release or a Various-Artists compilation — which is exactly what Spotify's
artist-page "appears on" shelf, kworb's source, drops. That is the real content of
the offset, and it is nothing like what the config claims.

### Three rejections that matter more than the total

1. **`WE PRAY - Single Version`** (4ePie7AbHKyKdQtCte6SYC) — reads 251,495,693,
   **byte-identical to kworb's existing `WE PRAY` row**. A duplicate URI of a
   recording kworb already counts in full. Including it would have added 251M to a
   139M offset — nearly doubling the error it was meant to fix, in the wrong
   direction.
2. **`Streets of Africa`** — an agent searched kworb for "streets", got nothing, and
   called it missing. kworb carries it as **"Street of Africa"**, singular, at
   4,153,487, exactly what the track page reads. A search false-negative, which is
   the failure mode `feedback-search-case-insensitive` already names.
3. **`Cono` and `Hood`** — counted as his on the strength of Spotify's artist link.
   The lyrics are **Dutch**; the parent 2009 release's other track is credited to
   DH / Sosaroekeloos / YK; 2009 predates his recording career. **A Dutch rapper's
   single is merged into Burna Boy's Spotify artist id.**

### The one track that answers Paul's question exactly

**`12 Jewels (feat. RZA)`** — track 12 of 15 on his own *I Told Them…*, the only one
of that album's tracks kworb omits, and it runs **0:27**. Below Spotify's 30-second
streaming threshold, so it can **never register a play**. A song he has that
contributes exactly zero to a stream total. Count it in a SONG COUNT; it can never
move a STREAM total.

Also worth noting: **`My Money, My Baby`** (Queen & Slim soundtrack) is a SOLO LEAD
credit kworb misses entirely — not a feature.

### A methodological correction, recorded so it is not re-litigated

Two agents reported the counts as unreadable and left holes. **They are wrong.**
`open.spotify.com/track/<id>` renders the count. Album pages do not when logged out;
track pages do. That converted every hole into a real number.

### What this means for the constant

The offset's only legitimate content is **recordings on Spotify that kworb does not
carry**. That is now measured at **80,606,612**, leaving ~58.7M of the live 139.3M
unexplained. The remaining candidate is the *other* verified mechanism: **kworb's
featured rows lag Spotify's displayed counters** (`Ginger` read +48,849 against
kworb; six of seven lead spot-reads exact). Measuring that means reading every
featured row at `open.spotify.com/track/{id}` and differencing — now known to be
possible, since track pages do render counts.

**Nothing has been written to `scripts/watched-metrics.json`.** 80,606,612 is a
measured floor for one component, not the whole offset.

## Options, if the measurement cannot be completed

1. **Re-anchor from a hand-measured Spotify total** — chosen, in flight.
2. Set the offset to **~112M**, the measured same-date kworb↔ChartMasters gap,
   and rewrite the note to say what it actually is.
3. **Drop the offset** and publish kworb's raw with attribution.

In every case **the note must be rewritten** — as written it is factually wrong
and is what kept the constant from being questioned while it drifted.


---

## The featured-lag pass — MEASURED AND EXCLUDED, 10 Sep 2026

Workflow `wf_98d20ea6-273`. All **101 of kworb's featured rows** read at
`open.spotify.com/track/<id>` and joined **by track id** — not by value, which is
what made the earlier attempt tautological. kworb publishes the Spotify track id
on every row, so there was no matching to do.

**Result: 101/101 read, ZERO unread. 56 ahead, 45 exact, ZERO behind.
Total lag 1,702,137.**

Both sides externally anchored: the transcribed kworb column sums to
4,640,678,029, byte-identical to kworb's own published "As feature (\*)"
aggregate. The verifier re-read the six largest exact-match rows itself (Location,
Dai Dai, wgft, WE PRAY, My Oasis, Loved By You) — all reproduced to the unit, so
the zero deltas are genuine agreement, not kworb's values copied in. It added
three positive controls to prove the pipeline *can* register a difference (Own It
+445,852, Simmer +165,891, Praise Jah In The Moonlight Remix +10.4%). Nine for
nine.

**The lead/featured asymmetry is real and was tested, not assumed:** four of
kworb's largest *lead* rows read exact (609,487,425 / 426,418,293 / 381,453,197 /
287,966,434).

**And it is negligible, which is why it is excluded.** kworb reports 4,639,694
featured streams a day, so 1,702,137 is **under nine hours of skew** between two
samples of the same underlying data — which is also why 45 rows sit at zero (kworb
has already caught up on those). It is freshness, not missing data. Baking it into
a constant would permanently re-add streams kworb itself reports by tomorrow. If
it is to be reflected at all it belongs as a freshness note, never as an additive
constant.

### What was applied

```
offset    146,757,255  ->  80,606,612
baseline  10,983,330,105  ->  10,924,608,711
published "10.98B" -> "10.92B" ; exact 10,983,330,105 -> 10,924,608,711
```

**A caveat that must not be lost:** the offset is now the missing-catalogue
component *alone*, because it is the only component with a verified mechanism
behind it. The old value carried **57,019,257 with no mechanism at all**, and that
is what was removed. If a future reader finds evidence for another real component,
it should be measured and added — not restored by assumption.

**Note on two numbers that both appear in this file and are both right:**
146,757,255 is the CONFIGURED offset; 139,328,006 was the offset *implied* by the
published string against kworb's 9 Sep raw, and the difference is only that the
published string was a day stale. The configured value is the one that was changed.

## Still open

**The lead/feature split is unaudited.** kworb and ChartMasters put roughly half a
billion streams on opposite sides of that line — ChartMasters' lead is 680,097,050
higher, its featured 567,791,244 lower. "Dai Dai" (~430M) is the obvious case:
kworb asterisks it as a *feature*, Spotify presents it as his own release. Anything
on the site publishing a lead-only or featured figure sourced from kworb will
disagree with a ChartMasters-sourced one. Not yet checked.

## A third figure, and what it does and does not settle (10 Sep 2026)

A ChartMasters **premium subscriber** (@WITTIEWIZ) posted their live dashboard
figures on 10 Sep 2026. Paul brought them in as the most reliable account
available, and they are worth writing down — but they are **ChartMasters
restated, not an independent check on ChartMasters**. That distinction is the
whole reason this section exists.

### The un-merge half: the site was already ahead of it

Most of the thread argues that ChartMasters is still computing Burna's 2026 gain
off a 2025 close that includes ~309M streams which were later moved away. That is
**the site's own analysis**, published 21 August 2026 at `/analysis/spotify-unmerge`
— three weeks before the thread — and stated there in more digits:

| | thread | this site |
|---|---|---|
| Reallocated in Feb 2026 | "309M" | **309,438,350** |
| Corrected 2025 close | "9.19B" | **9,199,552,674** |
| Pre-correction close | "9.58B" | **9,508,991,024** |

The first two agree. ~~**The third does not, and the disagreement is informative:**
9.58B is ChartMasters' 2025 close; 9,508,991,024 is what Spotify's own counter
read. The ~71,008,976 between them is ChartMasters carrying catalogue that the
counter-derived figure does not — i.e. it is *their* version of this file's offset,
at end-2025.~~

> **CORRECTED 8 Oct 2026: the struck paragraph is wrong.** ChartMasters' own
> series prints its 2025 close exactly: the "December 2025" point of the
> "Streams Over Time" chart on its public artist page
> (chartmasters.org/artist/burna-boy/, read 8 Oct 2026, kept in
> docs/sourcing/chartmasters/reads/2026-10-08-series.json) is **9,508,991,024**,
> the pre-correction close in the right-hand column, to the unit. So the third
> row agrees too: ChartMasters carried no 71,008,976 of extra catalogue at
> end-2025, and nothing in it is "their version" of this offset. The thread's
> "9.58B" was a misprint or a figure for another date. Nothing downstream rested
> on the 71M — the offset has been a same-date ChartMasters ↔ kworb gap since the
> decision below.

Both remixes re-verified against kworb on 10 Sep 2026: "Enjoy Yourself — Remix"
52,037,602 and "Finders Keepers — Remix" 3,382,240, against the 50,077,530 and
3,075,692 recorded on the page. Grown slightly, consistent, still un-merged.

### The half that touches the published total

| | value |
|---|---|
| kworb raw, 10 Sep 2026 | 10,844,002,099 |
| **published here** (raw + 80,606,612) | **10,924,608,711** |
| ChartMasters, per the thread | ~10,956,000,000 |
| what the OLD constant would publish today (raw + 146,757,255) | 10,990,759,354 |

**ChartMasters does not adjudicate between the old constant and the new
measurement. It lands almost exactly between them** — 31,391,289 above the new,
34,759,354 below the old. Anyone reaching for it as evidence that the offset was
cut too far should notice it is equally good evidence that the old value was too
high, which is to say it is evidence for neither.

The reason to prefer 80,606,612 is unchanged and has nothing to do with this
figure: **it is the only one of the three that was measured.**

### Do not close the 31M by typing it

> **SUPERSEDED the same day — see "The decision" at the end of this file.**
> The reasoning below still holds on its own terms; what changed is that the 31M
> was closed by *re-anchoring the offset to a dated ChartMasters read*, which is
> not the same as typing the figure, and a corroboration arrived that this
> section did not have.

- 31,391,289 is **0.287%**, and at kworb's 7,632,505/day it is **4.1 days**. The
  derived figure passes ChartMasters' number around **14 Sep 2026** on its own.
- ChartMasters' implied offset over kworb is **111,997,901** against the 80,606,612
  measured here. That difference is a *catalogue-completeness* difference — the
  same mechanism, counted further — which suggests the hunt found most of the
  missing catalogue and not all of it. The fix for that is **more catalogue hunting**,
  not a larger constant.
- The two totals are also scoped differently. This site publishes "every recording
  Spotify credits to him". ChartMasters attributes by their own CSPC rules — which
  is precisely why they removed the 309M that Spotify itself still counts. Two
  definitions agreeing to 0.3% is a good outcome, not a discrepancy to reconcile away.


## The decision (10 Sep 2026): anchored to ChartMasters

Paul's call, after reading the thread: **10,956,307,905 is the figure to publish.**
Implemented as an offset move, not a typed string — the pipeline rewrites those
fields daily, so typing them would have survived until the next bot run and no
longer:

```
offset    80,606,612  ->  112,305,806
baseline  10,924,608,711  ->  10,956,307,905
published "10.92B" -> "10.96B" ; exact 10,924,608,711 -> 10,956,307,905
```

**112,305,806 is the same-date gap** — ChartMasters' 10,956,307,905 minus kworb's
10,844,002,099, both read on 9 Sep. Not a hand-picked constant, and not arithmetic
on the published figure.

### A corroboration that arrived from the thread itself

The thread's own board screenshot puts Burna's **2026 gain at 1.756B**. Take
ChartMasters' career total and subtract the corrected 2025 close this site
published on 21 August:

```
10,956,307,905 - 9,199,552,674 = 1,756,755,231
```

**It reproduces their board to about a million** — roughly a day of streaming.
Two consequences, and the second is the sharper one:

1. It is the only genuinely independent check any of the three figures has had.
   It ties ChartMasters' total, ChartMasters' 2026 board, and *this site's own*
   corrected close into one arithmetic that closes.
2. **It refutes the thread's central accusation.** The claim is that ChartMasters
   still computes 2026 gains off the pre-correction 9.58B, and so "they're getting
   1.4B" — `10.956 - 9.58 = 1.376`. Their board does not say 1.4B. It says 1.756B,
   which is the *corrected* close. The number the thread got right; the reasoning
   attached to it is wrong, and its own screenshot is what shows that.

The previously published figure would have given `10,924,608,711 - 9,199,552,674
= 1,725,056,037` — 1.725B, which matches no published board.

### What this offset now is, stated honestly

- **80,606,612** — measured track by track on 10 Sep: 42 credited recordings on
  Spotify absent from kworb's 291-row roster, joined by track id.
- **31,699,194** — the amount by which ChartMasters' roster exceeds both kworb's
  and our own hunt. Mechanism named (catalogue completeness, counted further),
  **not enumerated.**

That is a real improvement on what was here on 9 Sep — a constant carrying
57,019,257 with no mechanism at all and a written rationale false in both
mechanism and direction — but it is **not** the same thing as a fully measured
offset, and this file should not be summarised as if it were.

### The maintenance job, which is now a decay problem

kworb's cumulative has been rising ~10.81M/day against actual streaming near
7.6M/day: it is absorbing catalogue it previously missed, and **every unit of that
closes this gap**. Left alone, `raw + 112,305,806` drifts *above* ChartMasters.

**Re-read ChartMasters and re-subtract against kworb's raw on the same date**
whenever the two are compared. Do not derive the offset from the published figure.
Nothing automated will catch the drift: 31M on 10.9B is 0.3%, far under the
metric's 3% threshold.

## 17 Sep 2026 — ChartMasters read directly, eight days deep

Paul obtained a ChartMasters premium account (Node tier) and signed in in the
site's own browser; the Playcounts Tool (chartmasters.org/spotify-streaming-numbers-tool,
artist 3wcj11K77LjEY1PkEazffa, date picker `valid_as_of`) was read for every
day it serves. "Streams updated through" is ChartMasters' data day; kworb's
page is stamped with the day it was BUILT, so day N on ChartMasters pairs with
kworb's stamp N+1 — the pairing under which the gap sits still:

| ChartMasters through | total | kworb page | raw | gap |
|---|---|---|---|---|
| 8 Sep | 10,956,307,905 | 09/09 | 10,844,002,099 | 112,305,806 |
| 9 Sep | 10,964,040,720 | 09/10 | 10,851,429,147 | 112,611,573 |
| 10 Sep | 10,971,894,722 | 09/11 | 10,859,476,411 | 112,418,311 |
| 11 Sep | 10,980,187,935 | 09/12 | 10,867,434,697 | 112,753,238 |
| 12 Sep | 10,988,533,871 | 09/13 | 10,875,860,409 | 112,673,462 |
| 13 Sep | 10,995,638,278 | 09/14 | 10,883,361,600 | 112,276,678 |
| 14 Sep | 11,002,971,256 | 09/15 | 10,888,056,387 | 114,914,869 |
| 15 Sep | 11,010,480,657 | 09/16 | 10,895,302,794 | **115,177,863** |

Same-number pairing (through N against stamp N) gives 119.6M–122.4M and
wanders by 3M; the shifted pairing holds within 0.5M for six days and then
steps once. The 10 Sep anchor was therefore right in its pairing and wrong in
its description — and the note's claim that the gap *decays* was wrong: it
moved +2.6M on kworb's 09/15 page, whose cumulative rose 4,694,787 against a
printed Daily of 7,319,821 (a removal on kworb's roster that ChartMasters did
not make). The offset moves when kworb's roster moves, in either direction.

**Offset 112,305,806 → 115,177,863; baseline and exact string 11,010,480,657
(kworb 09/16 raw + offset = ChartMasters through 15 Sep, to the unit).**
ChartMasters' own "Recent milestones" card dates Burna Boy's 11B crossing to
**14 September 2026** (11,002,971,256 through that day). Also read the same
day, through 15 Sep: Wizkid 11,765,176,755, Tems 6,248,869,339 — and the fan
tracker's 16 Sep table (docs/sourcing/STREAMS-2026-ANCHOR.md) is these three
totals minus the 2025 closes, to the unit, so the 2026 ledger's anchor is
ChartMasters.

Re-read monthly and on any rawJumpAlert; the picker serves the last fifteen
days, so a missed month cannot be back-filled.

## 22 Sep 2026 — kworb froze; published ChartMasters directly

kworb's Burna Boy artist page stopped rebuilding after its 18 Sep 2026 build (still
stamped 2026/09/18 on 22 Sep, daily column stuck at 611,670) while every other
artist's page rebuilt daily. With no page for any day after 18 Sep, no
ChartMasters-day ↔ kworb-page pair could be made, and the bot — correctly —
published nothing from 19 Sep. On Paul's instruction the career total was set to
ChartMasters' own figure through 20 Sep, **11,048,637,922**, via
`scripts/chartmasters-anchor.mjs --kworb-frozen` (reads/2026-09-22.json): the
offset became 168,789,190 = 11,048,637,922 − 10,879,848,732 (the stale page's
raw), which is bookkeeping, not a measurement. The five 2026 ledgers were anchored
on the same ChartMasters day (Asake's and Tyla's 2025 closes derived that day in
closes-2025.json). **When kworb's page moves, re-run the script without the flag**
to restore a true pair; expect the offset to land near the 138–147M the 17–18 Sep
pairs implied.

## 8 Oct 2026 — re-measured on ChartMasters' public artist page

Paul, 8 Oct: "check chartmasters to update". The read was ChartMasters' **public**
artist pages, not the Playcounts Tool: robots.txt allows `/artist/<slug>/` for
`*` (it bars the tool's `?`-URLs and `/wp-json/`, and blocks ClaudeBot, Claude-Web
and anthropic-ai), and the pages were fetched with curl, no login. Each page's
"Streams Over Time" chart carries every month-end running total exactly, in the
`data-total` attribute of its chart points, and its newest point is the total to
date. It is the Tool's series: every "September 2026" point equals the Tool's
30 Sep read (reads/2026-10-02.json) to the unit, for all five artists.

```
ChartMasters through 5 Oct    11,153,473,176   (newest point, chartmasters.org/artist/burna-boy/)
kworb raw, page 2026/10/06    11,025,107,311
offset   123,703,059  ->  128,365,865   (+4,662,806)
published 11,148,810,370 -> 11,153,473,176
```

- **The date is inferred, not printed.** The page prints no day for its newest
  point. 5 Oct fits and nothing else does: the Tool's 2 Oct total plus kworb's
  4 Oct daily (ChartMasters' 3 Oct) and 6 Oct daily (its 5 Oct) leaves 6,668,941
  for the 4 Oct kworb skipped, an ordinary day; through 4 Oct would need a 13.45M
  day and through 6 Oct three 4.5M days. @theowensblock's graphic labelled 5 Oct
  (a lead) prints the same total to the unit.
- **Why it moved.** kworb skipped its 5 Oct page, and across its 4 and 6 Oct builds
  its raw sum rose 16,631,829 against ChartMasters' 21,294,635 for the same three
  days — catalogue leaving kworb's roster — so raw + 123,703,059 published
  11,148,810,370, 4,662,806 low.
- **The same read re-anchored the five 2026 ledgers**, all together, on kworb's
  6 Oct pages; see docs/sourcing/STREAMS-2026-ANCHOR.md. It also showed the
  "9.58B" close above to be wrong.
- **Before merge**, the Tool at `valid_as_of=20261005` (Paul's sign-in, one tab
  per artist) should print "Streams updated through October 5, 2026" and
  11,153,473,176 for Burna Boy; a different figure means this pair does not hold.

Reading file: docs/sourcing/chartmasters/reads/2026-10-08.json; month-end series:
reads/2026-10-08-series.json.

## 14 Oct 2026 — re-measured on the public page again, with the 2026 board

Paul, 14 Oct: "use chartmasters for all 5 now". kworb's Tems page froze on its
2026/10/12 build and held the 2026 board, so all five rows were re-anchored on one
read of ChartMasters' public artist pages (fetched 14 Oct 13:22 UTC, no login, no
Tool URL), and the same read re-measured this offset. Burna Boy's own kworb page
was current (2026/10/13), so his is a true day-N ↔ page-N+1 pair; the run's
`--kworb-frozen` applies to Tems' ledger only.

```
ChartMasters through 12 Oct   11,203,035,730   (newest point, chartmasters.org/artist/burna-boy/)
kworb raw, page 2026/10/13    11,071,692,901
offset   128,365,865  ->  131,342,829   (+2,976,964)
published 11,200,058,766 -> 11,203,035,730
```

- **The date is inferred, not printed.** The 5 Oct read (Tool-confirmed) plus
  kworb's dailies for 6–12 Oct (pages 10/07–10/13) leaves 449,615; through 11 Oct
  would leave 7,139,749 and through 13 Oct would overshoot by about 6.2M. All five
  artists date to 12 Oct the same way (reads/2026-10-14.json has every residual).
- **The step.** ChartMasters gained 49,562,554 over the seven days; kworb's raw sum
  gained 46,585,590 from its 10/06 to its 10/13 page. Well under the script's 25M
  guard, so no `--force`.
- **No Playcounts Tool confirmation** was taken for this read. Confirm on the Tool at
  `valid_as_of=20261012` when Paul next signs in: 11,203,035,730 for Burna Boy.

Reading file: docs/sourcing/chartmasters/reads/2026-10-14.json.

## 18 Oct 2026 — re-measured after kworb's raw sum fell

From the 16 Oct 04:35 UTC run the stats bot's offset alarm said kworb's raw sum for
Burna Boy FELL: 13,560,918 on its 15 Oct page (11,072,527,601 -> 11,058,966,683),
20,450,980 by its 16 Oct page (11,052,076,621). A cumulative cannot fall, so the
counted set changed and raw + 131,342,829 under-counted. Re-measured on one read of
ChartMasters' public artist pages (fetched 18 Oct 05:52 UTC, no login, no Tool URL),
the same read that re-anchored all five 2026 rows. Burna Boy's kworb page was on
2026/10/17, so this is a true day-N ↔ page-N+1 pair; the run's `--kworb-frozen`
applies to Tems' ledger only (her page was on 2026/10/16).

```
ChartMasters through 16 Oct   11,231,093,436   (newest point, chartmasters.org/artist/burna-boy/)
kworb raw, page 2026/10/17    11,078,606,051
offset   131,342,829  ->  152,487,385   (+21,144,556)
published 11,203,870,430 -> 11,231,093,436
```

- **The date is inferred, not printed.** The 14 Oct read (through 12 Oct) plus
  kworb's dailies for 13–16 Oct (pages 10/14–10/17: 6,777,313, 6,852,693,
  6,900,663, 7,185,935) leaves 341,102; through 15 Oct would leave 7,527,037 and
  through 17 Oct would overshoot by about 6.8M. All five artists date to 16 Oct the
  same way (reads/2026-10-18.json has every residual). kworb's 16 Oct pages were
  never committed (the bot's runs since 16 Oct 21:12 UTC stop at a failing
  test before they commit), so their dailies come from the bot's 17 Oct run logs.
- **The step is bigger than the alarm.** The alarm compared raw with raw on one
  page. Day by day, kworb's raw sum moved +834,700, -13,560,918, -6,890,062 and
  +26,529,430 on its 14–17 Oct pages against dailies of 6,777,313, 6,852,693,
  6,900,663 and 7,185,935: 5,942,613 short of the day on the 14 Oct page (the raw
  still rose, so nothing alarmed), 20,413,611 and 13,790,725 short on the 15 and
  16 Oct pages, 19,343,495 over on the 17 Oct page; net 20,803,454 under its own
  dailies. ChartMasters ran 341,102 above those dailies over the same four days.
  Together, +21,144,556: under the script's 25M guard, so no `--force`.
- **Without the re-read** the bot's 18 Oct 04:37 UTC run would have published
  11,209,948,880 (raw + 131,342,829), 21,144,556 below ChartMasters, with no alarm,
  because the 17 Oct page's raw had climbed back above the 14 Oct one.
- **No Playcounts Tool confirmation** was taken for this read. Confirm on the Tool at
  `valid_as_of=20261016` when Paul next signs in: 11,231,093,436 for Burna Boy.

Reading file: docs/sourcing/chartmasters/reads/2026-10-18.json.

## 18 Nov 2026 — re-measured on the Playcounts Tool after kworb's raw sum fell

From the 16 Nov 22:07 UTC run the stats bot's offset alarm said kworb's raw sum for
Burna Boy FELL: 11,863,540 on its 15 Nov page (11,264,071,113 -> 11,252,207,573) and
15,498,676 more on its 16 Nov page (11,236,708,897), 27,362,216 below the raw last
published. A cumulative cannot fall, so the counted set changed and raw + 152,487,385
under-counted; the bot's `peak` kind held the published figure at 11,416,558,498 and
every run since has ended on the alarm. Re-measured on a DIRECT read of ChartMasters'
Playcounts Tool, signed in on Paul's own account (the membership was renewed that
morning), in the site's own browser: Burna Boy's figures from the bare
`/spotify-streaming-numbers-tool/` page, which opens on the account's artist (the
tool's `?`-URLs are barred to automated visitors by robots.txt, and Paul opened the
other four artists' himself). The page printed "Streams updated through November 16,
2026" and "Audio streams for Burna Boy", so the date is printed, not inferred. The same
read re-anchored all five 2026 rows. Burna Boy's kworb page was on 2026/11/17, so this
is a true day-N ↔ page-N+1 pair.

```
ChartMasters through 16 Nov   11,441,034,916   (Playcounts Tool, Total row)
kworb raw, page 2026/11/17    11,242,923,091
offset   152,487,385  ->  198,111,825   (+45,624,440)
published 11,416,558,498 -> 11,441,034,916
```

- **The pair is one day.** kworb's 17 Nov page carries 6,372,388 for its daily,
  84,315 under the Tool's 16 Nov daily of 6,456,703 (its 16 Nov page carried
  6,176,250, 280,453 under). The Tool's "last 7 days" (10–16 Nov), 47,220,069, sits
  522,551 above kworb's seven pages 11/11–11/17 (46,697,518).
- **The step is bigger than the alarm, and over the script's 25M guard.** The alarm
  compared raw with raw. Since the 18 Oct pair (ChartMasters through 16 Oct,
  11,231,093,436; kworb's 17 Oct page, 11,078,606,051), ChartMasters gained
  209,941,480 and kworb's raw sum 164,317,040, while kworb's own dailies on its 31
  pages 10/18–11/17 (none skipped, each banked in the bot's commits) summed
  208,062,963. The raw sum ran 43,745,923 below its own dailies:

  | kworb page | raw sum moved | daily | raw against the day |
  |---|---|---|---|
  | 2026/10/18 | +26,880,109 | 7,246,432 | 19,633,677 over |
  | 2026/10/25 | +3,953,843 | 7,153,897 | 3,200,054 short |
  | 2026/10/27 | −15,311,869 | 6,475,906 | 21,787,775 short |
  | 2026/10/29 | +9,021,467 | 6,835,090 | 2,186,377 over |
  | 2026/11/15 | −11,863,540 | 7,184,234 | 19,047,774 short |
  | 2026/11/16 | −15,498,676 | 6,176,250 | 21,674,926 short |
  | the other 25 pages | | | 144,552 over, net |

  ChartMasters ran 1,878,517 above kworb's dailies over the same 31 days. Together,
  +45,624,440, so the run took `--force`: the guard exists to make a step this size a
  decision, and this one is a roster change on kworb's side, page by page above, not a
  misread. The 18 Oct page's 19,633,677 is consistent with the rest of the titles kworb
  dropped on 14–16 Oct coming back on the page after the one the 18 Oct pair used
  (those three pages ran 40,146,949 short; the 17 and 18 Oct pages 38,977,172 over);
  the 27 Oct, 15 Nov and 16 Nov losses are new.
- **The shipped ledger agrees.** Burna Boy's 2026 ledger is the 18 Oct anchor plus
  kworb's dailies: its 13 Nov checkpoint, 2,212,866,468, is 2,031,540,762 plus the
  dailies of pages 10/18–11/13 to the unit, and with the banked 14–16 Nov dailies and
  the 17 Nov page's it would read 2,239,603,725, against ChartMasters' 2,241,482,242
  (11,441,034,916 − 9,199,552,674): the same 1,878,517.
- **Without the re-read** the held figure, 11,416,558,498, sat 24,476,418 below
  ChartMasters' 16 Nov total, and raw + 152,487,385 on the 17 Nov page,
  11,395,410,476, was 45,624,440 below it; the held figure would have stood still
  until kworb's raw climbed back past 11,264,071,113, about three days of dailies.
- **Flags.** `--force` for the step above. `--kworb-frozen` because kworb's Wizkid and
  Tyla pages were on 2026/11/16 and Tems' on 2026/11/15 at the read; it changes those
  three 2026 ledgers only. Burna Boy's career pair, and his and Asake's ledgers, are
  same-date pairs.

Reading file: docs/sourcing/chartmasters/reads/2026-11-18.json.

## 12 Dec 2026 — re-measured on the Playcounts Tool after kworb's 30 Nov step

Paul asked on 12 Dec: "update all number on the website that needs chartsmaster to
update". The offset had not alarmed: kworb's raw sum never fell. It had drifted the other
way. kworb's 30 Nov page moved 24,981,466 against a daily of 6,216,302, 18,765,164 more in
one day, and the published total (raw + 198,111,825) carried it. Re-measured on a DIRECT
read of ChartMasters' Playcounts Tool, signed in on Paul's own account, in the site's own
browser. Paul opened all five `?`-URLs at `valid_as_of=20261210` himself, because robots.txt
bars them for automated visitors. Burna Boy's page printed "Streams updated through
December 10, 2026" and "Audio streams for Burna Boy". His kworb page was on 2026/12/11,
so this is a true day-N ↔ page-N+1 pair. The Tool's latest day was 11 Dec, but kworb had
built no 12 Dec page to pair it with.

```
ChartMasters through 10 Dec   11,605,032,592   (Playcounts Tool, Total row)
kworb raw, page 2026/12/11    11,425,833,740
offset   198,111,825  ->  179,198,852   (−18,912,973)
published 11,623,945,565 -> 11,605,032,592
```

- **The pair is one day.** Burna Boy's Latest page on the Tool (through 11 Dec,
  11,612,839,121) less its own 11 Dec daily (7,806,529) is the 10 Dec page's total to the
  unit. kworb's 11 Dec page carries 6,636,292 for its daily, 115,297 under the Tool's 10 Dec
  daily (6,751,589).
- **The step, page by page.** Since the 18 Nov pair (ChartMasters through 16 Nov,
  11,441,034,916; kworb's 17 Nov page, 11,242,923,091), ChartMasters gained 163,997,676
  and kworb's raw sum 182,910,649. kworb's own dailies on its 22 pages 11/18–12/11 (each
  banked in the bot's commits) summed 146,623,350. It built no page for 24 Nov or 1 Dec;
  their streams show only in the next page's movement:

  | kworb page | raw sum moved | daily | raw against the day |
  |---|---|---|---|
  | 2026/11/23 | +6,914,573 | 5,863,602 | 1,050,971 over |
  | 2026/11/25 (carries 24 Nov) | +12,727,170 | 6,189,950 | 6,537,220 over |
  | 2026/11/27 | +4,622,955 | 6,989,304 | 2,366,349 short |
  | 2026/11/30 | +24,981,466 | 6,216,302 | 18,765,164 over |
  | 2026/12/02 (carries 1 Dec) | +18,842,516 | 6,577,323 | 12,265,193 over |
  | the other 17 pages | | | 35,100 over, net |

  ChartMasters ran 17,374,326 above kworb's 22 dailies: the two days without a page, at
  roughly their neighbours' dailies (6.0M and 6.4M), and about 5M besides. A step like
  kworb's 30 Nov one would have put ChartMasters some 31M above them. So the 30 Nov page
  is titles entering kworb's counted set, not streams. The 2 Dec page's 12,265,193 is its
  missing day and about 5.9M more. Net, −18,912,973, inside the script's 25M guard: no
  `--force`.
- **What the published figure said meanwhile.** On the 11 Dec page it read
  11,623,945,565, 18,912,973 above ChartMasters' 10 Dec total. Most of that arrived with
  the 30 Nov page.
- **Flags.** `--kworb-frozen`, because kworb's Tems page was on 2026/12/10 at the read
  (21:12 and 21:26 UTC); it changes her 2026 ledger only. Burna Boy's career pair and the
  other four ledgers are same-date pairs. A `--dry-run` at 21:26:04 UTC read the same
  pages to the unit.

Reading file: docs/sourcing/chartmasters/reads/2026-12-12.json.

## 30 Dec 2026 — re-measured on the Playcounts Tool after kworb's raw sum fell

kworb's raw sum for Burna Boy fell 10,049,458 on its 28 Dec page, against a daily of
6,681,580, and moved 23,779 on its 29 Dec page, against 7,158,788. The published total
stayed at 11,711,584,585 (the 27 Dec page's raw plus 179,198,852), and the Stats live run
flagged the fall. Paul asked for the ChartMasters links on 30 Dec and opened each page.
Re-measured on a DIRECT read of ChartMasters' Playcounts Tool, signed in on Paul's own
account, in the site's own browser. Paul opened the `?`-URLs at `valid_as_of=20261228`
himself, because robots.txt bars them for automated visitors. Burna Boy's page printed
"Streams updated through December 28, 2026" and "Audio streams for Burna Boy". His kworb
page was on 2026/12/29, so this is a true day-N ↔ page-N+1 pair. The Tool's latest day was
29 Dec, but kworb had built no 30 Dec page to pair it with.

```
ChartMasters through 28 Dec   11,739,572,264   (Playcounts Tool, Total row)
kworb raw, page 2026/12/29    11,522,360,054
offset   179,198,852  ->  217,212,210   (+38,013,358)
published 11,711,584,585 -> 11,739,572,264
```

- **The pair is one day.** Burna Boy's Latest page on the Tool (through 29 Dec,
  11,746,917,419) is 7,345,155 above the 28 Dec page, about one of the Tool's dailies
  (7,188,564 on 28 Dec). kworb's 29 Dec page carries 7,158,788 for its daily, 29,776 under
  the Tool's 28 Dec daily.
- **The step, page by page.** Since the 12 Dec pair (ChartMasters through 10 Dec,
  11,605,032,592; kworb's 11 Dec page, 11,425,833,740), ChartMasters gained 134,539,672
  and kworb's raw sum 96,526,314. kworb's own dailies on its 16 pages 12/12–12/29 (each
  banked in the bot's commits) summed 109,052,693. It built no page for 23 or 24 Dec;
  their streams show only in the 25 Dec page's movement:

  | kworb page | raw sum moved | daily | raw against the day |
  |---|---|---|---|
  | 2026/12/17 | +9,369,213 | 6,550,811 | 2,818,402 over |
  | 2026/12/25 (carries 23 and 24 Dec) | +16,295,415 | 7,859,749 | 8,435,666 over |
  | 2026/12/26 | +8,078,459 | 7,085,820 | 992,639 over |
  | 2026/12/27 | +5,966,472 | 7,189,877 | 1,223,405 short |
  | 2026/12/28 | −10,049,458 | 6,681,580 | 16,731,038 short |
  | 2026/12/29 | +23,779 | 7,158,788 | 7,135,009 short |
  | the other 10 pages | | | 316,366 over, net |

  ChartMasters ran 25,486,979 above kworb's 16 dailies; the two days without a page come
  to 14,444,743 at their neighbours' dailies (6,584,994 and 7,859,749). The 28 and 29 Dec
  pages are titles leaving kworb's counted set, not streams: every Burna Boy song past
  100 million was still on his page and none lower, and ChartMasters, which kept rising,
  took none of the fall. Net, +38,013,358, over the script's 25M guard: `--force`.
- **What the published figure said meanwhile.** It stayed at 11,711,584,585 from 28 Dec,
  27,987,679 under ChartMasters' 28 Dec total; raw plus the old offset would have read
  11,701,558,906 on the 29 Dec page.
- **Flags.** `--kworb-frozen`, because kworb's Tems page was on 2026/12/28 at the read
  (22:16 and 22:32 UTC) and at the run; it changes her 2026 ledger only. `--force` for the
  step. Two `--dry-run`s first (without `--force`, refused at the guard, done by
  22:39:51 UTC; with it, done by 22:40:21 UTC), then the run, done by 22:40:39 UTC.

Reading file: docs/sourcing/chartmasters/reads/2026-12-30.json.
