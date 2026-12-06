# The AI producer loop

Adam is the taste lead, arranger, and performer. AI prepares musical Lego
pieces, generates bounded instrumental alternatives, operates the parts of
Ableton that are safe to automate, and keeps the song plan synchronized with
what actually exists. The goal is fast decisions and many completed songs,
not hands-off finished-song generation.

## Sources of truth

| Concern | Source |
|---|---|
| What Adam loves | `ULT-TASTE-DNA.md` and the 99-track queue in `SONGBOOK.md` |
| What makes a sketch real | `SONG-SPEC.md` |
| The active song plan | Its file under `src/content/songs/` |
| The production brief | `PRODUCTION-BRIEF.md`, copied into the active song file |
| Audio and MIDI | The folder named by the song's `ableton:` field |
| Unapproved AI writing candidates | `Samples\Processed\Strummer Writing` inside that Ableton project |
| Progress | `MUSIC-GAME.md` and the song's `stage` plus stack checklist |

Do not create a second database for any of these. Update the source above when
the music changes.

## Session contract

Every production session follows this order.

1. **Choose the emotional target.** Name the feeling, scene, or tension in one
   sentence. Select two or three reference tracks for specific traits, never a
   blanket "make it sound like" instruction.
2. **Complete the four-piece sketch.** Working title, key and tempo, chords,
   and one hook must exist before opening a large arrangement.
3. **Write the production brief.** Decide the song form, rhyme structure,
   section-level energy, hook owner, Splice shopping list, Serum role, and
   vocal plan. Unknowns stay marked `OPEN`; they do not get disguised as facts.
4. **Build the Ableton skeleton.** Set tempo, create and name tracks, load
   stock instruments or Serum, write MIDI clips, and place the clips into an
   arrangement. Start with eight tracks or fewer.
5. **Run the vibe pass.** Adam auditions Splice sounds and song-scoped Stable
   Audio alternatives, drags in approved files, changes presets, mutes
   sections, moves clips, plays guitar, and decides what feels good. AI records
   every accepted decision in the brief.
6. **Record vocals.** Scratch vocal first, then lead passes, doubles,
   harmonies, and ad-libs only where the arrangement has room for them.
7. **Reduce and finish.** Remove parts that compete with the hook, print a
   demo, update the song to `stage: demo`, and use `produce-song` only after
   the demo exposes the real arrangement problems.

## Default Ableton scaffold

Use this as a starting rack, not a requirement to fill every lane.

| # | Track | Type | Initial job |
|---|---|---|---|
| 1 | Chords | MIDI | Harmonic loop on a stock instrument or Serum |
| 2 | Bass | MIDI/audio | Root movement and one countermelody at most |
| 3 | Drums | MIDI/audio | One groove with clear kick and snare identity |
| 4 | Texture | Audio | One licensed Splice or generated atmosphere |
| 5 | Guitar | Audio | Hook, rhythm pattern, or response, not all three |
| 6 | Lead vocal | Audio | Main performance |
| 7 | Vocal doubles | Audio | Chorus or emphasis only |
| 8 | Ear candy | MIDI/audio | Transitions and one-off moments |

The hook has one owner in each section. A layer that cannot name its job gets
muted before another layer is added.

An approved factory plan also returns `delivery`. Use its expected tracks and
sections as post-build assertions, run its read-only Ableton verification calls,
follow the scratch-to-lead vocal take order, save the Live Set manually, and
render the exact beat range at 44.1 kHz / 24-bit. A Splice vocal texture stays
on `VOCAL - Splice`; it never replaces Adam's `VOCAL - Record` lane.

## Tool boundaries

### Spotify

Use the connected Spotify tool to identify playlists, tracks, listening
history, and reference links. It does not provide raw audio, stems, full
lyrics, or a trustworthy production deconstruction. `SONGBOOK.md` is the
local inventory of the `ult` playlist.

### Ableton MCP

