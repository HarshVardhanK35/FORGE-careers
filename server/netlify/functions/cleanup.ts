import { schedule } from "@netlify/functions";
import { maintainNetlify } from "../../src/services/deployment/netlify";

export const handler = schedule("0 * * * *", async (_event, context) => {
  context.callbackWaitsForEmptyEventLoop = false;
  await maintainNetlify();
  return { statusCode: 200 };
});
