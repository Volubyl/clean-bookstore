import { SessionExpiredError } from "@/application/errors/SessionExpiredError";
import { JWTTokenService } from "@/infrastructure/authentification/JWTTokenService";
import { z, createRoute } from "@hono/zod-openapi";
import { bearerAuth } from "hono/bearer-auth";
import { HTTPException } from "hono/http-exception";

const Book = z
  .object({
    ISBN: z.string(),
    priceExcludingTax: z.number(),
    title: z.string(),
  })
  .openapi("Books");

export const route = createRoute({
  method: "post",
  path: "/books",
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
      verifyToken: async (token, c) => {
        try {
          const { userId } = new JWTTokenService().verifyToken(token);

          console.log(userId);
          c.set("userId", userId);

          return true;
        } catch (error) {
          if (error instanceof SessionExpiredError) {
            throw new HTTPException(401, { message: error.message });
          }

          return false;
        }
      },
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
