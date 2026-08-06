const MessageBubble = ({ message }) => {

    const isUser = message.sender === "user";

    return (

        <div
            className={`flex mb-5 ${
                isUser ? "justify-end" : "justify-start"
            }`}
        >

            {!isUser && (

                <div className="w-10 h-10 rounded-full bg-green-600 text-white flex items-center justify-center mr-3 font-bold">

                    🤖

                </div>

            )}

            <div
                className={`max-w-[70%] px-5 py-3 rounded-2xl shadow ${
                    isUser
                        ? "bg-blue-600 text-white rounded-br-sm"
                        : "bg-white border rounded-bl-sm"
                }`}
            >

                <p className="whitespace-pre-wrap">

                    {message.text}

                </p>

            </div>

            {isUser && (

                <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center ml-3 font-bold">

                    👤

                </div>

            )}

        </div>

    );

};

export default MessageBubble;