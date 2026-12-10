# ult study, batch 1 (ult #1 to #51, 50 unique songs)

Spec 001, User Story 2. Pulled 2026-12-10. Core fields only; no song in this
batch except Mistério do Planeta is a repeat, and it already has a deep card
(`songs/cards/misterio-do-planeta.md`). Machine-readable copy: `batch-01.json`.

## How the values were obtained, and how far to trust them

- **Source:** Tunebat pages for each Spotify track ID, which show Spotify's own
  algorithmic analysis. Labeled *looked up*, not measured from audio by us.
- **Key: low confidence.** Checked against the 3 songs already hand-verified in
  `SONGBOOK.md`: 1 of 3 matched (I Will). My Cherie Amour came back F♯ major
  (songbook: D♭ major) and Free Bird C major (songbook: G major). Treat every key
  below as a guess until checked by ear or against a chord chart.
- **Tempo: medium confidence.** 2 of 3 matched; Free Bird read at double time
  (118 for a 60 BPM ballad). 12 songs at 140 BPM or more are flagged ⚠ as possible
  double counts.
- **Year:** release date of the original, even for remasters. Dates of January 1
  are year-only.
- **Energy, danceability, happiness, acousticness (0 to 100) and loudness (dB):**
  Spotify's algorithm. Useful for comparing songs within this list, not as
  absolute truth. Loudness here is the closest thing to a measured value without
  audio, which bears on the open spec question FR-012.
- **Still empty on every song (by ear, yours):** feel, vocal type, hook type,
  seconds to first chorus, lane, and your rating, second, why and notes.

## Batch 1 in counts

- **Decades:** 1960s 24, 1970s 17, 2000s 3, 2010s 5, 2020s 1 (n=50).
- **Mode:** major 32, minor 18 (n=50; mode inherits the low key confidence).
- **Tempo:** median 119 BPM, range 65 to 165 (n=50; 12 possible double counts).
- **Averages (0 to 100):** energy 60, danceability 51, happiness 59, acousticness 27 (n=50).
- **Happiest by Spotify's measure:** Only A Fool Would Say That (96); Hard Times (92); Cracklin' Rosie (86); I Will (83); Casey Jones (83).
- **Most-represented artists:** The Beatles 12, Led Zeppelin 6, David Bowie 3, The Strokes 2 (n=50).
- **Order note:** the first 9 tracks are 2000s to 2010s indie rock; from #10 the
  playlist runs in near release order from 1965. The top of ult was reshuffled
  after the 2026-12-05 read.

## The 50 songs

