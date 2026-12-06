// Measure the songs in GEMS-QUEUE.md from Apple's public 30-second previews:
// tempo, key, the chords in the excerpt, brightness, and loudness range.
//
//   node songs/tools/taste-scan.mjs --validate   # score the method on known sketches
//   node songs/tools/taste-scan.mjs              # measure the queue
//
// Chords come from the same analyzer strummer.fun/tune uses (web/analyze.js).
// Key, tempo, brightness and loudness are computed here. The analyzer's own
// key detector scored 2 of 6 on the validation sketches, so the key here is a
// plain profile correlation instead, which scored 5 of 6 (see validate()).
// Previews are downloaded to a cache outside the repo and are never committed.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { tmpdir } from 'node:os';
import { __testing } from '../../web/analyze.js';

const here = dirname(fileURLToPath(import.meta.url));
const songsDir = join(here, '..');
const { chromagram, decodeChords, segment, refineSevenths, mergeRepeats, fftRadix2 } = __testing;

const RATE = 11025;
const CACHE = join(tmpdir(), 'strummer-preview-cache');
const TEMPO_MIN = 50;
const TEMPO_MAX = 210;

/* ---------- audio in ---------- */

// Any file or URL ffmpeg can read, as mono float samples at RATE.
function decode(source) {
  const raw = execFileSync(process.env.FFMPEG || 'ffmpeg', ['-v', 'error', '-i', source, '-ac', '1', '-ar', String(RATE), '-f', 'f32le', '-'], { maxBuffer: 1 << 28 });
  return new Float32Array(raw.buffer, raw.byteOffset, raw.byteLength / 4);
}

/* ---------- measurements ---------- */

// Same median smoothing the analyzer applies before decoding chords.
function smoothChroma(chroma, radius = 3) {
  if (chroma.length < 2 * radius + 1) return chroma;
  return chroma.map((_, i) => {
    const lo = Math.max(0, i - radius), hi = Math.min(chroma.length - 1, i + radius);
    return Array.from({ length: 12 }, (_, pc) => {
      const window = [];
      for (let j = lo; j <= hi; j++) window.push(chroma[j][pc]);
      window.sort((a, b) => a - b);
      return window[Math.floor(window.length / 2)];
    });
  });
}

const NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
// Temperley's key profiles: how much each scale degree is expected in a major
// and in a minor key.
const MAJOR_PROFILE = [5, 2, 3.5, 2, 4.5, 4, 2, 4.5, 2, 3.5, 1.5, 4];
const MINOR_PROFILE = [5, 2, 3.5, 4.5, 2, 4, 2, 4.5, 3.5, 2, 1.5, 4];

function correlation(a, b) {
  const meanA = a.reduce((x, y) => x + y, 0) / a.length, meanB = b.reduce((x, y) => x + y, 0) / b.length;
  let top = 0, spreadA = 0, spreadB = 0;
  for (let i = 0; i < a.length; i++) {
    top += (a[i] - meanA) * (b[i] - meanB);
    spreadA += (a[i] - meanA) ** 2;
    spreadB += (b[i] - meanB) ** 2;
  }
  return top / Math.sqrt(spreadA * spreadB || 1);
}

// The three keys whose profile best matches the notes heard, best first.
export function keyCandidates(chroma) {
  const heard = new Array(12).fill(0);
  for (const frame of chroma) for (let pc = 0; pc < 12; pc++) heard[pc] += frame[pc];
  const scored = [];
  for (let root = 0; root < 12; root++) {
    const fromRoot = Array.from({ length: 12 }, (_, i) => heard[(root + i) % 12]);
    scored.push({ key: NOTES[root], score: correlation(fromRoot, MAJOR_PROFILE) });
    scored.push({ key: `${NOTES[root]}m`, score: correlation(fromRoot, MINOR_PROFILE) });
  }
  return scored.sort((a, b) => b.score - a.score).slice(0, 3).map((entry) => entry.key);
}

function harmony(samples) {
  const { chroma, times, hopTime } = chromagram(samples, RATE, 8192, 2048);
  const smoothed = smoothChroma(chroma);
  const segments = mergeRepeats(refineSevenths(segment(decodeChords(smoothed), times, hopTime), smoothed, times));
  const seconds = new Map();
  for (const part of segments) seconds.set(part.chord, (seconds.get(part.chord) || 0) + part.end - part.start);
  const chords = [...seconds.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([chord]) => chord);
  const keys = keyCandidates(chroma);
  return { key: keys[0], keyAlternates: keys.slice(1), chords, changes: segments.length };
}

