import type { ILogger } from "./ILogger";
import type { LogEntry } from "./LogEntry";
import type { LogFields } from "./LogFields";
import type { LogLevel } from "./LogLevel";

/** Test logger: keeps entries in memory so tests can check what was logged. */
export class MemoryLogger implements ILogger {
  readonly #entries: LogEntry[] = [];

  /** Entries in call order. Returns a copy. */
  get entries(): readonly LogEntry[] {
    return [...this.#entries];
  }

  debug(message: string, fields?: LogFields): void {
    this.#record("debug", message, fields);
  }

  info(message: string, fields?: LogFields): void {
    this.#record("info", message, fields);
  }

  warn(message: string, fields?: LogFields): void {
    this.#record("warn", message, fields);
  }

  error(message: string, fields?: LogFields): void {
    this.#record("error", message, fields);
  }

  #record(level: LogLevel, message: string, fields: LogFields | undefined): void {
    this.#entries.push({ level, message, fields: { ...fields } });
  }
}
