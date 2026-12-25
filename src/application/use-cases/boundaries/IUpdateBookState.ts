import { UpdateBookStateVO } from "../value-objects/inputs/UpdateBookStateVO";
import { BookVO } from "../value-objects/outputs/BookVO";

export interface IUpdateBookState {
  execute(request: UpdateBookStateVO): Promise<BookVO>;
}
