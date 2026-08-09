import { useLocation, useNavigate } from "react-router-dom";
import { CalendarDays, Target, Flame, Dumbbell, Wind, ArrowLeft, AlertCircle } from "lucide-react";

const WorkoutDetails = () => {

    const { state } = useLocation();
    const navigate = useNavigate();

    const workout = state?.workout;

    if (!workout) {
        return (
            <div
                className="min-h-screen flex items-center justify-center px-4 font-body"
                style={{ backgroundColor: "#F4F7F2" }}
            >

                <style>{`
                    @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&display=swap');
                    .font-display { font-family: 'Space Grotesk', sans-serif; }
                    .font-body { font-family: 'Inter', sans-serif; }
                `}</style>

                <div
                    className="text-center rounded-2xl shadow-sm p-8 sm:p-10 max-w-md"
                    style={{ backgroundColor: "#FFFFFF", border: "1px solid #E4E9E1" }}
                >

                    <div
                        className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
                        style={{ backgroundColor: "#FBEAEA" }}
                    >

                        <AlertCircle size={26} style={{ color: "#B3423C" }} />

                    </div>

                    <h2 className="font-display text-xl sm:text-2xl font-bold" style={{ color: "#16423C" }}>

                        Workout not found

                    </h2>

                    <p className="mt-2 text-sm sm:text-base" style={{ color: "#6B7A73" }}>

                        Open this workout from your history to view its details.

                    </p>

                    <button
                        onClick={() => navigate("/history")}
                        className="mt-6 inline-flex items-center gap-2 text-white px-5 py-2.5 rounded-lg text-sm sm:text-base font-medium transition hover:opacity-90"
                        style={{ backgroundColor: "#16423C" }}
                    >
                        <ArrowLeft size={16} />
                        Back to History
                    </button>

                </div>

            </div>
        );
    }

    return (

        <div
            className="min-h-screen py-6 sm:py-10 font-body"
            style={{ backgroundColor: "#F4F7F2" }}
        >

            {/* Font import — move to index.html for production */}

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&display=swap');
                .font-display { font-family: 'Space Grotesk', sans-serif; }
                .font-body { font-family: 'Inter', sans-serif; }
            `}</style>

            <div className="max-w-6xl mx-auto px-3 sm:px-6">

                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-white px-4 sm:px-5 py-2 rounded-lg mb-6 sm:mb-8 text-sm sm:text-base font-medium transition hover:opacity-90"
                    style={{ backgroundColor: "#16423C" }}
                >
                    <ArrowLeft size={16} />
                    Back
                </button>

                <div className="flex items-center justify-center gap-2 mb-8 sm:mb-10">

                    <Dumbbell size={24} style={{ color: "#16423C" }} />

                    <h1 className="font-display text-2xl sm:text-4xl font-bold text-center" style={{ color: "#16423C" }}>

                        Your Workout Plan

                    </h1>

                </div>

                {workout.workoutPlan.days.map((day, index) => (

                    <div
                        key={index}
                        className="rounded-3xl shadow-sm overflow-hidden mb-6 sm:mb-8"
                        style={{ backgroundColor: "#FFFFFF", border: "1px solid #E4E9E1" }}
                    >

                        {/* Header */}

                        <div
                            className="text-white p-5 sm:p-6"
                            style={{ backgroundColor: "#16423C" }}
                        >

                            <div className="flex items-center gap-2">

                                <CalendarDays size={22} />

                                <h2 className="font-display text-xl sm:text-2xl font-bold">

                                    {day.day}

                                </h2>

                            </div>

                            <div className="flex items-center gap-1.5 mt-2 text-sm sm:text-base" style={{ color: "#C7DCC4" }}>

                                <Target size={15} />

                                {day.focus}

                            </div>

                        </div>

                        <div className="p-5 sm:p-8">

                            {/* Warm-up */}

                            <div
                                className="rounded-2xl p-5 sm:p-6"
                                style={{ backgroundColor: "#FFF8E8", border: "1px solid #F3E4B8" }}
                            >

                                <h3
                                    className="flex items-center gap-2 text-base sm:text-xl font-bold"
                                    style={{ color: "#8A6D1D" }}
                                >
                                    <Flame size={18} />
                                    Warm-up
                                </h3>

                                <p className="mt-3 text-sm sm:text-base" style={{ color: "#4A4A3F" }}>

                                    {day.warmup}

                                </p>

                            </div>

                            {/* Exercises */}

                            <div className="mt-6 sm:mt-8">

                                <h3
                                    className="font-display flex items-center gap-2 text-lg sm:text-2xl font-bold mb-4 sm:mb-6"
                                    style={{ color: "#16423C" }}
                                >
                                    <Dumbbell size={20} />
                                    Exercises
                                </h3>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">

                                    {day.exercises.map((exercise, i) => (

                                        <div
                                            key={i}
                                            className="rounded-2xl p-5 sm:p-6"
                                            style={{ backgroundColor: "#F4F7F2", border: "1px solid #E4E9E1" }}
                                        >

                                            <h4 className="text-base sm:text-xl font-bold" style={{ color: "#16423C" }}>

                                                {exercise.name}

                                            </h4>

                                            <div className="mt-4 flex flex-wrap gap-2">

                                                <span
                                                    className="text-xs sm:text-sm px-3 py-1 rounded-full font-medium"
                                                    style={{ backgroundColor: "#EFF4EC", color: "#16423C" }}
                                                >
                                                    Sets: {exercise.sets}
                                                </span>

                                                <span
                                                    className="text-xs sm:text-sm px-3 py-1 rounded-full font-medium"
                                                    style={{ backgroundColor: "#EFF4EC", color: "#16423C" }}
                                                >
                                                    Reps: {exercise.reps}
                                                </span>

                                                <span
                                                    className="text-xs sm:text-sm px-3 py-1 rounded-full font-medium"
                                                    style={{ backgroundColor: "#EFF4EC", color: "#16423C" }}
                                                >
                                                    Rest: {exercise.rest}
                                                </span>

                                            </div>

                                        </div>

                                    ))}

                                </div>

                            </div>

                            {/* Cooldown */}

                            <div
                                className="mt-6 sm:mt-8 rounded-2xl p-5 sm:p-6"
                                style={{ backgroundColor: "#EFF4EC", border: "1px solid #DCE6D7" }}
                            >

                                <h3
                                    className="flex items-center gap-2 text-base sm:text-xl font-bold"
                                    style={{ color: "#16423C" }}
                                >
                                    <Wind size={18} />
                                    Cooldown
                                </h3>

                                <p className="mt-3 text-sm sm:text-base" style={{ color: "#1B221F" }}>

                                    {day.cooldown}

                                </p>

                            </div>

                        </div>

                    </div>

                ))}

            </div>

        </div>

    );

};

export default WorkoutDetails;