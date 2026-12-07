import type { HandlerContext, HandlerEvent, HandlerResponse } from "@netlify/functions";
import bcrypt from "bcryptjs";
import { handler } from "../netlify/functions/api";
import { initializeNetlify } from "../src/services/deployment/netlify";
import { User } from "../src/models/User";

jest.mock("../src/config/env", () => ({ NODE_ENV: "production", MONGODB_URI: "mongodb://example.invalid/test", SETUP_SECRET: "s".repeat(32), JWT_ACCESS_SECRET: "a".repeat(32), JWT_REFRESH_SECRET: "r".repeat(32), GROQ_API_KEY: "test" }));
jest.mock("../src/services/deployment/netlify", () => ({ initializeNetlify: jest.fn() }));

const context = { callbackWaitsForEmptyEventLoop: true } as HandlerContext;
async function request(path: string, method = "GET", body?: string, extraHeaders = {}) {
  const event = {
    path, httpMethod: method, headers: { host: "preview.netlify.app", "x-nf-client-connection-ip": "203.0.113.1", ...extraHeaders },
    body: body ?? null, isBase64Encoded: false, queryStringParameters: {}, multiValueQueryStringParameters: {},
    requestContext: { identity: { sourceIp: "127.0.0.1" } },
  } as unknown as HandlerEvent;
  return await handler(event, context, () => {}) as HandlerResponse;
}

afterEach(() => jest.restoreAllMocks());

it("routes original and function-prefixed API paths with security and no-cache headers", async () => {
  for (const path of ["/api/health", "/.netlify/functions/api/health"]) {
    const response = await request(path);
    expect(response.statusCode).toBe(200);
    expect(JSON.parse(response.body!)).toEqual({ status: "ok" });
    expect(response.headers?.["cache-control"]).toBe("no-store");
    expect(response.headers?.["x-content-type-options"]).toBe("nosniff");
  }
  expect(context.callbackWaitsForEmptyEventLoop).toBe(false);
});

it("keeps unknown API paths as JSON and protected endpoints authenticated", async () => {
  const unknown = await request("/api/not-found");
  expect(unknown.statusCode).toBe(404);
  expect(JSON.parse(unknown.body!)).toEqual({ message: "Not found" });
  expect((await request("/api/time/day")).statusCode).toBe(401);
  expect((await request("/api/auth/login", "POST", "{", { "content-type": "application/json" })).statusCode).toBe(400);
});

it("passes both secure authentication cookies through the Lambda adapter", async () => {
  const user = { id: "507f1f77bcf86cd799439011", passwordHash: "hash", save: jest.fn().mockResolvedValue(undefined) };
  jest.spyOn(User, "findOne").mockReturnValue({ select: async () => user } as never);
  jest.spyOn(bcrypt, "compare").mockImplementation(async () => true);
  const response = await request("/api/auth/login", "POST", JSON.stringify({ email: "test@example.invalid", password: "test" }), { "content-type": "application/json" });
  expect(response.statusCode).toBe(200);
  const cookies = response.multiValueHeaders?.["set-cookie"] as string[];
  expect(cookies).toHaveLength(2);
  expect(cookies.some((cookie) => cookie.startsWith("accessToken="))).toBe(true);
  expect(cookies.some((cookie) => cookie.startsWith("refreshToken="))).toBe(true);
  for (const cookie of cookies) expect(cookie).toMatch(/HttpOnly; Secure; SameSite=Lax/);
  expect(user.save).toHaveBeenCalledTimes(1);
});

it("returns a safe retryable response when initialization fails", async () => {
  jest.mocked(initializeNetlify).mockRejectedValueOnce(new Error("Private connection details"));
  const response = await request("/api/health");
  expect(response.statusCode).toBe(503);
  expect(response.body).not.toContain("Private");
  expect(response.headers?.["Cache-Control"]).toBe("no-store");
  expect((await request("/api/health")).statusCode).toBe(200);
});
