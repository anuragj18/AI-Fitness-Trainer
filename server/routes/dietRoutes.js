const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
    createDiet,
    getMyDiets,
    getDietById,
    deleteDiet
} = require("../controllers/dietController");

// Generate Diet
router.post("/create", authMiddleware, createDiet);

// Diet History
router.get("/history", authMiddleware, getMyDiets);

// Single Diet
router.get("/:id", authMiddleware, getDietById);

// Delete Diet
router.delete("/:id", authMiddleware, deleteDiet);

module.exports = router;