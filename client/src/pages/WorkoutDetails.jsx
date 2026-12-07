import { useLocation, useNavigate } from "react-router-dom";
import { CalendarDays, Target, Flame, Dumbbell, Wind, ArrowLeft, AlertCircle, Activity } from "lucide-react";

const WorkoutDetails = () => {
    const { state } = useLocation();
    const navigate = useNavigate();

    const workout = state?.workout;

    if (!workout) {
        return (
            <div className="min-h-screen flex items-center justify-center px-4 font-body">
                <div className="authkit-card text-center rounded-2xl p-8 sm:p-10 max-w-md">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 bg-[rgba(248,113,113,0.12)] border border-[rgba(248,113,113,0.25)]">
                        <AlertCircle size={26} className="text-[#FCA5A5]" />
                    </div>

                    <h2 className="font-display text-xl sm:text-2xl font-bold text-[#EEF2F8]">
                        Workout not found
                    </h2>

                    <p className="mt-2 text-sm sm:text-base text-[#98A3B8]">
                        Open this workout from your history to view its details.
                    </p>

                    <button
                        onClick={() => navigate("/history")}
                        className="btn-authkit-glass mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm sm:text-base font-medium"
                    >
                        <ArrowLeft size={16} />
                        Back to History
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen py-6 sm:py-10 font-body">
            <div className="max-w-6xl mx-auto px-3 sm:px-6">
                <button
                    onClick={() => navigate(-1)}
                    className="btn-authkit-glass flex items-center gap-2 px-4 sm:px-5 py-2 rounded-lg mb-6 sm:mb-8 text-sm sm:text-base font-medium"
                >
                    <ArrowLeft size={16} />
                    Back
                </button>

                <div className="flex items-center justify-center gap-2.5 mb-8 sm:mb-10">
                    <Dumbbell size={24} className="text-[#8AB4F8]" />

                    <h1 className="font-display text-2xl sm:text-4xl font-bold text-center heading-gradient">
                        Your Workout Plan
                    </h1>
                </div>

                {workout.workoutPlan.days.map((day, index) => (
                    <div
                        key={index}
                        className="authkit-card rounded-3xl overflow-hidden mb-6 sm:mb-8"
                    >
                        {/* Header */}
                        <div className="p-5 sm:p-6 bg-gradient-to-r from-[#1A2236] to-[#111625] border-b border-[rgba(168,192,232,0.16)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                            <div>
                                <div className="flex items-center gap-2.5">
                                    <CalendarDays size={22} className="text-[#8AB4F8]" />

                                    <h2 className="font-display text-xl sm:text-2xl font-bold heading-gradient">
                                        {day.day}
                                    </h2>
                                </div>

                                <div className="flex items-center gap-1.5 mt-2 text-sm sm:text-base text-[#B8D0F8]">
                                    <Target size={15} />
                                    {day.focus}
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={() =>
                                    navigate("/tracker", {
                                        state: {
                                            prefillDay: day,
                                            planId: workout._id,
                                            goal: workout.goal
                                        }
                                    })
                                }
                                className="btn-authkit-primary px-4 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 self-start sm:self-auto"
                            >
                                <Activity size={16} />
                                Track This Day
                            </button>
                        </div>

                        <div className="p-5 sm:p-8">
                            {/* Warm-up */}
                            <div className="rounded-2xl p-5 sm:p-6 bg-[#111726] border border-[rgba(138,180,248,0.2)]">
                                <h3 className="flex items-center gap-2 text-base sm:text-xl font-bold text-[#B8D0F8]">
                                    <Flame size={18} className="text-[#8AB4F8]" />
                                    Warm-up
                                </h3>

                                <p className="mt-3 text-sm sm:text-base text-[#DCE5F2]">
                                    {day.warmup}
                                </p>
                            </div>

                            {/* Exercises */}
                            <div className="mt-6 sm:mt-8">
                                <h3 className="font-display flex items-center gap-2 text-lg sm:text-2xl font-bold mb-4 sm:mb-6 text-[#EEF2F8]">
                                    <Dumbbell size={20} className="text-[#8AB4F8]" />
                                    Exercises
                                </h3>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                                    {day.exercises.map((exercise, i) => (
                                        <div
                                            key={i}
                                            className="authkit-card-subtle rounded-2xl p-5 sm:p-6"
                                        >
                                            <h4 className="text-base sm:text-xl font-bold text-[#EEF2F8]">
                                                {exercise.name}
                                            </h4>

                                            <div className="mt-4 flex flex-wrap gap-2">
                                                <span className="text-xs sm:text-sm px-3 py-1 rounded-full font-medium bg-[#161D2F] text-[#DCE6F5] border border-[rgba(168,192,232,0.16)]">
                                                    Sets: {exercise.sets}
                                                </span>

                                                <span className="text-xs sm:text-sm px-3 py-1 rounded-full font-medium bg-[#161D2F] text-[#DCE6F5] border border-[rgba(168,192,232,0.16)]">
                                                    Reps: {exercise.reps}
                                                </span>

                                                <span className="text-xs sm:text-sm px-3 py-1 rounded-full font-medium bg-[#161D2F] text-[#DCE6F5] border border-[rgba(168,192,232,0.16)]">
                                                    Rest: {exercise.rest}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Cooldown */}
                            <div className="mt-6 sm:mt-8 rounded-2xl p-5 sm:p-6 bg-[#0E1320] border border-[rgba(168,192,232,0.14)]">
                                <h3 className="flex items-center gap-2 text-base sm:text-xl font-bold text-[#EEF2F8]">
                                    <Wind size={18} className="text-[#8AB4F8]" />
                                    Cooldown
                                </h3>

                                <p className="mt-3 text-sm sm:text-base text-[#CBD5E1]">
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
