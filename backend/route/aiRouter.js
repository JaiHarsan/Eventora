
import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";
import aiRateLimiter from "../middleware/aiRateLimiter.js";
import { summarizeTask } from "../controller/aiController.js";

const router = express.Router();

// Authenticated users can summarize tasks
router.post(
    "/summarize",
    authMiddleware,
    aiRateLimiter,
    summarizeTask
);

export default router;
