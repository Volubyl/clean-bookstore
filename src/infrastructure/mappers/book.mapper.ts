import { Book } from "@/domain/entities/Book";
import { IMapper } from "./IMapper";
import { bookTable } from "../database/schema/book.schema";

type DBBoook = typeof bookTable.$inferInsert;

export class BookMapper implements IMapper<Book, DBBoook> {
  toPersistance(entity: Book): DBBoook {
    return {
      id: entity.id,
      title: entity.title,
      isAvailableForSale: entity.isAvailableForSale,
      excludingVATPrice: entity.taxExcludingVATPrice,
    };
  }
  toDomainObject(row: DBBoook): Book {
    return new Book(
      row.id,
      row.title,
      row.excludingVATPrice as number,
      row.isAvailableForSale as undefined | boolean,
    );
  }
}
