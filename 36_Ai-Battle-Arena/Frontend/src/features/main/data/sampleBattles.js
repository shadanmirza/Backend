/**
 * Sample battle payloads matching the exact backend response schema:
 * {
 *   problem: string,
 *   solution_1: string (markdown),
 *   solution_2: string (markdown),
 *   judge_recommendation: {
 *     solution_1_score: number,
 *     solution_2_score: number,
 *     solutions_reasoning: string (markdown),
 *   }
 * }
 */
export const EXAMPLE_BATTLES = [
  {
    id: 'rate-limiter',
    label: 'TS rate limiter with burst',
    summaryLine:
      'Token Bucket implementation scored +1.3 points higher on memory efficiency and edge-case safety.',
    data: {
      problem:
        'Implement a production-ready rate limiter in TypeScript that supports per-client request quotas, burst handling, and clean memory cleanup.',
      solution_1: `### Token Bucket Rate Limiter (O(1) per request)

A **Token Bucket** is ideal for production APIs because it handles controlled bursts naturally while storing only two numbers per client (\`tokens\` and \`lastRefill\`).

- **Constant-time refill:** Calculates elapsed tokens lazily on read instead of running per-client timers.
- **Bounded memory:** Sweeps stale client buckets via a lightweight TTL map cleanup.
- **Retry metadata:** Returns \`remaining\` and \`retryAfterMs\` for HTTP \`429\` headers.

\`\`\`ts rateLimiter.ts
interface Bucket {
  tokens: number;
  lastRefill: number;
}

export class TokenBucketLimiter {
  private buckets = new Map<string, Bucket>();

  constructor(
    private readonly capacity: number,
    private readonly refillPerSec: number,
    private readonly ttlMs = 300_000
  ) {}

  consume(clientId: string, now = Date.now()) {
    const bucket = this.buckets.get(clientId) ?? {
      tokens: this.capacity,
      lastRefill: now,
    };

    const elapsedSec = Math.max(0, (now - bucket.lastRefill) / 1000);
    bucket.tokens = Math.min(
      this.capacity,
      bucket.tokens + elapsedSec * this.refillPerSec
    );
    bucket.lastRefill = now;

    if (bucket.tokens < 1) {
      const retryAfterMs = Math.ceil(((1 - bucket.tokens) / this.refillPerSec) * 1000);
      this.buckets.set(clientId, bucket);
      return { allowed: false, remaining: 0, retryAfterMs };
    }

    bucket.tokens -= 1;
    this.buckets.set(clientId, bucket);
    return { allowed: true, remaining: Math.floor(bucket.tokens), retryAfterMs: 0 };
  }

  prune(now = Date.now()): number {
    let removed = 0;
    for (const [key, b] of this.buckets) {
      if (now - b.lastRefill > this.ttlMs) {
        this.buckets.delete(key);
        removed++;
      }
    }
    return removed;
  }
}
\`\`\``,
      solution_2: `### Sliding Window Log Rate Limiter

A **Sliding Window Log** records each request timestamp in an array per client and filters out timestamps older than the active window before checking the quota.

- **Exact boundary accuracy:** Prevents double-bursts across fixed-window edges.
- **Simple cleanup:** Deletes empty client entries when all timestamps expire.
- **Trade-off:** Memory grows linearly with \`maxRequests\` per client.

\`\`\`ts slidingWindow.ts
export class SlidingWindowLimiter {
  private logs = new Map<string, number[]>();

  constructor(
    private readonly maxRequests: number,
    private readonly windowMs: number
  ) {}

  allowRequest(clientId: string, now = Date.now()): boolean {
    const windowStart = now - this.windowMs;
    const timestamps = (this.logs.get(clientId) ?? []).filter(
      (ts) => ts > windowStart
    );

    if (timestamps.length >= this.maxRequests) {
      this.logs.set(clientId, timestamps);
      return false;
    }

    timestamps.push(now);
    this.logs.set(clientId, timestamps);
    return true;
  }

  cleanup(now = Date.now()): void {
    const windowStart = now - this.windowMs;
    for (const [clientId, timestamps] of this.logs.entries()) {
      const active = timestamps.filter((ts) => ts > windowStart);
      if (active.length === 0) {
        this.logs.delete(clientId);
      } else {
        this.logs.set(clientId, active);
      }
    }
  }
}
\`\`\``,
      judge_recommendation: {
        solution_1_score: 9.2,
        solution_2_score: 7.9,
        solutions_reasoning: `## Comparative Analysis

**Model 1** delivers a stronger production implementation by choosing a **Token Bucket** over an unbounded timestamp array. It directly satisfies the prompt's burst-handling and memory-cleanup requirements with \`O(1)\` time and space per client.

### Key Takeaways

- **Algorithmic efficiency:** Model 1 stores two scalars per client and refills lazily on \`consume()\`. Model 2 allocates and filters a new array on every request (\`O(N)\` per check), which degrades under high-quota workloads.
- **API ergonomics:** Model 1 returns structured metadata (\`allowed\`, \`remaining\`, \`retryAfterMs\`) needed for HTTP \`Retry-After\` headers, whereas Model 2 only returns a boolean.
- **Memory cleanup:** Both models include explicit pruning, though Model 1's \`prune()\` returns the count of evicted buckets for observability.`,
      },
    },
  },
  {
    id: 'debounce',
    label: 'Debounce with cancel & flush',
    summaryLine:
      'Model 1 preserved generic parameter types and handled leading + trailing edge timers cleanly.',
    data: {
      problem:
        'Write a TypeScript debounce utility that supports leading/trailing edge execution, cancel(), and flush() with full type inference.',
      solution_1: `### Typed Debounce Utility

Uses generic parameter tuples (\`Parameters<T>\`) and explicit timer state to coordinate **leading** and **trailing** invocations without losing arguments or \`this\` context.

- **Full inference:** Preserves exact parameter types on the returned wrapper.
- **Predictable cleanup:** \`cancel()\` clears pending timers and resets cached arguments.
- **Immediate commit:** \`flush()\` invokes the queued call synchronously if one is waiting.

\`\`\`ts debounce.ts
export interface DebounceOptions {
  leading?: boolean;
  trailing?: boolean;
}

export function debounce<T extends (...args: unknown[]) => unknown>(
  fn: T,
  waitMs: number,
  options: DebounceOptions = {}
) {
  const { leading = false, trailing = true } = options;
  let timer: ReturnType<typeof setTimeout> | null = null;
  let lastArgs: Parameters<T> | null = null;

  const invoke = () => {
    if (lastArgs !== null) {
      const args = lastArgs;
      lastArgs = null;
      fn(...args);
    }
  };

  const debounced = (...args: Parameters<T>) => {
    const isFirstCall = timer === null;
    lastArgs = args;

    if (timer !== null) clearTimeout(timer);
    timer = setTimeout(() => {
      timer = null;
      if (trailing) invoke();
    }, waitMs);

    if (leading && isFirstCall) invoke();
  };

  debounced.cancel = () => {
    if (timer !== null) clearTimeout(timer);
    timer = null;
    lastArgs = null;
  };

  debounced.flush = () => {
    if (timer !== null) {
      clearTimeout(timer);
      timer = null;
      invoke();
    }
  };

  return debounced;
}
\`\`\``,
      solution_2: `### Basic Debounce Helper

Stores a timeout reference and schedules execution after \`waitMs\` milliseconds of inactivity.

- **Minimal footprint:** Easy to read and embed directly in UI components.
- **Control methods:** Exposes \`cancel()\` and \`flush()\` on the returned function.
- **Caveat:** Drops leading-edge calls when \`immediate\` is toggled off during rapid bursts.

\`\`\`ts simpleDebounce.ts
export function debounce<T extends (...args: any[]) => void>(
  fn: T,
  waitMs: number,
  immediate = false
) {
  let timeoutId: ReturnType<typeof setTimeout> | undefined;
  let pendingArgs: Parameters<T> | undefined;

  const wrapped = (...args: Parameters<T>) => {
    pendingArgs = args;
    const callNow = immediate && !timeoutId;

    if (timeoutId) clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      timeoutId = undefined;
      if (!immediate && pendingArgs) {
        fn(...pendingArgs);
        pendingArgs = undefined;
      }
    }, waitMs);

    if (callNow) {
      fn(...args);
      pendingArgs = undefined;
    }
  };

  wrapped.cancel = () => {
    if (timeoutId) clearTimeout(timeoutId);
    timeoutId = undefined;
    pendingArgs = undefined;
  };

  wrapped.flush = () => {
    if (pendingArgs) {
      fn(...pendingArgs);
      wrapped.cancel();
    }
  };

  return wrapped;
}
\`\`\``,
      judge_recommendation: {
        solution_1_score: 9.1,
        solution_2_score: 7.8,
        solutions_reasoning: `## Comparative Analysis

**Model 1** provides stricter typing and cleaner edge-case semantics by avoiding \`any\` and exposing independent \`leading\` and \`trailing\` flags.

### Key Takeaways

- **Type safety:** Model 1 avoids \`any[]\` in the generic constraint, keeping strict TypeScript builds clean.
- **State management:** Clearing \`lastArgs\` *before* calling \`fn(...args)\` prevents re-entrancy bugs if the callback itself triggers another call.
- **Option flexibility:** Model 2 combines leading and trailing into a single boolean, so callers cannot enable both simultaneously.`,
      },
    },
  },
  {
    id: 'retry',
    label: 'Async retry with jitter',
    summaryLine:
      'Model 1 properly aborted in-flight sleep timers when AbortSignal fired during backoff.',
    data: {
      problem:
        'Build an async fetch retry helper in TypeScript with exponential backoff, full jitter, and AbortSignal cancellation support.',
      solution_1: `### Abort-Safe Exponential Backoff with Full Jitter

Uses AWS-style **full jitter** (\`Math.random() * cap\`) to spread retry traffic and listens to \`AbortSignal\` *during* backoff waits so cancelled requests resolve immediately.

- **Leak-free timers:** Cleans up the \`abort\` event listener as soon as the sleep settles.
- **Smart retries:** Retries transient \`429\` / \`5xx\` responses and skips client errors like \`400\` or \`404\`.

\`\`\`ts fetchWithRetry.ts
function sleep(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) return reject(signal.reason);

    const onAbort = () => {
      clearTimeout(timer);
      reject(signal?.reason);
    };

    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort);
      resolve();
    }, ms);

    signal?.addEventListener('abort', onAbort, { once: true });
  });
}

export async function fetchWithRetry(
  url: string,
  init: RequestInit = {},
  { retries = 3, baseDelayMs = 200, maxDelayMs = 5_000 } = {}
): Promise<Response> {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const response = await fetch(url, init);
      const retryable = response.status === 429 || response.status >= 500;
      if (!retryable || attempt === retries) return response;
    } catch (error) {
      if (init.signal?.aborted || attempt === retries) throw error;
    }

    const cap = Math.min(maxDelayMs, baseDelayMs * 2 ** attempt);
    const delay = Math.random() * cap;
    await sleep(delay, init.signal ?? undefined);
  }

  throw new Error('Retry loop exited unexpectedly');
}
\`\`\``,
      solution_2: `### Exponential Retry Wrapper

Wraps \`fetch()\` in a loop that doubles the delay after each failed attempt and adds a random jitter offset.

- **Readable control flow:** Compact loop with zero helper functions.
- **Limitation:** Does not cancel an active \`setTimeout\` when \`AbortSignal\` fires mid-wait.

\`\`\`ts retry.ts
export async function retryFetch(
  url: string,
  options: RequestInit = {},
  maxRetries = 3,
  baseDelay = 200
): Promise<Response> {
  let lastError: unknown;

  for (let i = 0; i <= maxRetries; i++) {
    try {
      const res = await fetch(url, options);
      if (res.ok || res.status < 500) return res;
      lastError = new Error(\`HTTP \${res.status}\`);
    } catch (err) {
      if (options.signal?.aborted) throw err;
      lastError = err;
    }

    if (i < maxRetries) {
      const jitter = Math.random() * baseDelay;
      const delay = baseDelay * Math.pow(2, i) + jitter;
      await new Promise((r) => setTimeout(r, delay));
    }
  }

  throw lastError;
}
\`\`\``,
      judge_recommendation: {
        solution_1_score: 9.4,
        solution_2_score: 8.1,
        solutions_reasoning: `## Comparative Analysis

**Model 1** stands out for handling real-world cancellation edge cases. Aborting the backoff timer immediately prevents dangling promises and slow teardowns in React components and serverless handlers.

### Key Takeaways

- **Cancellation fidelity:** Model 1 removes event listeners and rejects immediately during \`sleep()\`. Model 2 waits for the full timeout even after \`controller.abort()\`.
- **Rate-limit awareness:** Model 1 explicitly retries HTTP \`429\`; Model 2 returns early on \`res.status < 500\`, missing throttling responses.
- **Jitter distribution:** Full jitter in Model 1 avoids synchronized thundering herds more effectively than small additive jitter.`,
      },
    },
  },
]

export const DEFAULT_BATTLE = EXAMPLE_BATTLES[0]
