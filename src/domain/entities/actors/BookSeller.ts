import { UserVO } from "@/domain/value-objects/UserVO";
import { IEntity } from "../IEntity";

export class BookSeller implements IEntity {
  constructor(
    private _id: string,
    private _userId: string,
    private _user?: UserVO,
  ) {}

  get id() {
    return this._id;
  }

  set id(id: string) {
    this._id = id;
  }

  get userId() {
    return this._userId;
  }

  get user() {
    return this._user;
  }
}
