export class BookAlreadyAvailableForSaleError extends Error {
  constructor(bookId: string) {
    super(`Book with id ${bookId} is already available for sale`);
    this.name = "BookAlreadyAvailableForSale";
    Object.setPrototypeOf(this, BookAlreadyAvailableForSaleError.prototype);
  }
}
