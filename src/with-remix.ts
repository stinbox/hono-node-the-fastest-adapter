import * as http from "node:http";
import { createRequestListener } from "@remix-run/node-fetch-server";
import { honoApp } from "./hono-app.ts";

const adapter = createRequestListener(honoApp.fetch);
const server = http.createServer(adapter);

server.listen(3000);
