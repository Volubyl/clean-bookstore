export class MustHaveISBNOrNameError extends Error {
  constructor() {
    super(`ISBN and Name not provided`);
    this.name = "MustHaveISBNOrNameError";
    Object.setPrototypeOf(this, MustHaveISBNOrNameError.prototype);
  }
}
