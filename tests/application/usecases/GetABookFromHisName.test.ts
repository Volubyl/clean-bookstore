import { GetABookFromName } from "@/application/use-cases/GetABookFromName";
import { IBookRepository } from "@/domain/repositories/IBookRepository";
import { IBookSellerRepository } from "@/domain/repositories/IBookSellerRepositiry";
import test, { before, beforeEach } from "node:test";
import { FakeBookRepository } from "../infrastructure/repositories/FakeBookRepository";
import { Book } from "@/domain/entities/Book";
import { randBook } from "@ngneat/falso";
import { FakeBooSellerRepository } from "../infrastructure/repositories/FakeBookSellerRepository";
import { ISessionService } from "@/application/ISessionService";
import { FakeSessionManager } from "../infrastructure/session/FakeSessionManager";
import { BookSeller } from "@/domain/entities/actors/BookSeller";
import { SessionData } from "@/domain/value-objects/SessionData";
import assert from "node:assert";
import { BookVO } from "@/application/use-cases/value-objects/outputs/BookVO";
import { NoBookFoundError } from "@/application/errors/NoBookFoundError";
import { Accountant } from "@/domain/entities/actors/Accountant";
import { IAccountantRepository } from "@/domain/repositories/IAccountantRepository";
import { FakeAccountantRepository } from "../infrastructure/repositories/FakeAccountantRepository";

test("Get a book from it's name", (t) => {
  let bookRepository: IBookRepository;
  let bookSellerRepository: IBookSellerRepository;
  let accountantRepository: IAccountantRepository;
  let sessionService: ISessionService;

  beforeEach(() => {
    bookSellerRepository = new FakeBooSellerRepository();
    accountantRepository = new FakeAccountantRepository();
    bookRepository = new FakeBookRepository();
    sessionService = new FakeSessionManager();
  });

  t.test(
    "should return a book with name and price -- bookseller case",
    async () => {
      const bookTitle = randBook().title;

      const bookPrice = 20;

      const discount = 0.2;

      const VAT = 1.2;

      const bookId = crypto.randomUUID();

      const newBook = new Book(bookId, bookTitle, bookPrice);

      const books = new Map<string, Book>();

      books.set(bookId, newBook);

      bookRepository = new FakeBookRepository(books);

      const userId = crypto.randomUUID();

      bookSellerRepository.create(new BookSeller(crypto.randomUUID(), userId));

      sessionService = new FakeSessionManager(new SessionData(userId));

      const useCase = new GetABookFromName(
        bookRepository,
        bookSellerRepository,
        accountantRepository,
        sessionService,
      );

      assert.doesNotReject(() => useCase.execute({ name: bookTitle }));

      const result = await useCase.execute({ name: bookTitle });

      const finalPrice = (bookPrice - discount * bookPrice) * VAT;

      assert.deepEqual(result, new BookVO(bookTitle, finalPrice));
    },
  );

  t.test(
    "should return a book with name and price -- accountant case",
    async () => {
      const bookTitle = randBook().title;

      const bookPrice = 20;

      const discount = 0.3;

      const VAT = 1.2;

      const bookId = crypto.randomUUID();

      const newBook = new Book(bookId, bookTitle, bookPrice);

      const books = new Map<string, Book>();

      books.set(bookId, newBook);

      bookRepository = new FakeBookRepository(books);

      const userId = crypto.randomUUID();

      accountantRepository.create(new Accountant(crypto.randomUUID(), userId));

      sessionService = new FakeSessionManager(new SessionData(userId));

      const useCase = new GetABookFromName(
        bookRepository,
        bookSellerRepository,
        accountantRepository,
        sessionService,
      );

      assert.doesNotReject(() => useCase.execute({ name: bookTitle }));

      const result = await useCase.execute({ name: bookTitle });

      const finalPrice = (bookPrice - discount * bookPrice) * VAT;

      assert.deepEqual(result, new BookVO(bookTitle, finalPrice));
    },
  );

  t.test(
    "should return a book with name and price -- regular customer case",
    async () => {
      const bookTitle = randBook().title;

      const bookPrice = 20;

      const VAT = 1.2;

      const bookId = crypto.randomUUID();

      const newBook = new Book(bookId, bookTitle, bookPrice);

      const books = new Map<string, Book>();

      books.set(bookId, newBook);

      bookRepository = new FakeBookRepository(books);

      const useCase = new GetABookFromName(
        bookRepository,
        bookSellerRepository,
        accountantRepository,
        sessionService,
      );

      assert.doesNotReject(() => useCase.execute({ name: bookTitle }));

      const result = await useCase.execute({ name: bookTitle });

      const finalPrice = bookPrice * VAT;

      assert.deepEqual(result, new BookVO(bookTitle, finalPrice));
    },
  );

  t.test(
    "should NOT a book with name and price -- no book found case",
    async () => {
      const bookTitle = randBook().title;

      const bookPrice = 20;

      const bookId = crypto.randomUUID();

      const newBook = new Book(bookId, bookTitle, bookPrice);

      const books = new Map<string, Book>();

      books.set(bookId, newBook);

      bookRepository = new FakeBookRepository(books);

      const useCase = new GetABookFromName(
        bookRepository,
        bookSellerRepository,
        accountantRepository,
        sessionService,
      );

      assert.rejects(
        () => useCase.execute({ name: "no book name" }),
        NoBookFoundError,
      );
    },
  );
});
