import { BookState } from "./enum/BookState";
import { BookStateTransitionNotAllowedError } from "./errors/BookStateTransitionNotAllowedError";
import { IBookState } from "./IBookState";
import { BookWithdrawnState } from "./BookWithdrawnState";

export class BookAvailableForSaleState implements IBookState {
  public readonly status = BookState.AVAILABLEFORSALE;
  markAvailableForSale(): IBookState {
    throw new BookStateTransitionNotAllowedError(this.status, this.status);
  }
  markWithdrawn(): IBookState {
    return new BookWithdrawnState();
  }
}
