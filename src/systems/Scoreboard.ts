import { LEADERBOARD } from '../config';
import type { NewScore, ScoreEntry, SubmitResult } from '../types';
import { Persistence } from './Persistence';

/**
 * Scoreboard — the ONLY way the game reads/writes high scores (mirrors the
 * "no raw store access in scenes" rule for Persistence and Audio).
 *
 * Talks to the same-origin Cloudflare Pages Function at LEADERBOARD.apiPath,
 * backed by D1. If the network/API is unavailable (offline, or running the pure
 * Vite dev server without Functions), it degrades gracefully to a localStorage
 * board via Persistence, so the static site is always playable.
 *
 * No Phaser here — this is plain TypeScript so it stays testable and reusable.
 */
/** Give up on a slow/hung API and use the local board instead of spinning forever. */
const REQUEST_TIMEOUT_MS = 6000;
const timeoutSignal = (): AbortSignal | undefined =>
  typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function'
    ? AbortSignal.timeout(REQUEST_TIMEOUT_MS)
    : undefined;

function assertSameOriginApiPath(apiPath: string): string {
  const trimmed = apiPath.trim();
  if (!trimmed || /[\r\n\0]/.test(trimmed)) {
    throw new Error(`Scoreboard apiPath must be same-origin: ${apiPath}`);
  }
  if (trimmed.startsWith('/') && !trimmed.startsWith('//') && !trimmed.startsWith('/\\')) {
    return trimmed;
  }
  if (typeof window !== 'undefined' && window.location?.origin) {
    try {
      const parsed = new URL(trimmed, window.location.origin);
      if (parsed.origin === window.location.origin && !/[\r\n\0]/.test(parsed.href)) {
        return parsed.href;
      }
    } catch {
      // Fall through to error below.
    }
  }
  throw new Error(`Scoreboard apiPath must be same-origin: ${apiPath}`);
}

async function parseJsonRecord(res: Response, context: string): Promise<Record<string, unknown>> {
  const data: unknown = await res.json();
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    throw new Error(`${context} → bad shape`);
  }
  return data as Record<string, unknown>;
}

export class Scoreboard {
  private readonly apiPath: string;

  constructor(apiPath: string = LEADERBOARD.apiPath) {
    this.apiPath = assertSameOriginApiPath(apiPath);
  }

  /** Top-N global scores. Falls back to the local cache on failure. */
  async getTop(): Promise<ScoreEntry[]> {
    try {
      const res = await fetch(this.apiPath, {
        method: 'GET',
        cache: 'no-store',
        credentials: 'same-origin',
        signal: timeoutSignal(),
      });
      if (!res.ok) throw new Error(`GET ${this.apiPath} → ${res.status}`);
      const data = await parseJsonRecord(res, `GET ${this.apiPath}`);
      if (!Array.isArray(data.top)) throw new Error(`GET ${this.apiPath} → bad shape`);
      const top = Persistence.sanitiseScores(data.top);
      Persistence.saveLocalScores(top); // keep the offline mirror warm
      return top;
    } catch {
      return Persistence.getLocalScores();
    }
  }

  /**
   * Submit a run. On success returns the server rank and refreshed board. On
   * failure, records the score locally and computes a local rank so the player
   * still sees a result.
   */
  async submit(entry: NewScore): Promise<SubmitResult> {
    if (!entry || typeof entry !== 'object') {
      return { rank: 0, top: Persistence.getLocalScores() };
    }
    const normalised = Persistence.sanitiseNewScore({
      initials: typeof entry.initials === 'string' ? entry.initials.trim().toUpperCase() : '',
      score: entry.score,
      levelReached: entry.levelReached,
    });
    if (!normalised) {
      return { rank: 0, top: Persistence.getLocalScores() };
    }

    try {
      const res = await fetch(this.apiPath, {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(normalised),
        signal: timeoutSignal(),
      });
      if (!res.ok) throw new Error(`POST ${this.apiPath} → ${res.status}`);
      const data = await parseJsonRecord(res, `POST ${this.apiPath}`);
      if (
        typeof data.rank !== 'number' ||
        !Number.isInteger(data.rank) ||
        data.rank < 1 ||
        !Array.isArray(data.top)
      ) {
        throw new Error(`POST ${this.apiPath} → bad shape`);
      }
      const top = Persistence.sanitiseScores(data.top);
      Persistence.saveLocalScores(top);
      return { rank: data.rank, top };
    } catch {
      return Scoreboard.submitLocal(normalised);
    }
  }

  /** Does this score make the visible board? Used to gate initials entry. */
  static qualifies(score: number, board: ScoreEntry[]): boolean {
    if (!Number.isInteger(score) || score < 0 || score > LEADERBOARD.maxScore) return false;
    if (board.length < LEADERBOARD.topN) return true;
    const lowest = board[board.length - 1];
    return lowest === undefined || score > lowest.score;
  }

  /** Offline insert into the local cache; returns a local rank + board. */
  private static submitLocal(entry: NewScore): SubmitResult {
    const valid = Persistence.sanitiseNewScore(entry);
    const board = Persistence.getLocalScores();
    if (!valid) {
      return { rank: 0, top: board };
    }
    const row: ScoreEntry = { ...valid, createdAt: Date.now() };
    const next = Persistence.sanitiseScores(
      [...board, row].sort((a, b) => b.score - a.score || a.createdAt - b.createdAt),
    );
    Persistence.saveLocalScores(next);
    const rank = board.filter((e) => e.score > valid.score).length + 1;
    return { rank, top: next };
  }
}
