export class BookSellerAlreadyExistsError extends Error {
  constructor(email: string) {
    super(`A book seller with email ${email} already exists`);
    this.name = "BookSellerAlreadyExistsError";
    Object.setPrototypeOf(this, BookSellerAlreadyExistsError.prototype);
  }
}
