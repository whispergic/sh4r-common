import { describe, expect, test } from "bun:test";
import { FixedClock } from "../../src/clock/FixedClock";
import type { IClock } from "../../src/clock/IClock";

const TIME = "2026-01-01T00:00:00.000Z";

describe("FixedClock", () => {
  test("now() returns the time given to the constructor", () => {
    // Arrange
    const clock: IClock = new FixedClock(new Date(TIME));

    // Act
    const now = clock.now();

    // Assert
    expect(now.toISOString()).toBe(TIME);
  });

  test("now() is not affected by changing a previously returned Date", () => {
    // Arrange
    const clock = new FixedClock(new Date(TIME));
    clock.now().setFullYear(2000);

    // Act
    const now = clock.now();

    // Assert
    expect(now.toISOString()).toBe(TIME);
  });

  test("now() is not affected by changing the Date given to the constructor", () => {
    // Arrange
    const time = new Date(TIME);
    const clock = new FixedClock(time);
    time.setFullYear(2000);

    // Act
    const now = clock.now();

    // Assert
    expect(now.toISOString()).toBe(TIME);
  });
});
