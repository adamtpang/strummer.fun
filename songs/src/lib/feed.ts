// The feed: one song at a time, and the only signal is whether the listener
// stays to the end. Finishing a song lifts it, skipping lowers it, and the
// reason for a skip is kept as a note. Tiers are computed, never set by hand.

export const FEED_VERSION = 1;
export const DEFAULT_DURATION = 180;
// Leaving in the last tenth of a song still counts as hearing it out.
export const FINISH_FRACTION = 0.9;
export const WHY_MAX = 500;
export const LYRICS_MAX = 8000;

export const TIERS = ['S', 'A', 'B', 'C', 'D'] as const;
export type Tier = (typeof TIERS)[number];

export type FeedSong = {
  id: string;
  title: string;
  embedUrl: string;
  prompt: string;
  duration: number;
  // What Suno made of the prompt: its expanded style line and the lyrics.
  style: string;
  lyrics: string;
  // Every song starts at v1. A remake made from the listener's notes carries
  // the next number and the id of the song it descends from.
  version: number;
  root: string;
};

export type FeedEvent = {
  songId: string;
  kind: 'finish' | 'skip';
  heard: number;
  why: string;
  at: string;
};

export type FeedState = {
  version: typeof FEED_VERSION;
  songs: FeedSong[];
  events: FeedEvent[];
  currentId: string | null;
};

export const emptyFeed = (): FeedState => ({
  version: FEED_VERSION,
  songs: [],
  events: [],
  currentId: null,
});

export const isFeedState = (value: unknown): value is FeedState => {
  if (!value || typeof value !== 'object') {
    return false;
  }
  const state = value as Partial<FeedState>;
  return (
    state.version === FEED_VERSION &&
    Array.isArray(state.songs) &&
    Array.isArray(state.events) &&
    (typeof state.currentId === 'string' || state.currentId === null)
  );
};

const EMBED = /^https:\/\/suno\.com\/embed\/[0-9a-f-]{36}$/;

export const cleanSong = (value: unknown): FeedSong | null => {
  if (!value || typeof value !== 'object') {
    return null;
  }
  const song = value as Partial<FeedSong>;
  if (typeof song.id !== 'string' || !song.id) {
    return null;
  }
  if (typeof song.embedUrl !== 'string' || !EMBED.test(song.embedUrl)) {
    return null;
  }
  const duration = Number(song.duration);
  return {
    id: song.id,
    title:
      typeof song.title === 'string' && song.title.trim()
        ? song.title.trim()
        : 'Untitled',
    embedUrl: song.embedUrl,
    prompt: typeof song.prompt === 'string' ? song.prompt.trim() : '',
    duration:
      Number.isFinite(duration) && duration > 0 ? duration : DEFAULT_DURATION,
    style: typeof song.style === 'string' ? song.style.trim() : '',
    lyrics:
      typeof song.lyrics === 'string'
        ? song.lyrics.trim().slice(0, LYRICS_MAX)
        : '',
    version:
      Number.isInteger(song.version) && Number(song.version) > 0
        ? Number(song.version)
        : 1,
    root: typeof song.root === 'string' && song.root ? song.root : song.id,
  };
};

// The next version number for a song's line of remakes.
export const nextVersion = (state: FeedState, rootId: string) =>
  Math.max(
    0,
    ...state.songs
      .filter((song) => song.root === rootId)
      .map((song) => song.version),
  ) + 1;

export const addSongs = (state: FeedState, incoming: unknown): FeedState => {
  if (!Array.isArray(incoming)) {
    return state;
  }
  const cleaned = incoming
    .map(cleanSong)
    .filter((song): song is FeedSong => Boolean(song));
  if (!cleaned.length) {
    return state;
  }
  // A song that is already here is refreshed in place, so lyrics and details
  // can be filled in later without losing its plays.
  const fresh = new Map(cleaned.map((song) => [song.id, song]));
  const known = new Set(state.songs.map((song) => song.id));
  const additions = [...fresh.values()].filter((song) => !known.has(song.id));
  const songs = [
    ...state.songs.map((song) => fresh.get(song.id) ?? song),
    ...additions,
  ];
  return {
    ...state,
    songs,
    currentId: state.currentId ?? songs[0].id,
  };
};

export const outcome = (heard: number, duration: number): FeedEvent['kind'] =>
  heard >= duration * FINISH_FRACTION ? 'finish' : 'skip';

