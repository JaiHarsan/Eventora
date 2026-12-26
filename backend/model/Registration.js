
import mongoose from "mongoose";

const registrationSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true     
    },

    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true
    },

    age: {
        type: Number,
        required: true,
        min: 18,
        max: 60
    },

    event: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Event",
        required: true
    }

}, { timestamps: true });

const Registration = mongoose.model(
    "Registration",
    registrationSchema
);

export default Registration;
