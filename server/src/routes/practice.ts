import { Router } from "express";
import { z } from "zod";

import { getPartHint, getPracticeItem, getPracticeItems } from "../data/practice";
import type { PracticeItem } from "../data/practice";
import { protect, AuthRequest } from "../middleware/protect";
import { callAi } from "../services/ai/callAi";
import { isAiFailure, statusForAiFailure } from "../services/ai/errors";
import { buildPracticePrompt, coveredNumbers, practiceMarkSchema } from "../services/practice/mark";
import { addAttempt, ANSWER_MAX, ANSWER_MIN, isPass, modelAnswerUnlocked, PRACTICE_PASS_PERCENT, scorePercent } from "../services/practice/rules";
import type { PracticeProgress } from "../services/practice/rules";
import { loadProgress, saveProgress } from "../services/roadmap/progressStore";

const router = Router();

router.use(protect);

// what the Task and Plan tabs and the progress need; the model answer only when it is unlocked
function itemView(item: PracticeItem, progress: PracticeProgress | undefined) {
  const unlocked = modelAnswerUnlocked(progress);
  return {
    id: item.id,
    partId: item.partId,
    title: item.title,
    level: item.level,
    timeMinutes: item.timeMinutes ?? null,
    requirements: item.requirements,
    mustHave: item.mustHave,
    niceToHave: item.niceToHave,
    plan: item.plan,
    keyPointCount: item.keyPoints.length,
    progress: {
      attempts: progress?.attempts ?? 0,
      bestScore: progress?.bestScore ?? 0,
      passed: progress?.passed ?? false,
      lastAnswer: progress?.lastAnswer ?? "",
      modelAnswerUnlocked: unlocked,
    },
    model: unlocked ? item.model : null,
  };
}

// the list of one part: each item with its level, time box and how he did
router.get("/parts/:partId", async (req: AuthRequest, res) => {
  const items = getPracticeItems(String(req.params.partId));
  if (items.length === 0) {
    res.status(404).json({ message: "There are no practice items for this part yet" });
    return;
  }
  const progress = await loadProgress(req.userId);
  res.json({
    passPercent: PRACTICE_PASS_PERCENT,
    hint: getPartHint(String(req.params.partId)),
    items: items.map((item) => {
      const mine = progress.practice.find((entry) => entry.itemId === item.id);
      return {
        id: item.id,
        title: item.title,
        group: item.group ?? null,
        level: item.level,
        timeMinutes: item.timeMinutes ?? null,
        attempts: mine?.attempts ?? 0,
        bestScore: mine?.bestScore ?? 0,
        passed: mine?.passed ?? false,
      };
    }),
  });
});

router.get("/items/:itemId", async (req: AuthRequest, res) => {
  const item = getPracticeItem(String(req.params.itemId));
  if (!item) {
    res.status(404).json({ message: "Practice item not found" });
    return;
  }
  const progress = await loadProgress(req.userId);
  res.json(itemView(item, progress.practice.find((entry) => entry.itemId === item.id)));
});

const markSchema = z.object({ answer: z.string().trim().min(ANSWER_MIN).max(ANSWER_MAX) });

// mark one explanation: one AI call; if it fails, nothing is counted and he can try again
router.post("/items/:itemId/mark", async (req: AuthRequest, res) => {
  const item = getPracticeItem(String(req.params.itemId));
  if (!item) {
    res.status(404).json({ message: "Practice item not found" });
    return;
  }
  const parsed = markSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ message: `Write at least ${ANSWER_MIN} characters (up to ${ANSWER_MAX}) explaining how you built it` });
    return;
  }

  try {
    const prompt = buildPracticePrompt(item, parsed.data.answer);
    const marked = await callAi({
      userId: String(req.userId),
      task: "answerFeedback",
      system: prompt.system,
      user: prompt.user,
      schema: practiceMarkSchema,
      maxTokens: 300,
    });

    const covered = coveredNumbers(marked.data, item.keyPoints.length);
    const percent = scorePercent(covered.length, item.keyPoints.length);

    const progress = await loadProgress(req.userId);
    progress.practice = addAttempt(progress.practice, item.id, percent, parsed.data.answer);
    await saveProgress(req.userId, progress);

    const mine = progress.practice.find((entry) => entry.itemId === item.id);
    res.json({
      percent,
      passed: isPass(percent),
      coveredPoints: covered.map((number) => item.keyPoints[number - 1]),
      missedPoints: item.keyPoints.filter((_, index) => !covered.includes(index + 1)),
      attempts: mine?.attempts ?? 1,
      bestScore: mine?.bestScore ?? percent,
      itemPassed: mine?.passed ?? false,
      modelAnswerUnlocked: modelAnswerUnlocked(mine),
    });
  } catch (error) {
    if (isAiFailure(error)) {
      res.status(statusForAiFailure(error)).json({ kind: error.kind, message: error.message });
      return;
    }
    throw error;
  }
});

export default router;

/**
 * GET /parts/:partId lists the items of a part (Machine coding, System design) with how he did, and the hint of the part if it has one
 *  (the answer framework on the Common designs page).
 * GET /items/:itemId gives the Task and Plan tabs and his progress; the model answer is sent only when it is unlocked
 *  (he passed, or tried twice), so the server decides what is locked, never the client.
 * POST /items/:itemId/mark marks his typed explanation with one AI call (which key points it covers), stores the try and
 *  answers with the score, what he covered and what he missed.
 */
