const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");

const {
    createWorkoutLog,
    getWorkoutLogs,
    getWorkoutStats,
    deleteWorkoutLog,
} = require("../controllers/workoutLogController");

router.post("/", authMiddleware, createWorkoutLog);
router.get("/", authMiddleware, getWorkoutLogs);
router.get("/stats", authMiddleware, getWorkoutStats);
router.delete("/:id", authMiddleware, deleteWorkoutLog);

module.exports = router;
