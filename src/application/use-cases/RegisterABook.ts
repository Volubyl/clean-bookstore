import { Book } from "@/domain/entities/Book";
import { CreateABookVO } from "./value-objects/inputs/CreateABookVO";
import { IBookRepository } from "@/domain/repositories/IBookRepository";
import { IMarkBookAvailableForSaleBoundary } from "./boundaries/IRegisterABookBoundary";

export class RegisterABook implements IMarkBookAvailableForSaleBoundary {
  constructor(private bookRespository: IBookRepository) {}

  async execute(request: CreateABookVO): Promise<void> {
    const { bookId, title } = request;
    const id = bookId || crypto.randomUUID();

    const newBook = new Book(id, title, false);

    newBook.isRegistrable();

    this.bookRespository.create(newBook);
  }
}
