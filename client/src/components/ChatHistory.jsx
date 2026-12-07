import { useEffect, useState } from "react";
import axios from "axios";
import { MessageSquareOff } from "lucide-react";

const ChatHistory = ({ onSelect }) => {
    const [history, setHistory] = useState([]);

    useEffect(() => {
        fetchHistory();
    }, []);

    const fetchHistory = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await axios.get(
                `${import.meta.env.VITE_API_URL}/chat/history`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setHistory(response.data.chats);
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="p-3 max-h-[60vh] lg:max-h-[560px] overflow-y-auto">
            {history.length === 0 ? (
                <div className="flex flex-col items-center text-center py-8 px-2">
                    <MessageSquareOff size={22} className="text-[#6C7689]" />

                    <p className="mt-3 text-sm text-[#98A3B8]">
                        No conversations yet.
                    </p>
                </div>
            ) : (
                history.map((chat) => (
                    <div
                        key={chat._id}
                        onClick={() => onSelect(chat)}
                        className="cursor-pointer rounded-xl px-3 py-3 mb-1 transition hover:bg-white/[0.05] border border-transparent hover:border-[rgba(168,192,232,0.14)]"
                    >
                        <p className="text-sm font-semibold truncate text-[#EEF2F8]">
                            {chat.question}
                        </p>

                        <p className="text-xs mt-0.5 text-[#98A3B8]">
                            {new Date(chat.createdAt).toLocaleString()}
                        </p>
                    </div>
                ))
            )}
        </div>
    );
};

export default ChatHistory;
