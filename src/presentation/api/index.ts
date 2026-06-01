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
import { route as RegisterAbookRoute } from "./routes/registerABook.route";
import { RegisterABook } from "@/application/use-cases/RegisterABook";
import { BookRepository } from "@/infrastructure/repositories/BookRepository";
import { BookMapper } from "@/infrastructure/mappers/book.mapper";
import { BookSellerRepository } from "@/infrastructure/repositories/BookSellerRepository";
import { BookSellerMapper } from "@/infrastructure/mappers/bookseller.mapper";
import { NotAllowedToPermformActionError } from "@/domain/errors/NotAllowedToPermformActionError";
import { BookAlreadyExistsError } from "@/application/errors/BookAlreadyExistsError";

const passwordHasher = new BCryptPasswordHasher();
const tokenService = new JWTTokenService();

const userRepository = new UserRepository(new UserMapper());

const bookRepository = new BookRepository(new BookMapper());

const bookSellerRepository = new BookSellerRepository(new BookSellerMapper());

const app = new OpenAPIHono<{ Variables: { userId: string } }>();
app.openapi(UserSigninRoute, async (c) => {
  const { email, password } = c.req.valid("json");

  try {
    const signInUserUseCase = new SignInUser(
      userRepository,
      tokenService,
      passwordHasher,
    );

    const token = await signInUserUseCase.execute({ email, password });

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

app.openapi(RegisterAbookRoute, async (c) => {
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

    return c.json({
      priceExcludingTax: book.price,
      title: book.name,
      ISBN: book.ISBN,
    });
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
