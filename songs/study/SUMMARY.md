# ult study: whole playlist summary

Spec 001, User Story 3. All 802 unique songs in the ult snapshot of 2026-12-10 (844
tracks), pulled in 17 batches (`batch-01.md` to `batch-17.md`). Every number here
is a count over n=802 unless stated. Source for all values: Spotify's algorithmic
analysis via Tunebat, looked up per Spotify track ID.

## How far to trust the numbers

Checked against every song already hand-verified in `SONGBOOK.md` (independent
sources only; songbook keys that themselves came from Tunebat or SongBPM excluded):

| | Batches 1 to 11 | Batches 12 to 17 | All |
|---|---|---|---|
| Key exact | 18 of 42 | 13 of 14 | **31 of 56** |
| Key within the relative major or minor | 27 of 42 | 14 of 14 | **41 of 56** |
| Tempo matched | 36 of 43 | 12 of 13 | **48 of 56** |

- **Key:** low confidence overall. The errors are the relative major or minor, or a
  fifth away. Keys for recent songs (batch 16, the 2020s) matched almost every time;
  keys for older recordings were the weak ones.
- **Tempo:** all 8 misses were double counts (Free Bird, Wonderwall, Champagne
  Supernova, Avril 14th, Falling, Somewhere Only We Know, Miss Independent, A Couple
  Minutes). Treat any tempo of 140 or more as possibly double.
- **Dropped:** Spotify's instrumentalness score (it called Reptilia and Cherub Rock
  instrumental). Year is the year of the version added, not of the original song.
- **Batch files 12 to 17** say their cross-checks were "listed, not yet scored"; the
  scores are the middle column above.

## The whole playlist in counts

- **Decades:** 1960s 24, 1970s 57, 1980s 29, 1990s 59, 2000s 129, 2010s 310, 2020s 194.
- **Mode:** major 559, minor 243 (70% major; inherits the key caveat).
- **Tempo:** median 121 BPM; 198 songs at 140 or more (possible double counts).
- **Averages (0 to 100):** energy 70, danceability 61, happiness 59, acousticness 21.
- **Most-represented artists:** TWICE 17, Red Hot Chili Peppers 16, IU 16, The Beatles 15, Aphex Twin 14, Fleet Foxes 13, BTS 11, STAYC 11, NewJeans 11, Kanye West 10, Led Zeppelin 9, LE SSERAFIM 8.
- **Distinct artists:** 463; 347 appear only once.

### By decade

| Decade | Songs | Median BPM | Major % | Energy | Dance | Happy | Acoustic |
|---|---|---|---|---|---|---|---|
| 1960s | 24 | 108 | 79 | 54 | 48 | 53 | 30 |
| 1970s | 57 | 116 | 72 | 61 | 59 | 69 | 25 |
| 1980s | 29 | 120 | 76 | 70 | 58 | 65 | 18 |
| 1990s | 59 | 121 | 66 | 72 | 54 | 57 | 22 |
| 2000s | 129 | 117 | 76 | 65 | 59 | 55 | 24 |
| 2010s | 310 | 125 | 69 | 72 | 62 | 58 | 20 |
| 2020s | 194 | 123 | 64 | 74 | 67 | 58 | 21 |

### Happiest 15 by Spotify's measure

- Demon's Cave, Roy Irwin (98, ult #450)
- Inarajan (The Village), Kalapana (97, ult #88)
- Ocean Man, Ween (97, ult #169)
- What A Fool Believes, Self (97, ult #188)
- Twenty-three, IU (97, ult #446)
- There's Nothing Holdin' Me Back, Shawn Mendes (97, ult #496)
- Far From Born Again, Alex Cameron (97, ult #637)
- Only A Fool Would Say That, Steely Dan (96, ult #49)
- 1979, The Smashing Pumpkins (96, ult #157)
- Bongo Bong, Manu Chao (96, ult #175)
- When the War Ends, Portugal. The Man (96, ult #322)
- Mudfootball (For Moe Lerner), Jack Johnson (96, ult #339)
- Flake, Jack Johnson (96, ult #340)
- Falling for Ya, Grace Phipps (96, ult #374)
- Russian Roulette, Red Velvet (96, ult #568)

## What this can and cannot say about the throughlines

- **Can say (counts above):** the playlist leans major, mid-tempo and bright, and
  which artists and decades carry it.
- **Cannot say yet:** feel, groove, hook type, group vocals, the ache chord, the
  second that gets you. Those are by-ear fields only Adam can fill, and they are
  what the throughlines in `ULT-THROUGHLINE.md` are really about.
- **Deep cards** for every song added more than once are in `songs/cards/` (41:
  5 written by hand, 36 generated). 20 of the 36 have section-by-section chords and
  melody ranges from Hooktheory, 4 have chords from `SONGBOOK.md`, 11 have a chord
  vocabulary from one targeted search each (mostly automatic transcriptions, so low
  to medium confidence), and 3 have no chord source anywhere searched: When the War
  Ends, Demon's Cave and Tiki-Taka (99%).
- **Second key check, on those 20 Hooktheory cards:** Tunebat and Hooktheory agree on
  the home note 11 of 20 times (Third of May counted, A♯ minor against B♭ Dorian).
  4 of the 9 misses are a fifth apart, the same error seen against the songbook.
