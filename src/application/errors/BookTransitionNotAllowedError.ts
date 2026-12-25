export class BookTransitionNotAllowedError extends Error {
  constructor(transition: string) {
    super(`${transition} is not a valid book transition`);
    this.name = "BookTransitionNotAllowedError";
    Object.setPrototypeOf(this, BookTransitionNotAllowedError.prototype);
  }
}
