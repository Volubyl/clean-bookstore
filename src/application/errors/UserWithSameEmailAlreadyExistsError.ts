export class UserWithSameEmailAlreadyExistsError extends Error {
  constructor(email: string) {
    super(`a user with ${email} already exists`);
    this.name = "UserWithSameEmailAlreadyExistsError";
    Object.setPrototypeOf(this, UserWithSameEmailAlreadyExistsError.prototype);
  }
}
