import { beforeEach, describe, it } from "node:test";
import assert from "node:assert";
import { randBook, randSlug } from "@ngneat/falso";
import { UpdateBookState } from "@/application/use-cases/UpdateBookState";
import { UpdateBookStateVO } from "@/application/use-cases/value-objects/inputs/UpdateBookStateVO";
import { BookVO } from "@/application/use-cases/value-objects/outputs/BookVO";
import { FakeBookRepository } from "../infrastructure/repositories/FakeBookRepository";
import { FakeBooSellerRepository } from "../infrastructure/repositories/FakeBookSellerRepository";
import { BookSeller } from "@/domain/entities/actors/BookSeller";
import { Book } from "@/domain/entities/Book";
import { BookState } from "@/domain/enum/BookState";
import { BookTransition } from "@/domain/enum/BookTransition";
import { BookRegisteredState } from "@/domain/BookRegisteredState";
import { BookAvailableForSaleState } from "@/domain/BookAvailableForSaleState";
import { BookWithdrawnState } from "@/domain/BookWithdrawnState";
import { IBookRepository } from "@/domain/repositories/IBookRepository";
import { IBookSellerRepository } from "@/domain/repositories/IBookSellerRepositiry";
import { NotAllowedToPermformActionError } from "@/domain/errors/NotAllowedToPermformActionError";
import { NoBookFoundError } from "@/application/errors/NoBookFoundError";
import { BookTransitionNotAllowedError } from "@/application/errors/BookTransitionNotAllowedError";
import { BookAlreadyAvailableForSaleError } from "@/domain/errors/BookAlreadyAvailableForSaleError";
import { BookStateTransitionNotAllowedError } from "@/domain/errors/BookStateTransitionNotAllowedError";
import { buildOne } from "../../helpers/test-factories/FakeBook";

