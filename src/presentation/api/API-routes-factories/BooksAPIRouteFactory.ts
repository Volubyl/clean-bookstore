import { MustHaveISBNOrNameError } from "@/application/errors/MustHaveISBNOrNameError";
import { NoBookFoundError } from "@/application/errors/NoBookFoundError";
import { createRoute, OpenAPIHono, z } from "@hono/zod-openapi";
import { HTTPException } from "hono/http-exception";
import { AppEnv } from "../definititions";
import { IGetABookFromNameOrISBN } from "@/application/use-cases/boundaries/IGetABookFromNameOrISBNBoundary";
import { GetABookFromNameOrISBNVO } from "@/application/use-cases/value-objects/inputs/GetABookFromNameOrISBNVO";
import { IRegisterABookBoundary } from "@/application/use-cases/boundaries/IRegisterABookBoundary";
import { NotAllowedToPermformActionError } from "@/domain/errors/NotAllowedToPermformActionError";
import { BookAlreadyExistsError } from "@/application/errors/BookAlreadyExistsError";
import { bearerAuth } from "hono/bearer-auth";
import { TokenVerifier } from "../authentification/TokenVerifier";

export class BooksRouteFactory {
  constructor(
    private readonly getBookFromName: IGetABookFromNameOrISBN,
    private readonly registerABook: IRegisterABookBoundary,
  ) {}

  private bookSchema = z
    .object({
      ISBN: z.string(),
      priceExcludingTax: z.number(),
      title: z.string(),
    })
    .openapi("Books");

  private paramsSchema = z.object({
    ISBN: z.string().openapi({
      param: {
        name: "ISBN",
        in: "path",
      },
      example: crypto.randomUUID(),
    }),
  });

  createGetBookInformationsRoute() {
    return createRoute({
      method: "get",
      path: "/{ISBN}",
      request: {
        params: this.paramsSchema,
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
              schema: this.bookSchema,
            },
          },
          description: "Get Book informations",
        },
      },
    });
  }

  createRegisterABookRoute() {
    return createRoute({
      method: "post",
      path: "/",
      request: {
        body: {
          required: true,
          content: {
            "application/json": {
              schema: this.bookSchema,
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
              schema: this.bookSchema,
            },
          },
          description: "Register a Book",
        },
      },
    });
  }

  create() {
    return new OpenAPIHono<AppEnv>()
      .openapi(this.createGetBookInformationsRoute(), async (c) => {
        try {
          const userId = c.get("userId");

          const { ISBN } = c.req.valid("param");

          const book = await this.getBookFromName.execute(
            new GetABookFromNameOrISBNVO(userId, undefined, ISBN),
          );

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
      .openapi(this.createRegisterABookRoute(), async (c) => {
        try {
          const userId = c.get("userId");

          const { priceExcludingTax, ISBN, title } = c.req.valid("json");

          const book = await this.registerABook.execute({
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
  }
}
