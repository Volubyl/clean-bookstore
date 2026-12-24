import { describe, it } from "node:test";
import assert from "node:assert";
import { CanNotCreateBookError } from "@/domain/errors/CanNotCreateBookError";
import { BookAlreadyAvailableForSaleError } from "@/domain/errors/BookAlreadyAvailableForSaleError";
import { BookStateTransitionNotAllowedError } from "@/domain/errors/BookStateTransitionNotAllowedError";
import { buildOne } from "../../helpers/test-factories/FakeBook";
import { Book } from "@/domain/entities/Book";
import { BookState } from "@/domain/enum/BookState";
import { BookRegisteredState } from "@/domain/BookRegisteredState";
import { BookAvailableForSaleState } from "@/domain/BookAvailableForSaleState";
import { BookWithdrawnState } from "@/domain/BookWithdrawnState";

describe("Book", () => {
  describe("should be registrable", () => {
    it("should be registrable if it has at least a name and an Id", () => {
      const book = buildOne();

      assert.doesNotThrow(() => book.isRegistrable());
    });

    it("should NOT registrable if it has NOT at least a name and an Id", () => {
      assert.throws(() => {
        new Book("", "", "", 0).isRegistrable();
      }, CanNotCreateBookError);
    });
  });

  describe("initial state", () => {
    it("should be registered by default", () => {
      const book = buildOne();

      assert.strictEqual(book.status, BookState.REGISTERED);
      assert.strictEqual(book.isAvailableForSale, false);
    });

    it("should keep the state passed to the constructor", () => {
      const book = buildOne({ state: new BookWithdrawnState() });

      assert.strictEqual(book.status, BookState.WITHDRAWN);
      assert.strictEqual(book.isAvailableForSale, false);
    });
  });

  describe("state transitions", () => {
    it("should mark a registered book as available for sale", () => {
      const book = buildOne({ state: new BookRegisteredState() });

      const updatedBook = book.markAsAvailableForSale();

      assert.strictEqual(updatedBook.status, BookState.AVAILABLEFORSALE);
      assert.strictEqual(updatedBook.isAvailableForSale, true);
      assert.strictEqual(book.status, BookState.REGISTERED);
    });

    it("should withdraw a book available for sale", () => {
      const book = buildOne({ state: new BookAvailableForSaleState() });

      const updatedBook = book.markWithdrawn();

      assert.strictEqual(updatedBook.status, BookState.WITHDRAWN);
      assert.strictEqual(updatedBook.isAvailableForSale, false);
      assert.strictEqual(book.status, BookState.AVAILABLEFORSALE);
    });

    it("should put a withdrawn book back available for sale", () => {
      const book = buildOne({ state: new BookWithdrawnState() });

      const updatedBook = book.markAsAvailableForSale();

      assert.strictEqual(updatedBook.status, BookState.AVAILABLEFORSALE);
      assert.strictEqual(updatedBook.isAvailableForSale, true);
      assert.strictEqual(book.status, BookState.WITHDRAWN);
    });

    it("should not withdraw a registered book", () => {
      const book = buildOne({ state: new BookRegisteredState() });

      assert.throws(
        () => book.markWithdrawn(),
        BookStateTransitionNotAllowedError,
      );
    });

    it("should not mark an already available book as available for sale", () => {
      const book = buildOne({ state: new BookAvailableForSaleState() });

      assert.throws(
        () => book.markAsAvailableForSale(),
        BookAlreadyAvailableForSaleError,
      );
    });

    it("should not withdraw an already withdrawn book", () => {
      const book = buildOne({ state: new BookWithdrawnState() });

      assert.throws(
        () => book.markWithdrawn(),
        BookStateTransitionNotAllowedError,
      );
    });

    it("should keep book identity unchanged after a transition", () => {
      const book = buildOne({ state: new BookAvailableForSaleState() });

      const updatedBook = book.markWithdrawn();

      assert.strictEqual(updatedBook.id, book.id);
      assert.strictEqual(updatedBook.ISBN, book.ISBN);
      assert.strictEqual(updatedBook.title, book.title);
      assert.strictEqual(updatedBook.priceExcludingTax, book.priceExcludingTax);
    });
  });
});
