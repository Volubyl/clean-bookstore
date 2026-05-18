import { ISessionService } from "@/application/ISessionService";
import { randText } from "@ngneat/falso";

export class FakeSessionManager implements ISessionService {
  async readToken(): Promise<string> {
    return randText();
  }
  async storeToken(): Promise<void> {
    return;
  }
}
