import { BookAvailableForSaleState } from "./BookAvailableForSaleState";
import { BookState } from "./enum/BookState";
import { BookStateTransitionNotAllowedError } from "./errors/BookStateTransitionNotAllowedError";
import { IBookState } from "./IBookState";

export class BookRegisteredState implements IBookState {
  markAvailableForSale(): IBookState {
    return new BookAvailableForSaleState();
  }
  markWithdrawn(): IBookState {
    throw new BookStateTransitionNotAllowedError(
      this.status,
      BookState.WITHDRAWN,
    );
  }
  public readonly status = BookState.REGISTERED;
}
