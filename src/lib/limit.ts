// A small FIFO concurrency limiter. `max` may be lowered while running (the LLM helper does this
// when the gateway reports a concurrent-requests limit).
export interface Limiter {
  max: number;
  run<T>(fn: () => Promise<T>): Promise<T>;
}

export function createLimiter(max: number): Limiter {
  let active = 0;
  const waiting: (() => void)[] = [];
  const limiter: Limiter = {
    max,
    async run<T>(fn: () => Promise<T>): Promise<T> {
      while (active >= Math.max(1, limiter.max)) await new Promise<void>((r) => waiting.push(r));
      active++;
      try {
        return await fn();
      } finally {
        active--;
        waiting.shift()?.();
      }
    },
  };
  return limiter;
}
