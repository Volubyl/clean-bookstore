import { describe, it } from "node:test";
import assert from "node:assert";
import { CanNotCreateBookError } from "@/domain/errors/CanNotCreateBookError";
import { buildOne } from "../../helpers/test-factories/FakeBook";
import { Book } from "@/domain/entities/Book";

describe("Book", () => {
  describe("should be registrable", () => {
    it("should be registrable if it has at least a name and an Id", () => {
      const book = buildOne();

      console.log(book);
      assert.doesNotThrow(() => book.isRegistrable());
    });

    it("should NOT registrable if it has NOT at least a name and an Id", () => {
      assert.throws(() => {
        new Book("", "", "", 0).isRegistrable();
      }, CanNotCreateBookError);
    });
  });
});
