import { it, describe } from "node:test";
import assert from "node:assert";
import { MarkBookAvailableForSale } from "../../../src/application/use-cases/MarkBookAvailableForSale";
import { FakeBookRepository } from "../infrastructure/repositories/FakeBookRepository";
import { randBook, randUuid } from "@ngneat/falso";
import { BookAlreadyAvailableForSaleError } from "@/domain/errors/BookAlreadyAvailableForSaleError";
import { buildOne } from "../../helpers/test-factories/FakeBook";
import { Book } from "@/domain/entities/Book";
import { BookAvailableForSaleState } from "@/domain/BookAvailableForSaleState";
import { BookState } from "@/domain/enum/BookState";

describe("MarkBookAvailableForSale", () => {
  it("should mark a book has availableForSale", async () => {
    const bookId = randUuid();
    const bookRepo = new FakeBookRepository();

    const title = randBook().title;

    const newBook = buildOne({
      id: bookId,
      title,
    });

    await bookRepo.create(newBook);

    await new MarkBookAvailableForSale(bookRepo).execute({
      title,
    });

    const storedBook = await bookRepo.findById(bookId);

    assert.strictEqual((storedBook as Book).status, BookState.AVAILABLEFORSALE);
  });

  it("should not be able to mark a book as ready for sale if it is already ready for sale ", async () => {
    const bookId = randUuid();
    const bookRepo = new FakeBookRepository();

    const title = randBook().title;

    const newBook = buildOne({
      title,
      id: bookId,
      state: new BookAvailableForSaleState(),
    });

    await bookRepo.create(newBook);

    await assert.rejects(async () => {
      await new MarkBookAvailableForSale(bookRepo).execute({
        title,
      });
    }, BookAlreadyAvailableForSaleError);
  });
});
