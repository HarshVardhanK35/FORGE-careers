import { Router } from "express";
import { isValidObjectId } from "mongoose";
import { protect, AuthRequest } from "../middleware/protect";
import { Application } from "../models/Application";
import { DailyTask } from "../models/DailyTask";
import { Settings } from "../models/Settings";
import { createTaskSchema, daySchema, indiaDay, indiaDayRange, updateTaskSchema } from "../services/today/rules";

const router = Router();
router.use(protect);

router.get("/", async (req: AuthRequest, res) => {
  const parsed = daySchema.safeParse(req.query.date ?? indiaDay());
  if (!parsed.success) {
    res.status(400).json({ message: "Invalid date" });
    return;
  }
  const date = parsed.data;
  const [tasks, count, settings] = await Promise.all([
    DailyTask.find({ userId: req.userId, date }).select("-userId -__v").sort({ createdAt: 1, _id: 1 }).lean(),
    Application.countDocuments({ userId: req.userId, appliedAt: indiaDayRange(date) }),
    Settings.findOne({ userId: req.userId }).select("dailyApplicationGoal").lean(),
  ]);
  const goal = settings?.dailyApplicationGoal ?? 10;
  res.json({ date, today: indiaDay(), tasks, applications: { count, goal, done: count >= goal } });
});

router.post("/", async (req: AuthRequest, res) => {
  const parsed = createTaskSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ message: "Check the task title, date and estimate." });
    return;
  }
  const task = await DailyTask.create({ ...parsed.data, userId: req.userId, done: false });
  res.status(201).json({ _id: task._id });
});

router.patch("/:id", async (req: AuthRequest, res) => {
  const id = String(req.params.id);
  const parsed = updateTaskSchema.safeParse(req.body);
  if (!isValidObjectId(id) || !parsed.success) {
    res.status(400).json({ message: "Invalid task update" });
    return;
  }
  // A move is for unfinished work only, and never silently marks it completed.
  if (parsed.data.date && parsed.data.done === true) {
    res.status(400).json({ message: "Only unfinished tasks can be moved." });
    return;
  }
  const task = await DailyTask.findOneAndUpdate(
    { _id: id, userId: req.userId, ...(parsed.data.date ? { done: false } : {}) },
    { $set: parsed.data },
    { returnDocument: "after", runValidators: true },
  );
  if (!task) {
    res.status(404).json({ message: "Task not found or cannot be moved." });
    return;
  }
  res.json({ _id: task._id });
});

router.delete("/:id", async (req: AuthRequest, res) => {
  const id = String(req.params.id);
  if (!isValidObjectId(id)) {
    res.status(400).json({ message: "Invalid task id" });
    return;
  }
  const task = await DailyTask.findOneAndDelete({ _id: id, userId: req.userId });
  if (!task) {
    res.status(404).json({ message: "Task not found" });
    return;
  }
  res.json({ message: "Deleted" });
});

export default router;
