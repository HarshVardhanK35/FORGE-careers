import { Router } from "express";

import { getCastwisePart } from "../data/castwise";
import { protect } from "../middleware/protect";

const router = Router();

router.use(protect);

// the notes of one CastWise part (sections made of simple blocks); the typed questions of the part are practice items
router.get("/:partId", (req, res) => {
  const part = getCastwisePart(String(req.params.partId));
  if (!part) {
    res.status(404).json({ message: "There are no notes for this part yet" });
    return;
  }
  res.json(part);
});

export default router;
