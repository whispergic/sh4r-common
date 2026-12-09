import { describe, expect, test } from "bun:test";
import type { ISerializer } from "../../src/serialization/ISerializer";
import { JsonSerializer } from "../../src/serialization/JsonSerializer";

type Message = { readonly name: string; readonly payload: Uint8Array };

describe("JsonSerializer", () => {
  test("serialize() writes a Uint8Array as a base64 string tagged with $bytes", () => {
    // Arrange
    const serializer: ISerializer<Message> = new JsonSerializer<Message>();

    // Act
    const bytes = serializer.serialize({ name: "greeting", payload: Uint8Array.of(104, 105) });

    // Assert
    expect(new TextDecoder().decode(bytes)).toBe('{"name":"greeting","payload":{"$bytes":"aGk="}}');
  });

  test("deserialize() returns the value that serialize() wrote, Uint8Array included", () => {
    // Arrange
    const serializer: ISerializer<Message> = new JsonSerializer<Message>();
    const message = { name: "all bytes", payload: Uint8Array.from({ length: 256 }, (_, i) => i) };
    const bytes = serializer.serialize(message);

    // Act
    const result = serializer.deserialize(bytes);

    // Assert
    expect(result).toEqual(message);
  });

  test("deserialize() throws on bytes that are not JSON", () => {
    // Arrange
    const serializer: ISerializer<Message> = new JsonSerializer<Message>();

    // Act
    const act = () => serializer.deserialize(new TextEncoder().encode("not json"));

    // Assert
    expect(act).toThrow(SyntaxError);
  });

  test("deserialize() throws on a $bytes value that is not base64", () => {
    // Arrange
    const serializer: ISerializer<Message> = new JsonSerializer<Message>();

    // Act
    const act = () => serializer.deserialize(new TextEncoder().encode('{"$bytes":"%%%"}'));

    // Assert
    expect(act).toThrow(SyntaxError);
  });
});
