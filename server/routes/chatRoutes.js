const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
    askQuestion,
    getChatHistory
} = require("../controllers/chatController");


// Ask AI Question
router.post(
    "/ask",
    authMiddleware,
    askQuestion
);


// Chat History
router.get(
    "/history",
    authMiddleware,
    getChatHistory
);


module.exports = router;