import { BookState } from "../enum/BookState";

export class BookStateTransitionNotAllowedError extends Error {
  constructor(
    public readonly from: BookState,
    public readonly to: BookState,
  ) {
    super(`Transition from ${from} state to ${to} is not allowed`);
    this.name = "BookStateTransitionNotAllowed";
    Object.setPrototypeOf(this, BookStateTransitionNotAllowedError.prototype);
  }
}
