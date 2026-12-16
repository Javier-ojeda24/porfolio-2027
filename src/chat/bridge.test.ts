import { describe, expect, it, vi } from 'vitest';
import { detailFromId, detailFromText, drainAskQueue, sendAsk, takeFromQueue, type AskTarget } from './bridge';
import type { AskDetail } from './types';

const fakeTarget = (): AskTarget & { events: CustomEvent<AskDetail>[] } => {
  const events: CustomEvent<AskDetail>[] = [];
  return {
    events,
    dispatchEvent: vi.fn((e: Event) => {
      events.push(e as CustomEvent<AskDetail>);
      return true;
    }),
  };
};

describe('ask bridge helpers', () => {
  it('detailFromId accepts only knowledge-base ids', () => {
    expect(detailFromId('cafe')).toEqual({ id: 'cafe' });
    expect(detailFromId('nope')).toBeNull();
    expect(detailFromId(undefined)).toBeNull();
    expect(detailFromId('')).toBeNull();
  });

  it('detailFromText trims and rejects blanks', () => {
    expect(detailFromText('  hola  ')).toEqual({ text: 'hola' });
    expect(detailFromText('   ')).toBeNull();
    expect(detailFromText(null)).toBeNull();
  });

  it('sendAsk queues the detail and dispatches profile:ask with the same object', () => {
    const t = fakeTarget();
    const d: AskDetail = { id: 'tsg' };
    sendAsk(t, d);
    expect(t.__askQueue).toEqual([d]);
    expect(t.events).toHaveLength(1);
    expect(t.events[0]?.type).toBe('profile:ask');
    expect(t.events[0]?.detail).toBe(d);
  });

  it('sendAsk appends to an existing queue', () => {
    const t = fakeTarget();
    sendAsk(t, { id: 'cafe' });
    sendAsk(t, { text: 'hola' });
    expect(t.__askQueue).toEqual([{ id: 'cafe' }, { text: 'hola' }]);
  });

  it('drainAskQueue returns everything in order and empties the queue', () => {
    const t = fakeTarget();
    sendAsk(t, { id: 'cafe' });
    sendAsk(t, { text: 'x' });
    expect(drainAskQueue(t)).toEqual([{ id: 'cafe' }, { text: 'x' }]);
    expect(t.__askQueue).toEqual([]);
    expect(drainAskQueue({})).toEqual([]);
  });

  it('takeFromQueue removes only the given detail', () => {
    const t = fakeTarget();
    const a: AskDetail = { id: 'cafe' };
    const b: AskDetail = { id: 'cafe' };
    sendAsk(t, a);
    sendAsk(t, b);
    expect(takeFromQueue(t, a)).toBe(true);
    expect(t.__askQueue).toEqual([b]);
    expect(t.__askQueue?.[0]).toBe(b);
    expect(takeFromQueue(t, a)).toBe(false);
    expect(takeFromQueue({}, a)).toBe(false);
  });
});
