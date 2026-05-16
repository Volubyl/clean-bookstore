import { JWTTokenService } from "@/infrastructure/authentification/JWTTokenService";
import assert from "node:assert";
import { describe, it } from "node:test";

describe("JWTTokenService", () => {
  describe("generateToken", () => {
    it("should generate a token", () => {
      const tokenService = new JWTTokenService();
      assert.doesNotThrow(() => {
        tokenService.generateToken({ userId: "fakeUserId" });
      });
    });
  });

  describe("verifyToken", () => {
    it("should not throw is the token is valid", () => {
      const tokenService = new JWTTokenService();

      const token = tokenService.generateToken({ userId: "fakeUserId" });
      assert.doesNotThrow(() => {
        tokenService.verifyToken(token);
      });
    });
  });
});
