import { OpenAPIHono } from "@hono/zod-openapi";

import { WebServer } from "./WebServer";

import { books } from "./routes/books";
import { users } from "./routes/users";
import { AppEnv } from "./definititions";

const app = new OpenAPIHono<AppEnv>()
  .route("/books", books)
  .route("/users", users);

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
