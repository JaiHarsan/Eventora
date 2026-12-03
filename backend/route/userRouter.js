import express from "express";

import {
    registerUser,
    loginUser,
    getProfile
} from "../controller/userController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Register user
router.post("/register", registerUser);

// Login user
router.post("/login", loginUser);

// Get logged-in user profile
router.get("/profile", authMiddleware, getProfile);

export default router;