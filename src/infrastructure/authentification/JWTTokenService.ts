import { SessionData } from "@/domain/value-objects/SessionData";
import { AuthentficationError } from "../errors/AuthentificationError";
import { ITokenService } from "../../application/ITokenService";
import "dotenv/config";

import jwt from "jsonwebtoken";
import { SessionExpiredError } from "@/application/errors/SessionExpiredError";

export class JWTTokenService implements ITokenService {
  private secret: string;
  constructor() {
    const storedScret = process.env.TOKEN_SECRET;

    if (!storedScret) {
      throw new AuthentficationError("JWT secret not provided");
    }

    this.secret = storedScret as string;
  }
  generateToken(payload: SessionData): string {
    return jwt.sign(payload, this.secret, { expiresIn: "3h" });
  }
  verifyToken(token: string): SessionData {
    try {
      return jwt.verify(token, this.secret) as SessionData;
    } catch (_) {
      throw new SessionExpiredError();
    }
  }
}
