import { Book } from "@/domain/entities/Book";

import client from "../database/client";
import { bookTable } from "../database/schema/book.schema";
import { eq } from "drizzle-orm";
import { IBookRepository } from "@/domain/repositories/IBookRepository";
import { BookMapper } from "../mappers/book.mapper";

export class BookRepository implements IBookRepository {
  constructor(private mapper: BookMapper) {}
  async findByTitle(title: string): Promise<Book | void> {
    const row = await client
      .select()
      .from(bookTable)
      .where(eq(bookTable.title, title))
      .limit(1);

    if (row.length === 0) {
      return;
    }
    return this.mapper.toDomainObject(row[0]);
  }
  async update(book: Book): Promise<void> {
    await client
      .update(bookTable)
      .set(this.mapper.toPersistance(book))
      .where(eq(bookTable.id, book.id));
  }
  async create(book: Book): Promise<void> {
    await client.insert(bookTable).values(this.mapper.toPersistance(book));
  }
  async findById(id: string): Promise<Book | void> {
    const row = await client
      .select()
      .from(bookTable)
      .where(eq(bookTable.id, id))
      .limit(1);

    if (row.length === 0) {
      return;
    }
    return this.mapper.toDomainObject(row[0]);
  }
}
