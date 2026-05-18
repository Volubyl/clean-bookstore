import { BookAlreadyAvailableForSaleError } from "../errors/BookAlreadyAvailableForSaleError";
import { CanNotCreateBookError } from "../errors/CanNotCreateBookError";
import { IEntity } from "./IEntity";

export class Book implements IEntity {
  constructor(
    private _id: string,
    private _title: string,
    private _taxExcludingVATPrice: number,
    private _isAvailableForSale: boolean = false,
  ) {}

  public get isAvailableForSale() {
    return this._isAvailableForSale;
  }

  public set isAvailableForSale(isAvailableForSale: boolean) {
    this._isAvailableForSale = isAvailableForSale;
  }

  public set title(title: string) {
    this._title = title;
  }

  public get title() {
    return this._title;
  }

  public get id() {
    return this._id;
  }

  public set id(id: string) {
    this._id = id;
  }

  public get taxExcludingVATPrice() {
    return this._taxExcludingVATPrice;
  }

  public isRegistrable() {
    const result = this.id && this.title && this._taxExcludingVATPrice;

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
    return new Book(this.id, this.title, this._taxExcludingVATPrice, true);
  }
}
