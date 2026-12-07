import mongoose from "mongoose";
import { connectDb } from "../src/config/db";

jest.mock("../src/config/env", () => ({ MONGODB_URI: "mongodb://example.invalid/test" }));
jest.mock("mongoose", () => ({ __esModule: true, default: { connection: { readyState: 0 }, connect: jest.fn() } }));

beforeEach(() => { jest.clearAllMocks(); mongoose.connection.readyState = 0; });

it("shares concurrent connection attempts and reuses an open connection", async () => {
  let finish!: () => void;
  jest.mocked(mongoose.connect).mockImplementation(() => new Promise((resolve) => {
    finish = () => { mongoose.connection.readyState = 1; resolve(mongoose); };
  }));
  const first = connectDb(), second = connectDb();
  expect(mongoose.connect).toHaveBeenCalledTimes(1);
  finish(); await Promise.all([first, second]);
  await connectDb();
  expect(mongoose.connect).toHaveBeenCalledTimes(1);
  expect(mongoose.connect).toHaveBeenCalledWith(expect.any(String), expect.objectContaining({ maxPoolSize: 5, serverSelectionTimeoutMS: 5000 }));
});

it("allows a later invocation to retry after a failed connection", async () => {
  jest.mocked(mongoose.connect).mockRejectedValueOnce(new Error("Unavailable")).mockResolvedValueOnce(mongoose);
  await expect(connectDb()).rejects.toThrow("Unavailable");
  await expect(connectDb()).resolves.toBeUndefined();
  expect(mongoose.connect).toHaveBeenCalledTimes(2);
});
