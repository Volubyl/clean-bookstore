import { UserVO } from "@/domain/value-objects/UserVO";
import { IEntity } from "../IEntity";

export class BookSeller implements IEntity {
  constructor(
    private _id: string,
    private _userId: string,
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

  set userId(userId: string) {
    this._userId = userId;
  }
}
