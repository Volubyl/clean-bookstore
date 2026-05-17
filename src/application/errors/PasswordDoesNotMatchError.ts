export class PasswordDoesNotMatchError extends Error {
  constructor() {
    super(`password and encrypted password does not match`);
    this.name = "PasswordDoesNotMatchError";
    Object.setPrototypeOf(this, PasswordDoesNotMatchError.prototype);
  }
}
