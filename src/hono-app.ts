import { Hono } from "hono";

class CustomRequest extends Request {
  constructor(request: Request) {
    super(request);
  }
}

export const honoApp = new Hono()
  .get("/hello", (c) => c.text("Hello, Hono!"))
  .post("/hello", async (c) => {
    const name = (await c.req.json()).name;
    return c.text(`Hello, ${name}!`);
  })
  .get("/custom-request", (c) => {
    new CustomRequest(c.req.raw);

    return c.text("Custom Request Works!");
  });
