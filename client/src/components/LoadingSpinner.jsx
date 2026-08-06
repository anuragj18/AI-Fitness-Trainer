const LoadingSpinner = () => {
    return (
        <div className="bg-white rounded-xl shadow-lg p-10 mt-8 text-center">

            <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>

            <h2 className="text-2xl font-bold mt-6">
                🤖 Generating Workout...
            </h2>

            <p className="text-gray-500 mt-3">
                Gemini AI is creating your personalized workout plan.
            </p>

        </div>
    );
};

export default LoadingSpinner;