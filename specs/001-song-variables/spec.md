# Feature Specification: Song variables and the full ult study

**Feature Branch**: `spec-song-variables`

**Created**: 2026-12-05

**Status**: Draft

**Input**: User description: "Define the song-variable schema for analyzing the ult playlist (844 songs): the subcomponents of a song (beat, lyrics, chords, vocals, arrangement, production/mix, exported file, distribution via DistroKid) and the critical variables to measure per song, building on songs/SONGBOOK.md. Agree variables with Adam before analyzing. Output feeds songwriting and production in strummer, released as pacifica.surf." Refined in chat: add melody; scope is the whole ult playlist (Adam, 2026-12-10; earlier the first batch was tracks 1 to 100); real chords, BPM and lyric study (by licensed link, never copied); a personal notes field per song.

## Purpose

Adam wants to write and produce Pacifica songs that hit as hard as the songs
he has loved for 66 years. `songs/ULT-THROUGHLINE.md` gave seven hypotheses
from the track list alone. This feature turns those hypotheses into evidence:
one agreed list of song variables, filled in honestly for a first batch of
real songs, so the patterns can be counted instead of guessed.

## Song parts (the schema's nine sections)

Every song card is organized by the same nine parts. Parts 1 to 8 are studied
on favorite songs. Part 9 is filled only for Pacifica's own songs.

1. **Beat and groove**: tempo, feel, where the accents land.
2. **Chords**: key, mode, progressions per section, the "ache" chord.
3. **Melody**: range, shape, peak moment, the hook's contour.
4. **Lyrics**: craft only (point of view, theme, rhyme, repetition, title placement), plus a licensed lyric link.
5. **Vocals**: who sings (solo, duet, group, call and response), stacking, falsetto.
6. **Arrangement**: section map, bar counts, time to first chorus, the lift move.
7. **Production and sound**: the signature non-vocal hook, instruments, brightness.
8. **Mix and master**: loudness, dynamic range, stereo width of the finished file.
9. **Release**: title, credits, AI tool disclosure, distributor status (Pacifica songs only).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Agree the variable list on five songs by hand (Priority: P1)

Adam and the agent fill complete cards for five songs from the batch together,
one at a time. Adam listens, corrects values, adds his notes, and cuts or adds
variables that turn out useless or missing. The variable list is frozen only
after those five.

**Why this priority**: Manual before automation. A variable that cannot be
filled honestly, or does not change how Adam writes, should die here before
it is repeated across about 790 songs.

**Independent Test**: Five finished cards exist, each value has a source and
confidence label, Adam has reviewed every card, and a short changelog records
which variables were added, cut or renamed.

**Acceptance Scenarios**:

1. **Given** the draft variable list, **When** the first five cards are done, **Then** every variable is either filled, marked "Not found", or removed from the list with a reason.
2. **Given** a value Adam hears differently, **When** he corrects it, **Then** the card shows his value labeled "stated by Adam" and the old value is kept as a note, not silently replaced.

---

### User Story 2 - Fill the whole ult playlist (Priority: P2)

Using the frozen list, cards are filled for every song in ult: 844 tracks,
about 790 unique songs, as pulled on 2026-12-10 into
`songs/ult-tracks-2026-12-10.json`. Work runs in batches of about 50, each
reviewed before the next. Repeated songs get one card that lists every
version Adam added.

**Why this priority**: This is the evidence base. Without enough real cards,
throughlines stay hypotheses.

**Independent Test**: Count the cards. Every unique song in ult has one, and every required field is filled or marked "Not found".

**Acceptance Scenarios**:

1. **Given** a song already in `songs/SONGBOOK.md`, **When** its card is made, **Then** the existing key, BPM, chords and sources are reused and cited, not re-researched from zero.
2. **Given** a song added three times in different versions, **When** its card is made, **Then** one card lists all versions with year and artist, and the "times added" field reads 3.

---

### User Story 3 - Read the throughline from the cards (Priority: P3)

A batch summary counts patterns across the filled cards: tempo spread, share
of group vocals, share of off-beat feels, common progressions, median time to
first chorus, most common hook type. Each of the seven throughlines in
`ULT-THROUGHLINE.md` is marked supported, weakened or unclear, with counts.

**Why this priority**: The point of the cards is a brief Adam can write from.

**Independent Test**: The summary cites a count for every claim, and each
claim can be traced to the cards it came from.

**Acceptance Scenarios**:

1. **Given** a finished batch of cards, **When** the summary is written, **Then** no sentence states a pattern without a count and the number of cards it was computed over.
2. **Given** a field that is "Not found" on most cards, **When** the summary is written, **Then** that field is reported as too thin to judge rather than summarized.

---

### User Story 4 - Adam's notes per song (Priority: P3)

Adam can add, at any time, his own rating (1 to 5), the second that gets him,
why, and free notes to any card. Agents never overwrite those fields.

**Why this priority**: His ear is the ground truth that trains every brief.

**Independent Test**: Adam's fields survive any later re-run or update of the
agent-filled fields on the same card.

**Acceptance Scenarios**:

