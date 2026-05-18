export class SessionExpiredError extends Error {
  constructor() {
    super(`your session has expired please sign in`);
    this.name = "SessionExpiredError";
    Object.setPrototypeOf(this, SessionExpiredError.prototype);
  }
}
