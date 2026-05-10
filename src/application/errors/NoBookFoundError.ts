export class NoBookFoundError extends Error {
  constructor(bookId: string) {
    super(`No Book found with id ${bookId}`);
    this.name = "NoBookFoundError";
    Object.setPrototypeOf(this, NoBookFoundError.prototype);
  }
}
