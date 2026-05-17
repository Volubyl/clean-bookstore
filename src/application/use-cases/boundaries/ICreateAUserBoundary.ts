import { CreateAUserVO } from "@/domain/value-objects/CreateAUserVO";

export interface ICreateAUserBoundary {
  execute(request: CreateAUserVO): Promise<{ id: string }>;
}
