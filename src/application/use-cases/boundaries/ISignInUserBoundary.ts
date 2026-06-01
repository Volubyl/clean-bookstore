import { SignInUserVO } from "@/domain/value-objects/SignInUserVO";

export interface ISignInUserBoundary {
  execute(request: SignInUserVO): Promise<string>;
}
