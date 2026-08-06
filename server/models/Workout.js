const mongoose = require("mongoose");

const workoutSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        age: {
            type: Number,
            required: true,
        },

        gender: {
            type: String,
            required: true,
        },

        height: {
            type: Number,
            required: true,
        },

        weight: {
            type: Number,
            required: true,
        },

        goal: {
            type: String,
            required: true,
        },

        experience: {
            type: String,
            required: true,
        },

        workoutDays: {
            type: Number,
            required: true,
        },

        workoutPlan: {
            type: mongoose.Schema.Types.Mixed,
            required: true
        }
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Workout", workoutSchema);