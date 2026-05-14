import { Book } from "@/domain/entities/Book";
import { IUseCase } from "./IUseCase";
import { ICreateABookInputBoundary } from "./boundaries/inputs/ICreateABookInputBoundary";
import { IBookRepository } from "@/domain/repositories/IBookRepository";

export class RegisterABook implements IUseCase {
  constructor(private bookRespository: IBookRepository) {}

  async execute({
    bookId,
    title: name,
  }: ICreateABookInputBoundary): Promise<void> {
    const id = bookId || crypto.randomUUID();

    const newBook = new Book(id, name, false);

    newBook.isRegistrable();

    this.bookRespository.create(newBook);
  }
}
