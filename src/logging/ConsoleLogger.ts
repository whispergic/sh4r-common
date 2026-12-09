import type { IClock } from "../clock/IClock";
import type { ILogger } from "./ILogger";
import type { LogFields } from "./LogFields";
import type { LogLevel } from "./LogLevel";

/**
 * Real logger: writes each entry as one JSON line to `console.log`.
 * `time`, `level` and `message` can't be overridden by fields with the same name.
 */
export class ConsoleLogger implements ILogger {
  readonly #clock: IClock;

  constructor(clock: IClock) {
    this.#clock = clock;
  }

  debug(message: string, fields?: LogFields): void {
    this.#write("debug", message, fields);
  }

  info(message: string, fields?: LogFields): void {
    this.#write("info", message, fields);
  }

  warn(message: string, fields?: LogFields): void {
    this.#write("warn", message, fields);
  }

  error(message: string, fields?: LogFields): void {
    this.#write("error", message, fields);
  }

  #write(level: LogLevel, message: string, fields: LogFields | undefined): void {
    const base = { time: this.#clock.now().toISOString(), level, message };
    console.log(JSON.stringify({ ...base, ...fields, ...base }));
  }
}
