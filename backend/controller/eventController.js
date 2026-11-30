import Event from "../model/Event.js";

//Get all the event
export const getEvents = async(req,res)=>{
    const events = await Event.find();
    res.json(events);
}

//Add event
export const addEvents = async(req,res)=>{
    const event = await Event.insertOne(req.body);
    res.status(201).json(event);
}

//Get One event
export const getOneEvents = async(req,res)=>{
    const event = await Event.findById(req.params.id)
    if(!event){
        return res.status(404).json({
            "message" : "Event not found"
        })
    }
    res.status(201).json(event);
}

//Update student
export const updateEvents = async(req,res)=>{
    const event = await Event.findByIdAndUpdate(req.params.id,req.body)
    if(!event){
        return res.status(404).json({
            "message" : "Event not found"
        })
    }
    res.status(201).json(event)
}

//Delete Student
export const deleteEvents = async(req,res)=>{
    const event = await Event.findByIdAndDelete(req.params.id)
    if(!event){
        return res.status(404).json({
            "message" : "Event not found"
        })
    }
    res.status(200).json({
        "message" : "Deleted successfully"
    })
}
