import { it, describe } from "node:test";
import assert from "node:assert";
import { MarkBookAvailableForSale } from "../../../src/application/use-cases/MarkBookAvailableForSale";
import { FakeBookRepository } from "../infrastructure/repositories/FakeBookRepository";
import { randBook, randUuid } from "@ngneat/falso";
import { Book } from "@/domain/entities/Book";
import { BookAlreadyAvailableForSaleError } from "@/domain/errors/BookAlreadyAvailableForSaleError";

describe("MarkBookAvailableForSale", () => {
  it("should mark a book has availableForSale", async () => {
    const bookId = randUuid();
    const bookRepo = new FakeBookRepository();

    const title = randBook().title;

    const book = new Book(bookId, title, 0, false);

    await bookRepo.create(book);

    await new MarkBookAvailableForSale(bookRepo).execute({
      title,
    });

    const updatedBook = (await bookRepo.findById(bookId)) as Book;

    assert.strictEqual(updatedBook.isAvailableForSale, true);
  });

  it("should not be able to mark a book as ready for sale if it is already ready for sale ", async () => {
    const bookId = randUuid();
    const bookRepo = new FakeBookRepository();

    const title = randBook().title;

    const book = new Book(bookId, title, 0, true);

    await bookRepo.create(book);

    assert.rejects(async () => {
      await new MarkBookAvailableForSale(bookRepo).execute({
        title,
      });
    }, BookAlreadyAvailableForSaleError);
  });
});
