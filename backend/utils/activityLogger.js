
import Activity from "../model/ActivityModel.js";
import logger from "./logger.js";
import { getIO } from "../config/socket.js";

const createActivity = async ({
    userId = null,
    action,
    description,
    entityId = null,
    entityType = null
}) => {
    try {
        const activity = await Activity.create({
            user: userId || null,
            action,
            description,
            entityId,
            entityType
        });

        logger.info({
            message: "activity.created",
            action,
            description,
            userId: userId?.toString() || "guest"
        });

        getIO().emit("newActivity", activity);

        return activity;

    } catch (error) {
        logger.error({
            message: "activity.creation.failed",
            action,
            error: error.message,
            userId: userId?.toString() || "guest"
        });

        throw error;
    }
};

export default createActivity;
