import { createRoute, OpenAPIHono, z } from "@hono/zod-openapi";
import { HTTPException } from "hono/http-exception";
import { AppEnv } from "../definititions";

import { ISignInUserBoundary } from "@/application/use-cases/boundaries/ISignInUserBoundary";
import { UserDoesNotExistError } from "@/application/errors/UserDoesNotExistError";
import { PasswordDoesNotMatchError } from "@/application/errors/PasswordDoesNotMatchError";

export class UserRouteFactory {
  constructor(private readonly signinUser: ISignInUserBoundary) {}

  private userSchema = z
    .object({
      email: z.email(),
      password: z.string(),
    })
    .openapi("User");

  private createSiginUserRoute() {
    return createRoute({
      method: "post",
      path: "/sign-in",
      request: {
        body: {
          required: true,
          content: {
            "application/json": {
              schema: this.userSchema,
            },
          },
        },
      },
      responses: {
        201: {
          content: {
            "application/json": {
              schema: z.object({
                token: z.string(),
              }),
            },
          },
          description: "Retrieve the user",
        },
      },
    });
  }

  create() {
    return new OpenAPIHono<AppEnv>().openapi(
      this.createSiginUserRoute(),
      async (c) => {
        const { email, password } = c.req.valid("json");

        try {
          const signInUserUseCase = this.signinUser;

          const token = await signInUserUseCase.execute({ email, password });

          return c.json({ token }, 201);
        } catch (error) {
          if (error instanceof UserDoesNotExistError) {
            throw new HTTPException(404, { message: error.message });
          }

          if (error instanceof PasswordDoesNotMatchError) {
            throw new HTTPException(401, { message: error.message });
          }

          throw new HTTPException(500, {
            message: "unkown error",
          });
        }
      },
    );
  }
}
