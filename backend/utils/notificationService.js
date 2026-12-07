
import Notification from "../model/NotificationModel.js";
import logger from "./logger.js";
import { getIO } from "../config/socket.js";

const createNotification = async ({
    recipient = null,
    message,
    type,
    entityId = null
}) => {
    try {
        const notification = await Notification.create({
            recipient,
            message,
            type,
            entityId
        });

        const io = getIO();

        if (recipient) {
            // Send to a particular user's room
            io.to(`user:${recipient}`).emit(
                "newNotification",
                notification
            );
        } else {
            // Broadcast general event announcements
            io.emit("newNotification", notification);
        }

        logger.info({
            message: "notification.created",
            type,
            notificationId: notification._id,
            recipient: recipient || "all"
        });

        return notification;

    } catch (error) {
        logger.error({
            message: "notification.creation.failed",
            error: error.message
        });

        throw error;
    }
};

export default createNotification;