// Magnitude spectra over short frames, shared by tempo and brightness.
function spectra(samples, frame = 1024, hop = 256) {
  const window = Float32Array.from({ length: frame }, (_, i) => 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / (frame - 1)));
  const frames = [];
  for (let start = 0; start + frame <= samples.length; start += hop) {
    const re = new Float64Array(frame), im = new Float64Array(frame);
    for (let i = 0; i < frame; i++) re[i] = samples[start + i] * window[i];
    fftRadix2(re, im);
    const mags = new Float64Array(frame / 2);
    for (let bin = 0; bin < frame / 2; bin++) mags[bin] = Math.hypot(re[bin], im[bin]);
    frames.push(mags);
  }
  return { frames, hop, frame };
}

// Tempo: how strongly the onset pattern repeats at each beat length. Reported
// with the runner-up, because half and double time are the usual confusion.
function tempo({ frames, hop }) {
  const flux = new Float64Array(frames.length);
  for (let i = 1; i < frames.length; i++) {
    let rise = 0;
    for (let bin = 0; bin < frames[i].length; bin++) rise += Math.max(0, Math.log1p(frames[i][bin]) - Math.log1p(frames[i - 1][bin]));
    flux[i] = rise;
  }
  const mean = flux.reduce((a, b) => a + b, 0) / (flux.length || 1);
  for (let i = 0; i < flux.length; i++) flux[i] -= mean;
  const fps = RATE / hop;
  const scored = [];
  for (let bpm = TEMPO_MIN; bpm <= TEMPO_MAX; bpm += 0.5) {
    const lag = (60 / bpm) * fps;
    let sum = 0;
    // Correlate at the beat and at two and four beats, interpolating the lag.
    for (const multiple of [1, 2, 4]) {
      const shift = lag * multiple, lo = Math.floor(shift), frac = shift - lo;
      let part = 0;
      for (let i = 0; i + lo + 1 < flux.length; i++) part += flux[i] * (flux[i + lo] * (1 - frac) + flux[i + lo + 1] * frac);
      sum += part / (flux.length - lo);
    }
    scored.push({ bpm, score: sum });
  }
  const peaks = scored.filter((entry, i) => i > 0 && i < scored.length - 1 && entry.score > scored[i - 1].score && entry.score >= scored[i + 1].score);
  peaks.sort((a, b) => b.score - a.score);
  const [first, second] = peaks;
  return { bpm: first ? Math.round(first.bpm) : null, alt: second ? Math.round(second.bpm) : null, clarity: first && second ? +(first.score / (second.score || 1e-9)).toFixed(2) : null };
}

// Brightness: the average "centre of mass" of the spectrum, in Hz. Higher
// means more treble energy. Previews are capped near 5.5 kHz by RATE.
function brightness({ frames, frame }) {
  let total = 0, count = 0;
  for (const mags of frames) {
    let weighted = 0, sum = 0;
    for (let bin = 1; bin < mags.length; bin++) { weighted += bin * mags[bin]; sum += mags[bin]; }
    if (sum > 1e-6) { total += (weighted / sum) * (RATE / frame); count += 1; }
  }
  return count ? Math.round(total / count) : null;
}

// Loudness range: the gap in dB between the loud and quiet parts (95th and
// 10th percentile of half-second loudness). Small means evenly loud.
function loudnessRange(samples) {
  const size = Math.floor(RATE / 2), levels = [];
  for (let start = 0; start + size <= samples.length; start += size) {
    let energy = 0;
    for (let i = start; i < start + size; i++) energy += samples[i] * samples[i];
    levels.push(10 * Math.log10(energy / size + 1e-12));
  }
  levels.sort((a, b) => a - b);
  const at = (q) => levels[Math.min(levels.length - 1, Math.floor(q * levels.length))];
  return levels.length ? +(at(0.95) - at(0.1)).toFixed(1) : null;
}

export function measure(samples) {
  const spec = spectra(samples);
  return { seconds: Math.round(samples.length / RATE), ...harmony(samples), tempo: tempo(spec), brightnessHz: brightness(spec), loudnessRangeDb: loudnessRange(samples) };
}

/* ---------- validation against sketches with known key and tempo ---------- */

const SKETCHES = ['no-062', 'no-063', 'no-064', 'no-065', 'no-066', 'ipop-53'];
const FLAT_TO_SHARP = { Db: 'C#', Eb: 'D#', Gb: 'F#', Ab: 'G#', Bb: 'A#' };

