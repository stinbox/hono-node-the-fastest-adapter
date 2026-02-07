import * as http from "node:http";
import { createServerAdapter } from "@whatwg-node/server";
import { honoApp } from "./hono-app.ts";

const adapter = createServerAdapter(honoApp.fetch);
const server = http.createServer(adapter);

server.listen(3000);
