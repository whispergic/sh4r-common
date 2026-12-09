import type { IClock } from "./IClock";

/** Test clock: always returns the same time. */
export class FixedClock implements IClock {
  readonly #time: number;

  constructor(time: Date) {
    this.#time = time.getTime();
  }

  now(): Date {
    return new Date(this.#time);
  }
}
