export class InvalidEmailError extends Error {
  constructor() {
    super(`the provided email is not valid`);
    this.name = "InvalidEmailError";
    Object.setPrototypeOf(this, InvalidEmailError.prototype);
  }
}
