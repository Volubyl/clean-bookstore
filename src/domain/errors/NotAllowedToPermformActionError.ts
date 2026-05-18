export class NotAllowedToPermformActionError extends Error {
  constructor() {
    super(`you're not allowed to perform this action`);
    this.name = "NotAllowedToPermformActionError";
    Object.setPrototypeOf(this, NotAllowedToPermformActionError.prototype);
  }
}
