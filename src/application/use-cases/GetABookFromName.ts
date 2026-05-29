import { IBookRepository } from "@/domain/repositories/IBookRepository";
import { IGetABookFromName } from "./boundaries/IGetABookFromNameBoundary";
import { GetABookFromNameVO } from "./value-objects/inputs/GetABookFromNameVO";
import { BookVO } from "./value-objects/outputs/BookVO";
import { ISessionService } from "../ISessionService";
import { IBookSellerRepository } from "@/domain/repositories/IBookSellerRepositiry";
import { PriceCalculator } from "@/domain/services/PriceCalculator";
import { NoBookFoundError } from "../errors/NoBookFoundError";
import { IAccountantRepository } from "@/domain/repositories/IAccountantRepository";

export class GetABookFromName implements IGetABookFromName {
  constructor(
    private readonly bookRepository: IBookRepository,
    private readonly bookSellerRepository: IBookSellerRepository,
    private readonly accountantRepository: IAccountantRepository,
    private readonly sessionService: ISessionService,
  ) {}
  async execute(request: GetABookFromNameVO): Promise<BookVO> {
    const { name } = request;

    const book = await this.bookRepository.findByTitle(name);

    if (!book) {
      throw new NoBookFoundError(name);
    }

    const sessionData = await this.sessionService.getSessionData();

    if (!sessionData) {
      const price = new PriceCalculator(book).getFinalTaxIncludedPrice();

      return new BookVO(name, price);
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

    return new BookVO(name, price);
  }
}
