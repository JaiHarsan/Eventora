
import express from "express";

import {
    getEvents,
    addEvents,
    updateEvents,
    deleteEvents,
    getOneEvents
} from "../controller/eventController.js";

import upload from "../middleware/upload.js";
import validateSchema from "../middleware/validateSchema.js";

import authMiddleware, {
    adminOnly
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Public routes
router.get("/", getEvents);
router.get("/:id", getOneEvents);

// Admin-only: Create event
router.post(
    "/",
    authMiddleware,
    adminOnly,
    upload.single("file"),
    validateSchema,
    addEvents
);

// Admin-only: Image upload testing
router.post(
    "/upload",
    authMiddleware,
    adminOnly,
    upload.single("file"),
    (req, res) => {
        if (!req.file) {
            return res.status(400).json({
                message: "No file uploaded"
            });
        }

        return res.status(200).json({
            message: "File uploaded successfully"
        });
    }
);

// Admin-only: Update event
router.put(
    "/:id",
    authMiddleware,
    adminOnly,
    updateEvents
);

// Admin-only: Delete event
router.delete(
    "/:id",
    authMiddleware,
    adminOnly,
    deleteEvents
);

export default router;
