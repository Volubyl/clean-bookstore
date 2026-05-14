import { BookSeller } from "@/domain/entities/actors/BookSeller";
import { IMapper } from "./IMapper";
import { InferInsertModel } from "drizzle-orm";
import { booksellerTable } from "../database/schema/bookseller.schema";

export class BookSellerMapper implements IMapper<BookSeller> {
  toPersistance(entity: BookSeller): InferInsertModel<typeof booksellerTable> {
    return {
      id: entity.id,
    };
  }
  toDomainObject(row: InferInsertModel<typeof booksellerTable>): BookSeller {
    return new BookSeller(row.id);
  }
}
