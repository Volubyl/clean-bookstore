#!/usr/bin/env node

import { Command } from "commander";
import { MarkBookAvailableForSaleCliCommand } from "./commands/markBookAvailabeForSale.command";
import { MarkBookAvailableForSale } from "@/application/use-cases/MarkBookAvailableForSale";
import { BookRepository } from "@/infrastructure/repositories/BookRepository";
import { BookMapper } from "@/infrastructure/mappers/book.mapper";
import { RegisterABookCliCommand } from "./commands/registerABook.command";
import { RegisterABook } from "@/application/use-cases/RegisterABook";
import "dotenv/config";
import { UserSignUpCLICommand } from "./commands/userSignUp.command";
import { CreateAUser } from "@/application/use-cases/CreateAUser";
import { UserRepository } from "@/infrastructure/repositories/UserRepository";
import { UserMapper } from "@/infrastructure/mappers/user.mapper";
import { BCryptPasswordHasher } from "@/infrastructure/cryptography/BCryptPasswordHasher";
import { CreateBookSellerCLICommand } from "./commands/createBookSeller.command";
import { CreateBookSeller } from "@/application/use-cases/CreateBookSeller";
import { BookSellerMapper } from "@/infrastructure/mappers/bookseller.mapper";
import { BookSellerRepository } from "@/infrastructure/repositories/BookSellerRepository";
import { UserSignInCLICommand } from "./commands/userSignIn.command";
import { SignInUser } from "@/application/use-cases/SignInUser";
import { JWTTokenService } from "@/infrastructure/authentification/JWTTokenService";
import { GetBookInformationsCLICommand } from "./commands/getBookInformations.command";
import { GetABookFromNameOrISBN } from "@/application/use-cases/GetABookFromNameOrISBN";
import { AccountantMapper } from "@/infrastructure/mappers/accountant.mapper";
import { AccountantRespository } from "@/infrastructure/repositories/AccountantRepository";
import { LocalSessionService } from "@/infrastructure/session/LocalSessionManagerService";
import { UpdateBookStateCLICommand } from "./commands/updateBookState.command";
import { UpdateBookState } from "@/application/use-cases/UpdateBookState";

const program = new Command();

program
  .name("book-manager")
  .description("Manage your library with some comands")
  .version("0.0.0");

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
const makeABookAvailableForSaleCommand = new MarkBookAvailableForSale(
  bookrepository,
);

const userMapper = new UserMapper();
const userRepository = new UserRepository(userMapper);
const passwordHasher = new BCryptPasswordHasher();

const tokenService = new JWTTokenService();

const createAUserCommand = new CreateAUser(userRepository, passwordHasher);

const bookSellerMapper = new BookSellerMapper();
const bookSellerRepository = new BookSellerRepository(bookSellerMapper);

const accountantMapper = new AccountantMapper();

const accountantRepository = new AccountantRespository(accountantMapper);

const createBookSellerUseCase = new CreateBookSeller(
  bookSellerRepository,
  userRepository,
);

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

const updateBooStateUseCase = new UpdateBookState(
  bookSellerRepository,
  bookrepository,
);

const localSessionService = new LocalSessionService();

/****
 * 
_________                                           .___                      
\_   ___ \  ____   _____   _____ _____    ____    __| _/                      
/    \  \/ /  _ \ /     \ /     \\__  \  /    \  / __ |                       
\     \___(  <_> )  Y Y  \  Y Y  \/ __ \|   |  \/ /_/ |                       
 \______  /\____/|__|_|  /__|_|  (____  /___|  /\____ |                       
        \/             \/      \/     \/     \/      \/                       
__________              .__          __                 __  .__               
\______   \ ____   ____ |__| _______/  |_____________ _/  |_|__| ____   ____  
 |       _// __ \ / ___\|  |/  ___/\   __\_  __ \__  \\   __\  |/  _ \ /    \ 
 |    |   \  ___// /_/  >  |\___ \  |  |  |  | \// __ \|  | |  (  <_> )   |  \
 |____|_  /\___  >___  /|__/____  > |__|  |__|  (____  /__| |__|\____/|___|  /
        \/     \/_____/         \/                   \/                    \/ 
          
 -> Register the CLI commands below
 */

new MarkBookAvailableForSaleCliCommand(
  program,
  makeABookAvailableForSaleCommand,
).register();

new RegisterABookCliCommand(
  program,
  registerABookCommand,
  tokenService,
  localSessionService,
).register();

new UserSignUpCLICommand(program, createAUserCommand).register();

new CreateBookSellerCLICommand(program, createBookSellerUseCase).register();

new UserSignInCLICommand(
  program,
  signInUserUseCase,
  localSessionService,
).register();

new GetBookInformationsCLICommand(
  program,
  getBookInformationsUseCase,
).register();

new UpdateBookStateCLICommand(
  program,
  updateBooStateUseCase,
  localSessionService,
  tokenService,
).register();

program.parse(process.argv);
