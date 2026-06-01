import { Book } from "@/domain/entities/Book";
import { CreateABookVO } from "./value-objects/inputs/CreateABookVO";
import { IBookRepository } from "@/domain/repositories/IBookRepository";
import { IRegisterABookBoundary } from "./boundaries/IRegisterABookBoundary";
import { IBookSellerRepository } from "@/domain/repositories/IBookSellerRepositiry";
import { NotAllowedToPermformActionError } from "@/domain/errors/NotAllowedToPermformActionError";
import { BookVO } from "./value-objects/outputs/BookVO";
import { BookAlreadyExistsError } from "../errors/BookAlreadyExistsError";

export class RegisterABook implements IRegisterABookBoundary {
  constructor(
    private bookRespository: IBookRepository,
    private bookSellerRepository: IBookSellerRepository,
  ) {}

  private async assertDoesNotAlreadyExists(ISBN: string) {
    const book = await this.bookRespository.findByTitleOrISBN(undefined, ISBN);

    if (book) {
      throw new BookAlreadyExistsError(ISBN);
    }
  }

  async execute(request: CreateABookVO): Promise<BookVO> {
    if (!request.userId) {
      throw new NotAllowedToPermformActionError();
    }

    const possibleBookSeller = await this.bookSellerRepository.findByUserId(
      request.userId,
    );

    if (!possibleBookSeller) {
      throw new NotAllowedToPermformActionError();
    }

    const { title, priceExcludingTax, ISBN } = request;
    const id = crypto.randomUUID();

    await this.assertDoesNotAlreadyExists(ISBN);

    const newBook = new Book(id, ISBN, title, priceExcludingTax, false);

    console.log(newBook);

    newBook.isRegistrable();

    this.bookRespository.create(newBook);

    return new BookVO(title, priceExcludingTax, ISBN);
  }
}
