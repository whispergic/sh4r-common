import type { LogFields } from "./LogFields";
import type { LogLevel } from "./LogLevel";

/** One call to an `ILogger` method, as recorded by `MemoryLogger`. */
export type LogEntry = {
  readonly level: LogLevel;
  readonly message: string;
  readonly fields: LogFields;
};
