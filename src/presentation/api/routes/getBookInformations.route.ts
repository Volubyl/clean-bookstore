import { SessionExpiredError } from "@/application/errors/SessionExpiredError";
import { JWTTokenService } from "@/infrastructure/authentification/JWTTokenService";
import { z, createRoute } from "@hono/zod-openapi";
import { bearerAuth } from "hono/bearer-auth";
import { HTTPException } from "hono/http-exception";
import { TokenVerifier } from "../authentification/TokenVerifier";

const Book = z
  .object({
    ISBN: z.string(),
    priceExcludingTax: z.number(),
    title: z.string(),
  })
  .openapi("Books");

export const route = createRoute({
  method: "get",
  path: "/books/:id",
  request: {
    body: {
      required: true,
      content: {
        "application/json": {
          schema: Book,
        },
      },
    },
  },
  middleware: [
    bearerAuth({
      verifyToken: TokenVerifier.verify,
    }),
  ],
  responses: {
    201: {
      content: {
        "application/json": {
          schema: Book,
        },
      },
      description: "Register a Book",
    },
  },
});
