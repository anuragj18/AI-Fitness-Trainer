import { useState, useEffect, useRef } from "react";
import axios from "axios";
import { Dumbbell, Send, History, Sparkles } from "lucide-react";

import TypingIndicator from "../components/TypingIndicator";
import MessageBubble from "../components/MessageBubble";
import ChatHistory from "../components/ChatHistory";

const QUICK_PROMPTS = [
    "Suggest a beginner leg day",
    "How much protein do I need daily?",
    "Best recovery routine after cardio",
    "Plan a 4-day push/pull split"
];

const Chatbot = () => {

    const [question, setQuestion] = useState("");
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selectedChat, setSelectedChat] = useState(null);
    const [showHistory, setShowHistory] = useState(false);

    const bottomRef = useRef(null);

    useEffect(() => {

        bottomRef.current?.scrollIntoView({
            behavior: "smooth"
        });

    }, [messages]);

    const sendMessage = async (overrideText) => {

        const text = (overrideText ?? question).trim();

        if (!text) return;

        const userMessage = {

            sender: "user",

            text

        };

        setMessages((prev) => [

            ...prev,

            userMessage

        ]);

        setQuestion("");

        try {

            setLoading(true);

            const token = localStorage.getItem("token");

            const response = await axios.post(

                `${import.meta.env.VITE_API_URL}/chat/ask`,

                {
                    question: text
                },

                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }

            );

            const aiMessage = {

                sender: "ai",

                text: response.data.chat.answer

            };

            setMessages((prev) => [

                ...prev,

                aiMessage

            ]);

        } catch (error) {

            console.log(error);

            alert("Failed to get AI response.");

        } finally {

            setLoading(false);

        }

    };

    const handleChatSelect = (chat) => {

        setSelectedChat(chat);

        setMessages([

            {
                sender: "user",
                text: chat.question
            },

            {
                sender: "ai",
                text: chat.answer
            }

        ]);

        setShowHistory(false);

    };

    return (

        <div
            className="min-h-screen py-4 sm:py-10"
            style={{ backgroundColor: "#F4F7F2" }}
        >

            {/* Font import — move to index.html for production */}

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&display=swap');
                .font-display { font-family: 'Space Grotesk', sans-serif; }
                .font-body { font-family: 'Inter', sans-serif; }
            `}</style>

            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-4 sm:gap-6 px-3 sm:px-4 font-body">

                {/* Mobile toggle for chat history */}

                <button

                    onClick={() => setShowHistory((prev) => !prev)}

                    className="lg:hidden flex items-center justify-between rounded-2xl px-4 py-3 font-medium text-white shadow-sm"

                    style={{ backgroundColor: "#16423C" }}

                >

                    <span className="flex items-center gap-2">

                        <History size={18} />

                        Session History

                    </span>

                    <span
                        className="text-xs px-2 py-1 rounded-full"
                        style={{ backgroundColor: "#B4E24B", color: "#16423C" }}
                    >

                        {showHistory ? "Hide" : "Show"}

                    </span>

                </button>

                {/* Left Sidebar */}

                <div

                    className={`${

                        showHistory ? "block" : "hidden"

                    } lg:block w-full lg:w-72 shrink-0`}

                >

                    <div

                        className="rounded-2xl shadow-sm overflow-hidden"

                        style={{ backgroundColor: "#FFFFFF", border: "1px solid #E4E9E1" }}

                    >

                        <div

                            className="hidden lg:flex items-center gap-2 px-4 py-3"

                            style={{ borderBottom: "1px solid #E4E9E1" }}

                        >

                            <History size={16} style={{ color: "#16423C" }} />

                            <span

                                className="text-sm font-semibold tracking-wide uppercase"

                                style={{ color: "#16423C" }}

                            >

                                Session History

                            </span>

                        </div>

                        <ChatHistory
                            onSelect={handleChatSelect}
                        />

                    </div>

                </div>

                {/* Right Chat Area */}

                <div className="flex-1 min-w-0">

                    {/* Header */}

                    <div className="flex items-center gap-3 mb-4 sm:mb-6">

                        <div

                            className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center shrink-0"

                            style={{ backgroundColor: "#16423C" }}

                        >

                            <Dumbbell className="text-white" size={22} />

                        </div>

                        <div className="min-w-0">

                            <h1

                                className="font-display text-xl sm:text-2xl lg:text-3xl font-bold leading-tight truncate"

                                style={{ color: "#16423C" }}

                            >

                                AI Fitness Coach

                            </h1>

                            <div className="flex items-center gap-1.5">

                                <span

                                    className="w-2 h-2 rounded-full animate-pulse"

                                    style={{ backgroundColor: "#7BC97E" }}

                                />

                                <span className="text-xs sm:text-sm" style={{ color: "#6B7A73" }}>

                                    Online — ask about workouts, nutrition, or recovery

                                </span>

                            </div>

                        </div>

                    </div>

                    {selectedChat && (

                        <p

                            className="text-sm mb-3 px-3 py-1.5 rounded-lg inline-block"

                            style={{ backgroundColor: "#EFF4EC", color: "#16423C" }}

                        >

                            Viewing a previous conversation

                        </p>

                    )}

                    {/* Chat Panel */}

                    <div

                        className="rounded-2xl shadow-md h-[70vh] sm:h-[75vh] lg:h-[650px] flex flex-col overflow-hidden"

                        style={{ backgroundColor: "#FFFFFF", border: "1px solid #E4E9E1" }}

                    >

                        {/* Messages */}

                        <div className="flex-1 overflow-y-auto p-3 sm:p-6">

                            {

                                messages.length === 0 && !loading ? (

                                    <div className="h-full flex flex-col items-center justify-center text-center px-4">

                                        <div

                                            className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"

                                            style={{ backgroundColor: "#EFF4EC" }}

                                        >

                                            <Sparkles size={26} style={{ color: "#16423C" }} />

                                        </div>

                                        <h2

                                            className="font-display text-lg sm:text-xl font-semibold mb-1"

                                            style={{ color: "#16423C" }}

                                        >

                                            What are we training today?

                                        </h2>

                                        <p

                                            className="text-sm mb-6 max-w-sm"

                                            style={{ color: "#6B7A73" }}

                                        >

                                            Ask a question, or start from one of these.

                                        </p>

                                        <div className="flex flex-wrap gap-2 justify-center max-w-lg">

                                            {

                                                QUICK_PROMPTS.map((prompt) => (

                                                    <button

                                                        key={prompt}

                                                        onClick={() => sendMessage(prompt)}

                                                        className="text-xs sm:text-sm px-3 sm:px-4 py-2 rounded-full font-medium transition hover:opacity-80"

                                                        style={{

                                                            backgroundColor: "#EFF4EC",

                                                            color: "#16423C",

                                                            border: "1px solid #DCE6D7"

                                                        }}

                                                    >

                                                        {prompt}

                                                    </button>

                                                ))

                                            }

                                        </div>

                                    </div>

                                ) : (

                                    messages.map((message, index) => (

                                        <MessageBubble

                                            key={index}

                                            message={message}

                                        />

                                    ))

                                )

                            }

                            {

                                loading && <TypingIndicator />

                            }

                            <div ref={bottomRef}></div>

                        </div>

                        {/* Input */}

                        <div

                            className="p-3 sm:p-4 flex gap-2 sm:gap-3"

                            style={{ borderTop: "1px solid #E4E9E1" }}

                        >

                            <input

                                type="text"

                                placeholder="Ask anything about fitness..."

                                value={question}

                                onChange={(e) =>
                                    setQuestion(e.target.value)
                                }

                                onKeyDown={(e) => {

                                    if (e.key === "Enter") {

                                        sendMessage();

                                    }

                                }}

                                className="flex-1 min-w-0 rounded-full px-4 sm:px-5 py-2.5 sm:py-3 text-sm sm:text-base outline-none transition"

                                style={{

                                    backgroundColor: "#F4F7F2",

                                    border: "1px solid #DCE6D7",

                                    color: "#1B221F"

                                }}

                                onFocus={(e) => (e.target.style.borderColor = "#16423C")}

                                onBlur={(e) => (e.target.style.borderColor = "#DCE6D7")}

                            />

                            <button

                                onClick={() => sendMessage()}

                                disabled={loading}

                                className="flex items-center justify-center gap-2 px-4 sm:px-6 rounded-full text-sm sm:text-base font-medium text-white transition disabled:opacity-50 whitespace-nowrap"

                                style={{ backgroundColor: "#16423C" }}

                            >

                                <Send size={16} />

                                <span className="hidden sm:inline">Send</span>

                            </button>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default Chatbot;