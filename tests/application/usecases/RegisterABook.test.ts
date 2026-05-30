import { it, describe, before } from "node:test";
import assert from "node:assert";
import { FakeBookRepository } from "../infrastructure/repositories/FakeBookRepository";
import { randBook, randText } from "@ngneat/falso";
import { RegisterABook } from "@/application/use-cases/RegisterABook";
import { CanNotCreateBookError } from "@/domain/errors/CanNotCreateBookError";
import { IBookRepository } from "@/domain/repositories/IBookRepository";
import { ISessionService } from "@/application/ISessionService";
import { IBookSellerRepository } from "@/domain/repositories/IBookSellerRepositiry";
import { FakeBooSellerRepository } from "../infrastructure/repositories/FakeBookSellerRepository";
import { FakeSessionManager } from "../infrastructure/session/FakeSessionManager";
import { BookSeller } from "@/domain/entities/actors/BookSeller";
import { NotAllowedToPermformActionError } from "@/domain/errors/NotAllowedToPermformActionError";

describe("Register a book", () => {
  let bookRepo: IBookRepository;
  let bookSellerRepository: IBookSellerRepository;
  let sessionService: ISessionService;

  const bookSellerId = crypto.randomUUID();
  const userId = crypto.randomUUID();

  before(() => {
    bookRepo = new FakeBookRepository();

    const bookSellers = new Map();
    bookSellers.set(bookSellerId, new BookSeller(bookSellerId, userId));
    bookSellerRepository = new FakeBooSellerRepository(bookSellers);

    sessionService = new FakeSessionManager({ userId });
  });
  it("should create a book", async () => {
    const title = randBook().title;

    assert.doesNotReject(
      async () =>
        await new RegisterABook(
          bookRepo,
          bookSellerRepository,
          sessionService,
        ).execute({
          ISBN: randText(),
          priceExcludingTax: 20,
          title: title,
        }),
    );
  });

  it("should not create a book - title is missing", async () => {
    const bookRepo = new FakeBookRepository();

    assert.rejects(
      async () =>
        await new RegisterABook(
          bookRepo,
          bookSellerRepository,
          sessionService,
        ).execute({
          ISBN: randText(),
          priceExcludingTax: 20,
          title: "",
        }),
      CanNotCreateBookError,
    );
  });

  it("should not create a book - not authorize to perform action", async () => {
    const bookRepo = new FakeBookRepository();

    sessionService = new FakeSessionManager({ userId: "fake-id" });

    assert.rejects(
      async () =>
        await new RegisterABook(
          bookRepo,
          bookSellerRepository,
          sessionService,
        ).execute({
          ISBN: randText(),
          priceExcludingTax: 20,
          title: randBook().title,
        }),
      NotAllowedToPermformActionError,
    );
  });
});
