import { connectDb } from "../../config/db";
import { prepareTimeRetention } from "../time/maintenance";
import { startTaskRetention } from "../today/maintenance";

let initialized: Promise<void> | null = null;

export async function initializeNetlify() {
  await connectDb();
  if (!initialized) {
    initialized = Promise.all([prepareTimeRetention(), startTaskRetention()])
      .then(() => undefined)
      .catch((error: unknown) => { initialized = null; throw error; });
  }
  await initialized;
}

// Netlify's scheduler calls this instead of relying on a resident process timer.
export async function maintainNetlify() {
  await connectDb();
  await Promise.all([prepareTimeRetention(), startTaskRetention()]);
}
