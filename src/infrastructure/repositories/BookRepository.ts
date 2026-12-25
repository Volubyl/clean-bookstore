import { Book } from "@/domain/entities/Book";

import client from "../database/client";
import { booksTable } from "../database/schema/book.schema";
import { eq, or } from "drizzle-orm";
import { IBookRepository } from "@/domain/repositories/IBookRepository";
import { BookMapper } from "../mappers/book.mapper";

export class BookRepository implements IBookRepository {
  constructor(private mapper: BookMapper) {}
  async findByTitleOrISBN(title?: string, ISBN?: string): Promise<Book | void> {
    const row = await client
      .select()
      .from(booksTable)
      .where(
        or(
          title ? eq(booksTable.title, title) : undefined,
          ISBN ? eq(booksTable.ISBN, ISBN) : undefined,
        ),
      )
      .limit(1);

    console.log(row);

    if (row.length === 0) {
      return;
    }
    return this.mapper.toDomainObject(row[0]);
  }
  async findByTitle(title: string): Promise<Book | void> {
    const row = await client
      .select()
      .from(booksTable)
      .where(eq(booksTable.title, title))
      .limit(1);

    if (row.length === 0) {
      return;
    }
    return this.mapper.toDomainObject(row[0]);
  }
  async findByISBN(ISBN: string): Promise<Book | void> {
    const row = await client
      .select()
      .from(booksTable)
      .where(eq(booksTable.ISBN, ISBN))
      .limit(1);

    if (row.length === 0) {
      return;
    }
    return this.mapper.toDomainObject(row[0]);
  }
  async update(book: Book): Promise<void> {
    await client
      .update(booksTable)
      .set(this.mapper.toPersistance(book))
      .where(eq(booksTable.id, book.id));
  }
  async create(book: Book): Promise<void> {
    await client.insert(booksTable).values(this.mapper.toPersistance(book));
  }
  async findById(id: string): Promise<Book | void> {
    const row = await client
      .select()
      .from(booksTable)
      .where(eq(booksTable.id, id))
      .limit(1);

    if (row.length === 0) {
      return;
    }
    return this.mapper.toDomainObject(row[0]);
  }
}
