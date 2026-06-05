import { z, createRoute, OpenAPIHono } from "@hono/zod-openapi";
import { bearerAuth } from "hono/bearer-auth";
import { TokenVerifier } from "../authentification/TokenVerifier";

import { HTTPException } from "hono/http-exception";

import { BookRepository } from "@/infrastructure/repositories/BookRepository";
import { BookMapper } from "@/infrastructure/mappers/book.mapper";
import { BookSellerRepository } from "@/infrastructure/repositories/BookSellerRepository";
import { BookSellerMapper } from "@/infrastructure/mappers/bookseller.mapper";

import { GetABookFromNameOrISBNVO } from "@/application/use-cases/value-objects/inputs/GetABookFromNameOrISBNVO";
import { GetABookFromName } from "@/application/use-cases/GetABookFromName";
import { AccountantRespository } from "@/infrastructure/repositories/AccountantRepository";
import { AccountantMapper } from "@/infrastructure/mappers/accountant.mapper";
import { MustHaveISBNOrNameError } from "@/application/errors/MustHaveISBNOrNameError";
import { NoBookFoundError } from "@/application/errors/NoBookFoundError";
import { RegisterABook } from "@/application/use-cases/RegisterABook";
import { NotAllowedToPermformActionError } from "@/domain/errors/NotAllowedToPermformActionError";
import { BookAlreadyExistsError } from "@/application/errors/BookAlreadyExistsError";
import { AppEnv } from "../definititions";

const bookRepository = new BookRepository(new BookMapper());
const bookSellerRepository = new BookSellerRepository(new BookSellerMapper());
const accountantRepository = new AccountantRespository(new AccountantMapper());

const Book = z
  .object({
    ISBN: z.string(),
    priceExcludingTax: z.number(),
    title: z.string(),
  })
  .openapi("Books");

const ParamsSchema = z.object({
  ISBN: z.string().openapi({
    param: {
      name: "ISBN",
      in: "path",
    },
    example: crypto.randomUUID(),
  }),
});

const getBookInformationsRoute = createRoute({
  method: "get",
  path: "/{ISBN}",
  request: {
    params: ParamsSchema,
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
      description: "Get Book informations",
    },
  },
});

const registerABookRoute = createRoute({
  method: "post",
  path: "/",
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

export const books = new OpenAPIHono<AppEnv>()
  .openapi(getBookInformationsRoute, async (c) => {
    try {
      const userId = c.get("userId");

      const { ISBN } = c.req.valid("param");

      const book = await new GetABookFromName(
        bookRepository,
        bookSellerRepository,
        accountantRepository,
      ).execute(new GetABookFromNameOrISBNVO(userId, undefined, ISBN));

      return c.json(
        {
          priceExcludingTax: book.price,
          title: book.name,
          ISBN: book.ISBN,
        },
        201,
      );
    } catch (error) {
      if (error instanceof NoBookFoundError) {
        throw new HTTPException(400, { message: error.message });
      }

      if (error instanceof MustHaveISBNOrNameError) {
        throw new HTTPException(400, { message: error.message });
      }

      throw new HTTPException(500, {
        message: "unkown error",
      });
    }
  })
  .openapi(registerABookRoute, async (c) => {
    try {
      const userId = c.get("userId");

      const { priceExcludingTax, ISBN, title } = c.req.valid("json");

      const book = await new RegisterABook(
        bookRepository,
        bookSellerRepository,
      ).execute({
        ISBN,
        priceExcludingTax,
        userId,
        title,
      });

      return c.json(
        {
          priceExcludingTax: book.price,
          title: book.name,
          ISBN: book.ISBN,
        },
        201,
      );
    } catch (error) {
      if (error instanceof NotAllowedToPermformActionError) {
        throw new HTTPException(401, { message: error.message });
      }

      if (error instanceof BookAlreadyExistsError) {
        throw new HTTPException(400, { message: error.message });
      }

      throw new HTTPException(500, {
        message: "unkown error",
      });
    }
  });