describe("UpdateBookState", () => {
  let bookRepository: IBookRepository;
  let bookSellerRepository: IBookSellerRepository;
  let userId: string;
  let ISBN: string;

  beforeEach(async () => {
    userId = crypto.randomUUID();
    ISBN = randSlug();

    bookRepository = new FakeBookRepository();
    bookSellerRepository = new FakeBooSellerRepository();

    await bookSellerRepository.create(
      new BookSeller(crypto.randomUUID(), userId),
    );
  });

  describe("when the user is not allowed to perform the action", () => {
    it("should throw NotAllowedToPermformActionError when no user id is given", async () => {
      const useCase = new UpdateBookState(bookSellerRepository, bookRepository);

      await assert.rejects(
        useCase.execute(
          new UpdateBookStateVO(
            "",
            ISBN,
            BookTransition.MAKE_AVAILABLE_FOR_SALE,
          ),
        ),
        NotAllowedToPermformActionError,
      );
    });

    it("should throw NotAllowedToPermformActionError when the user is not a book seller", async () => {
      const useCase = new UpdateBookState(bookSellerRepository, bookRepository);

      await assert.rejects(
        useCase.execute(
          new UpdateBookStateVO(
            crypto.randomUUID(),
            ISBN,
            BookTransition.MAKE_AVAILABLE_FOR_SALE,
          ),
        ),
        NotAllowedToPermformActionError,
      );
    });
  });

  describe("when the book does not exist", () => {
    it("should throw NoBookFoundError when no ISBN is given", async () => {
      const useCase = new UpdateBookState(bookSellerRepository, bookRepository);

      await assert.rejects(
        useCase.execute(
          new UpdateBookStateVO(
            userId,
            "",
            BookTransition.MAKE_AVAILABLE_FOR_SALE,
          ),
        ),
        NoBookFoundError,
      );
    });

    it("should throw NoBookFoundError when no book matches the ISBN", async () => {
      const useCase = new UpdateBookState(bookSellerRepository, bookRepository);

      await assert.rejects(
        useCase.execute(
          new UpdateBookStateVO(
            userId,
            randSlug(),
            BookTransition.MAKE_AVAILABLE_FOR_SALE,
          ),
        ),
        NoBookFoundError,
      );
    });
  });

  describe("when updating the book state", () => {
    it("should mark a registered book as available for sale", async () => {
      const bookId = crypto.randomUUID();

      const book = buildOne({
        id: bookId,
        ISBN,
        state: new BookRegisteredState(),
      });

      await bookRepository.create(book);

      const useCase = new UpdateBookState(bookSellerRepository, bookRepository);

      await useCase.execute(
        new UpdateBookStateVO(
          userId,
          ISBN,
          BookTransition.MAKE_AVAILABLE_FOR_SALE,
        ),
      );

      const storedBook = (await bookRepository.findById(bookId)) as Book;

      assert.strictEqual(storedBook.status, BookState.AVAILABLEFORSALE);
    });

    it("should mark an available book as withdrawn", async () => {
      const bookId = crypto.randomUUID();

      const book = buildOne({
        id: bookId,
        ISBN,
        state: new BookAvailableForSaleState(),
      });

      await bookRepository.create(book);

      const useCase = new UpdateBookState(bookSellerRepository, bookRepository);

      await useCase.execute(
        new UpdateBookStateVO(userId, ISBN, BookTransition.WITHDRAW),
      );

      const storedBook = (await bookRepository.findById(bookId)) as Book;

      assert.strictEqual(storedBook.status, BookState.WITHDRAWN);
    });

    it("should make a withdrawn book available for sale again", async () => {
      const bookId = crypto.randomUUID();

      const book = buildOne({
        id: bookId,
        ISBN,
        state: new BookWithdrawnState(),
      });

      await bookRepository.create(book);

      const useCase = new UpdateBookState(bookSellerRepository, bookRepository);

      await useCase.execute(
        new UpdateBookStateVO(
          userId,
          ISBN,
          BookTransition.MAKE_AVAILABLE_FOR_SALE,
        ),
      );

      const storedBook = (await bookRepository.findById(bookId)) as Book;

      assert.strictEqual(storedBook.status, BookState.AVAILABLEFORSALE);
    });

    it("should return the book with its tax included price", async () => {
      const title = randBook().title;
      const priceExcludingTax = 20;

      const book = buildOne({
        id: crypto.randomUUID(),
        ISBN,
        title,
        priceExcludingTax,
        state: new BookRegisteredState(),
      });

      await bookRepository.create(book);

      const useCase = new UpdateBookState(bookSellerRepository, bookRepository);

      const result = await useCase.execute(
        new UpdateBookStateVO(
          userId,
          ISBN,
          BookTransition.MAKE_AVAILABLE_FOR_SALE,
        ),
      );

      assert.deepEqual(
        result,
        new BookVO(title, 1.2 * priceExcludingTax, ISBN),
      );
    });
  });

  describe("when the state transition is not allowed", () => {
    it("should throw BookTransitionNotAllowedError when the transition is unknown", async () => {
      const book = buildOne({
        id: crypto.randomUUID(),
        ISBN,
        state: new BookRegisteredState(),
      });

      await bookRepository.create(book);

      const useCase = new UpdateBookState(bookSellerRepository, bookRepository);

      await assert.rejects(
        useCase.execute(
          new UpdateBookStateVO(userId, ISBN, "REGISTERED" as BookTransition),
        ),
        BookTransitionNotAllowedError,
      );
    });

    it("should throw BookStateTransitionNotAllowedError when withdrawing a registered book", async () => {
      const book = buildOne({
        id: crypto.randomUUID(),
        ISBN,
        state: new BookRegisteredState(),
      });

      await bookRepository.create(book);

      const useCase = new UpdateBookState(bookSellerRepository, bookRepository);

      await assert.rejects(
        useCase.execute(
          new UpdateBookStateVO(userId, ISBN, BookTransition.WITHDRAW),
        ),
        BookStateTransitionNotAllowedError,
      );
    });

    it("should throw BookAlreadyAvailableForSaleError when marking an available book as available", async () => {
      const book = buildOne({
        id: crypto.randomUUID(),
        ISBN,
        state: new BookAvailableForSaleState(),
      });

      await bookRepository.create(book);

      const useCase = new UpdateBookState(bookSellerRepository, bookRepository);

      await assert.rejects(
        useCase.execute(
          new UpdateBookStateVO(
            userId,
            ISBN,
            BookTransition.MAKE_AVAILABLE_FOR_SALE,
          ),
        ),
        BookAlreadyAvailableForSaleError,
      );
    });

    it("should throw BookStateTransitionNotAllowedError when withdrawing an already withdrawn book", async () => {
      const book = buildOne({
        id: crypto.randomUUID(),
        ISBN,
        state: new BookWithdrawnState(),
      });

      await bookRepository.create(book);

      const useCase = new UpdateBookState(bookSellerRepository, bookRepository);

      await assert.rejects(
        useCase.execute(
          new UpdateBookStateVO(userId, ISBN, BookTransition.WITHDRAW),
        ),
        BookStateTransitionNotAllowedError,
      );
    });
  });
});
