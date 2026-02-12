import { serve } from "srvx/node";
import { honoApp } from "./hono-app.ts";

serve({
  fetch: honoApp.fetch,
  port: 3000,
  silent: true,
});
