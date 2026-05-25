import { IDiscountable } from "../IDiscountable";
import { IAvailableForSale } from "../IAvailableForSale";

export class PriceCalculator {
  constructor(
    private buyer: IDiscountable,
    private product: IAvailableForSale,
  ) {}

  private VAT = 0.2; // 20%;
  private computePrice(): number {
    return (
      this.product.getPriceExcludingTax() -
      this.buyer.getPurchaseDiscount() * this.product.getPriceExcludingTax()
    );
  }

  getFinalTaxExcludingPrice() {
    return this.computePrice();
  }

  getFinalTaxIncludedPrice() {
    return (1 + this.VAT) * this.computePrice();
  }
}
