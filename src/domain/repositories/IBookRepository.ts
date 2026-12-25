import { Book } from "../entities/Book";

export interface IBookRepository {
  findById(id: string): Promise<Book | void>;
  create(book: Book): Promise<void>;
  update(book: Book): Promise<void>;
  findByTitle(title: string): Promise<Book | void>;
  findByISBN(ISBN: string): Promise<Book | void>;
  findByTitleOrISBN(title?: string, ISBN?: string): Promise<Book | void>;
}
