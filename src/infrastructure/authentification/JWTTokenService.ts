import { AuthentficationError } from "./AuthentificationError";
import { ITokenService } from "./ITokenService";
import "dotenv/config";

import jwt from "jsonwebtoken";

export class JWTTokenService implements ITokenService {
  private secret: string;
  constructor() {
    const storedScret = process.env.TOKEN_SECRET;

    if (!storedScret) {
      throw new AuthentficationError("JWT secret not provided");
    }

    this.secret = storedScret as string;
  }
  generateToken(payload: { userId: string }): string {
    return jwt.sign(payload, this.secret, { expiresIn: "3h" });
  }
  verifyToken(token: string): void {
    jwt.verify(token, this.secret);
  }
}
