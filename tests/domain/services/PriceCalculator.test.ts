import { BookSeller } from "@/domain/entities/actors/BookSeller";
import { PriceCalculator } from "@/domain/services/PriceCalculator";
import assert from "node:assert";
import test from "node:test";
import { buildOne } from "../../helpers/test-factories/FakeBook";

test("PriceCalculator", (t) => {
  t.test("should return the final tax excluding price", () => {
    const bookPrice = 20;
    const newBook = buildOne({
      priceExcludingTax: bookPrice,
    });
    const bookSeller = new BookSeller(crypto.randomUUID(), crypto.randomUUID());

    const finalPrice = 20 - 0.2 * 20;

    const priceCalculator = new PriceCalculator(newBook, bookSeller);

    const result = priceCalculator.getFinalTaxExcludingPrice();

    assert.equal(finalPrice, result);
  });

  t.test("should return the final price including TAX", () => {
    const bookPrice = 20;

    const discount = 0.2;

    const VAT = 1.2;
    const newBook = buildOne({
      priceExcludingTax: bookPrice,
    });
    const bookSeller = new BookSeller(crypto.randomUUID(), crypto.randomUUID());

    const finalPrice = (bookPrice - discount * bookPrice) * VAT;

    const priceCalculator = new PriceCalculator(newBook, bookSeller);

    const result = priceCalculator.getFinalTaxIncludedPrice();

    assert.equal(result, finalPrice);
  });

  t.test(
    "should return the final price including TAX -- no discount applied case",
    () => {
      const bookPrice = 20;

      const discount = 0;

      const VAT = 1.2;
      const newBook = buildOne({
        priceExcludingTax: bookPrice,
      });

      const finalPrice = (bookPrice - discount * bookPrice) * VAT;

      const priceCalculator = new PriceCalculator(newBook);

      const result = priceCalculator.getFinalTaxIncludedPrice();

      assert.equal(result, finalPrice);
    },
  );
});
