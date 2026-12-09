import type { LogFields } from "./LogFields";

/** Structured logger. Inject it instead of calling `console.log` directly. */
export interface ILogger {
  debug(message: string, fields?: LogFields): void;
  info(message: string, fields?: LogFields): void;
  warn(message: string, fields?: LogFields): void;
  error(message: string, fields?: LogFields): void;
}
