const TypingIndicator = () => {

    return (

        <div className="flex justify-start mb-4">

            <div className="bg-gray-200 rounded-2xl px-5 py-3 flex gap-2">

                <div className="w-3 h-3 bg-gray-600 rounded-full animate-bounce"></div>

                <div
                    className="w-3 h-3 bg-gray-600 rounded-full animate-bounce"
                    style={{ animationDelay: "0.2s" }}
                ></div>

                <div
                    className="w-3 h-3 bg-gray-600 rounded-full animate-bounce"
                    style={{ animationDelay: "0.4s" }}
                ></div>

            </div>

        </div>

    );

};

export default TypingIndicator;