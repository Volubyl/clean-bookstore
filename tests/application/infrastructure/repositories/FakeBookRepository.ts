import { Book } from "@/domain/entities/Book";
import { IBookRepository } from "@/domain/repositories/IBookRepository";

export class FakeBookRepository implements IBookRepository {
  constructor(private books = new Map<string, Book>()) {}
  async findByTitleOrISBN(title?: string, ISBN?: string): Promise<Book | void> {
    for (const book of this.books.values()) {
      if (book.title === title || book.ISBN === ISBN) {
        return book;
      }
    }
    return;
  }
  async findByTitle(title: string): Promise<Book | void> {
    for (const book of this.books.values()) {
      if (book.title === title) {
        return book;
      }
    }
    return;
  }
  async findByISBN(ISBN: string): Promise<Book | void> {
    for (const book of this.books.values()) {
      if (book.ISBN === ISBN) {
        return book;
      }
    }
    return;
  }
  async findById(id: string): Promise<Book | void> {
    return this.books.get(id);
  }
  async create(book: Book): Promise<void> {
    this.books.set(book.id, book);
  }
  async update(book: Book): Promise<void> {
    this.books.set(book.id, book);
  }
}
