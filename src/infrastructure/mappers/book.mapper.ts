import { Book } from "@/domain/entities/Book";
import { IMapper } from "./IMapper";
import { booksTable } from "../database/schema/book.schema";
import { BookState } from "@/domain/enum/BookState";
import { BookAvailableForSaleState } from "@/domain/BookAvailableForSaleState";
import { BookRegisteredState } from "@/domain/BookRegisteredState";
import { BookWithdrawnState } from "@/domain/BookWithdrawnState";

type DBBoook = typeof booksTable.$inferInsert;

export class BookMapper implements IMapper<Book, DBBoook> {
  private toState(state: BookState) {
    switch (state) {
      case BookState.AVAILABLEFORSALE:
        return new BookAvailableForSaleState();

      case BookState.REGISTERED:
        return new BookRegisteredState();

      case BookState.WITHDRAWN:
        return new BookWithdrawnState();
    }
  }
  toPersistance(entity: Book): DBBoook {
    return {
      id: entity.id,
      ISBN: entity.ISBN,
      title: entity.title,
      status: entity.status,
      priceExcludingTax: entity.priceExcludingTax,
    };
  }
  toDomainObject(row: DBBoook): Book {
    return new Book(
      row.id,
      row.ISBN,
      row.title,
      row.priceExcludingTax as number,
      this.toState(row.status as BookState),
    );
  }
}
