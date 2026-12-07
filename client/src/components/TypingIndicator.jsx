const TypingIndicator = () => {
    return (
        <div className="flex justify-start mb-4">
            <div className="bg-[#121827] border border-[rgba(168,192,232,0.14)] rounded-2xl px-5 py-3 flex gap-2">
                <div className="w-2.5 h-2.5 bg-[#8AB4F8] rounded-full animate-bounce" />

                <div
                    className="w-2.5 h-2.5 bg-[#8AB4F8] rounded-full animate-bounce"
                    style={{ animationDelay: "0.2s" }}
                />

                <div
                    className="w-2.5 h-2.5 bg-[#8AB4F8] rounded-full animate-bounce"
                    style={{ animationDelay: "0.4s" }}
                />
            </div>
        </div>
    );
};

export default TypingIndicator;
