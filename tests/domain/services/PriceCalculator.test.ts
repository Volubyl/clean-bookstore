import { BookSeller } from "@/domain/entities/actors/BookSeller";
import { Book } from "@/domain/entities/Book";
import { PriceCalculator } from "@/domain/services/PriceCalculator";
import { randBook } from "@ngneat/falso";
import assert from "node:assert";
import test from "node:test";

test("PriceCalculator", (t) => {
  t.test("should return the final tax excluding price", () => {
    const bookPrice = 20;
    const book = new Book(
      crypto.randomUUID(),
      randBook().title,
      bookPrice,
      true,
    );
    const bookSeller = new BookSeller(crypto.randomUUID(), crypto.randomUUID());

    const finalPrice = 20 - 0.2 * 20;

    const priceCalculator = new PriceCalculator(book, bookSeller);

    const result = priceCalculator.getFinalTaxExcludingPrice();

    assert.equal(finalPrice, result);
  });

  t.test("should return the final price including TAX", () => {
    const bookPrice = 20;

    const discount = 0.2;

    const VAT = 1.2;
    const book = new Book(
      crypto.randomUUID(),
      randBook().title,
      bookPrice,
      true,
    );
    const bookSeller = new BookSeller(crypto.randomUUID(), crypto.randomUUID());

    const finalPrice = (bookPrice - discount * bookPrice) * VAT;

    const priceCalculator = new PriceCalculator(book, bookSeller);

    const result = priceCalculator.getFinalTaxIncludedPrice();

    assert.equal(result, finalPrice);
  });

  t.test(
    "should return the final price including TAX -- no discount applied case",
    () => {
      const bookPrice = 20;

      const discount = 0;

      const VAT = 1.2;
      const book = new Book(
        crypto.randomUUID(),
        randBook().title,
        bookPrice,
        true,
      );

      const finalPrice = (bookPrice - discount * bookPrice) * VAT;

      const priceCalculator = new PriceCalculator(book);

      const result = priceCalculator.getFinalTaxIncludedPrice();

      assert.equal(result, finalPrice);
    },
  );
});
