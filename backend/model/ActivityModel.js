
import mongoose from "mongoose";

const activitySchema = new mongoose.Schema(
    {
        // User who performed the activity
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        // Type of activity
        action: {
            type: String,
            required: true,
            trim: true
        },

        // Human-readable activity message
        description: {
            type: String,
            required: true,
            trim: true
        },

        // ID of the affected resource (Event or Registration)
        entityId: {
            type: mongoose.Schema.Types.ObjectId,
            default: null
        },

        // Type of affected resource
        entityType: {
            type: String,
            enum: ["Event", "Registration", null],
            default: null
        }
    },
    {
        // Automatically creates createdAt and updatedAt
        timestamps: true
    }
);

// Create Activity model
const Activity = mongoose.model("Activity", activitySchema);

export default Activity;
