import { IBookRepository } from "@/domain/repositories/IBookRepository";
import { IGetABookFromName } from "./boundaries/IGetABookFromNameBoundary";

import { BookVO } from "./value-objects/outputs/BookVO";
import { ISessionService } from "../ISessionService";
import { IBookSellerRepository } from "@/domain/repositories/IBookSellerRepositiry";
import { PriceCalculator } from "@/domain/services/PriceCalculator";
import { NoBookFoundError } from "../errors/NoBookFoundError";
import { IAccountantRepository } from "@/domain/repositories/IAccountantRepository";
import { GetABookFromNameOrISBNVO } from "./value-objects/inputs/GetABookFromNameOrISBNVO";
import { MustHaveISBNOrNameError } from "../errors/MustHaveISBNOrNameError";

export class GetABookFromName implements IGetABookFromName {
  constructor(
    private readonly bookRepository: IBookRepository,
    private readonly bookSellerRepository: IBookSellerRepository,
    private readonly accountantRepository: IAccountantRepository,
    private readonly sessionService: ISessionService,
  ) {}
  async execute(request: GetABookFromNameOrISBNVO): Promise<BookVO> {
    const { name, ISBN } = request;

    if (!name && !ISBN) {
      throw new MustHaveISBNOrNameError();
    }

    const book = await this.bookRepository.findByTitleOrISBN(name, ISBN);

    if (!book) {
      throw new NoBookFoundError(name);
    }

    const sessionData = await this.sessionService.getSessionData();

    if (!sessionData) {
      const price = new PriceCalculator(book).getFinalTaxIncludedPrice();

      return new BookVO(book.title, price, book.ISBN);
    }

    const possibleBookSeller = await this.bookSellerRepository.findByUserId(
      sessionData.userId,
    );

    const possibleAccountant = await this.accountantRepository.findByUserId(
      sessionData.userId,
    );

    const price = new PriceCalculator(
      book,
      possibleBookSeller || possibleAccountant,
    ).getFinalTaxIncludedPrice();

    return new BookVO(book.title, price, book.ISBN);
  }
}
