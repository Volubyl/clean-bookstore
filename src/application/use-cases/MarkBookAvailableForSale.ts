import { NoBookFoundError } from "../errors/NoBookFoundError";
import { IUseCase } from "./IUseCase";
import { IMarkAvailableForSaleRequestInputBoundary as IMarkAvailableForSaleRequestInputBoundary } from "./boundaries/inputs/IMarkAvalableForSaleRequestInputBoundary";
import { IBookRepository } from "@/domain/repositories/IBookRepository";

export class MarkBookAvailableForSale implements IUseCase {
  constructor(private bookRespository: IBookRepository) {}

  async execute({
    bookId,
  }: IMarkAvailableForSaleRequestInputBoundary): Promise<void> {
    const book = await this.bookRespository.findById(bookId);

    if (!book) {
      throw new NoBookFoundError(bookId);
    }

    const updatedBook = book.markAsAvailableForSale();

    await this.bookRespository.update(updatedBook);
  }
}