1. **Given** a card with Adam's notes, **When** an agent updates the chords, **Then** Adam's fields are byte-for-byte unchanged.
2. **Given** Adam pastes a song's lyric text for his own study, **When** it is saved, **Then** it lives only in a private, git-ignored file and never in the public repo.

### Edge Cases

- A song has no reliable chord or tempo source: the field reads "Not found", never a guess.
- Sources disagree (for example two keys): both are recorded with sources, confidence drops to medium or low.
- Instrumental tracks (for example Aphex Twin later in the list): lyric and vocal fields read "Instrumental", not "Not found".
- Non-English songs (Portuguese bossa, later K-pop): language is recorded, lyric craft is described only if a licensed translation or reliable source exists.
- Live, remastered or cover versions: the card names which recording the values describe.
- Tempo changes or rubato inside a song: record the main tempo plus a note, not one false number.
- A song's licensed lyric page cannot be found: the link field reads "Not found".

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Each song card MUST follow the nine-part structure above.
- **FR-002**: Every card MUST include the core fields: title, artist, year, length, version(s), times added to ult, language, lane, tempo (BPM), feel (straight, swung, half-time or off-beat), key and mode, vocal type, hook type (sung line, chant, riff or drop), and seconds until the first chorus.
- **FR-003**: Every card MUST include the deep fields: chords per section and the "ache" chord, melody range and peak, lyric point of view, theme, rhyme, repetition and title placement, vocal stacking and falsetto, kick, snare and bass accents, the signature non-vocal hook, main instruments, brightness, a section map with bar counts and the lift move, and loudness, dynamic range and stereo width (subject to FR-012).
- **FR-004**: Every value MUST carry a source and a confidence level (high, medium, low), and a label saying how it was obtained: measured, looked up, by ear, or stated by Adam.
- **FR-005**: A value with no reliable source MUST read "Not found". No field may be filled by inference presented as fact.
- **FR-006**: Lyrics MUST be held by reference: a link to a licensed lyric page plus a craft description in our own words, quoting at most one short line. Full lyric text MUST NOT appear in any public file.
- **FR-007**: Each card MUST have Adam's fields (rating 1 to 5, favorite second, why, notes) that agents never write to or overwrite.
- **FR-008**: Any lyric text Adam pastes himself MUST be stored only in a private, git-ignored location.
- **FR-009**: Values already in `songs/SONGBOOK.md` MUST be reused with their original sources where the song overlaps.
- **FR-010**: Chord and lyric sites MUST NOT be bulk-scraped, and audio MUST NOT be obtained in ways that break a service's terms.
- **FR-011**: The variable list MUST be frozen only after Adam reviews five complete cards (User Story 1), and the freeze MUST be recorded with a changelog.
- **FR-012**: Measured audio fields (loudness, dynamic range, stereo width, measured tempo) MUST come from [NEEDS CLARIFICATION: what audio source is allowed for measured fields? See Q2.]
- **FR-013**: The batch summary MUST state a count and denominator for every pattern it reports, and mark each of the seven throughlines supported, weakened or unclear.
- **FR-014**: The study MUST cover every unique song in ult, in reviewed batches of about 50, at this depth (Adam, 2026-12-10): core fields (FR-002) on every song; deep fields (FR-003) only on songs Adam added more than once.

### Key Entities

- **Song**: a composition, independent of recording. Has title, writers where known, and one or more versions.
- **Version**: a specific recording Adam added (artist, year, length, Spotify track ID, position in ult).
- **Song card**: the nine-part analysis of one song, describing one named version, with every value sourced.
- **Value**: one field's content plus source, confidence and how-obtained label.
- **Adam's notes**: rating, favorite second, why, free notes, and an optional private lyric paste. Owned by Adam only.
- **Batch summary**: counted patterns across a set of cards, linked back to the cards.
- **Variable changelog**: record of fields added, cut or renamed, with reasons.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of unique songs in ult (about 790) have a card.
- **SC-002**: 100% of filled values carry a source, confidence and how-obtained label; zero unlabeled values.
- **SC-003**: Core fields are filled (not "Not found") on at least 90% of cards; tempo and key on at least 95%.
- **SC-004**: Zero full lyric texts in the public repo, checked before every commit.
- **SC-005**: Adam reviews the first five cards and spot-checks at least 10 more, and at least 80% of spot-checked values match his ear or he accepts them.
- **SC-006**: Each of the seven throughlines receives a verdict backed by counts.
- **SC-007**: Adam can name at least three concrete writing or production choices for his next Pacifica song that came from the summary.

## Assumptions

- One card per song, not per recording; the card names which version its values describe (default: the earliest version Adam added).
- Songs already in `SONGBOOK.md` keep their rows; cards link to them rather than duplicating.
- The ult snapshot of 2026-12-10 (`songs/ult-tracks-2026-12-10.json`, 844 tracks in playlist order) defines the scope; later playlist edits are a new snapshot.
- Sources follow the songbook's existing practice (Hooktheory, published sheet music, reputable music-theory and reference pages), read one song at a time, not scraped.
- Part 9 (Release) is defined in the schema now but filled only when Pacifica songs exist.
- No paid tools, APIs or subscriptions are needed; anything that would cost money is raised with Adam first.
- The cards live in this repo under `songs/`, except Adam's private lyric pastes.
