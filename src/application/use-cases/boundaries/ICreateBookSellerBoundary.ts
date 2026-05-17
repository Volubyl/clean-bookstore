import { CreateBookSellerVO } from "@/domain/value-objects/CreateBookSellerVO";

export interface ICreateBookSellerBoundary {
  execute(request: CreateBookSellerVO): Promise<{ id: string }>;
}
