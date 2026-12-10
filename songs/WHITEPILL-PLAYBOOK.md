# WHITEPILL playbook: how one AI song and video got made

Studied 2026-12-08. The video is "WHITEPILL" by @anabology, shown on sxsi.com
as "Universal High Income". It is the seventh music video for their AI singer
Claudia.

## Sources and limits

- Their own making-of: https://claudia.gallery/record/whitepill/readme/
- Their song record: https://claudia.gallery/record/whitepill/prompts-suno/
- Our own transcript of the audio, made with youchop's local Whisper (medium,
  voice filter off). Saved privately, outside this repo, at
  `youchop.app/exports/sxsi-whitepill-2026-12-08/transcript.json`.
- Everything about process below is "looked up" from their pages. The song map
  timings are "measured" from our transcript. Nobody here watched the video.
- Whisper mishears sung words, so timings are reliable and wording is not.
  No lyric text is kept in this file (constitution, principle II).
- One gap they state themselves: the take that was finally locked was made by
  anabology, not by the agent, and their records do not say what model, style
  or settings it used.

## Who did what

- **anabology directed.** Subject, title, choice of sound by ear, lyric notes,
  pick of the take, the look, the final mix of two cuts. 147 messages.
- **Claude Code (Opus 5.5) was production lead.** Wrote the lyric and every
  prompt, ran the Suno rounds, planned shots, built the edit tools, made every
  cut. 31 helper-agent launches (research, lyric drafts, shader scenes, critics).
- **Time:** about 82 hours across 18 to 22 October 2026. Song first, then film.

## The song process, step by step

1. **Research the sound before generating.** An agent measured their six
   earlier songs: all 130 to 135 BPM, all minor, all drum-machine. It also
   mapped what AI music is crowded with (K-pop, R&B, gospel, phonk, UK garage)
   and thin on (disco, filter house). The new song had to break their own
   pattern and sit in a thin lane.
2. **Seven candidate directions, top three tested.** French-touch filter
   disco, 1967 sunshine pop, gospel-choir house.
3. **Round 0: same test lyric, three sounds, two takes each.** One lyric so
   the ear compares sounds, not words. Each style came with a written exclude
   list. No voice reference, because a voice from an earlier song drags a new
   genre back to the old sound.
4. **Settings in the agent's rounds:** Suno v6-wild, female vocal, Weirdness
   50%, Style Influence 50%, duration auto.
5. **Director picks by ear, then asks for a better hook.** Note: the hook
   must land in the first 10 seconds and be dense with references people are
   already thinking about.
6. **Round 1: four lyric drafts in parallel, from four angles, then merged.**
   Three by agents, one by the lead. Every line was tied to a dated real
   source. The best lines from each went into one draft. 4 takes.
7. **Check the title as a sung word.** Which syllable can hold a note and
   which cannot. Here the first word holds, the second is clipped short. The
   section tags say so every time.
8. **Check for unwanted readings.** They spotted that three words together
   could read as a drug reference and wrote around it.
9. **Listen for crushed words, then measure.** The director heard Suno
   skipping syllables. The lead split the vocal, timed every word, and found
   some words lasting 0.02 to 0.10 seconds. Cause: hook lines of 8 to 10
   syllables squeezed into one bar. Their own scoring tool had missed it.
10. **Round 2: rewrite only the hook.** Every hook line cut to 6 or 7
    syllables, one stress pattern, no small linking words. Section tags added:
    "every syllable clear", "one syllable per note, never rushed". 4 takes.
11. **Lock.** 14 agent takes over 3 rounds, plus the director's own take,
    which won.

## Section tags they used

Each section got a tag with delivery and arrangement, not only a name. The
pattern, paraphrased:

- Intro: sung, close and dry, over the loop with no drums; kick lands on the
  last word of the hook.
