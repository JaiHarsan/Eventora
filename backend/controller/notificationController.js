
import Notification from "../model/NotificationModel.js";

// Get notifications
export const getNotifications = async (req, res) => {
    try {
        const userId = req.user.id;

        const notifications = await Notification.find({
            $or: [
                { recipient: userId },
                { recipient: null }
            ]
        })
            .sort({ createdAt: -1 })
            .limit(20);

        return res.status(200).json({
            success: true,
            count: notifications.length,
            notifications
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to fetch notifications",
            error: error.message
        });
    }
};

// Mark notification as read
export const markNotificationAsRead = async (req, res) => {
    try {
        const userId = req.user.id;

        const notification = await Notification.findOneAndUpdate(
            {
                _id: req.params.id,
                $or: [
                    { recipient: userId },
                    { recipient: null }
                ]
            },
            { isRead: true },
            { new: true }
        );

        if (!notification) {
            return res.status(404).json({
                success: false,
                message: "Notification not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Notification marked as read",
            notification
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
