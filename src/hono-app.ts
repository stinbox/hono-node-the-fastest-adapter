import { Hono } from "hono";

class CustomRequest extends Request {
  constructor(request: Request) {
    super(request);
  }
}

export const honoApp = new Hono()
  .get("/hello", (c) => c.text("Hello, Hono!"))
  .get("/custom-request", (c) => {
    new CustomRequest(c.req.raw);

    return c.text("Custom Request Works!");
  });
