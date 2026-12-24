import { BookState } from "./enum/BookState";

export interface IBookState {
  readonly status: BookState;
  markAvailableForSale: () => IBookState;
  markWithdrawn: () => IBookState;
}
