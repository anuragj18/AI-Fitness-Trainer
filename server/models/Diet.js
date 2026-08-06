const mongoose = require("mongoose");

const dietSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        age: Number,
        gender: String,
        height: Number,
        weight: Number,

        goal: {
            type: String,
            required: true
        },

        dietPreference: {
            type: String,
            required: true
        },

        mealsPerDay: {
            type: Number,
            required: true
        },

        dietPlan: {
            type: Object,
            required: true
        }

    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Diet", dietSchema);