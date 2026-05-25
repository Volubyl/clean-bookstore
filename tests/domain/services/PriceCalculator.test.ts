import { BookSeller } from "@/domain/entities/actors/BookSeller";
import { Book } from "@/domain/entities/Book";
import { PriceCalculator } from "@/domain/services/PriceCalculator";
import { randBook } from "@ngneat/falso";
import assert from "node:assert";
import test from "node:test";

test("PriceCalculator", (t) => {
  t.test("should return the final price", () => {
    const bookPrice = 20;
    const book = new Book(
      crypto.randomUUID(),
      randBook().title,
      bookPrice,
      true,
    );
    const bookSeller = new BookSeller(crypto.randomUUID(), crypto.randomUUID());

    const finalPrice = 20 - 0.2 * 20;

    const priceCalculator = new PriceCalculator(bookSeller, book);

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

    console.log(finalPrice);

    const priceCalculator = new PriceCalculator(bookSeller, book);

    const result = priceCalculator.getFinalTaxIncludedPrice();

    assert.equal(result, finalPrice);
  });
});
