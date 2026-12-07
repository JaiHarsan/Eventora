
import { useEffect, useState } from "react";
import axios from "axios";
import { Bell } from "lucide-react";
import socket from "@/services/Socket";

function NotificationBell() {
    const [notifications, setNotifications] = useState([]);
    const [isOpen, setIsOpen] = useState(false);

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

    const unreadCount = notifications.filter(
        (item) => !item.isRead
    ).length;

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

    return (
        <div className="relative">
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="relative rounded-full p-2 text-gray-600 hover:bg-gray-100"
                aria-label="Notifications"
            >
                <Bell size={21} />

                {unreadCount > 0 && (
                    <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs text-white">
                        {unreadCount > 9 ? "9+" : unreadCount}
                    </span>
                )}
            </button>

            {isOpen && (
                <div className="absolute right-0 z-50 mt-3 w-80 rounded-xl border border-gray-200 bg-white p-4 shadow-lg">
                    <h3 className="mb-3 font-semibold text-gray-900">
                        Notifications
                    </h3>

                    {notifications.length === 0 ? (
                        <p className="text-sm text-gray-500">
                            No notifications yet.
                        </p>
                    ) : (
                        <div className="max-h-80 space-y-3 overflow-y-auto">
                            {notifications.slice(0, 5).map((item) => (
                                <button
                                    key={item._id}
                                    type="button"
                                    onClick={() => markAsRead(item._id)}
                                    className={`w-full rounded-lg p-3 text-left ${
                                        item.isRead
                                            ? "bg-gray-50"
                                            : "bg-blue-50"
                                    }`}
                                >
                                    <p className="text-sm font-medium text-gray-800">
                                        {item.message}
                                    </p>

                                    <p className="mt-1 text-xs text-gray-500">
                                        {new Date(
                                            item.createdAt
                                        ).toLocaleString()}
                                    </p>
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

export default NotificationBell;

