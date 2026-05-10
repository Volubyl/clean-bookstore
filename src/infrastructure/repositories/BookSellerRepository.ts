import { BookSeller } from "@/domain/entities/actors/BookSeller";
import { booksellerTable } from "../database/schema/bookseller.schema";
import { eq } from "drizzle-orm";
import client from "../database/client";
import { IMapper } from "../mappers/IMapper";

export class BookSellerRepository implements BookSellerRepository {
  constructor(private mapper: IMapper<BookSeller>) {}
  async findById(id: string): Promise<BookSeller> {
    const row = client
      .select()
      .from(booksellerTable)
      .where(eq(booksellerTable.id, id))
      .limit(1);
    return this.mapper.toDomainObject(row);
  }
}
