const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
    createWorkout,
    getMyWorkouts,
    deleteWorkout
} = require("../controllers/workoutController");

router.post(
    "/create",
    authMiddleware,
    createWorkout
);


router.get(
    "/history",
    authMiddleware,
    getMyWorkouts
);
router.delete("/:workoutId", authMiddleware, deleteWorkout);

module.exports = router;