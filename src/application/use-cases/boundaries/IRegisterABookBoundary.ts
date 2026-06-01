import { CreateABookVO } from "../value-objects/inputs/CreateABookVO";
import { BookVO } from "../value-objects/outputs/BookVO";

export interface IRegisterABookBoundary {
  execute(request: CreateABookVO): Promise<BookVO>;
}
