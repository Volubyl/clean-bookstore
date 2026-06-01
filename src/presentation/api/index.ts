import { OpenAPIHono } from "@hono/zod-openapi";
import { route as UserSigninRoute } from "./routes/userSignIn.route";
import { SignInUser } from "@/application/use-cases/SignInUser";
import { BCryptPasswordHasher } from "@/infrastructure/cryptography/BCryptPasswordHasher";
import { JWTTokenService } from "@/infrastructure/authentification/JWTTokenService";
import { UserRepository } from "@/infrastructure/repositories/UserRepository";
import { UserMapper } from "@/infrastructure/mappers/user.mapper";
import { WebServer } from "./WebServer";
import { HTTPException } from "hono/http-exception";
import { UserDoesNotExistError } from "@/application/errors/UserDoesNotExistError";
import { PasswordDoesNotMatchError } from "@/application/errors/PasswordDoesNotMatchError";
import { setCookie } from "hono/cookie";

const passwordHasher = new BCryptPasswordHasher();
const tokenService = new JWTTokenService();
const userRepository = new UserRepository(new UserMapper());

const app = new OpenAPIHono();
app.openapi(UserSigninRoute, async (c) => {
  const { email, password } = c.req.valid("json");

  try {
    const signInUserUseCase = new SignInUser(
      userRepository,
      tokenService,
      passwordHasher,
    );

    const token = await signInUserUseCase.execute({ email, password });

    setCookie(c, "session", token);

    return c.json({
      token,
    });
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
});

// The OpenAPI documentation will be available at /doc
app.doc("/doc", {
  openapi: "3.0.0",
  info: {
    version: "1.0.0",
    title: "Book Store manager API",
  },
});

const server = new WebServer(app, {
  port: 3000,
});
server.start();
