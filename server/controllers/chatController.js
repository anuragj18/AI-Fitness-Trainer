const Chat = require("../models/Chat");
const { generateChatResponse } = require("../services/geminiService");

const askQuestion = async (req, res) => {

    try {

        const { question } = req.body;

        if (!question) {

            return res.status(400).json({
                success: false,
                message: "Question is required."
            });

        }

        const answer = await generateChatResponse(question);

        const chat = await Chat.create({

            user: req.user.id,

            question,

            answer

        });

        res.status(201).json({

            success: true,

            message: "Response generated successfully.",

            chat

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            success: false,

            message: "Failed to generate response."

        });

    }

};

const getChatHistory = async (req, res) => {

    try {

        const chats = await Chat.find({

            user: req.user.id

        }).sort({

            createdAt: -1

        });

        res.json({

            success: true,

            chats

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            success: false,

            message: "Failed to fetch chat history."

        });

    }

};

module.exports = {

    askQuestion,

    getChatHistory

};