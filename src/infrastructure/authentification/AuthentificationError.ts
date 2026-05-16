export class AuthentficationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AuthentficationError";
    Object.setPrototypeOf(this, AuthentficationError.prototype);
  }
}
