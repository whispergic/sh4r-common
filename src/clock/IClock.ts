/** Source of the current time. Inject it instead of calling `new Date()` directly. */
export interface IClock {
  now(): Date;
}
