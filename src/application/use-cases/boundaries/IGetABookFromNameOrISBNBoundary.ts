import { GetABookFromNameOrISBNVO } from "../value-objects/inputs/GetABookFromNameOrISBNVO";
import { BookVO } from "../value-objects/outputs/BookVO";

export interface IGetABookFromNameOrISBN {
  execute(request: GetABookFromNameOrISBNVO): Promise<BookVO>;
}
