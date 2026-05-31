import { OpenAPIHono } from "@hono/zod-openapi";
import { route as UserSigninRoute } from "./routes/userSignIn.route";
import { SignInUser } from "@/application/use-cases/SignInUser";
import { BCryptPasswordHasher } from "@/infrastructure/cryptography/BCryptPasswordHasher";
import { JWTTokenService } from "@/infrastructure/authentification/JWTTokenService";
import { LocalSessionService } from "@/infrastructure/session/LocalSessionManagerService";
import { UserRepository } from "@/infrastructure/repositories/UserRepository";
import { UserMapper } from "@/infrastructure/mappers/user.mapper";
import { WebServer } from "./WebServer";
import { HTTPException } from "hono/http-exception";
import { UserDoesNotExistError } from "@/application/errors/UserDoesNotExistError";
import { PasswordDoesNotMatchError } from "@/application/errors/PasswordDoesNotMatchError";

const passwordHasher = new BCryptPasswordHasher();
const sessionService = new LocalSessionService(new JWTTokenService());
const userRepository = new UserRepository(new UserMapper());

const app = new OpenAPIHono();
app.openapi(UserSigninRoute, async (c) => {
  const { email, password } = c.req.valid("json");

  try {
    const signInUserUseCase = new SignInUser(
      userRepository,
      sessionService,
      passwordHasher,
    );

    await signInUserUseCase.execute({ email, password });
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

  return c.json({
    token: "",
  });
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
