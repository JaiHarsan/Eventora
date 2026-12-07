
import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";

import eventRouter from "./route/eventRouter.js";
import registrationRouter from "./route/registrationRouter.js";
import userRouter from "./route/userRouter.js";
import aiRouter from "./route/aiRouter.js";

import errorHandler from "./middleware/errorHandler.js";
import activityRouter from "./route/activityRouter.js";

import notificationRouter from "./route/notificationRouter.js";


const app = express();

// CORS configuration
app.use(cors({
    origin: [
        "http://localhost:5173",
        "http://localhost:5174"
    ],
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

// Middleware
app.use(express.json());
app.use(cookieParser());
app.use(helmet());
app.use("/api/activities", activityRouter);

app.use("/api/notifications", notificationRouter);


// Existing API routes
app.use("/api/events", eventRouter);
app.use("/api/registrations", registrationRouter);
app.use("/api/users", userRouter);

// AI Task Auto-Summarizer
app.use("/api/ai", aiRouter);

// Error handling middleware
app.use(errorHandler);

export default app;
