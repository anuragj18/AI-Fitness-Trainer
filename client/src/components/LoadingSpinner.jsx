const LoadingSpinner = () => {
    return (
        <div className="authkit-card rounded-2xl p-10 mt-8 text-center">
            <div className="w-14 h-14 border-4 border-[#8AB4F8] border-t-transparent rounded-full animate-spin mx-auto" />

            <h2 className="font-display text-2xl font-bold mt-6 heading-gradient">
                Generating Your Plan...
            </h2>

            <p className="text-[#98A3B8] mt-3">
                Gemini AI is creating your personalized plan.
            </p>
        </div>
    );
};

export default LoadingSpinner;
