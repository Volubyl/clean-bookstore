import { MarkBookAvailableForSaleVO } from "../value-objects/inputs/MarkBookAvailableForSaleVO";

export interface IMarkBookAvailableForSaleBoundary {
  execute(request: MarkBookAvailableForSaleVO): Promise<void>;
}
