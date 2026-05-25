import { Book } from "@/domain/entities/Book";
import { describe, it } from "node:test";
import assert from "node:assert";
import { CanNotCreateBookError } from "@/domain/errors/CanNotCreateBookError";

describe("Book", () => {
  describe("should be registrable", () => {
    it("should be registrable if it has at least a name and an Id", () => {
      assert.doesNotThrow(() =>
        new Book(crypto.randomUUID(), "Das Kapital", 20).isRegistrable(),
      );
    });

    it("should NOT registrable if it has NOT at least a name and an Id", () => {
      assert.throws(
        () => new Book(crypto.randomUUID(), "", 20).isRegistrable(),
        CanNotCreateBookError,
      );
    });
  });
});
