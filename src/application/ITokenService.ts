import { SessionData } from "@/domain/value-objects/SessionData";

export interface ITokenService {
  generateToken(payload: SessionData): string;
  verifyToken(token: string): SessionData | void;
}
