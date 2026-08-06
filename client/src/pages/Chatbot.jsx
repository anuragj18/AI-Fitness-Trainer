import { useState, useEffect, useRef } from "react";
import axios from "axios";

import TypingIndicator from "../components/TypingIndicator";
import MessageBubble from "../components/MessageBubble";
import ChatHistory from "../components/ChatHistory";

const Chatbot = () => {

    const [question, setQuestion] = useState("");
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selectedChat, setSelectedChat] = useState(null);

    const bottomRef = useRef(null);

    useEffect(() => {

        bottomRef.current?.scrollIntoView({
            behavior: "smooth"
        });

    }, [messages]);

    const sendMessage = async () => {

        if (!question.trim()) return;

        const userMessage = {

            sender: "user",

            text: question

        };

        setMessages((prev) => [

            ...prev,

            userMessage

        ]);

        try {

            setLoading(true);

            const token = localStorage.getItem("token");

            const response = await axios.post(

                `${import.meta.env.VITE_API_URL}/chat/ask`,

                {
                    question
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

            setQuestion("");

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

    };

    return (

        <div className="min-h-screen bg-gray-100 py-10">

            <div className="max-w-7xl mx-auto flex gap-6 px-4">

                {/* Left Sidebar */}

                <ChatHistory
                    onSelect={handleChatSelect}
                />

                {/* Right Chat Area */}

                <div className="flex-1">

                    <h1 className="text-4xl font-bold mb-6">

                        🤖 AI Fitness Coach

                    </h1>

                    {selectedChat && (

                        <p className="text-sm text-gray-500 mb-3">

                            Viewing previous conversation

                        </p>

                    )}

                    <div className="bg-white rounded-xl shadow-lg h-[650px] flex flex-col">

                        {/* Messages */}

                        <div className="flex-1 overflow-y-auto p-6">

                            {

                                messages.map((message, index) => (

                                    <MessageBubble

                                        key={index}

                                        message={message}

                                    />

                                ))

                            }

                            {

                                loading && <TypingIndicator />

                            }

                            <div ref={bottomRef}></div>

                        </div>

                        {/* Input */}

                        <div className="border-t p-4 flex gap-3">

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

                                className="flex-1 border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"

                            />

                            <button

                                onClick={sendMessage}

                                disabled={loading}

                                className="bg-blue-600 hover:bg-blue-700 text-white px-6 rounded-lg disabled:bg-gray-400"

                            >

                                Send

                            </button>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default Chatbot;