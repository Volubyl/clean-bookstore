import { BookSeller } from "@/domain/entities/actors/BookSeller";
import { booksellerTable } from "../database/schema/bookseller.schema";
import { eq } from "drizzle-orm";
import client from "../database/client";
import { BookSellerMapper } from "../mappers/bookseller.mapper";
import { IBookSellerRepository } from "@/domain/repositories/IBookSellerRepositiry";

export class BookSellerRepository implements IBookSellerRepository {
  constructor(private mapper: BookSellerMapper) {}
  async findByUserId(id: string): Promise<void | BookSeller> {
    const row = await client
      .select()
      .from(booksellerTable)
      .where(eq(booksellerTable.userId, id))
      .limit(1);

    if (row.length === 0) {
      return;
    }
    return this.mapper.toDomainObject(row[0]);
  }
  async create(bookSeller: BookSeller): Promise<string> {
    await client
      .insert(booksellerTable)
      .values(this.mapper.toPersistance(bookSeller));
    return bookSeller.id;
  }
  async findById(id: string): Promise<BookSeller | void> {
    const row = await client
      .select()
      .from(booksellerTable)
      .where(eq(booksellerTable.id, id))
      .limit(1);

    if (row.length === 0) {
      return;
    }
    return this.mapper.toDomainObject(row[0]);
  }
}
