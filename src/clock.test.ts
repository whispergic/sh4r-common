import { describe, expect, test } from "bun:test";
import { FixedClock, SystemClock, type IClock } from "./clock";

describe("SystemClock", () => {
  test("returns the current time", () => {
    const clock: IClock = new SystemClock();
    const before = Date.now();
    const now = clock.now().getTime();
    const after = Date.now();
    expect(now).toBeGreaterThanOrEqual(before);
    expect(now).toBeLessThanOrEqual(after);
  });
});

describe("FixedClock", () => {
  const time = new Date("2026-01-01T00:00:00.000Z");

  test("returns the given time", () => {
    const clock: IClock = new FixedClock(time);
    expect(clock.now().toISOString()).toBe("2026-01-01T00:00:00.000Z");
  });

  test("returns a copy that callers cannot use to change the clock", () => {
    const clock = new FixedClock(time);
    clock.now().setFullYear(2000);
    time.setFullYear(2000);
    expect(clock.now().toISOString()).toBe("2026-01-01T00:00:00.000Z");
  });
});
