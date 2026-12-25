export class BookStateNotAllowedError extends Error {
  constructor(targetSate: string) {
    super(`${targetSate} is not allowed`);
    this.name = "BookStateNotAllowedError";
    Object.setPrototypeOf(this, BookStateNotAllowedError.prototype);
  }
}
