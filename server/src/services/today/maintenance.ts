import { DailyTask } from "../../models/DailyTask";

export async function startTaskRetention() {
  await DailyTask.createIndexes();
  await DailyTask.updateMany({ expiresAt: { $exists: false } }, [{ $set: {
    expiresAt: { $dateAdd: {
      startDate: { $dateFromString: { dateString: "$date", format: "%Y-%m-%d", timezone: "Asia/Kolkata" } },
      unit: "day", amount: 3, timezone: "Asia/Kolkata",
    } },
  } }], { updatePipeline: true });
}
