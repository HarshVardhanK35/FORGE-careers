import mongoose from "mongoose";
import { MONGODB_URI } from "./env";

let connecting: Promise<void> | null = null;

// Warm function invocations share one connection and concurrent calls share its startup.
export async function connectDb(): Promise<void> {
  if (mongoose.connection.readyState === 1) return;
  if (!connecting) {
    connecting = mongoose.connect(MONGODB_URI, { maxPoolSize: 5, serverSelectionTimeoutMS: 5000 })
      .then(() => { console.log("MongoDB connected"); })
      .finally(() => { connecting = null; });
  }
  await connecting;
}
