import type { IClock } from "./IClock";

/** Real clock: returns the current system time. */
export class SystemClock implements IClock {
  now(): Date {
    return new Date();
  }
}
