<!--
Sync Impact Report
- Version: 1.1.0 -> 1.2.0 (II: licensed samples allowed, with five conditions and a sample log)
- Previous: 1.0.0 -> 1.1.0 (II: lyrics studied by licensed link, Adam may keep private lyric notes; III: per-song personal notes)
- Added principles: I. Honest data, II. Learn the technique, never copy the work,
  III. Adam's ear decides, IV. Manual before automation, V. Free and local first
- Added sections: Working constraints, Workflow
- Templates: plan/spec/tasks templates read this file at runtime; no edits needed
- Deferred TODOs: none
-->

# strummer.fun Constitution

strummer.fun is a music creation, learning and practice workbench. Songs made
here are released under the internet band Pacifica (pacifica.surf).

## Core Principles

### I. Honest data

Never invent a number, chord, tempo, credit or result. Every analyzed value
carries its source and a confidence level. "Not found" is better than a guess.
A value measured by software, looked up on a site, judged by ear, or stated by
Adam is labeled as such, and those are never mixed silently.

### II. Learn the technique, never copy the work

Study songs for real, transferable data: chords, key, tempo, structure,
groove, melody, arrangement and lyric craft. Lyrics are studied in full but
held by reference: each song links to a licensed lyric page (Apple Music,
Musixmatch, Genius), and the analysis describes the lyric craft (point of view,
theme, rhyme, repetition, hook placement) in our own words, quoting at most a
short line. Agents do not write out full lyric text. Adam may keep lyric text
he pastes himself in a private, git-ignored notes file, never in the public
repo. Do not bulk-scrape chord or lyric sites, do not download audio in ways
that break a service's terms, and do not recreate a recognizable melody, lyric
or recording in a release, unless it is a licensed sample under the rules
below. AI-assisted releases disclose the tools honestly to distributors.

Licensed samples are allowed. A release may use part of an existing recording
or composition only when all of these hold:

1. Both rights are covered: the master (the recording) and the composition
   (the writing). An interpolation (replaying it) still needs the
   composition license.
2. The license is in writing and active before release, either from a
   pre-cleared catalog (for example Tracklib, used only with its own master
   file) or directly from the rights holders.
3. The audio used is the exact file the license covers, never a copy taken
   from a streaming service, video site, vinyl or CD the license does not
   name.
4. Each sample is logged with the song: source, seconds used, license type,
   revenue share or fee, and reporting duty (for example Tracklib's
   six-monthly revenue report). The original writers are credited at
   distribution.
5. Any subscription, fee or revenue share needs Adam's explicit go first
   (principle V).

Royalty-free sounds whose license allows commercial release need only the
log entry.

### III. Adam's ear decides

Any claim about why Adam loves a song is a hypothesis until he confirms it on
a named song and moment. Every song card has a field for Adam's personal
notes. His ratings, notes and reactions are the ground truth that trains every
brief, prompt and production choice, and they are never overwritten by an
agent.

### IV. Manual before automation

Do a process once by hand, with Adam, before scripting or scaling it. Question
the requirement, delete steps, simplify, then speed up, and automate last.

### V. Free and local first

Prefer free, local and open-source tools. No paid API calls, subscriptions,
signups or purchases without Adam's explicit go. Keep paid Vercel builds rare:
build locally first and batch merges.

## Working constraints

- No em dashes in any text, code comment or document.
- Work on branches. Production deploys only from a clean, pushed commit, using
  the master `web/` to `main` fast-forward described in `CLAUDE.md`.
- No secrets, credentials or private personal information in git.
- Large audio stays out of git.

## Workflow

Spec Kit features run one step at a time (specify, clarify, plan, tasks,
implement). Adam reviews each step's output before the next one starts.

## Governance

This constitution guides spec-driven work in this repo. Where it conflicts with
`CLAUDE.md` or Adam's direct instructions, those win, and this file is updated
to match. Amendments bump the version: major for removed or redefined
principles, minor for new principles or sections, patch for wording.

**Version**: 1.2.0 | **Ratified**: 2026-12-05 | **Last Amended**: 2026-12-10
