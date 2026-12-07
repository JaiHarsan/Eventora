
import User from "../model/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import logger from "../utils/logger.js";

// Register User
export const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Name, email and password are required"
            });
        }

        const normalizedEmail = email.toLowerCase().trim();

        const existingUser = await User.findOne({
            email: normalizedEmail
        });

        if (existingUser) {
            logger.warn("user.registration.duplicate", {
                action: "USER_REGISTRATION_DUPLICATE",
                email: normalizedEmail,
                ip: req.ip
            });

            return res.status(409).json({
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword,
            role: "admin"
        });

        logger.info("user.registered", {
            action: "USER_REGISTERED",
            userId: user._id,
            email: user.email,
            ip: req.ip
        });

        return res.status(201).json({
            message: "Registration successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        logger.error("user.registration.failed", {
            action: "USER_REGISTRATION_FAILED",
            error: error.message,
            ip: req.ip
        });

        return res.status(500).json({
            message: "Registration failed"
        });
    }
};


// Login User
export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        if (!process.env.JWT_SECRET) {
            logger.error("JWT_SECRET is missing");

            return res.status(500).json({
                message: "Server authentication configuration error"
            });
        }

        const normalizedEmail = email.toLowerCase().trim();

        const user = await User.findOne({
            email: normalizedEmail
        });

        if (!user) {
            logger.warn("user.login.failed", {
                action: "USER_LOGIN_FAILED",
                email: normalizedEmail,
                ip: req.ip
            });

            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            logger.warn("user.login.failed", {
                action: "USER_LOGIN_FAILED",
                userId: user._id,
                email: user.email,
                ip: req.ip
            });

            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // Generate JWT token
        const token = jwt.sign(
            {
                id: user._id.toString(),
                name: user.name,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        // Store JWT in HTTP-only cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 24 * 60 * 60 * 1000,
            path: "/"
        });

        logger.info("user.login.success", {
            action: "USER_LOGIN_SUCCESS",
            userId: user._id,
            email: user.email,
            ip: req.ip
        });

        return res.status(200).json({
            message: "Login successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        logger.error("user.login.error", {
            action: "USER_LOGIN_ERROR",
            error: error.message,
            ip: req.ip
        });

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};


// Get User Profile
export const getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id)
            .select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            user
        });

    } catch (error) {
        logger.error("user.profile.failed", {
            action: "USER_PROFILE_FAILED",
            userId: req.user?.id,
            error: error.message
        });

        return res.status(500).json({
            message: error.message
        });
    }
};
