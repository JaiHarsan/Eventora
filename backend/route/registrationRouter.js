import express from "express";
import {
    addRegistration,
    getRegistrations,
    getRegistrationById,
    updateRegistration,
    deleteRegistration
} from "../controller/registrationController.js";

const router = express.Router();

router.post("/add", addRegistration);
router.get("/", getRegistrations);
router.get("/:id", getRegistrationById);
router.put("/:id", updateRegistration);
router.delete("/:id", deleteRegistration);

export default router;