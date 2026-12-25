import { IBookRepository } from "@/domain/repositories/IBookRepository";
import { IGetABookFromNameOrISBN } from "./boundaries/IGetABookFromNameOrISBNBoundary";

import { BookVO } from "./value-objects/outputs/BookVO";
import { IBookSellerRepository } from "@/domain/repositories/IBookSellerRepositiry";
import { PriceCalculator } from "@/domain/services/PriceCalculator";
import { NoBookFoundError } from "../errors/NoBookFoundError";
import { IAccountantRepository } from "@/domain/repositories/IAccountantRepository";
import { GetABookFromNameOrISBNVO } from "./value-objects/inputs/GetABookFromNameOrISBNVO";
import { MustHaveISBNOrNameError } from "../errors/MustHaveISBNOrNameError";

export class GetABookFromNameOrISBN implements IGetABookFromNameOrISBN {
  constructor(
    private readonly bookRepository: IBookRepository,
    private readonly bookSellerRepository: IBookSellerRepository,
    private readonly accountantRepository: IAccountantRepository,
  ) {}
  async execute(request: GetABookFromNameOrISBNVO): Promise<BookVO> {
    const { name, ISBN, signedInUserId } = request;

    if (!name && !ISBN) {
      throw new MustHaveISBNOrNameError();
    }

    const book = await this.bookRepository.findByTitleOrISBN(name, ISBN);

    if (!book) {
      throw new NoBookFoundError(name);
    }

    if (!signedInUserId) {
      const price = new PriceCalculator(book).getFinalTaxIncludedPrice();

      return new BookVO(book.title, price, book.ISBN);
    }

    const possibleBookSeller =
      await this.bookSellerRepository.findByUserId(signedInUserId);

    const possibleAccountant =
      await this.accountantRepository.findByUserId(signedInUserId);

    const price = new PriceCalculator(
      book,
      possibleBookSeller || possibleAccountant,
    ).getFinalTaxIncludedPrice();

    return new BookVO(book.title, price, book.ISBN);
  }
}