export const record = (
  state: FeedState,
  songId: string,
  heard: number,
  why = '',
  at = new Date().toISOString(),
): FeedState => {
  const song = state.songs.find((entry) => entry.id === songId);
  if (!song) {
    return state;
  }
  const seconds = Math.max(0, Math.round(heard));
  return {
    ...state,
    events: [
      ...state.events,
      {
        songId,
        kind: outcome(seconds, song.duration),
        heard: seconds,
        why: why.replace(/\s+/g, ' ').trim().slice(0, WHY_MAX),
        at,
      },
    ],
  };
};

export type Tally = {
  finishes: number;
  skips: number;
  score: number;
  tier: Tier | null;
};

// One point up for each full listen, one down for each skip. A song nobody
// has played yet has no tier.
export const tierFor = (score: number, plays: number): Tier | null => {
  if (!plays) {
    return null;
  }
  if (score >= 3) {
    return 'S';
  }
  if (score >= 1) {
    return 'A';
  }
  if (score === 0) {
    return 'B';
  }
  if (score === -1) {
    return 'C';
  }
  return 'D';
};

export const tally = (state: FeedState, songId: string): Tally => {
  let finishes = 0;
  let skips = 0;
  for (const event of state.events) {
    if (event.songId !== songId) {
      continue;
    }
    if (event.kind === 'finish') {
      finishes += 1;
    } else {
      skips += 1;
    }
  }
  const score = finishes - skips;
  return { finishes, skips, score, tier: tierFor(score, finishes + skips) };
};

export type Ranked = FeedSong & Tally & { whys: string[] };

export const ranking = (state: FeedState): Ranked[] =>
  state.songs
    .map((song, index) => ({
      index,
      ranked: {
        ...song,
        ...tally(state, song.id),
        whys: state.events
          .filter((event) => event.songId === song.id && event.why)
          .map((event) => event.why),
      },
    }))
    .sort((a, b) => {
      const played = (entry: Ranked) => (entry.tier ? 1 : 0);
      return (
        played(b.ranked) - played(a.ranked) ||
        b.ranked.score - a.ranked.score ||
        b.ranked.finishes - a.ranked.finishes ||
        a.index - b.index
      );
    })
    .map((entry) => entry.ranked);

// The next song is the least-played one that has not sunk to D, starting the
// search just after the current song so the feed loops instead of repeating.
export const nextSongId = (
  state: FeedState,
  afterId: string | null,
): string | null => {
  const total = state.songs.length;
  if (!total) {
    return null;
  }
  const start = Math.max(
    0,
    state.songs.findIndex((song) => song.id === afterId) + 1,
  );
  let best: { id: string; plays: number } | null = null;
  for (let step = 0; step < total; step += 1) {
    const song = state.songs[(start + step) % total];
    const { finishes, skips, tier } = tally(state, song.id);
    if (tier === 'D') {
      continue;
    }
    if (song.id === afterId && total > 1) {
      continue;
    }
    const plays = finishes + skips;
    if (!best || plays < best.plays) {
      best = { id: song.id, plays };
    }
  }
  if (best) {
    return best.id;
  }
  const current = state.songs.find((song) => song.id === afterId);
  return current && tally(state, current.id).tier !== 'D' ? current.id : null;
};

export const formatClock = (seconds: number) => {
  const whole = Math.max(0, Math.floor(seconds));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
};

export const feedMarkdown = (state: FeedState) => {
  const lines = ['# Feed results', ''];
  const rows = ranking(state);
  for (const tier of [...TIERS, null]) {
    const songs = rows.filter((song) => song.tier === tier);
    if (!songs.length) {
      continue;
    }
    lines.push(`## ${tier ?? 'Not played yet'}`, '');
    for (const song of songs) {
      lines.push(
        `- ${song.title} v${song.version} (finished ${song.finishes}, skipped ${song.skips})`,
      );
      if (song.prompt) {
        lines.push(`  - prompt: ${song.prompt}`);
      }
      for (const event of state.events) {
        if (event.songId !== song.id || event.kind !== 'skip') {
          continue;
        }
        lines.push(
          `  - skipped at ${formatClock(event.heard)}${event.why ? `: ${event.why}` : ''}`,
        );
      }
    }
    lines.push('');
  }
  return lines.join('\n');
};
