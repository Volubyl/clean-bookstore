import { Book } from "./Book";
import { IStockManagerInterface } from "./IStockManager";

export class Accountant implements IStockManagerInterface {
    constructor() {


    }
    markBookAvailableForSale(book: Book): void {
        book.isAvailableForSale = true;
    }
}