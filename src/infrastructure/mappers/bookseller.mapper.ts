import { BookSeller } from "@/domain/entities/actors/BookSeller";
import { IMapper } from "./IMapper";

export class BookSellerMapper implements IMapper<BookSeller> {
  toPersistance(entity: BookSeller) {
    return {
      id: entity.id,
    };
  }
  toDomainObject(row: any): BookSeller {
    return new BookSeller(row.id);
  }
}
