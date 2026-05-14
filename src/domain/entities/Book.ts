import { BookAlreadyAvailableForSaleError } from "../errors/BookAlreadyAvailableForSaleError";
import { CanNotCreateBookError } from "../errors/CanNotCreateBookError";
import { IEntity } from "./IEntity";

export class Book implements IEntity {
  constructor(
    private _id: string,
    private _name: string,
    private _isAvailableForSale: boolean = false,
  ) {}

  public get isAvailableForSale() {
    return this._isAvailableForSale;
  }

  public set isAvailableForSale(isAvailableForSale: boolean) {
    this._isAvailableForSale = isAvailableForSale;
  }

  public set title(name: string) {
    this._name = name;
  }

  public get title() {
    return this._name;
  }

  public get id() {
    return this._id;
  }

  public set id(id: string) {
    this._id = id;
  }

  public isRegistrable() {
    const result = this.id && this.title;

    if (!result) {
      throw new CanNotCreateBookError();
    }
  }

  /**
   * La notion de disponible à la vente est un "invariant" de la class Book.
   * C'est à la class Book qui doit garantir si un livre est disponnible à la vente ou non
   */

  public markAsAvailableForSale() {
    if (this.isAvailableForSale) {
      throw new BookAlreadyAvailableForSaleError(this._id);
    }
    return new Book(this.id, this.title, true);
  }
}
