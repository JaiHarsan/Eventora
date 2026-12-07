
import Activity from "../model/ActivityModel.js";

// Get recent activities
export const getActivities = async (req, res) => {
    try {
        const activities = await Activity.find()
            .populate("user", "name")
            .sort({ createdAt: -1 })
            .limit(20);

        res.status(200).json({
            success: true,
            count: activities.length,
            activities
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch activities",
            error: error.message
        });
    }
};
