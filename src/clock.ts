/** Source of the current time. Inject it instead of calling `new Date()` directly. */
export interface IClock {
  now(): Date;
}

/** Real clock: returns the current system time. */
export class SystemClock implements IClock {
  now(): Date {
    return new Date();
  }
}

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
