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

            {

                history.length === 0 ? (

                    <div className="flex flex-col items-center text-center py-8 px-2">

                        <MessageSquareOff size={22} style={{ color: "#9FB39A" }} />

                        <p className="mt-3 text-sm" style={{ color: "#6B7A73" }}>

                            No conversations yet.

                        </p>

                    </div>

                ) : (

                    history.map((chat) => (

                        <div

                            key={chat._id}

                            onClick={() => onSelect(chat)}

                            className="cursor-pointer rounded-xl px-3 py-3 mb-1 transition"

                            style={{ backgroundColor: "transparent" }}

                            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#EFF4EC")}

                            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}

                        >

                            <p className="text-sm font-semibold truncate" style={{ color: "#1B221F" }}>

                                {chat.question}

                            </p>

                            <p className="text-xs mt-0.5" style={{ color: "#6B7A73" }}>

                                {new Date(
                                    chat.createdAt
                                ).toLocaleString()}

                            </p>

                        </div>

                    ))

                )

            }

        </div>

    );

};

export default ChatHistory;