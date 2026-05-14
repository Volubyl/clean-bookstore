import { Book } from "@/domain/entities/Book";
import { IMapper } from "./IMapper";
import { bookTable } from "../database/schema/book.schema";
import { InferInsertModel } from "drizzle-orm";

export class BookMapper implements IMapper<Book> {
  toPersistance(entity: Book): InferInsertModel<typeof bookTable> {
    return {
      id: entity.id,
      title: entity.title,
      isAvailableForSale: entity.isAvailableForSale,
    };
  }
  toDomainObject(row: InferInsertModel<typeof bookTable>): Book {
    return new Book(
      row.id,
      row.title,
      row.isAvailableForSale as undefined | boolean,
    );
  }
}
