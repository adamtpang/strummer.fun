# Taste log

Adam's tier ratings of Suno generations. This is the feedback signal: every
batch prompt is written from the rules below, and every rating updates them.

## How a rating is logged

One row per take. Tier is S, A, or cut. The reason is Adam's words, kept short.

| Date | Batch | Prompt (style line) | Take | Tier | Why (Adam's words) |
|---|---|---|---|---|---|
| 2026-10-01 | 1 | 1970s power pop, jangly 12-string, stacked harmonies, 128 bpm | Wait for Me (a) | cut | skipped at 0:15: "ai lyrics are generic. doesnt have human soul" |
| 2026-10-01 | 1 | same | Wait for Me (b) | cut | skipped at 0:05, no note (twin of a) |
| 2026-10-01 | 1 | breezy 70s soft rock, dreamy female vocal, electric piano, 104 bpm | Window Seat (a) | cut | skipped at 0:16: "boring. the beginning needs to be more catchy right off the bat" |
| 2026-10-01 | 1 | same | Window Seat (b) | cut | skipped at 0:02, no note (twin of a) |
| 2026-10-01 | 1 | jangle dream pop, fuzzy guitars, high female vocal, 150 bpm | Run with Me Before the Morning (a) | cut | skipped at 0:04, no note |
| 2026-10-01 | 1 | same | Run with Me Before the Morning (b) | cut | skipped at 0:00, no note (twin of a) |
| 2026-10-01 | 1 | mellow piano pop, conversational male vocal, Wurlitzer, 92 bpm | Ordinary Tuesday (a) | cut | read as played through once, then skipped at 0:06 on the second pass, so the first was probably a pause |
| 2026-10-01 | 1 | same | Ordinary Tuesday (b) | not played | removed as a twin |
| 2026-10-01 | 1 | rumba flamenca, nylon guitars, handclaps, group vocals, 120 bpm | Pass the Joy (a) | cut | skipped at 0:07, no note |
| 2026-10-01 | 1 | same | Pass the Joy (b) | not played | removed as a twin |

## Learned rules

Updated after every batch. Each rule cites the rows that support it. A rule
needs at least 2 supporting ratings before it drives prompts; one rating is a
hunch.

### Do more
- (none yet)

### Do less
- (none yet)

### Hunches (1 rating)
- Suno-written lyrics get a song cut within seconds: "ai lyrics are generic. doesnt have human soul" (Wait for Me, 2026-10-01). Lyrics should come from Adam's own words and fragments.
- The opening has to hook at once: "the beginning needs to be more catchy right off the bat" (Window Seat). Two more takes were skipped inside five seconds with no note.
- Batch 1 produced no keepers. On a second pass every song was skipped within 7 seconds. Prompts guessed from artist names, with Suno-written lyrics, do not work.
- Adam wants one take per song in the feed, never both Suno twins, and no two songs sharing lyrics (2026-10-01).
- Miguel (collaborator) likes IV-V-vi, the "4 5 6" he hears in the verse of Paramore's That's What You Get (2026-09-29). Seed: `midi/seed-01-IV-V-vi-C-150.mid`.

## Batch history

| Batch | Date | Prompts | Takes | S | A | Cut | Hit rate (S+A) |
|---|---|---:|---:|---:|---:|---:|---:|
| 1 | 2026-10-01 | 5 | 10 | 0 | 0 | 8 | 0 of 5 songs |

Batch 1 notes: generated in Suno Simple mode (v6-mini), so Suno wrote the lyrics and expanded each style line. Prompts drawn from the underrated queue (GEMS-QUEUE.md).

2026-10-01: Adam's existing Suno library (17 titles, one take each) was loaded into the feed after batch 1, including girl bossa (demo), 2 afternoons and Two Afternoons, which carry his own lyrics.
