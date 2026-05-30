import { GetABookFromName } from "@/application/use-cases/GetABookFromName";
import { IBookRepository } from "@/domain/repositories/IBookRepository";
import { IBookSellerRepository } from "@/domain/repositories/IBookSellerRepositiry";
import test, { beforeEach } from "node:test";
import { FakeBookRepository } from "../infrastructure/repositories/FakeBookRepository";
import { Book } from "@/domain/entities/Book";
import { randBook, randSlug } from "@ngneat/falso";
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
import { buildOne } from "../../helpers/test-factories/FakeBook";
import { GetABookFromNameOrISBNVO } from "@/application/use-cases/value-objects/inputs/GetABookFromNameOrISBNVO";

test("Get a book from it's name", { only: true }, (t) => {
  let bookRepository: IBookRepository;
  let bookSellerRepository: IBookSellerRepository;
  let accountantRepository: IAccountantRepository;
  let sessionService: ISessionService;
  let ISBN: string;

  beforeEach(() => {
    ISBN = randSlug();
    bookSellerRepository = new FakeBooSellerRepository();
    accountantRepository = new FakeAccountantRepository();
    bookRepository = new FakeBookRepository();
    sessionService = new FakeSessionManager();
  });

  t.test("bookseller case", async () => {
    const bookPrice = 20;

    const discount = 0.2;

    const VAT = 1.2;

    const bookId = crypto.randomUUID();

    const bookTitle = randBook().title;

    const newBook = buildOne({
      id: bookId,
      ISBN,
      title: bookTitle,
      priceExcludingTax: bookPrice,
    });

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

    assert.doesNotReject(() =>
      useCase.execute(new GetABookFromNameOrISBNVO(bookTitle)),
    );

    const result = await useCase.execute(
      new GetABookFromNameOrISBNVO(bookTitle),
    );

    const finalPrice = (bookPrice - discount * bookPrice) * VAT;

    assert.deepEqual(result, new BookVO(bookTitle, finalPrice, ISBN));
  });

  t.test("accountant case", async () => {
    const bookTitle = randBook().title;

    const bookPrice = 20;

    const discount = 0.3;

    const VAT = 1.2;

    const bookId = crypto.randomUUID();

    const newBook = buildOne({
      ISBN,
      id: bookId,
      title: bookTitle,
      priceExcludingTax: bookPrice,
    });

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

    assert.doesNotReject(() =>
      useCase.execute(new GetABookFromNameOrISBNVO(bookTitle)),
    );

    const result = await useCase.execute(
      new GetABookFromNameOrISBNVO(bookTitle),
    );

    const finalPrice = (bookPrice - discount * bookPrice) * VAT;

    assert.deepEqual(result, new BookVO(bookTitle, finalPrice, ISBN));
  });

  t.test("regular customer case", async () => {
    const bookTitle = randBook().title;

    const bookPrice = 20;

    const VAT = 1.2;

    const bookId = crypto.randomUUID();

    const newBook = buildOne({
      id: bookId,
      ISBN,
      title: bookTitle,
      priceExcludingTax: bookPrice,
    });

    const books = new Map<string, Book>();

    books.set(bookId, newBook);

    bookRepository = new FakeBookRepository(books);

    const useCase = new GetABookFromName(
      bookRepository,
      bookSellerRepository,
      accountantRepository,
      sessionService,
    );

    assert.doesNotReject(() =>
      useCase.execute(new GetABookFromNameOrISBNVO(bookTitle)),
    );

    const result = await useCase.execute(
      new GetABookFromNameOrISBNVO(bookTitle),
    );

    const finalPrice = bookPrice * VAT;

    assert.deepEqual(result, new BookVO(bookTitle, finalPrice, ISBN));
  });

  t.test("no book found case", async () => {
    const bookId = crypto.randomUUID();

    const newBook = buildOne();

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
      () => useCase.execute(new GetABookFromNameOrISBNVO("no book name")),
      NoBookFoundError,
    );
  });
});

test("get a book from it's ISBN", (t) => {
  let bookRepository: IBookRepository;
  let bookSellerRepository: IBookSellerRepository;
  let accountantRepository: IAccountantRepository;
  let sessionService: ISessionService;
  let ISBN: string;

  beforeEach(() => {
    ISBN = randSlug();
    bookSellerRepository = new FakeBooSellerRepository();
    accountantRepository = new FakeAccountantRepository();
    bookRepository = new FakeBookRepository();
    sessionService = new FakeSessionManager();
  });
  t.test("bookseller case", async () => {
    const bookPrice = 20;

    const discount = 0.2;

    const VAT = 1.2;

    const bookId = crypto.randomUUID();

    const bookTitle = randBook().title;

    const newBook = buildOne({
      id: bookId,
      ISBN,
      title: bookTitle,
      priceExcludingTax: bookPrice,
    });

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

    assert.doesNotReject(() =>
      useCase.execute(new GetABookFromNameOrISBNVO(undefined, ISBN)),
    );

    const result = await useCase.execute(
      new GetABookFromNameOrISBNVO(undefined, ISBN),
    );

    const finalPrice = (bookPrice - discount * bookPrice) * VAT;

    assert.deepEqual(result, new BookVO(bookTitle, finalPrice, ISBN));
  });

  t.test(" accountant case", async () => {
    const bookTitle = randBook().title;

    const bookPrice = 20;

    const discount = 0.3;

    const VAT = 1.2;

    const bookId = crypto.randomUUID();

    const newBook = buildOne({
      ISBN,
      id: bookId,
      title: bookTitle,
      priceExcludingTax: bookPrice,
    });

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

    assert.doesNotReject(() =>
      useCase.execute(new GetABookFromNameOrISBNVO(undefined, ISBN)),
    );

    const result = await useCase.execute(
      new GetABookFromNameOrISBNVO(undefined, ISBN),
    );

    const finalPrice = (bookPrice - discount * bookPrice) * VAT;

    assert.deepEqual(result, new BookVO(bookTitle, finalPrice, ISBN));
  });

  t.test("regular customer case", async () => {
    const bookTitle = randBook().title;

    const bookPrice = 20;

    const VAT = 1.2;

    const bookId = crypto.randomUUID();

    const newBook = buildOne({
      id: bookId,
      ISBN,
      title: bookTitle,
      priceExcludingTax: bookPrice,
    });

    const books = new Map<string, Book>();

    books.set(bookId, newBook);

    bookRepository = new FakeBookRepository(books);

    const useCase = new GetABookFromName(
      bookRepository,
      bookSellerRepository,
      accountantRepository,
      sessionService,
    );

    assert.doesNotReject(() =>
      useCase.execute(new GetABookFromNameOrISBNVO(undefined, ISBN)),
    );

    const result = await useCase.execute(
      new GetABookFromNameOrISBNVO(undefined, ISBN),
    );

    const finalPrice = bookPrice * VAT;

    assert.deepEqual(result, new BookVO(bookTitle, finalPrice, ISBN));
  });

  t.test(" no book found case", async () => {
    const bookId = crypto.randomUUID();

    const newBook = buildOne();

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
      () => useCase.execute(new GetABookFromNameOrISBNVO(undefined, ISBN)),
      NoBookFoundError,
    );
  });
});
