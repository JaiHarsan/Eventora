
import { useEffect, useState } from "react";
import axios from "axios";
import socket from "@/services/Socket";

function NotificationPanel() {
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch notifications
    useEffect(() => {
        const fetchNotifications = async () => {
            try {
                const response = await axios.get(
                    "http://localhost:5000/api/notifications",
                    { withCredentials: true }
                );

                setNotifications(response.data.notifications || []);
            } catch (error) {
                console.error("Failed to fetch notifications:", error);
            } finally {
                setLoading(false);
            }
        };

        const handleNewNotification = (notification) => {
            setNotifications((previous) => [
                notification,
                ...previous.filter(
                    (item) => item._id !== notification._id
                )
            ].slice(0, 20));
        };

        fetchNotifications();

        socket.on("newNotification", handleNewNotification);

        return () => {
            socket.off("newNotification", handleNewNotification);
        };
    }, []);

    // Mark one notification as read
    const markAsRead = async (id) => {
        try {
            const response = await axios.patch(
                `http://localhost:5000/api/notifications/${id}/read`,
                {},
                { withCredentials: true }
            );

            setNotifications((previous) =>
                previous.map((item) =>
                    item._id === id
                        ? response.data.notification
                        : item
                )
            );
        } catch (error) {
            console.error("Failed to mark notification as read:", error);
        }
    };

    // Mark all notifications as read
    const markAllAsRead = async () => {
        const unreadNotifications = notifications.filter(
            (item) => !item.isRead
        );

        for (const notification of unreadNotifications) {
            await markAsRead(notification._id);
        }
    };

    const unreadCount = notifications.filter(
        (item) => !item.isRead
    ).length;

    const getNotificationType = (type) => {
        switch (type) {
            case "EVENT_CREATED":
                return "New Event";

            case "EVENT_UPDATED":
                return "Event Updated";

            case "EVENT_CANCELLED":
                return "Event Cancelled";

            case "REGISTRATION":
                return "Registration";

            default:
                return "Notification";
        }
    };

    return (
        <div className="rounded-xl border border-gray-200 bg-white p-5">

            {/* Header */}
            <div className="mb-4 flex items-center justify-between">
                <div>
                    <h2 className="text-lg font-semibold text-gray-900">
                        Notifications
                    </h2>

                    <p className="text-sm text-gray-500">
                        {unreadCount} unread notifications
                    </p>
                </div>

                {unreadCount > 0 && (
                    <button
                        onClick={markAllAsRead}
                        className="text-sm font-medium text-blue-600 hover:text-blue-800"
                    >
                        Mark all as read
                    </button>
                )}
            </div>

            {/* Notification List */}
            {loading ? (
                <p className="text-sm text-gray-500">
                    Loading notifications...
                </p>
            ) : notifications.length === 0 ? (
                <p className="text-sm text-gray-500">
                    No notifications available.
                </p>
            ) : (
                <div className="space-y-3">
                    {notifications.map((notification) => (
                        <div
                            key={notification._id}
                            className={`rounded-lg border p-3 ${
                                notification.isRead
                                    ? "border-gray-100 bg-white"
                                    : "border-blue-100 bg-blue-50"
                            }`}
                        >
                            <div className="flex items-start justify-between gap-3">
                                <div>
                                    <p className="text-xs font-semibold uppercase text-blue-600">
                                        {getNotificationType(notification.type)}
                                    </p>

                                    <p className="mt-1 text-sm font-medium text-gray-800">
                                        {notification.message}
                                    </p>

                                    <p className="mt-2 text-xs text-gray-500">
                                        {new Date(
                                            notification.createdAt
                                        ).toLocaleString()}
                                    </p>
                                </div>

                                {!notification.isRead && (
                                    <button
                                        onClick={() =>
                                            markAsRead(notification._id)
                                        }
                                        className="shrink-0 text-xs font-medium text-blue-600 hover:text-blue-800"
                                    >
                                        Mark read
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default NotificationPanel;
