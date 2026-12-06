# Pacifica: Spotify 500 study

Snapshot retrieved October 5, 2026. This is the first 500 artists in
[Kworb's tracked monthly-listener chart](https://kworb.net/spotify/listeners.html),
not an official exhaustive Spotify census or a ranking of musical greatness.
Monthly listeners describe rolling 28-day reach, including programmed listening.

## What's done

- 500 unique artist IDs with contiguous ranks and descending listener counts.
- Song reference pages collected for all 500 artists.
- 1,498 references selected by the largest listed all-time stream counts.
- 1,363 distinct Spotify tracks, since collaborations appear under multiple artists.
- Six primary-source production studies in `SPOTIFY-500-LESSONS.json`:
  Beatles, Billie Eilish, Dua Lipa, Gorillaz, Tame Impala and Lorde.
- [Google Sheets study catalog](https://docs.google.com/spreadsheets/d/17C_AjIPlPnznGDbrCumZvj2AuO4yBpb7PWFJzvN89AQ/edit),
  backed by a local JSON snapshot and CSV.

Temper City and SOLTO (FR) have two listed references each. Artist chart dates
vary; KK's song chart is dated February 27, 2026. The listener ranking does not
state a publication date, so retrieval time must not be called publication time.
Featured appearances and remixes are retained and marked where the source marks
them. The three biggest tracks are entry points, not automatically representative
works or the artist's best songs.

## What's not done

No audio listening, harmonic transcription, licensed audio retrieval, lyric
reproduction, or full 500-artist musical analysis has been performed. Reference
collection and source review are not completed listening studies. The six
lessons separate documented process from proposed creative inferences.

## Keep the learning small

For one song, capture: title/cover, chords, melody, arrangement,
instruments/groove, lyric story, and documented creation process. Use timestamps
for observations and mark uncertain chord names as unverified.

Then make one original musical experiment. Keep your own life, voice, melody and
words central. Borrow a general technique, not recognizable melodies, lyrics,
artwork, unlicensed recordings or an artist's voice. Artist-free demo prompts in
the Lessons sheet apply these principles to Pacifica's existing seeds.

Start with the Beatles for melody-first writing, Tame Impala for chord-loop
incubation, Billie Eilish for narrative/production alignment, and Gorillaz for
worldbuilding plus selective collaboration. Aphex Twin and other personal
influences remain important even when outside this reach-ranked inventory.

## Reproduce the snapshot

Run `songs/tools/spotify-500-study.py --output <new-dated-directory>` with Python.
Only the standard library is required. The collector respects a three-request
concurrency limit, caches public HTML, retries failures, and preserves uncertainty
instead of inventing song data. Use a new directory for a fresh snapshot:
an existing cache intentionally preserves the older source pages.

Run `songs/tools/test_spotify_500_study.py` for the four focused parser tests.
The spreadsheet provides filters, artist links, song links, source dates,
study statuses, editable takeaways and original-demo links. Audience totals must
not be summed across artists because listeners overlap.
