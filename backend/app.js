import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";

import eventRouter from "./route/eventRouter.js";
import registrationRouter from "./route/registrationRouter.js";
import userRouter from "./route/userRouter.js";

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

// New user routes
app.use("/api/users", userRouter);

// Error handling
app.use(errorHandler);

export default app;

// import express from "express";
// import helmet from "helmet";
// import errorHandler from "./middleware/errorHandler.js";
// import eventRouter from "./route/eventRouter.js";
// import registrationRouter from "./route/registrationRouter.js";
// const app = express();

// //send the response in json format   and read json data from request body
// app.use(express.json());
// //Adding security header
// app.use(helmet());

// app.use("/api/events", eventRouter);
// app.use("/api/registrations", registrationRouter);
// //simple api route
// // app.get("/api/events",(req,res)=>{
// //     res.json({
// //         "message":"event api routes"
// //     })
// // })

// //Error Handling
// app.get("/api/test",(req,res,next)=>{
//     next(new Error("demo error"))
// })





// app.use(errorHandler)
// export default app;




