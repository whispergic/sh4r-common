import { describe, expect, test } from "bun:test";
import type { ILogger } from "../../src/logging/ILogger";
import { MemoryLogger } from "../../src/logging/MemoryLogger";

describe("MemoryLogger", () => {
  test("entries contains every call in order with level, message and fields", () => {
    // Arrange
    const logger = new MemoryLogger();
    const asLogger: ILogger = logger;
    asLogger.info("first", { a: 1 });
    asLogger.error("second");

    // Act
    const entries = logger.entries;

    // Assert
    expect(entries).toEqual([
      { level: "info", message: "first", fields: { a: 1 } },
      { level: "error", message: "second", fields: {} },
    ]);
  });

  test("entries is not affected by changing a previously returned array", () => {
    // Arrange
    const logger = new MemoryLogger();
    logger.info("only");
    (logger.entries as unknown[]).push("extra");

    // Act
    const entries = logger.entries;

    // Assert
    expect(entries).toHaveLength(1);
  });
});
