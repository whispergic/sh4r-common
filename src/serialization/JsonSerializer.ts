import type { ISerializer } from "./ISerializer";

/**
 * Values as UTF-8 JSON. A Uint8Array is written as `{"$bytes":"<base64>"}` and restored on read.
 * Doesn't check that the parsed value has the shape of T.
 */
export class JsonSerializer<T> implements ISerializer<T> {
  readonly #encoder = new TextEncoder();
  readonly #decoder = new TextDecoder("utf-8", { fatal: true });

  serialize(value: T): Uint8Array {
    return this.#encoder.encode(JSON.stringify(value, JsonSerializer.#replace));
  }

  deserialize(bytes: Uint8Array): T {
    return JSON.parse(this.#decoder.decode(bytes), JsonSerializer.#revive);
  }

  static #replace(_key: string, value: unknown): unknown {
    return value instanceof Uint8Array ? { $bytes: value.toBase64() } : value;
  }

  static #revive(_key: string, value: unknown): unknown {
    if (typeof value !== "object" || value === null || Object.keys(value).length !== 1) {
      return value;
    }
    return "$bytes" in value && typeof value.$bytes === "string"
      ? Uint8Array.fromBase64(value.$bytes)
      : value;
  }
}
