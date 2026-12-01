import { Router } from "express";
import { z } from "zod";

import { DSA_PATTERNS, DSA_PROBLEM_IDS } from "../data/dsa/problems";
import { protect, AuthRequest } from "../middleware/protect";
import { setSolved } from "../services/dsa/rules";
import { loadProgress, saveProgress } from "../services/roadmap/progressStore";

const router = Router();

router.use(protect);

// the patterns with their problems, and the ids he has solved
router.get("/", async (req: AuthRequest, res) => {
  const progress = await loadProgress(req.userId);
  res.json({ patterns: DSA_PATTERNS, solved: progress.dsaSolved.filter((id) => DSA_PROBLEM_IDS.includes(id)) });
});

const solvedSchema = z.object({ solved: z.boolean() });

// tick or untick one problem
router.patch("/problems/:problemId", async (req: AuthRequest, res) => {
  const problemId = String(req.params.problemId);
  if (!DSA_PROBLEM_IDS.includes(problemId)) {
    res.status(404).json({ message: "Problem not found" });
    return;
  }
  const parsed = solvedSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ message: "Invalid input" });
    return;
  }

  const progress = await loadProgress(req.userId);
  progress.dsaSolved = setSolved(progress.dsaSolved, problemId, parsed.data.solved);
  await saveProgress(req.userId, progress);
  res.json({ solved: progress.dsaSolved });
});

export default router;

/**
 * GET / sends the 10 patterns with their 30 problems and the ids he has solved.
 * PATCH /problems/:problemId ticks or unticks one problem ({ solved: true or false }) and answers with the solved ids.
 * The problems are a fixed list in data/dsa/problems.ts; only his ticks are stored (in RoadmapProgress).
 */
