/** Converts values of type T to bytes and back. Inject it to choose the wire format. */
export interface ISerializer<T> {
  serialize(value: T): Uint8Array;
  /** Throws an Error if the bytes are not a valid T. */
  deserialize(bytes: Uint8Array): T;
}
