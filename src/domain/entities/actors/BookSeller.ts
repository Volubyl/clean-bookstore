import { IDiscountable } from "@/domain/IDiscountable";
import { IEntity } from "../IEntity";

export class BookSeller implements IEntity, IDiscountable {
  constructor(
    public readonly id: string,
    public readonly userId: string,
  ) {}

  getPurchaseDiscount(): number {
    return 0.2; // Booksellers receive a 20% discount on their purchases
  }
}
