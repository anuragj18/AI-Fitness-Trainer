const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
    addProgress,
    getProgress,
    calculateBMI
} = require("../controllers/progressController");


// Add Progress
router.post(
    "/",
    authMiddleware,
    addProgress
);


// Get Progress History
router.get(
    "/",
    authMiddleware,
    getProgress
);


// Calculate BMI
router.get(
    "/bmi",
    authMiddleware,
    calculateBMI
);

module.exports = router;