function truth(id) {
  const text = readFileSync(join(songsDir, 'src', 'content', 'songs', `${id}.md`), 'utf8');
  const field = (name) => (text.match(new RegExp(`^${name}:\\s*'?([^'\\n]+)'?`, 'm')) || [])[1]?.trim() || '';
  const [, root, mode] = field('key').match(/^([A-G][b#]?) (major|minor)$/) || [];
  return { key: (FLAT_TO_SHARP[root] || root) + (mode === 'minor' ? 'm' : ''), tempo: Number(field('tempo')) };
}

// A tempo counts as right within 4%, and as an octave error when it is right
// at half or double.
export function tempoVerdict(measured, actual) {
  const near = (a, b) => Math.abs(a - b) / b <= 0.04;
  if (measured == null) return 'none';
  if (near(measured, actual)) return 'exact';
  if (near(measured, actual * 2) || near(measured, actual / 2)) return 'octave';
  if (near(measured, actual * 1.5) || near(measured, actual / 1.5) || near(measured, actual * 3) || near(measured, actual / 3)) return 'triplet';
  return 'wrong';
}

function validate() {
  const rows = SKETCHES.map((id) => {
    const expected = truth(id);
    const got = measure(decode(join(songsDir, 'lmms-projects', `${id}.wav`)));
    return { id, expected, got, key: got.key === expected.key, keyTop3: [got.key, ...got.keyAlternates].includes(expected.key), tempo: tempoVerdict(got.tempo.bpm, expected.tempo), alt: tempoVerdict(got.tempo.alt, expected.tempo) };
  });
  for (const row of rows) {
    console.log(`${row.id}  key ${row.got.key} [${row.got.keyAlternates}] (true ${row.expected.key}) ${row.key ? 'ok' : 'MISS'}  tempo ${row.got.tempo.bpm} alt ${row.got.tempo.alt} (true ${row.expected.tempo}) ${row.tempo}/${row.alt}`);
  }
  const count = (test) => rows.filter(test).length;
  return {
    sketches: rows.length,
    keyCorrect: count((row) => row.key),
    keyWithinTopThree: count((row) => row.keyTop3),
    tempoExact: count((row) => row.tempo === 'exact'),
    tempoExactOrOctave: count((row) => ['exact', 'octave'].includes(row.tempo)),
    tempoWithinTopTwo: count((row) => ['exact', 'octave'].includes(row.tempo) || ['exact', 'octave'].includes(row.alt)),
  };
}

/* ---------- the queue ---------- */

function queue() {
  const text = readFileSync(join(songsDir, 'GEMS-QUEUE.md'), 'utf8');
  return [...text.matchAll(/^\| (\d+) \| ([^|]+) \| ([^|]+) \|/gm)].map((match) => ({ number: Number(match[1]), title: match[2].trim(), artist: match[3].trim() }));
}

const plain = (text) => text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\(.*?\)|\[.*?\]| - .*$/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

// The best iTunes match is one whose artist and title both agree with the
// queue. Anything looser is reported as unmatched rather than guessed.
export function pickTrack(results, song) {
  const title = plain(song.title), artist = plain(song.artist).split(' ').filter((word) => word.length > 2);
  return results.find((entry) => {
    const name = plain(entry.trackName || ''), by = plain(entry.artistName || '');
    const titleOk = name === title || name.startsWith(title) || title.startsWith(name);
    return entry.previewUrl && titleOk && name && artist.some((word) => by.includes(word));
  }) || null;
}

async function lookup(song) {
  const url = `https://itunes.apple.com/search?${new URLSearchParams({ term: `${song.title} ${song.artist}`, entity: 'song', limit: '25' })}`;
  const response = await fetch(url);
  if (!response.ok) return null;
  return pickTrack((await response.json()).results || [], song);
}

async function preview(track) {
  mkdirSync(CACHE, { recursive: true });
  const path = join(CACHE, `${track.trackId}.m4a`);
  if (!existsSync(path)) writeFileSync(path, Buffer.from(await (await fetch(track.previewUrl)).arrayBuffer()));
  return path;
}

async function scan() {
  const rows = [];
  for (const song of queue()) {
    const track = await lookup(song);
    if (!track) { rows.push({ ...song, matched: false }); console.log(`${song.number}. ${song.title}: no confident match`); continue; }
    try {
      const measured = measure(decode(await preview(track)));
      rows.push({ ...song, matched: true, matchedAs: `${track.trackName} / ${track.artistName}`, year: (track.releaseDate || '').slice(0, 4), genre: track.primaryGenreName, fullSeconds: Math.round((track.trackTimeMillis || 0) / 1000), ...measured });
      console.log(`${song.number}. ${song.title}: ${measured.key} [${measured.keyAlternates}], ${measured.tempo.bpm} bpm (alt ${measured.tempo.alt}), ${measured.chords.join(' ')}`);
    } catch (error) {
      rows.push({ ...song, matched: false, error: String(error.message).slice(0, 120) });
      console.log(`${song.number}. ${song.title}: failed, ${error.message}`);
    }
    await new Promise((resolve) => setTimeout(resolve, 350));
  }
  return rows;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const validation = validate();
  console.log(JSON.stringify(validation));
  if (!process.argv.includes('--validate')) {
    const rows = await scan();
    writeFileSync(join(songsDir, 'ULT-MEASURED.json'), `${JSON.stringify({ measuredAt: new Date().toISOString().slice(0, 10), source: 'Apple 30-second previews', validation, rows }, null, 1)}\n`);
    console.log(`wrote ULT-MEASURED.json, ${rows.filter((row) => row.matched).length} of ${rows.length} measured`);
  }
}
