

import { useEffect, useState } from "react";
import axios from "axios";
import socket from "@/services/Socket";

function ActivityFeed() {
    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchActivities = async () => {
            try {
                const response = await axios.get(
                    "http://localhost:5000/api/activities",
                    { withCredentials: true }
                );

                setActivities(response.data.activities || []);
            } catch (error) {
                console.error("Failed to fetch activities:", error);
            } finally {
                setLoading(false);
            }
        };

        const handleNewActivity = (activity) => {
            setActivities((previous) => [
                activity,
                ...previous.filter((item) => item._id !== activity._id)
            ].slice(0, 20));
        };

        fetchActivities();

        socket.on("newActivity", handleNewActivity);

        return () => {
            socket.off("newActivity", handleNewActivity);
        };
    }, []);

    if (loading) {
        return <p>Loading activities...</p>;
    }

    return (
        <div className="rounded-xl border border-gray-200 bg-white p-5">
            <h2 className="mb-4 text-lg font-semibold">
                Recent Activity
            </h2>

            {activities.length === 0 ? (
                <p className="text-sm text-gray-500">
                    No activities available yet.
                </p>
            ) : (
                <div className="space-y-4">
                    {activities.map((activity) => (
                        <div
                            key={activity._id}
                            className="border-b border-gray-100 pb-3"
                        >
                            <p className="text-sm font-medium">
                                {activity.description}
                            </p>

                            <p className="mt-1 text-xs text-gray-500">
                                {activity.user?.name || "Guest"} ·{" "}
                                {new Date(activity.createdAt).toLocaleString()}
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default ActivityFeed;
