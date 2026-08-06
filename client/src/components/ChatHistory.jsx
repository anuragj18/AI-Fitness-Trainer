import { useEffect, useState } from "react";
import axios from "axios";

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

        <div className="w-80 bg-white shadow-lg rounded-xl p-5 h-[700px] overflow-y-auto">

            <h2 className="text-2xl font-bold mb-5">

                💬 Chat History

            </h2>

            {

                history.length === 0 ? (

                    <p className="text-gray-500">

                        No conversations yet.

                    </p>

                ) : (

                    history.map((chat) => (

                        <div

                            key={chat._id}

                            onClick={() => onSelect(chat)}

                            className="cursor-pointer border-b py-3 hover:bg-gray-100"

                        >

                            <p className="font-semibold truncate">

                                {chat.question}

                            </p>

                            <p className="text-xs text-gray-500">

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