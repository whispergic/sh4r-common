import { describe, expect, test } from "bun:test";
import type { IClock } from "../../src/clock/IClock";
import { SystemClock } from "../../src/clock/SystemClock";

describe("SystemClock", () => {
  test("now() returns the current system time", () => {
    // Arrange
    const clock: IClock = new SystemClock();
    const before = Date.now();

    // Act
    const now = clock.now().getTime();

    // Assert
    const after = Date.now();
    expect(now).toBeGreaterThanOrEqual(before);
    expect(now).toBeLessThanOrEqual(after);
  });
});
