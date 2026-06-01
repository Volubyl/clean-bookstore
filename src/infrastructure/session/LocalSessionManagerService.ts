import { ISessionService } from "@/application/ISessionService";

import fs from "node:fs/promises";

export class LocalSessionService implements ISessionService {
  private sessionFilePath = ".session";
  constructor() {}

  async storeToken(token: string): Promise<void> {
    await fs.writeFile(this.sessionFilePath, token, {
      encoding: "utf-8",
      flag: "w+",
    });
  }

  async readToken(): Promise<string> {
    return fs.readFile(this.sessionFilePath, {
      encoding: "utf8",
    });
  }
}