The bridge can set tempo, create audio or MIDI tracks, create clips, write
notes, load browser items, add arrangement locators, switch views, and
duplicate Session clips into Arrangement View. The pinned server is
`ableton-mcp==1.3.9`, Remote Script 1.7.0 is installed, its upstream wide bind
is hardened locally to `127.0.0.1:9877`, and telemetry plus dataset recording
are disabled in `.mcp.json`. Recheck the bind after every Remote Script update.

Live 11 can build MIDI and Arrangement scaffolds, but the API used by the
bridge to create an audio clip directly requires Live 12.0.5 or newer. On the
installed Live 11 Intro, Adam drags Splice samples and recordings into Live.
This is a narrow limitation, not a reason to upgrade.

The Remote Script is installed but not active until Adam selects `AbletonMCP`
in one Control Surface slot under Live Preferences, with Input and Output left
at `None`. That is a one-time owner action; do not rewrite Ableton's binary
preferences file to bypass it.

### Splice

Use the official Splice integration in Live 12.3+ or the installed Splice
Sounds VST3 for catalog browsing, Search with Sound, licensing, and
drag-and-drop. `splice-local` searches only the 99 files already downloaded in
Adam's private library, compiles a kit from a real song spec, and returns an
approval request. It does not bypass Splice licensing, copy source audio, or
call undocumented private APIs.

From either Strummer project, start with `list_song_specs`, inspect one entry
with `get_song_spec`, and compile it with `build_song_session`. A result of
`needs-songwriting` means the required title, key, tempo, chords, or hook must
be decided first. A result of `awaiting-kit-approval` still requires Adam to
audition every sample with `preview_sound`. `approve_song_kit` accepts exact
role and asset-ID pairs, consumes its one-time approval ID, and only then
returns the Ableton plan.

### Factory queue

Start a catalog session with `list_song_factory_queue`, then inspect one entry
with `get_song_factory_status`. Canonical XP comes only from this guide's real
frontmatter, checkboxes, stages, and `draft: false`, using the same signals as
`MusicScore.psm1`. Writing drafts, melody MIDI, generated parts, rendered beds,
and child takes appear as project evidence but never award completion by
themselves.

The queue currently matches the game at 375 XP: 42 sketches, 3 melodies, 0
lyrics, 12 demos, 0 produced entries, and 12 releases. It reports 84 of 1,000
entries, so 916 remain. Finishing work sorts before new sketches. iPop 53 is
first because its writing and melody candidates need Adam's review; its AI
arrangement is not a human performance, produced song, or release.

### Songwriting drafts

Use `validate_songwriting_draft` to structure one to three title options, the
premise, POV, tense, section jobs, exact refrain ownership, lyric lines, rhyme
labels, beat and syllable targets, and the lead/double/harmony/ad-lib plan. Its
syllable count is a transparent English heuristic, not a pronunciation fact,
and rhyme labels express intent rather than proving a phonetic rhyme.

Save a candidate with `save_songwriting_draft` only when it is useful to
compare later. The artifact stays inside the named Ableton project with
`status: unapproved-draft`, source evidence, provenance, and a content hash.
`list_songwriting_drafts` ignores damaged or hash-mismatched entries. These are
candidate sheets, not a second source of truth: the song markdown changes only
after Adam explicitly chooses the title, lyrics, and rhyme decisions. Real
iPop 53 candidate `138d8bfb12e44398` is preserved this way and is not approved.

### Melody MIDI

Do not translate a vague hook description into notes without Adam choosing the
pitches and durations. Once those are concrete, use strict
`NOTE:DURATION` notation such as `E5:1 G5:1 B5:2`, validate it with
`compile_melody`, and persist a project-local `.mid` with
`export_song_melody`. Pass the same notation and exact placement sections to
`build_song_session`; the reviewed melody track remains behind the one-time kit
approval with the chord track. `list_song_melodies` revalidates exported hashes.
Real iPop 53 export `3eda4447a305c6cf` represents its written `E5-G5-B5` hook
as MIDI pitches `76, 79, 83`. It is a scaffold for Adam to perform against, not
evidence that the melody has been approved or recorded.

### Stable Audio

