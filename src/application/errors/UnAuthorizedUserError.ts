export class UnAuthorizedUserError extends Error {
  constructor() {
    super(`could not authentify user`);
    this.name = "UnAuthorizedUserError";
    Object.setPrototypeOf(this, UnAuthorizedUserError.prototype);
  }
}
