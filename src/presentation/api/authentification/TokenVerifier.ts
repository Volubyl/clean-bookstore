import { SessionExpiredError } from "@/application/errors/SessionExpiredError";
import { JWTTokenService } from "@/infrastructure/authentification/JWTTokenService";
import { Context } from "hono";
import { HTTPException } from "hono/http-exception";

export class TokenVerifier {
  static async verify(token: string, honoContext: Context) {
    try {
      if (token) {
        const { userId } = new JWTTokenService().verifyToken(token);
        honoContext.set("userId", userId);
      } else {
        honoContext.set("userId", null);
      }

      return true;
    } catch (error) {
      if (error instanceof SessionExpiredError) {
        throw new HTTPException(401, { message: error.message });
      }

      return false;
    }
  }
}
