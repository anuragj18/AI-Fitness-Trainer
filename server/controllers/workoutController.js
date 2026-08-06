const Workout = require("../models/Workout");
const { generateWorkoutPlan } = require("../services/geminiService");

const createWorkout = async (req, res) => {
    try {

        const {
            age,
            gender,
            height,
            weight,
            goal,
            experience,
            workoutDays
        } = req.body;

        const workoutPlan = await generateWorkoutPlan({
            age,
            gender,
            height,
            weight,
            goal,
            experience,
            workoutDays
        });

        const workout = await Workout.create({
            user: req.user.id,
            age,
            gender,
            height,
            weight,
            goal,
            experience,
            workoutDays,
            workoutPlan
        });

        res.status(201).json({
            success: true,
            message: "Workout Plan Generated Successfully",
            workout
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: "Workout Generation Failed"
        });

    }
};
const getMyWorkouts = async (req, res) => {

    try {

        const workouts = await Workout.find({
            user: req.user.id
        }).sort({ createdAt: -1 });

        res.json({
            success: true,
            workouts
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch workouts."
        });

    }

};


const deleteWorkout = async (req, res) => {

    try {

        const workout = await Workout.findById(req.params.workoutId);

        if (!workout) {
            return res.status(404).json({
                success: false,
                message: "Workout not found."
            });
        }

        if (workout.user.toString() !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: "Not authorized to delete this workout."
            });
        }

        await Workout.findByIdAndDelete(req.params.workoutId);

        res.json({
            success: true,
            message: "Workout deleted successfully."
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: "Failed to delete workout."
        });

    }

};

module.exports = {
    createWorkout,
    getMyWorkouts,
    deleteWorkout
};