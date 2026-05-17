import { BookSeller } from "@/domain/entities/actors/BookSeller";
import { booksellerTable } from "../database/schema/bookseller.schema";
import { eq } from "drizzle-orm";
import client from "../database/client";
import { BookSellerMapper } from "../mappers/bookseller.mapper";

export class BookSellerRepository implements BookSellerRepository {
  constructor(private mapper: BookSellerMapper) {}
  async findById(id: string): Promise<BookSeller> {
    const row = await client
      .select()
      .from(booksellerTable)
      .where(eq(booksellerTable.id, id))
      .limit(1);
    return this.mapper.toDomainObject(row[0]);
  }
}
