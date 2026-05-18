import { NoBookFoundError } from "../errors/NoBookFoundError";
import { IBookRepository } from "@/domain/repositories/IBookRepository";
import { MarkBookAvailableForSaleVO } from "./value-objects/inputs/MarkBookAvailableForSaleVO";
import { IMarkBookAvailableForSaleBoundary } from "./boundaries/IMarkBookAvailableForSaleBoundary copy";

export class MarkBookAvailableForSale implements IMarkBookAvailableForSaleBoundary {
  constructor(private bookRespository: IBookRepository) {}

  async execute(request: MarkBookAvailableForSaleVO): Promise<void> {
    const { title } = request;
    const book = await this.bookRespository.findByTitle(title);

    if (!book) {
      throw new NoBookFoundError(title);
    }

    const updatedBook = book.markAsAvailableForSale();

    await this.bookRespository.update(updatedBook);
  }
}
