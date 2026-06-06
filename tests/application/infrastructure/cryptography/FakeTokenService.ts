import { SessionData } from "@/domain/value-objects/SessionData";
import { ITokenService } from "@/infrastructure/authentification/ITokenService";

export class FakeTokenService implements ITokenService {
  constructor(private sessionData: SessionData | void = undefined) {}
  generateToken(payload: SessionData): string {
    this.sessionData = payload;
    return crypto.randomUUID();
  }
  verifyToken(): SessionData | void {
    return this.sessionData;
  }
}
