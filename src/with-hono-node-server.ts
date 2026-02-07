import { serve } from "@hono/node-server";
import { honoApp } from "./hono-app.ts";

serve({
  fetch: honoApp.fetch,
  port: 3000,
});
