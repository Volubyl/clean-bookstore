import { BookState } from "./enum/BookState";
import { IBookState } from "./IBookState";
import { BookWithdrawnState } from "./BookWithdrawnState";
import { BookAlreadyAvailableForSaleError } from "./errors/BookAlreadyAvailableForSaleError";

export class BookAvailableForSaleState implements IBookState {
  public readonly status = BookState.AVAILABLEFORSALE;
  markAvailableForSale(): IBookState {
    throw new BookAlreadyAvailableForSaleError("888");
  }
  markWithdrawn(): IBookState {
    return new BookWithdrawnState();
  }
}
