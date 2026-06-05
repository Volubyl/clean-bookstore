import { z, createRoute, OpenAPIHono } from "@hono/zod-openapi";
import { AppEnv } from "../definititions";

import { SignInUser } from "@/application/use-cases/SignInUser";
import { BCryptPasswordHasher } from "@/infrastructure/cryptography/BCryptPasswordHasher";
import { JWTTokenService } from "@/infrastructure/authentification/JWTTokenService";
import { UserRepository } from "@/infrastructure/repositories/UserRepository";
import { UserMapper } from "@/infrastructure/mappers/user.mapper";

import { HTTPException } from "hono/http-exception";
import { UserDoesNotExistError } from "@/application/errors/UserDoesNotExistError";
import { PasswordDoesNotMatchError } from "@/application/errors/PasswordDoesNotMatchError";

const passwordHasher = new BCryptPasswordHasher();
const tokenService = new JWTTokenService();
const userRepository = new UserRepository(new UserMapper());

const User = z
  .object({
    email: z.email(),
    password: z.string(),
  })
  .openapi("User");

const siginUserRoute = createRoute({
  method: "post",
  path: "/sign-in",
  request: {
    body: {
      required: true,
      content: {
        "application/json": {
          schema: User,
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

export const users = new OpenAPIHono<AppEnv>().openapi(
  siginUserRoute,
  async (c) => {
    const { email, password } = c.req.valid("json");

    try {
      const signInUserUseCase = new SignInUser(
        userRepository,
        tokenService,
        passwordHasher,
      );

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
