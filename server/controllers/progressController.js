const Progress = require("../models/Progress");

// Add Progress
const addProgress = async (req, res) => {

    try {

        const { weight, height } = req.body;

        if (!weight || !height) {

            return res.status(400).json({

                success: false,

                message: "Weight and height are required."

            });

        }

        const progress = await Progress.create({

            user: req.user.id,

            weight,

            height

        });

        res.status(201).json({

            success: true,

            message: "Progress added successfully.",

            progress

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            success: false,

            message: "Failed to add progress."

        });

    }

};

// Get Progress History
const getProgress = async (req, res) => {

    try {

        const progress = await Progress.find({

            user: req.user.id

        }).sort({

            createdAt: 1

        });

        res.json({

            success: true,

            progress

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            success: false,

            message: "Failed to fetch progress."

        });

    }

};

// Calculate BMI
const calculateBMI = async (req, res) => {

    try {

        const latest = await Progress.findOne({

            user: req.user.id

        }).sort({

            createdAt: -1

        });

        if (!latest) {

            return res.status(404).json({

                success: false,

                message: "No progress found."

            });

        }

        const heightInMeters = latest.height / 100;

        const bmi = (

            latest.weight /

            (heightInMeters * heightInMeters)

        ).toFixed(1);

        let status = "";

        if (bmi < 18.5) {

            status = "Underweight";

        } else if (bmi < 25) {

            status = "Normal";

        } else if (bmi < 30) {

            status = "Overweight";

        } else {

            status = "Obese";

        }

        res.json({

            success: true,

            bmi,

            status

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            success: false,

            message: "Failed to calculate BMI."

        });

    }

};

module.exports = {

    addProgress,

    getProgress,

    calculateBMI

};
