import { BookSeller } from "../entities/actors/BookSeller";

export interface IBookSellerRepository {
  findById(id: string): Promise<void | BookSeller>;
  create(bookSeller: BookSeller): Promise<string>;
  findByUserId(id: string): Promise<void | BookSeller>;
}
