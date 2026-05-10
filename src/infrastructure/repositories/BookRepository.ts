import { Book } from "@/domain/entities/Book";

import client from "../database/client";
import { bookTable } from "../database/schema/book.schema";
import { eq } from "drizzle-orm";
import { IBookRepository } from "@/domain/repositories/IBookRepository";
import { IMapper } from "../mappers/IMapper";

export class BookRepository implements IBookRepository {
  constructor(private mapper: IMapper<Book>) {}
  async update(book: Book): Promise<void> {
    await client.update(bookTable).set(this.mapper.toPersistance(book));
  }
  async create(book: Book): Promise<void> {
    await client.insert(bookTable).values(this.mapper.toPersistance(book));
  }
  async findById(id: string): Promise<Book> {
    const row = await client
      .select()
      .from(bookTable)
      .where(eq(bookTable.id, id))
      .limit(1);
    return this.mapper.toDomainObject(row[0]);
  }
}
