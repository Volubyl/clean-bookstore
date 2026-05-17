import { CreateABookVO } from "../value-objects/inputs/CreateABookVO";

export interface IRegisterABookBoundary {
  execute(request: CreateABookVO): Promise<void>;
}
