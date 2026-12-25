import { IBookSellerRepository } from "@/domain/repositories/IBookSellerRepositiry";
import { IUpdateBookState } from "./boundaries/IUpdateBookState";
import { UpdateBookStateVO } from "./value-objects/inputs/UpdateBookStateVO";
import { BookVO } from "./value-objects/outputs/BookVO";
import { NotAllowedToPermformActionError } from "@/domain/errors/NotAllowedToPermformActionError";
import { IBookRepository } from "@/domain/repositories/IBookRepository";
import { NoBookFoundError } from "../errors/NoBookFoundError";
import { Book } from "@/domain/entities/Book";
import { BookTransition } from "@/domain/enum/BookTransition";
import { PriceCalculator } from "@/domain/services/PriceCalculator";
import { BookTransitionNotAllowedError } from "../errors/BookTransitionNotAllowedError";

export class UpdateBookState implements IUpdateBookState {
  constructor(
    private readonly bookSellerRepository: IBookSellerRepository,
    private readonly bookRepository: IBookRepository,
  ) {}
  async execute(request: UpdateBookStateVO): Promise<BookVO> {
    if (!request.userId) {
      throw new NotAllowedToPermformActionError();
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

    switch (request.transition) {
      case BookTransition.MAKE_AVAILABLE_FOR_SALE:
        updateBook = book.markAsAvailableForSale();
        break;

      case BookTransition.WITHDRAW:
        updateBook = book.markWithdrawn();
        break;

      default:
        // inatteignable si le type est respecté ; réponse explicite sinon
        throw new BookTransitionNotAllowedError(request.transition);
    }

    await this.bookRepository.update(updateBook);

    return new BookVO(
      book.title,
      new PriceCalculator(book).getFinalTaxIncludedPrice(),
      book.ISBN,
    );
  }
}
