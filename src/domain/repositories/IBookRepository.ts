import { bookTable } from "@/infrastructure/database/schema/book.schema";
import { Book } from "../entities/Book";

export interface IBookRepository {
  findById(id: string): Promise<Book | void>;
  create(book: typeof bookTable.$inferInsert): Promise<void>;
  update(book: Book): Promise<void>;
  findByTitle(title: string): Promise<Book | void>;
}
