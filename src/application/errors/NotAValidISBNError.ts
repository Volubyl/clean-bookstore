export class NotAValidISBNError extends Error {
  constructor(public readonly ISBN: string) {
    super();
    this.name = "NotAValidISBNError";
    this.message = this.getMessage();
    Object.setPrototypeOf(this, NotAValidISBNError.prototype);
  }

  private getMessage() {
    return `${this.ISBN} is not a valid ISBN`;
  }
}
