import { afterEach, beforeEach, describe, expect, type Mock, spyOn, test } from "bun:test";
import { FixedClock } from "../../src/clock/FixedClock";
import { ConsoleLogger } from "../../src/logging/ConsoleLogger";
import type { ILogger } from "../../src/logging/ILogger";
import type { LogLevel } from "../../src/logging/LogLevel";

const TIME = "2026-01-01T00:00:00.000Z";
const LEVELS: LogLevel[] = ["debug", "info", "warn", "error"];

describe("ConsoleLogger", () => {
  let log: Mock<typeof console.log>;

  beforeEach(() => {
    log = spyOn(console, "log").mockImplementation(() => undefined);
  });

  afterEach(() => {
    log.mockRestore();
  });

  test("info() writes one JSON line with time from the clock, level, message and fields", () => {
    // Arrange
    const logger: ILogger = new ConsoleLogger(new FixedClock(new Date(TIME)));

    // Act
    logger.info("user created", { userId: 42 });

    // Assert
    expect(log.mock.calls).toEqual([
      [`{"time":"${TIME}","level":"info","message":"user created","userId":42}`],
    ]);
  });

  test.each(LEVELS)("%s() writes level %s", (level) => {
    // Arrange
    const logger: ILogger = new ConsoleLogger(new FixedClock(new Date(TIME)));

    // Act
    logger[level]("hello");

    // Assert
    expect(JSON.parse(log.mock.calls[0]?.[0])).toEqual({ time: TIME, level, message: "hello" });
  });

  test("fields can't override time, level or message", () => {
    // Arrange
    const logger: ILogger = new ConsoleLogger(new FixedClock(new Date(TIME)));

    // Act
    logger.warn("real", { time: "fake", level: "fake", message: "fake", extra: true });

    // Assert
    expect(JSON.parse(log.mock.calls[0]?.[0])).toEqual({
      time: TIME,
      level: "warn",
      message: "real",
      extra: true,
    });
  });
});
