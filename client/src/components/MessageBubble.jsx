const MessageBubble = ({ message }) => {
    const isUser = message.sender === "user";

    return (
        <div className={`flex mb-5 ${isUser ? "justify-end" : "justify-start"}`}>
            {!isUser && (
                <div className="w-10 h-10 rounded-xl authkit-icon-tile text-[#C8DAF6] flex items-center justify-center mr-3 font-bold shrink-0">
                    🤖
                </div>
            )}

            <div
                className={`max-w-[75%] px-5 py-3.5 rounded-2xl shadow ${
                    isUser
                        ? "bg-gradient-to-b from-[#2A3754] to-[#1A2236] border border-[rgba(186,208,245,0.28)] text-[#EEF2F8] rounded-br-sm"
                        : "bg-[#0D121D] border border-[rgba(168,192,232,0.14)] text-[#E2EAF5] rounded-bl-sm"
                }`}
            >
                <p className="whitespace-pre-wrap text-sm sm:text-base leading-relaxed">
                    {message.text}
                </p>
            </div>

            {isUser && (
                <div className="w-10 h-10 rounded-xl authkit-icon-tile text-[#C8DAF6] flex items-center justify-center ml-3 font-bold shrink-0">
                    👤
                </div>
            )}
        </div>
    );
};

export default MessageBubble;
