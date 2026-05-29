import { IDiscountable } from "@/domain/IDiscountable";
import { IEntity } from "../IEntity";

export class Accountant implements IDiscountable, IEntity {
  constructor(
    public readonly id: string,
    public readonly userId: string,
  ) {}
  getPurchaseDiscount(): number {
    return 0.3;
  }
}
