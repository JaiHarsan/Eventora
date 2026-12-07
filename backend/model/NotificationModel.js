
import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
    {
        recipient: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: null
        },
        message: {
            type: String,
            required: true,
            trim: true
        },
        type: {
            type: String,
            enum: [
                "EVENT_CREATED",
                "EVENT_UPDATED",
                "EVENT_CANCELLED",
                "REGISTRATION"
            ],
            required: true
        },
        entityId: {
            type: mongoose.Schema.Types.ObjectId,
            default: null
        },
        isRead: {
            type: Boolean,
            default: false
        }
    },
    { timestamps: true }
);

const Notification = mongoose.model(
    "Notification",
    notificationSchema
);

export default Notification;
