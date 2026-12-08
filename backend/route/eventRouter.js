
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

const router = express.Router();


// GET - Fetch all events
router.get("/", getEvents);


// POST - Create a new event
router.post(
    "/",
    upload.single("file"),
    validateSchema,
    addEvents
);


// GET - Fetch one event by ID
router.get("/:id", getOneEvents);


// PUT - Update an existing event
router.put("/:id", updateEvents);


// DELETE - Delete an existing event
router.delete("/:id", deleteEvents);


// POST - Upload event image
router.post(
    "/upload",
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


export default router;
