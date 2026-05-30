export class NoBookFoundError extends Error {
  constructor(
    public readonly title?: string,
    public readonly ISBN?: string,
  ) {
    super();
    this.name = "NoBookFoundError";
    this.message = this.getMessage();
    Object.setPrototypeOf(this, NoBookFoundError.prototype);
  }

  private getMessage() {
    if (this.title) return `No Book found with name ${this.title}`;
    if (this.ISBN) return `No Book found with ISBN ${this.ISBN}`;

    return "";
  }
}
