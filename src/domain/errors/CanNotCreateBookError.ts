export class CanNotCreateBookError extends Error {
  constructor() {
    super(`Can not create the book`);
    this.name = "CanNotCreateBookError";
    Object.setPrototypeOf(this, CanNotCreateBookError.prototype);
  }
}
