import { IInputBoundary } from "./boundaries/inputs/IInputBoundary";

export interface IUseCase {
  execute(request: IInputBoundary | void): Promise<void | IInputBoundary>;
}
