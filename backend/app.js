
import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";

import eventRouter from "./route/eventRouter.js";
import registrationRouter from "./route/registrationRouter.js";
import userRouter from "./route/userRouter.js";
import aiRouter from "./route/aiRouter.js";

import errorHandler from "./middleware/errorHandler.js";

const app = express();

// CORS
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

// Middleware
app.use(express.json());
app.use(cookieParser());
app.use(helmet());

// Existing routes
app.use("/api/events", eventRouter);
app.use("/api/registrations", registrationRouter);
app.use("/api/users", userRouter);

// AI Task Auto-Summarizer
app.use("/api/ai", aiRouter);

// Error handling
app.use(errorHandler);

export default app;
