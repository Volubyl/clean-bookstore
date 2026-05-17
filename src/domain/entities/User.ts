import { InvalidEmailError } from "@/application/errors/InvalidEmailError";
import { IEntity } from "./IEntity";

export class User implements IEntity {
  private emailRegex =
    /^(?!\.)(?!.*\.\.)([a-z0-9_'+\-.]*)[a-z0-9_+-]@([a-z0-9][a-z0-9-]*\.)+[a-z]{2,}$/i;

  constructor(
    protected _id: string,
    protected _email: string,
    protected _hashedPassword: string,
  ) {
    this.assertEmailIsValid(_email);
  }

  private assertEmailIsValid(email: string) {
    if (!this.emailRegex.test(email)) {
      throw new InvalidEmailError();
    }
  }

  get id(): string {
    return this._id;
  }

  get email(): string {
    return this._email;
  }

  set hashedPassword(hashedPassword: string) {
    this._hashedPassword = hashedPassword;
  }

  get hashedPassword() {
    return this._hashedPassword;
  }
}
