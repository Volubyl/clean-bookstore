import { booksTable } from "@/infrastructure/database/schema/book.schema";
import { Book } from "../entities/Book";

export interface IBookRepository {
  findById(id: string): Promise<Book | void>;
  create(book: typeof booksTable.$inferInsert): Promise<void>;
  update(book: Book): Promise<void>;
  findByTitle(title: string): Promise<Book | void>;
  findByTitleOrISBN(title?: string, ISBN?: string): Promise<Book | void>;
}
