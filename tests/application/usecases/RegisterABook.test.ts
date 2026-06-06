import { it, describe, before } from "node:test";
import assert from "node:assert";
import { FakeBookRepository } from "../infrastructure/repositories/FakeBookRepository";
import { randBook, randText } from "@ngneat/falso";
import { RegisterABook } from "@/application/use-cases/RegisterABook";
import { CanNotCreateBookError } from "@/domain/errors/CanNotCreateBookError";
import { IBookRepository } from "@/domain/repositories/IBookRepository";
import { IBookSellerRepository } from "@/domain/repositories/IBookSellerRepositiry";
import { FakeBooSellerRepository } from "../infrastructure/repositories/FakeBookSellerRepository";
import { BookSeller } from "@/domain/entities/actors/BookSeller";
import { NotAllowedToPermformActionError } from "@/domain/errors/NotAllowedToPermformActionError";
import { CreateABookVO } from "@/application/use-cases/value-objects/inputs/CreateABookVO";

describe("Register a book", () => {
  let bookRepo: IBookRepository;
  let bookSellerRepository: IBookSellerRepository;

  const bookSellerId = crypto.randomUUID();
  const userId = crypto.randomUUID();

  before(() => {
    bookRepo = new FakeBookRepository();

    const bookSellers = new Map();
    bookSellers.set(bookSellerId, new BookSeller(bookSellerId, userId));
    bookSellerRepository = new FakeBooSellerRepository(bookSellers);
  });
  it("should create a book", async () => {
    const title = randBook().title;

    assert.doesNotReject(
      async () =>
        await new RegisterABook(bookRepo, bookSellerRepository).execute(
          new CreateABookVO(title, userId, randText(), 20),
        ),
    );
  });

  it("should not create a book - title is missing", async () => {
    const bookRepo = new FakeBookRepository();

    assert.rejects(
      async () =>
        await new RegisterABook(bookRepo, bookSellerRepository).execute(
          new CreateABookVO("", userId, randText(), 20),
        ),
      CanNotCreateBookError,
    );
  });

  it("should not create a book - not authorize to perform action", async () => {
    const bookRepo = new FakeBookRepository();

    assert.rejects(
      async () =>
        await new RegisterABook(bookRepo, bookSellerRepository).execute(
          new CreateABookVO(randBook().title, "fake-id", randText(), 20),
        ),
      NotAllowedToPermformActionError,
    );
  });
});
