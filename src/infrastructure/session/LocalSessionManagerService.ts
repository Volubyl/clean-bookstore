import { ISessionService } from "../../application/ISessionService";
import { ITokenService } from "../authentification/ITokenService";

import fs from "node:fs/promises";

export class LocalSessionService implements ISessionService {
  private sessionFilePath = ".session";
  constructor(private tokenService: ITokenService) {}

  async readToken(): Promise<string> {
    return fs.readFile(this.sessionFilePath, {
      encoding: "utf8",
    });
  }
  async storeToken(data: { userId: string }): Promise<void> {
    const token = this.tokenService.generateToken(data);

    await fs.writeFile(this.sessionFilePath, token, {
      encoding: "utf-8",
      flag: "w+",
    });
  }
}