`generate_song_audio` uses the pinned project-local Stable Audio 3 LiteRT
runtime for instrumental bricks. It supports text generation, variation from
project-local audio, and timed inpainting. Every output stays under the folder
named by the song's `ableton:` field and receives a manifest with prompt,
negative prompt, seed, source, model, precision, commit, and license URL.

Use `list_generated_audio` to retrieve exact asset IDs and
`preview_generated_audio` to audition a bounded in-memory MP3. A generated ID
can replace a Splice ID in `approve_song_kit`, but it cannot bypass the
one-time approval checkpoint. Review the current Stability AI license before
release. Do not prompt for artist imitation, cloned voices, or lead vocals;
Adam remains the singer and original-performance owner.

When a tonal part must follow the written chassis, use
`generate_song_from_chords`. It compiles the same voice-led note events used by
the Ableton MIDI track, renders a project-local guide, and generates a bass,
guitar, harmony, or texture candidate from that guide. Its manifest preserves
the progression, notes, guide hash, model, and seed. Treat this as
rendered-MIDI conditioning: the local model hears the guide audio rather than
receiving MIDI symbols directly.

Use `extend_song_audio` only after a source idea is worth keeping. It preserves
the earlier source, regenerates a short overlap, and generates a connected new
tail up to the local model's 120-second total limit. Audition the new asset and
approve its exact ID like every other brick; extension never mutates or
overwrites the source file.

Use `generate_song_stack` when two to four roles need one coherent production
direction. The tool runs sequentially, uses the written chords for tonal
roles, and writes stack progress before inference and after each completed
role. Retrieve exact IDs with `list_song_stacks`, preview every role, and feed
only Adam's chosen IDs into `approve_song_kit`. A complete stack is still a set
of instrumental options, not a finished song or an automatic approval.

Use `render_song_demo` after at least two exact brick IDs are worth hearing
together. Give a role one unscoped default source and optional non-overlapping
`sectionNames` variants when its chorus, bridge, or transition needs a different
brick. The tool renders the factory section map into a full 24-bit mix and one
stem per role inside the named Ableton project. Current proof
`10c089e8d094afe9` uses different beat and harmony sources in every chorus and
gates FX to the pre-chorus, choruses, and bridge. Preview the intro, first
verse, and chorus with `preview_song_demo`; then approve or replace the
underlying source IDs, not the mix ID. The rendered demo is an arrangement
audition and vocal writing bed, not a finished release master.

When one section is weak, use `revise_song_demo` instead of rebuilding the
whole arrangement request. Name the parent demo, exact replacement asset, role,
and active `sectionNames`. The child inherits every other assignment and keeps
the parent recoverable. Use `list_song_demo_takes` and `preview_song_demo` to
compare the lane in context before Adam chooses any source. Real proof take
`df337a573a32790e` changes only the Chorus 2 beat of parent
`10c089e8d094afe9`; it is an unapproved candidate, not an automatic promotion.

### Stems

`separate_song_stems` uses the installed local Demucs runtime. It accepts only
audio inside the Ableton project named by the song's `ableton` field and writes
new timestamped stems under `Samples\Processed\Strummer Stems`. Use `dryRun`
first for a full mix. The tool estimates PCM output and refuses to consume the
2 GiB disk reserve. It never accepts Spotify or YouTube media.

### Serum

AI chooses the musical role and writes a patch brief before loading Serum:
source character, envelope, filter, motion, effects, and the one macro that
matters. Start from a preset when it is close. Sound design must not become a
separate project unless the sound itself is the hook.

### Vocals and guitar

Adam performs and records. AI prepares the take plan, lyric sheet, harmony
map, comp criteria, and notes after each listen. A rough human take is more
valuable than another unperformed MIDI layer.

## One-line start command

Ask: `Start an AI producer session for <song>. Use <references> for <specific
traits>, complete the production brief, then build the smallest Ableton
scaffold that lets me sing or play within 15 minutes.`

The first playable loop is the session gate. Do not continue scaffolding until
Adam has heard it and chosen what stays.
