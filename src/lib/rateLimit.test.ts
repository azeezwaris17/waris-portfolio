import { beforeEach, describe, expect, it } from "vitest";
import { rateLimit, resetRateLimitStore } from "@/lib/rateLimit";

const OPTIONS = { limit: 3, windowMs: 60_000 };

describe("rateLimit", () => {
  beforeEach(() => resetRateLimitStore());

  it("allows requests up to the limit", () => {
    expect(rateLimit("a", OPTIONS, 0)).toMatchObject({ ok: true, remaining: 2 });
    expect(rateLimit("a", OPTIONS, 1)).toMatchObject({ ok: true, remaining: 1 });
    expect(rateLimit("a", OPTIONS, 2)).toMatchObject({ ok: true, remaining: 0 });
  });

  it("blocks the request after the limit and reports when to retry", () => {
    for (let i = 0; i < 3; i++) rateLimit("a", OPTIONS, i);
    const blocked = rateLimit("a", OPTIONS, 10_000);
    expect(blocked.ok).toBe(false);
    expect(blocked.retryAfterSec).toBe(50);
  });

  it("tracks each key separately", () => {
    for (let i = 0; i < 3; i++) rateLimit("a", OPTIONS, i);
    expect(rateLimit("b", OPTIONS, 3).ok).toBe(true);
  });

  it("resets after the window has passed", () => {
    for (let i = 0; i < 3; i++) rateLimit("a", OPTIONS, i);
    expect(rateLimit("a", OPTIONS, 60_001)).toMatchObject({ ok: true, remaining: 2 });
  });
});
