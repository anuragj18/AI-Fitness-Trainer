const { GoogleGenerativeAI } = require("@google/generative-ai");
console.log("Gemini key loaded:", process.env.GEMINI_API_KEY ? process.env.GEMINI_API_KEY.slice(0, 6) + "..." : "MISSING");
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const model = genAI.getGenerativeModel({ model: "gemini-3.5-flash" });

module.exports = model;