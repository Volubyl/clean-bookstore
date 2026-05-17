import { Book } from "@/domain/entities/Book";
import { IMapper } from "./IMapper";
import { bookTable } from "../database/schema/book.schema";
import { InferInsertModel } from "drizzle-orm";

type DBBoook = typeof bookTable.$inferInsert;

export class BookMapper implements IMapper<Book> {
  toPersistance(entity: Book): DBBoook {
    return {
      id: entity.id,
      title: entity.title,
      isAvailableForSale: entity.isAvailableForSale,
    };
  }
  toDomainObject(row: DBBoook): Book {
    return new Book(
      row.id,
      row.title,
      row.isAvailableForSale as undefined | boolean,
    );
  }
}
