import { describe, expect, it } from 'vitest';

import {
  addSongs,
  cleanSong,
  DEFAULT_DURATION,
  emptyFeed,
  feedMarkdown,
  formatClock,
  isFeedState,
  nextSongId,
  nextVersion,
  outcome,
  ranking,
  record,
  tally,
  tierFor,
} from '../src/lib/feed';

const id = (letter: string) =>
  `${letter.repeat(8)}-0000-0000-0000-000000000000`;
const song = (letter: string, duration = 200) => ({
  id: id(letter),
  title: `song ${letter}`,
  embedUrl: `https://suno.com/embed/${id(letter)}`,
  prompt: 'warm soul',
  duration,
});
const feed = () => addSongs(emptyFeed(), [song('a'), song('b'), song('c')]);

describe('feed', () => {
  it('adds valid songs once and starts on the first', () => {
    const state = addSongs(feed(), [
      song('a'),
      song('d'),
      { id: 'x', embedUrl: 'https://evil.example/x' },
    ]);
    expect(state.songs.map((entry) => entry.title)).toEqual([
      'song a',
      'song b',
      'song c',
      'song d',
    ]);
    expect(state.currentId).toBe(id('a'));
    expect(isFeedState(state)).toBe(true);
    expect(addSongs(state, 'nope')).toBe(state);
  });

  it('starts every song at v1 and numbers remakes along their line', () => {
    let state = feed();
    expect(state.songs[0]).toMatchObject({
      version: 1,
      root: id('a'),
      lyrics: '',
      style: '',
    });
    expect(nextVersion(state, id('a'))).toBe(2);
    state = addSongs(state, [
      { ...song('d'), root: id('a'), version: nextVersion(state, id('a')) },
    ]);
    expect(state.songs[3]).toMatchObject({ version: 2, root: id('a') });
    expect(nextVersion(state, id('a'))).toBe(3);
    expect(nextVersion(state, id('b'))).toBe(2);
    expect(cleanSong({ ...song('a'), version: -4 })?.version).toBe(1);
  });

  it('fills in lyrics for a song already in the feed without losing its plays', () => {
    let state = record(feed(), id('a'), 200);
    state = addSongs(state, [
      { ...song('a'), lyrics: ' la la  ', style: 'power pop' },
    ]);
    expect(state.songs).toHaveLength(3);
    expect(state.songs[0]).toMatchObject({
      lyrics: 'la la',
      style: 'power pop',
    });
    expect(tally(state, id('a')).finishes).toBe(1);
    expect(state.currentId).toBe(id('a'));
  });

  it('falls back to a default length when a song has none', () => {
    expect(cleanSong({ ...song('a'), duration: 'soon' })?.duration).toBe(
      DEFAULT_DURATION,
    );
    expect(cleanSong({ ...song('a'), title: '  ' })?.title).toBe('Untitled');
    expect(cleanSong(null)).toBeNull();
  });

  it('counts leaving early as a skip and staying to the end as a finish', () => {
    expect(outcome(40, 200)).toBe('skip');
    expect(outcome(179, 200)).toBe('skip');
    expect(outcome(180, 200)).toBe('finish');
    expect(outcome(0, 200)).toBe('skip');
  });

  it('records the reason for a skip, trimmed to one line', () => {
    const state = record(
      feed(),
      id('a'),
      31.6,
      '  chorus\n drags ',
      '2026-10-01T00:00:00.000Z',
    );
    expect(state.events).toEqual([
      {
        songId: id('a'),
        kind: 'skip',
        heard: 32,
        why: 'chorus drags',
        at: '2026-10-01T00:00:00.000Z',
      },
    ]);
    expect(record(state, 'missing', 10)).toBe(state);
  });

  it('moves a song down a tier with each skip and up with each finish', () => {
    expect(tierFor(0, 0)).toBeNull();
    let state = feed();
    expect(tally(state, id('a')).tier).toBeNull();
    state = record(state, id('a'), 10);
    expect(tally(state, id('a')).tier).toBe('C');
    state = record(state, id('a'), 10);
    expect(tally(state, id('a')).tier).toBe('D');
    state = record(state, id('b'), 200);
    expect(tally(state, id('b')).tier).toBe('A');
    state = record(record(state, id('b'), 200), id('b'), 200);
    expect(tally(state, id('b'))).toEqual({
      finishes: 3,
      skips: 0,
      score: 3,
      tier: 'S',
    });
    state = record(state, id('c'), 200);
    state = record(state, id('c'), 5);
    expect(tally(state, id('c')).tier).toBe('B');
  });

  it('ranks played songs by score, with unplayed songs last', () => {
    let state = record(feed(), id('b'), 10);
    state = record(state, id('c'), 200);
    expect(ranking(state).map((entry) => entry.title)).toEqual([
      'song c',
      'song b',
      'song a',
    ]);
    expect(ranking(state)[1].whys).toEqual([]);
  });

  it('plays the least-heard song next, loops, and drops D-tier songs', () => {
    let state = feed();
    expect(nextSongId(state, id('a'))).toBe(id('b'));
    state = record(state, id('a'), 200);
    state = record(state, id('b'), 200);
    expect(nextSongId(state, id('b'))).toBe(id('c'));
    state = record(state, id('c'), 200);
    expect(nextSongId(state, id('c'))).toBe(id('a'));
    state = record(record(state, id('b'), 1), id('b'), 1);
    state = record(state, id('b'), 1);
    expect(tally(state, id('b')).tier).toBe('D');
    expect(nextSongId(state, id('a'))).toBe(id('c'));
  });

  it('has nothing to play once every song has sunk to D', () => {
    let state = addSongs(emptyFeed(), [song('a')]);
    expect(nextSongId(state, id('a'))).toBe(id('a'));
    state = record(record(state, id('a'), 1), id('a'), 1);
    expect(nextSongId(state, id('a'))).toBeNull();
    expect(nextSongId(emptyFeed(), null)).toBeNull();
  });

  it('formats times and exports the results with skip reasons', () => {
    expect(formatClock(0)).toBe('0:00');
    expect(formatClock(188.9)).toBe('3:08');
    let state = record(feed(), id('a'), 42, 'vocal too thin');
    state = record(state, id('b'), 200);
    const markdown = feedMarkdown(state);
    expect(markdown).toContain('## A');
    expect(markdown).toContain('- song b v1 (finished 1, skipped 0)');
    expect(markdown).toContain('## C');
    expect(markdown).toContain('  - skipped at 0:42: vocal too thin');
    expect(markdown).toContain('## Not played yet');
  });
});
