import { Book } from "@/domain/entities/Book";
import { CreateABookVO } from "./value-objects/inputs/CreateABookVO";
import { IBookRepository } from "@/domain/repositories/IBookRepository";
import { IRegisterABookBoundary } from "./boundaries/IRegisterABookBoundary";

export class RegisterABook implements IRegisterABookBoundary {
  constructor(private bookRespository: IBookRepository) {}

  async execute(request: CreateABookVO): Promise<void> {
    const { title } = request;
    const id = crypto.randomUUID();

    const newBook = new Book(id, title, false);

    newBook.isRegistrable();

    this.bookRespository.create(newBook);
  }
}
