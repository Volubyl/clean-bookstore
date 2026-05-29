export class NoBookFoundError extends Error {
  constructor(title: string) {
    super(`No Book found with name ${title}`);
    this.name = "NoBookFoundError";
    Object.setPrototypeOf(this, NoBookFoundError.prototype);
  }
}
