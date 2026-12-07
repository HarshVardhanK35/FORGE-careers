import type { Handler, HandlerEvent, HandlerResponse } from "@netlify/functions";
import type { IncomingMessage } from "node:http";
import serverless from "serverless-http";
import { isIP } from "node:net";
import { createApp } from "../../src/app";
import { initializeNetlify } from "../../src/services/deployment/netlify";

const handle = serverless(createApp({ serveClient: false, trustProxy: false }), {
  request(request: IncomingMessage, event: HandlerEvent) {
    // Use Netlify's connecting address, not a caller-supplied X-Forwarded-For chain.
    const ip = event.headers?.["x-nf-client-connection-ip"];
    Object.defineProperty(request.socket, "remoteAddress", { value: typeof ip === "string" && isIP(ip) ? ip : "127.0.0.1", configurable: true });
  },
});

export const handler: Handler = async (event, context) => {
  context.callbackWaitsForEmptyEventLoop = false;
  try {
    await initializeNetlify();
    const path = event.path.replace(/^\/\.netlify\/functions\/api(?=\/|$)/, "/api");
    return await handle({ ...event, path }, context) as HandlerResponse;
  } catch {
    console.error("API initialization or invocation failed.");
    return { statusCode: 503, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }, body: JSON.stringify({ message: "Service temporarily unavailable. Please try again." }) };
  }
};
