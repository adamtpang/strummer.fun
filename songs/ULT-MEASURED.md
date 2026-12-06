# ULT queue, measured

First measurement pass on the songs in `GEMS-QUEUE.md`, run 2026-10-01 with
`tools/taste-scan.mjs`. Raw numbers are in `ULT-MEASURED.json`. Re-run with:

    FFMPEG=<path to ffmpeg> node songs/tools/taste-scan.mjs

## Method

- Audio: Apple's public 30-second preview for each song, found through the
  iTunes Search API and accepted only when both title and artist agree.
  27 of 28 matched. Previews are cached outside the repo.
- A preview is one excerpt, usually a chorus. Nothing here describes a whole
  song's structure.
- Audio is analyzed at 11,025 Hz mono, so brightness is capped near 5.5 kHz and
  is only meaningful as a comparison between these songs.

## How far to trust each number

Checked against six of Adam's own LMMS sketches, whose true key and tempo are
written in their song files.

| Measure | On the six sketches | On these real recordings |
|---|---|---|
| Tempo | 5 of 6 exact, 6 of 6 exact or half/double | Weak. In most songs the best and second-best tempo scored almost the same (clarity near 1.0), so treat each as "this or its alternate". |
| Key | 5 of 6 (the one miss, no-065, is labelled C major but its chords are D, A, Bm, G) | Not validated. No sourced keys for these songs have been checked yet. |
| Chords | The site's analyzer gets 17 of 24 chord roots on the sketches | Failed. 20 of 27 previews came back as a single chord for the whole excerpt, so chords are left out below. |
| Brightness, loudness range | Direct measurements, nothing to validate | Usable for comparing songs with each other. |
| Year, length, genre | From Apple's catalog | Reliable, except where the wrong version matched (flagged). |

The key method was chosen after seeing its score on the same six sketches, so
that score is optimistic. Six synthetic renders are a small test.

## Results

Loudness range is the gap between loud and quiet moments in the excerpt; small
means evenly loud. Tempo shows the best estimate with its alternate.

| # | Song | Year | Length | Key (alternates) | Tempo (alt) | Brightness Hz | Loudness range dB | Note |
|---|---|---|---|---|---|---|---|---|
| 1 | Born to Be Needed | 2017 | 3:28 | G (Em, Am) | 60 (120) | 1256 | 2.7 |  |
| 2 | My Golden Years | 2024 | 3:14 | F# (B, G#m) | 152 (77) | 1813 | 3.3 |  |
| 3 | Softly (Tokyo) | 2018 | 3:16 | D#m (Am, F) | 133 (66) | 1079 | 4 |  |
| 4 | I've Got A Broken Heart | 2025 | 2:49 | Am (Em, G) | 129 (65) | 1387 | 12.4 |  |
| 5 | Beggin' | 1967 | 2:51 | F (Am, C) | 65 (130) | 1379 | 5.6 |  |
| 6 | Lovers' Carvings | 2009 | 3:59 | Em (G, Am) | 59 (118) | 1261 | 3.7 |  |
| 7 | Looking for the Magic | 1980 | 3:02 | F (Am, Em) | 148 (74) | 1350 | 3.1 | matched a bonus-track release |
| 8 | Pharmacist | 2022 | 2:04 | Am (Em, G) | 144 (192) | 1489 | 10.6 |  |
| 9 | Electric Feel | 2008 | 5:27 | Em (G, Am) | 54 (108) | 1607 | 3.2 | matched the Justice Remix, not the original |
| 10 | When the War Ends | 2010 | 3:31 | G (Em, Am) | 65 (97) | 1238 | 3.3 |  |
| 11 | Punksong | 2021 | 1:33 | Em (Am, E) | 78 (157) | 1754 | 1.6 |  |
| 12 | Bob the Builder Theme | | | | | | | no confident match |
| 13 | Caminando Por La Calle | 1998 | 4:22 | F# (D#m, F) | 90 (181) | 1185 | 7.4 |  |
| 14 | Go Your Own Way | 1976 | 3:44 | F (Am, G) | 136 (68) | 1524 | 4.4 |  |
| 15 | Om Namah Shivaaya | 2000 | 17:35 | B (F#, D#m) | 195 (185) | 787 | 9.3 |  |
| 16 | Ciento | 1983 | 3:25 | Em (G, D#m) | 109 (55) | 1572 | 6.6 |  |
| 17 | Perpetuum Mobile | 1996 | 4:30 | G (C, Em) | 164 (110) | 780 | 9.2 |  |
| 18 | We Are! (ONE PIECE) | 1999 | 4:02 | Em (F, Gm) | 167 (84) | 1489 | 5.7 |  |
| 19 | Pangaea Girls (Magic Feeling) | 2013 | 3:11 | F# (D#m, F) | 120 (60) | 1679 | 4.6 |  |
| 20 | Khazad-dum | 2005 | 8:02 | Am (F, Em) | 85 (170) | 1139 | 4.1 |  |
| 21 | if u want me | 2024 | 1:40 | F (Am, Fm) | 98 (195) | 1366 | 11.7 |  |
| 22 | The City | 2013 | 3:27 | Em (Am, G) | 95 (192) | 1578 | 3.6 |  |
| 23 | Come Softly To Me | 1959 | 2:25 | Fm (F, D#m) | 123 (62) | 888 | 7.6 |  |
| 24 | halo | 2023 | 3:04 | F (Am, C) | 56 (111) | 1068 | 13 |  |
| 25 | Wreckin' Bar (Ra Ra Ra) | 2011 | 1:43 | Em (F, G) | 185 (93) | 1500 | 14.7 | matched a live version |
| 26 | War | 2009 | 2:54 | Am (F, D#m) | 97 (192) | 1427 | 2.9 |  |
| 27 | Song of Abayi | 1963 | 3:08 | D# (G#, D#m) | 199 (116) | 632 | 5.5 |  |
| 28 | Falling | 2002 | 4:39 | B (D#m, F#) | 152 (76) | 1049 | 7 |  |

## What the reliable numbers say

- **Era is not the pattern.** Release years run from 1959 to 2025, spread across every decade.
- **Length.** Median 3:16; 8 of 27 are under three minutes, and three are under two.
- **Loudness range splits in two.** 12 excerpts are evenly loud (4.5 dB or less) and 7 swing widely (9 dB or more). An excerpt that crosses a quiet-to-loud moment reads as wide, so this needs full files to confirm.
- **Brightness.** The darkest are the solo piano, the chant, Penguin Cafe Orchestra and The Fleetwoods; the brightest are The Lemon Twigs, CFCF and Candy Claws.
- **Major versus minor** came out 14 to 13, but the key estimates are unvalidated, so this is not a finding yet.

## Next steps to make this trustworthy

1. Check the key and tempo estimates against sourced values for five or six of these songs.
2. Fix the wrong-version matches (Electric Feel, Wreckin' Bar).
3. Find out why chord detection collapses on real recordings.
4. Use full files Adam owns for structure and for the loudness question.
