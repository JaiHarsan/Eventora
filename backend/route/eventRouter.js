import express, { Router } from "express";
import { getEvents,
        addEvents,
        updateEvents,
        deleteEvents,
        getOneEvents
} from "../controller/eventController.js";
import validateSchema from "../middleware/validateSchema.js";

const router = express.Router();
router.get("/",getEvents);
router.post("/",validateSchema,addEvents);
router.get("/:id",getOneEvents);
router.put("/:id",validateSchema,updateEvents);
router.delete("/:id",deleteEvents)


export default router;



