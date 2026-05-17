import { BookSeller } from "@/domain/entities/actors/BookSeller";
import { IBookSellerRepository } from "@/domain/repositories/IBookSellerRepositiry";

export class FakeBooSellerRepository implements IBookSellerRepository {
  constructor(private bookSellers = new Map<string, BookSeller>()) {}
  async findByUserId(id: string): Promise<void | BookSeller> {
    for (const bookseller of this.bookSellers.values()) {
      if (bookseller.userId === id)
        return new BookSeller(bookseller.id, bookseller.userId);
    }
    return;
  }
  async findById(id: string): Promise<void | BookSeller> {
    return this.bookSellers.get(id);
  }
  async create(bookSeller: BookSeller): Promise<string> {
    this.bookSellers.set(bookSeller.id, bookSeller);

    return bookSeller.id;
  }
}
