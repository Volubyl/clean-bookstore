import { z, createRoute } from "@hono/zod-openapi";

const User = z
  .object({
    email: z.email(),
    password: z.string(),
  })
  .openapi("User");

export const route = createRoute({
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
