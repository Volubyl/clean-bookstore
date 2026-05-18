import { ISessionService } from "@/application/ISessionService";
import { SessionData } from "@/domain/value-objects/SessionData";
import { randText, randUuid } from "@ngneat/falso";

export class FakeSessionManager implements ISessionService {
  constructor(private session: SessionData = new SessionData(randUuid())) {}

  private token: string = "";
  async getSessionData(): Promise<SessionData> {
    return this.session;
  }
  async readToken(): Promise<string> {
    return this.token;
  }
  async storeToken(): Promise<void> {
    this.token = randText();
  }
}
