
import express from "express";
import { getActivities } from "../controller/activityController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", authMiddleware, getActivities);

export default router;
