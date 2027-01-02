import { useState, useEffect, useRef } from "react";
import axios from "axios";
import { toast } from "react-toastify";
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
        if (messages.length > 0) {
            bottomRef.current?.scrollIntoView({
                behavior: "smooth",
                block: "nearest"
            });
        }
    }, [messages]);

    const sendMessage = async (overrideText) => {
        const text = (overrideText ?? question).trim();

        if (!text) return;

        const userMessage = {
            sender: "user",
            text
        };

        setMessages((prev) => [...prev, userMessage]);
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

            setMessages((prev) => [...prev, aiMessage]);
        } catch (error) {
            console.log(error);
            toast.error("Failed to get AI response.");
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
        <div className="min-h-screen py-4 sm:py-10">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-4 sm:gap-6 px-3 sm:px-4 font-body">
                {/* Mobile toggle for chat history */}
                <button
                    onClick={() => setShowHistory((prev) => !prev)}
                    className="lg:hidden btn-authkit-glass flex items-center justify-between rounded-2xl px-4 py-3 font-medium"
                >
                    <span className="flex items-center gap-2">
                        <History size={18} className="text-[#8AB4F8]" />
                        Session History
                    </span>

                    <span className="text-xs px-2.5 py-1 rounded-full bg-[#182136] text-[#B8D0F8] border border-[rgba(138,180,248,0.25)]">
                        {showHistory ? "Hide" : "Show"}
                    </span>
                </button>

                {/* Left Sidebar */}
                <div className={`${showHistory ? "block" : "hidden"} lg:block w-full lg:w-72 shrink-0`}>
                    <div className="authkit-card rounded-2xl overflow-hidden">
                        <div className="hidden lg:flex items-center gap-2 px-4 py-3 border-b border-[rgba(168,192,232,0.14)]">
                            <History size={16} className="text-[#8AB4F8]" />

                            <span className="text-sm font-semibold tracking-wide uppercase text-[#EEF2F8]">
                                Session History
                            </span>
                        </div>

                        <ChatHistory onSelect={handleChatSelect} />
                    </div>
                </div>

                {/* Right Chat Area */}
                <div className="flex-1 min-w-0">
                    {/* Header */}
                    <div className="flex items-center gap-3 mb-4 sm:mb-6">
                        <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl authkit-icon-tile flex items-center justify-center shrink-0">
                            <Dumbbell className="text-[#C8DAF6]" size={22} />
                        </div>

                        <div className="min-w-0">
                            <h1 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold leading-tight truncate heading-gradient">
                                AI Fitness Coach
                            </h1>

                            <div className="flex items-center gap-1.5">
                                <span className="w-2 h-2 rounded-full animate-pulse bg-[#6EE7B7]" />

                                <span className="text-xs sm:text-sm text-[#98A3B8]">
                                    Online — ask about workouts, nutrition, or recovery
                                </span>
                            </div>
                        </div>
                    </div>

                    {selectedChat && (
                        <p className="tag-chip mb-3">
                            Viewing a previous conversation
                        </p>
                    )}

                    {/* Chat Panel */}
                    <div className="authkit-card rounded-2xl h-[70vh] sm:h-[75vh] lg:h-[650px] flex flex-col overflow-hidden">
                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-3 sm:p-6">
                            {messages.length === 0 && !loading ? (
                                <div className="h-full flex flex-col items-center justify-center text-center px-4">
                                    <div className="w-14 h-14 rounded-2xl authkit-icon-tile flex items-center justify-center mb-4">
                                        <Sparkles size={26} className="text-[#C8DAF6]" />
                                    </div>

                                    <h2 className="font-display text-lg sm:text-xl font-semibold mb-1 text-[#EEF2F8]">
                                        What are we training today?
                                    </h2>

                                    <p className="text-sm mb-6 max-w-sm text-[#98A3B8]">
                                        Ask a question, or start from one of these.
                                    </p>

                                    <div className="flex flex-wrap gap-2 justify-center max-w-lg">
                                        {QUICK_PROMPTS.map((prompt) => (
                                            <button
                                                key={prompt}
                                                onClick={() => sendMessage(prompt)}
                                                className="btn-authkit-outline text-xs sm:text-sm px-3.5 sm:px-4 py-2 rounded-full font-medium"
                                            >
                                                {prompt}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            ) : (
                                messages.map((message, index) => (
                                    <MessageBubble
                                        key={index}
                                        message={message}
                                    />
                                ))
                            )}

                            {loading && <TypingIndicator />}

                            <div ref={bottomRef} />
                        </div>

                        {/* Input */}
                        <div className="p-3 sm:p-4 flex gap-2 sm:gap-3 border-t border-[rgba(168,192,232,0.14)] bg-[#080B12]/60">
                            <input
                                type="text"
                                placeholder="Ask anything about fitness..."
                                value={question}
                                onChange={(e) => setQuestion(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                        sendMessage();
                                    }
                                }}
                                className="flex-1 min-w-0 rounded-full px-4 sm:px-5 py-2.5 sm:py-3 text-sm sm:text-base outline-none transition"
                            />

                            <button
                                onClick={() => sendMessage()}
                                disabled={loading}
                                className="btn-authkit-primary flex items-center justify-center gap-2 px-4 sm:px-6 rounded-full text-sm sm:text-base font-semibold disabled:opacity-50 whitespace-nowrap"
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
