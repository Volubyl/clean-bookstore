import { IDiscountable } from "../IDiscountable";
import { IAvailableForSale } from "../IAvailableForSale";

export class PriceCalculator {
  constructor(
    private product: IAvailableForSale,
    private buyer: IDiscountable | void,
  ) {}

  private VAT = 0.2; // 20%;

  private computeDiscount(): number {
    if (this.buyer) {
      return (
        this.buyer.getPurchaseDiscount() * this.product.getPriceExcludingTax()
      );
    }

    return 0;
  }
  private computePrice(): number {
    return this.product.getPriceExcludingTax() - this.computeDiscount();
  }

  getFinalTaxExcludingPrice() {
    return this.computePrice();
  }

  getFinalTaxIncludedPrice() {
    return (1 + this.VAT) * this.computePrice();
  }
}
