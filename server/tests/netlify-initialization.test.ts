import { connectDb } from "../src/config/db";
import { prepareTimeRetention } from "../src/services/time/maintenance";
import { startTaskRetention } from "../src/services/today/maintenance";
import { initializeNetlify, maintainNetlify } from "../src/services/deployment/netlify";

jest.mock("../src/config/db", () => ({ connectDb: jest.fn() }));
jest.mock("../src/services/time/maintenance", () => ({ prepareTimeRetention: jest.fn() }));
jest.mock("../src/services/today/maintenance", () => ({ startTaskRetention: jest.fn() }));

it("retries failed startup, initializes once per warm worker and runs each scheduled cleanup", async () => {
  jest.mocked(prepareTimeRetention).mockRejectedValueOnce(new Error("Retry migration"));
  await expect(initializeNetlify()).rejects.toThrow("Retry migration");
  await Promise.all([initializeNetlify(), initializeNetlify()]);
  await initializeNetlify();
  expect(prepareTimeRetention).toHaveBeenCalledTimes(2);
  expect(startTaskRetention).toHaveBeenCalledTimes(2);
  await maintainNetlify(); await maintainNetlify();
  expect(prepareTimeRetention).toHaveBeenCalledTimes(4);
  expect(startTaskRetention).toHaveBeenCalledTimes(4);
  expect(connectDb).toHaveBeenCalledTimes(6);
});
