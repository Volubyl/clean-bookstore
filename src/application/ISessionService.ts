import { SessionData } from "@/domain/value-objects/SessionData";

export interface ISessionService {
  getSessionData(): Promise<SessionData | void>;
  storeToken(data: SessionData): Promise<void>;
  readToken(): Promise<string>;
}
