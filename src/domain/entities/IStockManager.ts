import { Book } from "./Book";

export interface IStockManagerInterface {
    markBookAvailableForSale (book : Book) : void
}