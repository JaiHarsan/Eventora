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

// Import registerEvent from its actual controller file
// import { registerEvent } from "../controller/registrationController.js";

const router = express.Router();

router.get("/", getEvents);

// Create event with image upload
router.post("/", upload.single("file"), validateSchema, addEvents);

// Separate upload testing route
router.post("/upload", upload.single("file"), (req, res) => {
    if (!req.file) {
        return res.status(400).json({
            message: "No file uploaded"
        });
    } else {
        return res.status(200).json({
            message: "File uploaded successfully"
        });
    }
});

// Event registration
// router.post("/register", registerEvent);

// Get, update and delete events
router.get("/:id", getOneEvents);
router.put("/:id", updateEvents);
router.delete("/:id", deleteEvents);

export default router;


// import express from "express";

// import {
//     getEvents,
//     addEvents,
//     updateEvents,
//     deleteEvents,
//     getOneEvents
// } from "../controller/eventController.js";
// import upload from "../middleware/upload.js";
// import validateSchema from "../middleware/validateSchema.js";

// const router = express.Router();

// router.get("/", getEvents);
// router.post("/",upload.single("file"),validateSchema, addEvents);
// router.get("/:id", getOneEvents);
// router.put("/:id", updateEvents);
// router.delete("/:id", deleteEvents);
// router.post("/upload",upload.single("file"),(req,res)=>{
//         if(!req.file){
//                 return res.status(400).json({ message : "No file uploaded"})
//         }
//         else{
//                 return res.status(200).json({ message : "File uploaded successfully", file : req.file})
//         }
// })
// router.post("/register",registerEvent)

// export default router;