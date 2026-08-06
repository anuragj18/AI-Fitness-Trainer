const Diet = require("../models/Diet");
const { generateDietPlan } = require("../services/geminiService");

// Generate Diet
const createDiet = async (req, res) => {

    try {

        const {
            age,
            gender,
            height,
            weight,
            goal,
            dietPreference,
            mealsPerDay
        } = req.body;

        const dietPlan = await generateDietPlan({
            age,
            gender,
            height,
            weight,
            goal,
            dietPreference,
            mealsPerDay
        });

        const diet = await Diet.create({

            user: req.user.id,

            age,
            gender,
            height,
            weight,
            goal,

            dietPreference,
            mealsPerDay,

            dietPlan

        });

        res.status(201).json({

            success: true,
            message: "Diet Plan Generated Successfully",
            diet

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            success: false,
            message: "Diet Generation Failed"

        });

    }

};

// Get Diet History
const getMyDiets = async (req, res) => {

    try {

        const diets = await Diet.find({
            user: req.user.id
        }).sort({ createdAt: -1 });

        res.json({

            success: true,
            diets

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            success: false,
            message: "Failed to fetch diet history."

        });

    }

};
const getDietById = async (req, res) => {

    try {

        const diet = await Diet.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!diet) {
            return res.status(404).json({
                success: false,
                message: "Diet not found."
            });
        }

        res.json({
            success: true,
            diet
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch diet."
        });

    }

};
const deleteDiet = async (req, res) => {

    try {

        const diet = await Diet.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!diet) {
            return res.status(404).json({
                success: false,
                message: "Diet not found."
            });
        }

        await Diet.findByIdAndDelete(req.params.id);

        res.json({
            success: true,
            message: "Diet deleted successfully."
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: "Failed to delete diet."
        });

    }

};

module.exports = {
    createDiet,
    getMyDiets,
    getDietById,
    deleteDiet
};