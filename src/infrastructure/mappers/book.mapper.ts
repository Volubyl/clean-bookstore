import { Book } from "@/domain/entities/Book";
import { IMapper } from "./IMapper";

export class BookMapper implements IMapper<Book> {
  toPersistance(entity: Book): any {
    return {
      name: entity.name,
      isAvailableForSale: entity.isAvailableForSale,
    };
  }
  toDomainObject(row: any): Book {
    return new Book(row.id, row.name, row.isAvailableForSale);
  }
}
