import "dotenv/config";
import { OpenAPIHono } from "@hono/zod-openapi";
import { WebServer } from "./WebServer";
import { BookRepository } from "@/infrastructure/repositories/BookRepository";
import { BookMapper } from "@/infrastructure/mappers/book.mapper";
import { RegisterABook } from "@/application/use-cases/RegisterABook";
import { UserRepository } from "@/infrastructure/repositories/UserRepository";
import { UserMapper } from "@/infrastructure/mappers/user.mapper";
import { BCryptPasswordHasher } from "@/infrastructure/cryptography/BCryptPasswordHasher";
import { BookSellerMapper } from "@/infrastructure/mappers/bookseller.mapper";
import { BookSellerRepository } from "@/infrastructure/repositories/BookSellerRepository";
import { SignInUser } from "@/application/use-cases/SignInUser";
import { JWTTokenService } from "@/infrastructure/authentification/JWTTokenService";
import { GetABookFromNameOrISBN } from "@/application/use-cases/GetABookFromNameOrISBN";
import { UpdateBookState } from "@/application/use-cases/UpdateBookState";
import { AccountantMapper } from "@/infrastructure/mappers/accountant.mapper";
import { AccountantRespository } from "@/infrastructure/repositories/AccountantRepository";
import { AppEnv } from "./definititions";
import { BooksRouteFactory } from "./API-routes-factories/BooksAPIRouteFactory";
import { UserRouteFactory } from "./API-routes-factories/UsersAPIRouteFactory";

/****
 * 
 * 
 * ______                          _                 _           
|  _  \                        | |               (_)          
| | | |___ _ __   ___ _ __   __| | ___ _ __   ___ _  ___  ___ 
| | | / _ \ '_ \ / _ \ '_ \ / _` |/ _ \ '_ \ / __| |/ _ \/ __|
| |/ /  __/ |_) |  __/ | | | (_| |  __/ | | | (__| |  __/\__ \
|___/ \___| .__/ \___|_| |_|\__,_|\___|_| |_|\___|_|\___||___/
          | |                                                 
          |_|                                                 
  _       _           _   _                                   
 (_)     (_)         | | (_)                                  
  _ _ __  _  ___  ___| |_ _  ___  _ __                        
 | | '_ \| |/ _ \/ __| __| |/ _ \| '_ \                       
 | | | | | |  __/ (__| |_| | (_) | | | |                      
 |_|_| |_| |\___|\___|\__|_|\___/|_| |_|                      
        _/ |                                                  
       |__/                                                   
 * 
 * -> Create here everything that the use cases require
 */

const bookMapper = new BookMapper();
const bookrepository = new BookRepository(bookMapper);

const userMapper = new UserMapper();
const userRepository = new UserRepository(userMapper);
const passwordHasher = new BCryptPasswordHasher();

const tokenService = new JWTTokenService();

const bookSellerMapper = new BookSellerMapper();
const bookSellerRepository = new BookSellerRepository(bookSellerMapper);

const accountantMapper = new AccountantMapper();

const accountantRepository = new AccountantRespository(accountantMapper);

const registerABookCommand = new RegisterABook(
  bookrepository,
  bookSellerRepository,
);

const signInUserUseCase = new SignInUser(
  userRepository,
  tokenService,
  passwordHasher,
);

const getBookInformationsUseCase = new GetABookFromNameOrISBN(
  bookrepository,
  bookSellerRepository,
  accountantRepository,
);

const updateBookStateUseCase = new UpdateBookState(
  bookSellerRepository,
  bookrepository,
);

const app = new OpenAPIHono<AppEnv>()
  .route(
    "/books",
    new BooksRouteFactory(
      getBookInformationsUseCase,
      registerABookCommand,
      updateBookStateUseCase,
    ).create(),
  )
  .route("/users", new UserRouteFactory(signInUserUseCase).create());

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
