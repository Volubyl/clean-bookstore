import { BookSeller } from "@/domain/entities/actors/BookSeller";
import { IMapper } from "./IMapper";

import { booksellerTable } from "../database/schema/bookseller.schema";

type DBBookSeller = typeof booksellerTable.$inferInsert;
export class BookSellerMapper implements IMapper<BookSeller, DBBookSeller> {
  toPersistance(entity: BookSeller): DBBookSeller {
    return {
      userId: entity.userId,
      id: entity.id,
    };
  }
  toDomainObject(row: DBBookSeller): BookSeller {
    return new BookSeller(row.id, row.userId);
  }
}
