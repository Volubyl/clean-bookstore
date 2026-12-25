import { IBookSellerRepository } from "@/domain/repositories/IBookSellerRepositiry";
import { IUpdateBookState } from "./boundaries/IUpdateBookState";
import { UpdateBookStateVO } from "./value-objects/inputs/UpdateBookStateVO";
import { BookVO } from "./value-objects/outputs/BookVO";
import { NotAllowedToPermformActionError } from "@/domain/errors/NotAllowedToPermformActionError";
import { IBookRepository } from "@/domain/repositories/IBookRepository";
import { NoBookFoundError } from "../errors/NoBookFoundError";
import { Book } from "@/domain/entities/Book";
import { BookState } from "@/domain/enum/BookState";
import { PriceCalculator } from "@/domain/services/PriceCalculator";
import { BookStateNotAllowedError } from "../errors/BookStateNotAllowedError";

export class UpdateBookState implements IUpdateBookState {
  constructor(
    private readonly bookSellerRepository: IBookSellerRepository,
    private readonly bookRepository: IBookRepository,
  ) {}
  async execute(request: UpdateBookStateVO): Promise<BookVO> {
    if (!request.userId) {
      throw new NotAllowedToPermformActionError();
    }

    if (!Object.values(BookState).includes(request.targetState)) {
      throw new BookStateNotAllowedError(request.targetState);
    }
    const possibleBookSeller = await this.bookSellerRepository.findByUserId(
      request.userId,
    );

    if (!possibleBookSeller) {
      throw new NotAllowedToPermformActionError();
    }

    if (!request.ISBN) {
      throw new NoBookFoundError(undefined, request.ISBN);
    }
    const book = await this.bookRepository.findByISBN(request.ISBN);

    if (!book) {
      throw new NoBookFoundError(request.ISBN);
    }

    let updateBook: Book;

    switch (request.targetState) {
      case BookState.AVAILABLEFORSALE:
        updateBook = book.markAsAvailableForSale();

        this.bookRepository.update(updateBook);
        break;

      case BookState.WITHDRAWN:
        updateBook = book.markWithdrawn();
        this.bookRepository.update(updateBook);

      default:
        break;
    }

    return new BookVO(
      book.title,
      new PriceCalculator(book).getFinalTaxIncludedPrice(),
      book.ISBN,
    );
  }
}
