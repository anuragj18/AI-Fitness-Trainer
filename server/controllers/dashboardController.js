const Workout = require("../models/Workout");
const Diet = require("../models/Diet");
const Chat = require("../models/Chat");
const Progress = require("../models/Progress");

const getDashboardStats = async (req, res) => {

    try {

        const userId = req.user.id;

        const workoutCount = await Workout.countDocuments({
            user: userId
        });

        const dietCount = await Diet.countDocuments({
            user: userId
        });

        const chatCount = await Chat.countDocuments({
            user: userId
        });

        const latestProgress = await Progress.findOne({
            user: userId
        }).sort({
            createdAt: -1
        });

        let bmi = null;

        if (latestProgress) {

            const height = latestProgress.height / 100;

            bmi = (
                latestProgress.weight /
                (height * height)
            ).toFixed(1);

        }

        res.json({

            success: true,

            stats: {

                workoutCount,

                dietCount,

                chatCount,

                latestWeight: latestProgress?.weight || null,

                bmi

            }

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            success: false,

            message: "Failed to fetch dashboard stats."

        });

    }

};

module.exports = {

    getDashboardStats

};