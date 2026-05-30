import { Book } from "@/domain/entities/Book";
import { CreateABookVO } from "./value-objects/inputs/CreateABookVO";
import { IBookRepository } from "@/domain/repositories/IBookRepository";
import { IRegisterABookBoundary } from "./boundaries/IRegisterABookBoundary";
import { ISessionService } from "../ISessionService";
import { IBookSellerRepository } from "@/domain/repositories/IBookSellerRepositiry";
import { NotAllowedToPermformActionError } from "@/domain/errors/NotAllowedToPermformActionError";

export class RegisterABook implements IRegisterABookBoundary {
  constructor(
    private bookRespository: IBookRepository,
    private bookSellerRepository: IBookSellerRepository,
    private sessionService: ISessionService,
  ) {}

  async execute(request: CreateABookVO): Promise<void> {
    const sessionData = await this.sessionService.getSessionData();

    if (!sessionData) {
      throw new NotAllowedToPermformActionError();
    }

    const possibleBookSeller = await this.bookSellerRepository.findByUserId(
      sessionData.userId,
    );

    if (!possibleBookSeller) {
      throw new NotAllowedToPermformActionError();
    }

    const { title, priceExcludingTax, ISBN } = request;
    const id = crypto.randomUUID();

    const newBook = new Book(id, ISBN, title, priceExcludingTax, false);

    newBook.isRegistrable();

    this.bookRespository.create(newBook);
  }
}
