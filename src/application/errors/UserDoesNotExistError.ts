export class UserDoesNotExistError extends Error {
  constructor(email: string) {
    super(`User with email ${email} does not exists`);
    this.name = "UserDoesNotExistError";
    Object.setPrototypeOf(this, UserDoesNotExistError.prototype);
  }
}
