import { IRequest } from "./IRequest";

export interface IUseCase {
  execute(request: IRequest | void): Promise<void>;
}
