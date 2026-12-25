import { NotAValidISBNError } from "@/application/errors/NotAValidISBNError";
import { BookRegisteredState } from "../BookRegisteredState";
import { BookState } from "../enum/BookState";
import { CanNotCreateBookError } from "../errors/CanNotCreateBookError";
import { IAvailableForSale } from "../IAvailableForSale";
import { IBookState } from "../IBookState";
import { IEntity } from "./IEntity";

export class Book implements IEntity, IAvailableForSale {
  constructor(
    public readonly id: string,
    public readonly ISBN: string,
    public readonly title: string,
    public readonly priceExcludingTax: number,
    public readonly state: IBookState = new BookRegisteredState(),
  ) {
    this.isValidISBN(ISBN);
  }

  public getPriceExcludingTax(): number {
    return this.priceExcludingTax;
  }

  private isValidISBN(ISBN: string) {
    const isValid = /^(?=(?:\D*\d){10}(?:(?:\D*\d){3})?$)[\d-]+$/.test(ISBN);

    if (!isValid) {
      throw new NotAValidISBNError(ISBN);
    }
  }

  public isRegistrable(): void {
    const result =
      !!this.id && !!this.title && !!this.ISBN && !!this.priceExcludingTax;

    if (!result) {
      throw new CanNotCreateBookError();
    }
  }

  /**
   * La notion de disponible à la vente est un "invariant" de la class Book.
   * C'est à la class Book qui doit garantir si un livre est disponnible à la vente ou non
   */

  public markAsAvailableForSale(): Book {
    const newState = this.state.markAvailableForSale();

    return new Book(
      this.id,
      this.ISBN,
      this.title,
      this.priceExcludingTax,
      newState,
    );
  }

  public markWithdrawn(): Book {
    const newState = this.state.markWithdrawn();

    return new Book(
      this.id,
      this.ISBN,
      this.title,
      this.priceExcludingTax,
      newState,
    );
  }

  public get isAvailableForSale(): boolean {
    return this.state.status === BookState.AVAILABLEFORSALE;
  }

  public get status(): BookState {
    return this.state.status;
  }
}
