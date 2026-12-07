const mongoose = require("mongoose");

const setSchema = new mongoose.Schema(
    {
        setNumber: {
            type: Number,
            required: true,
        },
        weight: {
            type: Number,
            default: 0,
            min: 0,
        },
        reps: {
            type: Number,
            default: 0,
            min: 0,
        },
        completed: {
            type: Boolean,
            default: true,
        },
    },
    { _id: false }
);

const loggedExerciseSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        targetSets: {
            type: Number,
            default: 0,
        },
        targetReps: {
            type: String,
            default: "",
        },
        sets: {
            type: [setSchema],
            default: [],
        },
    },
    { _id: false }
);

const workoutLogSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true,
        },
        workoutPlanId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Workout",
            default: null,
        },
        title: {
            type: String,
            required: true,
            trim: true,
        },
        focus: {
            type: String,
            default: "",
            trim: true,
        },
        date: {
            type: Date,
            default: Date.now,
        },
        durationMinutes: {
            type: Number,
            default: 0,
            min: 0,
        },
        caloriesBurned: {
            type: Number,
            default: 0,
            min: 0,
        },
        exercises: {
            type: [loggedExerciseSchema],
            default: [],
        },
        totalVolume: {
            type: Number,
            default: 0,
        },
        totalSetsCompleted: {
            type: Number,
            default: 0,
        },
        notes: {
            type: String,
            default: "",
            trim: true,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("WorkoutLog", workoutLogSchema);
