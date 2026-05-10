import { BookSeller } from "../entities/actors/BookSeller";

export interface IBookSellerRepository {
  findById(id: string): Promise<BookSeller>;
}
