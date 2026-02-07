import * as http from "node:http";
import { createRequestListener } from "@remix-run/node-fetch-server";
import { honoApp } from "./hono-app.ts";

const server = http.createServer(createRequestListener(honoApp.fetch));

server.listen(3000);
