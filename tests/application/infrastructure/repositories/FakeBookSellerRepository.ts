import { BookSeller } from "@/domain/entities/actors/BookSeller";
import { IBookSellerRepository } from "@/domain/repositories/IBookSellerRepositiry";

export class FakeBooSellerRepository implements IBookSellerRepository {
  constructor(private bookSellers = new Map<string, BookSeller>()) {}
  async findById(id: string): Promise<void | BookSeller> {
    return this.bookSellers.get(id);
  }
  async create(bookSeller: BookSeller): Promise<string> {
    this.bookSellers.set(bookSeller.id, bookSeller);

    return bookSeller.id;
  }
}
