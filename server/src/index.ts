import app from "./app";
import { PORT } from "./config/env";
import { connectDb } from "./config/db";
import { startTimeRetention } from "./services/time/maintenance";
import { startTaskRetention } from "./services/today/maintenance";

async function start() {
  try {
    await connectDb();
    await startTimeRetention();
    await startTaskRetention();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start the server:", error);
    process.exit(1);
  }
}

start();
