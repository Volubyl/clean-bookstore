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
import { LocalSessionService } from "@/infrastructure/session/LocalSessionManagerService";
import { JWTTokenService } from "@/infrastructure/authentification/JWTTokenService";
import { GetBookInformationsCLICommand } from "./commands/getBookInformations.command";
import { GetABookFromName } from "@/application/use-cases/GetABookFromName";
import { AccountantMapper } from "@/infrastructure/mappers/accountant.mapper";
import { AccountantRespository } from "@/infrastructure/repositories/AccountantRepository";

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

const createAUserCommand = new CreateAUser(userRepository, passwordHasher);

const bookSellerMapper = new BookSellerMapper();
const bookSellerRepository = new BookSellerRepository(bookSellerMapper);

const accountantMapper = new AccountantMapper();

const accountantRepository = new AccountantRespository(accountantMapper);

const createBookSellerUseCase = new CreateBookSeller(
  bookSellerRepository,
  userRepository,
);

const tokenService = new JWTTokenService();
const sessionService = new LocalSessionService(tokenService);

const registerABookCommand = new RegisterABook(
  bookrepository,
  bookSellerRepository,
  sessionService,
);

const signInUserUseCase = new SignInUser(
  userRepository,
  sessionService,
  passwordHasher,
);

const getBookInformationsUseCase = new GetABookFromName(
  bookrepository,
  bookSellerRepository,
  accountantRepository,
  sessionService,
);

/****
 * 
 *    ________    ____   __________  __  _____  ______    _   ______     
  / ____/ /   /  _/  / ____/ __ \/  |/  /  |/  /   |  / | / / __ \    
 / /   / /    / /   / /   / / / / /|_/ / /|_/ / /| | /  |/ / / / /    
/ /___/ /____/ /   / /___/ /_/ / /  / / /  / / ___ |/ /|  / /_/ /     
\____/_____/___/___\____/\____/_/__/_/_/_ /_/_/ _|_/_/_|_/_____/_   __
   / __ \/ ____/ ____/  _/ ___/_  __/ __ \/   |/_  __/  _/ __ \/ | / /
  / /_/ / __/ / / __ / / \__ \ / / / /_/ / /| | / /  / // / / /  |/ / 
 / _, _/ /___/ /_/ // / ___/ // / / _, _/ ___ |/ / _/ // /_/ / /|  /  
/_/ |_/_____/\____/___//____//_/ /_/ |_/_/  |_/_/ /___/\____/_/ |_/   
          
 -> Register the CLI commands below
 */

new MarkBookAvailableForSaleCliCommand(
  program,
  makeABookAvailableForSaleCommand,
).register();

new RegisterABookCliCommand(program, registerABookCommand).register();

new UserSignUpCLICommand(program, createAUserCommand).register();

new CreateBookSellerCLICommand(program, createBookSellerUseCase).register();

new UserSignInCLICommand(program, signInUserUseCase).register();

new GetBookInformationsCLICommand(
  program,
  getBookInformationsUseCase,
).register();

program.parse(process.argv);
