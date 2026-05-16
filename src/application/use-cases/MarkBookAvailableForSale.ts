import { NoBookFoundError } from "../errors/NoBookFoundError";
import { IBookRepository } from "@/domain/repositories/IBookRepository";
import { MarkBookAvailableForSaleVO } from "./value-objects/inputs/MarkBookAvailableForSaleVO";
import { IMarkBookAvailableForSaleBoundary } from "./boundaries/IRegisterABookBoundary";

export class MarkBookAvailableForSale implements IMarkBookAvailableForSaleBoundary {
  constructor(private bookRespository: IBookRepository) {}

  async execute(request: MarkBookAvailableForSaleVO): Promise<void> {
    const { bookId } = request;
    const book = await this.bookRespository.findById(bookId);

    if (!book) {
      throw new NoBookFoundError(bookId);
    }

    const updatedBook = book.markAsAvailableForSale();

    await this.bookRespository.update(updatedBook);
  }
}