- Verse: sung, playful, close and dry.
- Pre-chorus: sung, rising, the filter opens.
- Chorus: sung, euphoric, full band, plus the hold/clip note for the title.
- Break: rhythmic and staccato over bass and handclaps, one word per beat.
- Bridge: tender, the music thins to bass and a warm pad.
- Final chorus: everything in, harmonies.
- Outro: soft, the loop filters down.

## Song map (measured from our transcript)

Length 3:54.8. Tempo 123 rising to about 126 BPM. 123 bars. 56 sung lines.

| Time | Section | What it does |
|---|---|---|
| 0:00 | Hook intro | The chorus hook sung up front, four short lines |
| 0:30 | Verse 1 | Four couplets, each a fear followed by its flip |
| 1:00 | Pre-chorus | Two lines, same flip |
| 1:13 | Chorus 1 | Hook lines, then four very short punches ending on the title |
| 1:40 | Verse 2 | A list of concrete benefits, one per couplet |
| 2:06 | Pre-chorus 2 | Cut to half length |
| 2:11 | Chorus 2 | Same as chorus 1 |
| 2:37 | Break | Single words on the beat |
| 2:52 | Bridge | Slower, sincere, the one tender moment |
| 3:08 | Final chorus | Full hook plus title punches |
| 3:31 | Outro | One spoken tag line |

Hook first heard at 0:00. Full chorus first at 1:13.

## The video process, short version

1. Plan the film in bars first, so every cut lands on a bar line.
2. Midjourney for worlds, storyboard and wardrobe (300 images). GPT Image 2.5
   for outfit sheets and keyframes.
3. MiniMax H3 for low-res guide clips of a stand-in performing.
4. Seedance 2.5 for every final frame. Singer shots on Higgsfield with a face
   sheet, the dress and one "look" still.
5. Seven abstract scenes written as GLSL shaders, repainted as stills, then
   re-filmed by Seedance on Replicate.
6. Lip sync: Suno's own lead-vocal stem, cut to the exact shot length, with
   the exact words second by second in the prompt. Song laid back over after.
7. Cut with Python and ffmpeg on the bar map. Lyrics drawn in afterwards.

Cost at list price: $588.59 through the APIs (Higgsfield $348.23, Replicate
$238.44, images $1.92). About half produced nothing on screen: a whole first
cut in Wan 3.0 Prime ($300.08) was dropped. MiniMax H3, Suno and Midjourney
costs are not in that total.

## What transfers to vibe-producing Pacifica songs

Free, usable now:

- **Measure your own catalog first.** Know your default tempo, key and sound
  so a new song can break it on purpose. This is what spec 001 does for ult.
- **Separate the sound test from the lyric test.** Same lyric, several
  styles, two takes each. Then fix words.
- **Write exclude lists** for every style.
- **Skip the voice reference** when changing genre.
- **Hook in the first 10 seconds**, even if the full chorus comes later.
- **Hook lines of 6 to 7 syllables**, one stress pattern. Long lines get
  crushed.
- **Decide which syllable of the title holds** and tag it.
- **Write several lyric drafts from different angles and merge** the best
  lines, instead of polishing one.
- **Tag sections with delivery and arrangement**, not only names.
- **When a take sounds rushed, measure word lengths** (vocal split plus
  Whisper word timings). youchop's engine can do this with the voice filter
  off.
- **Shorten what repeats.** Second pre-chorus at half length.
- **The human picks by ear at every round.** The director's own take won, not
  the agent's.

Costs money, decide deliberately:

- Any video generation. Their spend was about $589 for one video, half wasted
  on a dropped pipeline.

Where this differs from Adam's taste (see `ULT-THROUGHLINE.md`):

- Their song is reference-dense and topical. Adam's throughline is singable
  melody, group vocals, off-beat groove and a non-vocal hook. Take the
  process, not the style.
- Their fix for "AI slop" was iteration by ear plus measurement. That matches
  the ACE-Step verdict here: one prompt, one take is not enough.

## Open questions

- What settings made the locked take. Not recorded by them.
- Whether their scansion scorer is public. Not checked.
