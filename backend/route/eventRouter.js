import express from "express";

import {
    getEvents,
    addEvents,
    updateEvents,
    deleteEvents,
    getOneEvents
} from "../controller/eventController.js";

const router = express.Router();

router.get("/", getEvents);
router.post("/", addEvents);
router.get("/:id", getOneEvents);
router.put("/:id", updateEvents);
router.delete("/:id", deleteEvents);

export default router;