import { beforeEach, describe, expect, it } from "vitest";
import { checkRateLimit, clearRateLimitBuckets } from "@/lib/rate-limit";

describe("rate-limit sliding window", () => {
  beforeEach(() => {
    clearRateLimitBuckets();
  });

  it("allows up to maxRequests within the window and blocks the next", () => {
    const t0 = 1_000_000;
    for (let i = 0; i < 5; i += 1) {
      const res = checkRateLimit("127.0.0.1", t0 + i * 100);
      expect(res.allowed).toBe(true);
    }

    const blocked = checkRateLimit("127.0.0.1", t0 + 1000);
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0);
  });

  it("recovers after the time window expires", () => {
    const t0 = 1_000_000;
    for (let i = 0; i < 5; i += 1) {
      checkRateLimit("127.0.0.2", t0);
    }
    const afterWindow = checkRateLimit("127.0.0.2", t0 + 10 * 60 * 1000 + 1);
    expect(afterWindow.allowed).toBe(true);
  });
});