| # | Song | Artist | Year | Key (low) | BPM | Energy | Dance | Happy | Acoustic | dB |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Hard Times | Paramore | 2017 | F minor | 120 | 82 | 70 | 92 | 1 | -5 |
| 2 | The Adults Are Talking | The Strokes | 2020 | F major | 165 ⚠ | 75 | 59 | 65 | 1 | -6 |
| 3 | What You Know | Two Door Cinema Club | 2010 | F♯ minor | 139 | 76 | 56 | 81 | 0 | -4 |
| 4 | Feels Like We Only Go Backwards | Tame Impala | 2012 | D minor | 150 ⚠ | 90 | 30 | 49 | 3 | -2 |
| 5 | Fluorescent Adolescent | Arctic Monkeys | 2007 | F♯ minor | 112 | 81 | 65 | 82 | 0 | -5 |
| 6 | Undercover Martyn | Two Door Cinema Club | 2010 | B minor | 160 ⚠ | 86 | 44 | 58 | 0 | -5 |
| 7 | Young Folks | Peter Bjorn and John | 2006 | C major | 138 | 81 | 70 | 66 | 2 | -6 |
| 8 | Reptilia | The Strokes | 2003 | A major | 158 ⚠ | 65 | 49 | 77 | 0 | -5 |
| 9 | What Once Was | Her's | 2017 | D♯ minor | 146 ⚠ | 88 | 53 | 44 | 17 | -4 |
| 10 | Ladyfingers | Herb Alpert & The Tijuana Brass | 1965 | E♭ major | 86 | 30 | 35 | 56 | 98 | -14 |
| 11 | Ticket To Ride | The Beatles | 1965 | A major | 123 | 85 | 52 | 75 | 5 | -7 |
| 12 | In My Life | The Beatles | 1965 | A major | 103 | 44 | 69 | 44 | 45 | -11 |
| 13 | Paint It, Black | The Rolling Stones | 1966 | C♯ major | 159 ⚠ | 80 | 46 | 61 | 5 | -9 |
| 14 | Here, There And Everywhere | The Beatles | 1966 | G major | 165 ⚠ | 25 | 29 | 36 | 92 | -12 |
| 15 | Yellow Submarine | The Beatles | 1966 | C♯ major | 111 | 55 | 60 | 70 | 53 | -10 |
| 16 | You Can't Hurry Love | The Supremes | 1966 | B♭ major | 97 | 71 | 63 | 66 | 30 | -9 |
| 17 | Can't Take My Eyes off You | Frankie Valli | 1967 | E major | 124 | 78 | 58 | 56 | 51 | -7 |
| 18 | Sunday Morning | The Velvet Underground | 1967 | F minor | 106 | 43 | 51 | 48 | 9 | -13 |
| 19 | Lucy In The Sky With Diamonds | The Beatles | 1967 | D major | 65 | 33 | 31 | 67 | 5 | -9 |
| 20 | A Day In The Life | The Beatles | 1967 | E minor | 163 ⚠ | 46 | 36 | 18 | 29 | -14 |
| 21 | Good Vibrations | The Beach Boys | 1967 | A♯ minor | 133 | 47 | 40 | 39 | 33 | -8 |
| 22 | This Will Be Our Year | The Zombies | 1968 | A major | 98 | 42 | 54 | 54 | 63 | -7 |
| 23 | I Say a Little Prayer | Aretha Franklin | 1968 | A major | 133 | 36 | 59 | 50 | 48 | -14 |
| 24 | While My Guitar Gently Weeps | The Beatles | 1968 | E minor | 115 | 65 | 45 | 70 | 2 | -9 |
| 25 | I Will | The Beatles | 1968 | F major (songbook: F major) | 103 | 39 | 63 | 83 | 74 | -12 |
| 26 | Revolution 1 | The Beatles | 1968 | A major | 98 | 63 | 39 | 70 | 8 | -9 |
| 27 | Good Times Bad Times | Led Zeppelin | 1969 | A major | 94 | 72 | 48 | 75 | 4 | -9 |
| 28 | My Cherie Amour | Stevie Wonder | 1969 | F♯ major (songbook: D♭ major) | 101 | 51 | 57 | 51 | 23 | -11 |
| 29 | Here Comes The Sun | The Beatles | 1969 | A major | 129 | 54 | 56 | 39 | 3 | -10 |
| 30 | Come Together | The Beatles | 1969 | A minor | 165 ⚠ | 38 | 53 | 19 | 3 | -12 |
| 31 | Something | The Beatles | 1969 | C major | 133 | 34 | 41 | 38 | 20 | -11 |
| 32 | Whole Lotta Love | Led Zeppelin | 1969 | A major | 90 | 90 | 41 | 42 | 5 | -12 |
| 33 | Heartbreaker | Led Zeppelin | 1969 | D major | 97 | 73 | 38 | 56 | 8 | -9 |
| 34 | Immigrant Song | Led Zeppelin | 1970 | B major | 113 | 93 | 56 | 62 | 1 | -10 |
| 35 | Make It with You | Bread | 1970 | E major | 84 | 36 | 63 | 47 | 66 | -11 |
| 36 | Cracklin' Rosie | Neil Diamond | 1970 | C♯ major | 128 | 51 | 56 | 86 | 32 | -15 |
| 37 | Casey Jones | Grateful Dead | 1970 | C major | 100 | 41 | 67 | 83 | 39 | -10 |
| 38 | Paranoid | Black Sabbath | 1970 | E minor | 163 ⚠ | 66 | 41 | 45 | 0 | -12 |
| 39 | My Sweet Lord | George Harrison | 1970 | C♯ minor | 121 | 70 | 54 | 58 | 10 | -9 |
| 40 | Stairway to Heaven | Led Zeppelin | 1971 | A minor | 82 | 34 | 34 | 20 | 58 | -12 |
| 41 | Black Dog | Led Zeppelin | 1971 | E minor | 81 | 86 | 44 | 75 | 40 | -8 |
| 42 | Sweet Tuesday Morning | Badfinger | 1971 | D minor | 78 | 40 | 51 | 49 | 74 | -14 |
| 43 | Changes | David Bowie | 1971 | C major | 114 | 31 | 56 | 41 | 51 | -12 |
| 44 | Mistério do Planeta | Novos Baianos | 1972 | C♯ minor | 147 ⚠ | 50 | 61 | 68 | 80 | -8 |
| 45 | Reelin' In The Years | Steely Dan | 1972 | D major | 135 | 76 | 52 | 77 | 13 | -10 |
| 47 | Starman | David Bowie | 1972 | F major | 100 | 45 | 49 | 55 | 17 | -10 |
| 48 | Moonage Daydream | David Bowie | 1972 | B minor | 144 ⚠ | 61 | 56 | 76 | 4 | -11 |
| 49 | Only A Fool Would Say That | Steely Dan | 1972 | C major | 130 | 37 | 76 | 96 | 85 | -19 |
| 50 | So Very Hard to Go | Tower Of Power | 1973 | B♭ major | 95 | 64 | 65 | 72 | 57 | -6 |
| 51 | Free Bird | Lynyrd Skynyrd | 1973 | C major (songbook: G major) | 118 | 83 | 25 | 34 | 7 | -8 |

## Your part for this batch

Not all 50. Pick the 5 to 10 that hit hardest and give each a rating (1 to 5),
the second that gets you, and one line on why. The rest can stay blank.
