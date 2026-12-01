import mongoose from "mongoose";

const eventSchema = new mongoose.Schema({
    name : {
        type : String,
        require : true,
        trim : true
    },
    email : {
        type : String,
        require : true,
        unique : true,
        trim : true,
        lowercase : true
    },
    age : {
        type : Number,
        require : true,
        min : 18,
        max : 60,
    },
    event : {
        type : String,
        require : true,
        trim : true
    }
})

const Event = mongoose.model("Event",eventSchema);
export default Event;