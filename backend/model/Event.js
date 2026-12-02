
import mongoose from "mongoose";

const eventSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        required: true,
        trim: true
    },

    category: {
        type: String,
        required: true,
        trim: true
    },

    date: {
        type: Date,
        required: true
    },

    location: {
        type: String,
        required: true,
        trim: true
    },

    price: {
        type: Number,
        required: true,
        min: 0
    },

    capacity: {
        type: Number,
        required: true,
        min: 1
    },
    imageUrl : {
        type : String,
        default : ""
    },
    imagePublicId : {
        type : String,
        default : ""
    }

}, { timestamps: true });

const Event = mongoose.model("Event", eventSchema);

export default Event;
