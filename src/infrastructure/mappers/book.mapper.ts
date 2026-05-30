import { Book } from "@/domain/entities/Book";
import { IMapper } from "./IMapper";
import { booksTable } from "../database/schema/book.schema";

type DBBoook = typeof booksTable.$inferInsert;

export class BookMapper implements IMapper<Book, DBBoook> {
  toPersistance(entity: Book): DBBoook {
    return {
      id: entity.id,
      ISBN: entity.ISBN,
      title: entity.title,
      isAvailableForSale: entity.isAvailableForSale,
      priceExcludingTax: entity.priceExcludingTax,
    };
  }
  toDomainObject(row: DBBoook): Book {
    return new Book(
      row.id,
      row.ISBN,
      row.title,
      row.priceExcludingTax as number,
      row.isAvailableForSale as undefined | boolean,
    );
  }
}
