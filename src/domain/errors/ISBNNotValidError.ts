export class ISBNNotValidError extends Error {
  constructor() {
    super(`the provided ISBN is not valid`);
    this.name = "ISBNNotValidError";
    Object.setPrototypeOf(this, ISBNNotValidError.prototype);
  }
}
