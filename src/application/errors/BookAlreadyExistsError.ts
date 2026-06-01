export class BookAlreadyExistsError extends Error {
  constructor(ISBN: string) {
    super(`A book with ISBN ${ISBN} already exists`);
    this.name = "BookSellerAlreadyExistsError";
    Object.setPrototypeOf(this, BookAlreadyExistsError.prototype);
  }
}
