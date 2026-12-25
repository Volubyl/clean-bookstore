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
import { IUpdateBookState } from "@/application/use-cases/boundaries/IUpdateBookState";
import { BookStateTransitionHelper } from "@/presentation/helpers/BookStateTransitionHelper";
import { CreateABookVO } from "@/application/use-cases/value-objects/inputs/CreateABookVO";
import { UpdateBookStateVO } from "@/application/use-cases/value-objects/inputs/UpdateBookStateVO";
import { BookTransitionNotAllowedError } from "@/application/errors/BookTransitionNotAllowedError";

export class BooksRouteFactory {
  constructor(
    private readonly getBookFromName: IGetABookFromNameOrISBN,
    private readonly registerABook: IRegisterABookBoundary,
    private readonly updateBookState: IUpdateBookState,
  ) {}

  private paramsSchema = z.object({
    ISBN: z.string().openapi({
      param: {
        name: "ISBN",
        in: "path",
      },
      example: "9782070368228",
    }),
  });

  private bookSchema = z
    .object({
      ISBN: z.string(),
      priceExcludingTax: z.number(),
      title: z.string(),
    })
    .openapi("Books");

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
        200: {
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

  createUpdateBookStatus() {
    return createRoute({
      method: "patch",
      path: "/{ISBN}",
      request: {
        params: this.paramsSchema,
        body: {
          required: true,
          content: {
            "application/json": {
              schema: z.object({
                transition: z.string().openapi({
                  example: "make-available",
                }),
              }),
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
        200: {
          content: {
            "application/json": {
              schema: this.bookSchema,
            },
          },
          description: "Update Book status",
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
            200,
          );
        } catch (error) {
          if (error instanceof NoBookFoundError) {
            throw new HTTPException(400, { message: error.message });
          }

          if (error instanceof MustHaveISBNOrNameError) {
            throw new HTTPException(400, { message: error.message });
          }

          throw new HTTPException(500, {
            message: "unknown error",
          });
        }
      })
      .openapi(this.createRegisterABookRoute(), async (c) => {
        try {
          const userId = c.get("userId");

          const { priceExcludingTax, ISBN, title } = c.req.valid("json");

          const book = await this.registerABook.execute(
            new CreateABookVO(title, userId, ISBN, priceExcludingTax),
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
          if (error instanceof NotAllowedToPermformActionError) {
            throw new HTTPException(401, { message: error.message });
          }

          if (error instanceof BookAlreadyExistsError) {
            throw new HTTPException(400, { message: error.message });
          }

          throw new HTTPException(500, {
            message: "unknown error",
          });
        }
      })
      .openapi(this.createUpdateBookStatus(), async (c) => {
        try {
          const userId = c.get("userId");

          const { ISBN } = c.req.valid("param");

          const { transition } = c.req.valid("json");

          const book = await this.updateBookState.execute(
            new UpdateBookStateVO(
              userId,
              ISBN,
              new BookStateTransitionHelper().parseTransition(transition),
            ),
          );

          return c.json(
            {
              priceExcludingTax: book.price,
              title: book.name,
              ISBN: book.ISBN,
            },
            200,
          );
        } catch (error) {
          if (error instanceof NotAllowedToPermformActionError) {
            throw new HTTPException(401, { message: error.message });
          }

          if (error instanceof NoBookFoundError) {
            throw new HTTPException(400, { message: error.message });
          }

          if (error instanceof BookTransitionNotAllowedError) {
            throw new HTTPException(400, { message: error.message });
          }

          throw new HTTPException(500, {
            message: "unknown error",
          });
        }
      });
  }
}
