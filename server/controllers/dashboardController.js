const Workout = require("../models/Workout");
const WorkoutLog = require("../models/WorkoutLog");
const Diet = require("../models/Diet");
const Chat = require("../models/Chat");
const Progress = require("../models/Progress");

const getDashboardStats = async (req, res) => {
    try {
        const userId = req.user.id;

        const [workoutCount, loggedSessionsCount, dietCount, chatCount, latestProgress, volumeAgg] =
            await Promise.all([
                Workout.countDocuments({ user: userId }),
                WorkoutLog.countDocuments({ user: userId }),
                Diet.countDocuments({ user: userId }),
                Chat.countDocuments({ user: userId }),
                Progress.findOne({ user: userId }).sort({ createdAt: -1 }),
                WorkoutLog.find({ user: userId }).select("totalVolume"),
            ]);

        const totalVolume = volumeAgg.reduce((sum, item) => sum + (item.totalVolume || 0), 0);

        let bmi = null;
        if (latestProgress) {
            const height = latestProgress.height / 100;
            bmi = (latestProgress.weight / (height * height)).toFixed(1);
        }

        res.json({
            success: true,
            stats: {
                workoutCount,
                loggedSessionsCount,
                totalVolume,
                dietCount,
                chatCount,
                latestWeight: latestProgress?.weight || null,
                bmi,
            },
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch dashboard stats.",
        });
    }
};

module.exports = {
    getDashboardStats,
};
