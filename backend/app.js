import express from "express";
import helmet from "helmet";
import errorHandler from "./middleware/errorHandler.js";
import eventRouter from "./route/eventRouter.js";
import registrationRouter from "./route/registrationRouter.js";
const app = express();

//send the response in json format   and read json data from request body
app.use(express.json());
//Adding security header
app.use(helmet());

app.use("/api/events", eventRouter);
app.use("/api/registrations", registrationRouter);
//simple api route
// app.get("/api/events",(req,res)=>{
//     res.json({
//         "message":"event api routes"
//     })
// })

//Error Handling
app.get("/api/test",(req,res,next)=>{
    next(new Error("demo error"))
})





app.use(errorHandler)
export default app;




