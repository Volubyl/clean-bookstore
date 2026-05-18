export class CanNotMapEntityError extends Error {
  constructor(entityName: string) {
    super(`Can not map ${entityName}. Some required fields are missing`);
    this.name = "CanNotMapEntityError";
    Object.setPrototypeOf(this, CanNotMapEntityError.prototype);
  }
}
