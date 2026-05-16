import { IEntity } from "./IEntity";

export class User implements IEntity {
  constructor(
    protected _id: string,
    protected _email: string,
    protected _password: string,
  ) {}

  get id(): string {
    return this._id;
  }

  get email(): string {
    return this._email;
  }

  get password(): string {
    return this._password;
  }
}
