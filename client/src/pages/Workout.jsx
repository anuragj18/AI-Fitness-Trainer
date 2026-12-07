import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import LoadingSpinner from "../components/LoadingSpinner";
import { toast } from "react-toastify";
import { Dumbbell, Sparkles, CalendarDays, Flame, Wind, Activity } from "lucide-react";

const Workout = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        age: "",
        gender: "",
        height: "",
        weight: "",
        goal: "",
        experience: "",
        workoutDays: ""
    });

    const [loading, setLoading] = useState(false);
    const [workout, setWorkout] = useState(null);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (loading) return;

        if (formData.age < 16 || formData.age > 80) {
            toast.warning("Age must be between 16 and 80.");
            return;
        }

        if (formData.height < 120 || formData.height > 250) {
            toast.warning("Height must be between 120 cm and 250 cm.");
            return;
        }

        if (formData.weight < 30 || formData.weight > 250) {
            toast.warning("Weight must be between 30 kg and 250 kg.");
            return;
        }

        if (formData.workoutDays < 1 || formData.workoutDays > 7) {
            toast.warning("Workout days must be between 1 and 7.");
            return;
        }

        setLoading(true);

        try {
            const token = localStorage.getItem("token");

            const response = await axios.post(
                `${import.meta.env.VITE_API_URL}/workout/create`,
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setWorkout(response.data.workout);

            toast.success("Workout generated successfully! 💪");

            setTimeout(() => {
                window.scrollTo({
                    top: document.body.scrollHeight,
                    behavior: "smooth"
                });
            }, 200);
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Workout generation failed."
            );
        } finally {
            setLoading(false);
        }
    };

    const inputClass = "w-full rounded-xl px-4 py-3 text-sm sm:text-base outline-none transition";

    return (
        <div className="min-h-screen py-6 sm:py-10">
            <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 font-body">
                <div className="authkit-card rounded-3xl p-5 sm:p-10 relative">
                    <span className="absolute top-3.5 left-3.5 w-1 h-1 rounded-full bg-white/30" />
                    <span className="absolute top-3.5 right-3.5 w-1 h-1 rounded-full bg-white/30" />

                    <div className="flex flex-col items-center text-center">
                        <div className="w-14 h-14 rounded-2xl authkit-icon-tile flex items-center justify-center mb-4">
                            <Dumbbell className="text-[#C8DAF6]" size={26} />
                        </div>

                        <h1 className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold heading-gradient">
                            AI Workout Generator
                        </h1>

                        <p className="mt-3 text-sm sm:text-lg max-w-xl text-[#98A3B8]">
                            Generate a personalized workout plan powered by AI.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="mt-8 sm:mt-10">
                        <fieldset
                            disabled={loading}
                            className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6"
                        >
                            <input
                                type="number"
                                name="age"
                                placeholder="Age"
                                value={formData.age}
                                onChange={handleChange}
                                className={inputClass}
                            />

                            <select
                                name="gender"
                                value={formData.gender}
                                onChange={handleChange}
                                className={inputClass}
                            >
                                <option value="">Select Gender</option>
                                <option>Male</option>
                                <option>Female</option>
                            </select>

                            <input
                                type="number"
                                name="height"
                                placeholder="Height (cm)"
                                value={formData.height}
                                onChange={handleChange}
                                className={inputClass}
                            />

                            <input
                                type="number"
                                name="weight"
                                placeholder="Weight (kg)"
                                value={formData.weight}
                                onChange={handleChange}
                                className={inputClass}
                            />

                            <select
                                name="goal"
                                value={formData.goal}
                                onChange={handleChange}
                                className={inputClass}
                            >
                                <option value="">Select Goal</option>
                                <option>Muscle Gain</option>
                                <option>Fat Loss</option>
                                <option>Strength</option>
                                <option>General Fitness</option>
                            </select>

                            <select
                                name="experience"
                                value={formData.experience}
                                onChange={handleChange}
                                className={inputClass}
                            >
                                <option value="">Experience</option>
                                <option>Beginner</option>
                                <option>Intermediate</option>
                                <option>Advanced</option>
                            </select>

                            <div className="md:col-span-2">
                                <input
                                    type="number"
                                    name="workoutDays"
                                    placeholder="Workout Days Per Week"
                                    value={formData.workoutDays}
                                    onChange={handleChange}
                                    className={inputClass}
                                />
                            </div>

                            <div className="md:col-span-2">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="btn-authkit-primary w-full flex items-center justify-center gap-2 py-3.5 sm:py-4 rounded-xl font-semibold disabled:opacity-50"
                                >
                                    <Sparkles size={18} />
                                    {loading ? "Generating Workout..." : "Generate AI Workout"}
                                </button>
                            </div>
                        </fieldset>
                    </form>

                    {loading && (
                        <div className="mt-8">
                            <LoadingSpinner />
                        </div>
                    )}

                    {!loading && !workout && (
                        <div className="mt-8 sm:mt-10 authkit-card-subtle rounded-2xl p-6 sm:p-8 text-center">
                            <div className="w-14 h-14 rounded-2xl authkit-icon-tile flex items-center justify-center mx-auto mb-4">
                                <Dumbbell size={26} className="text-[#C8DAF6]" />
                            </div>

                            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#EEF2F8]">
                                Ready to Build Your Workout?
                            </h2>

                            <p className="mt-3 text-sm sm:text-base text-[#98A3B8]">
                                Complete the form above and our AI will generate a personalized workout plan based on your goals.
                            </p>
                        </div>
                    )}
                </div>

                {workout && (
                    <div className="mt-10 sm:mt-14">
                        <div className="text-center mb-8 sm:mb-10">
                            <div className="flex items-center justify-center gap-2">
                                <Dumbbell size={24} className="text-[#8AB4F8]" />
                                <h2 className="font-display text-2xl sm:text-4xl font-bold heading-gradient">
                                    Your Personalized AI Workout Plan
                                </h2>
                            </div>

                            <p className="mt-3 text-sm sm:text-base text-[#98A3B8]">
                                Generated specifically according to your fitness profile.
                            </p>
                        </div>

                        {workout.workoutPlan.days.map((day, index) => (
                            <div
                                key={index}
                                className="authkit-card rounded-3xl overflow-hidden mb-6 sm:mb-10"
                            >
                                {/* Header */}
                                <div className="p-5 sm:p-6 bg-gradient-to-r from-[#1A2236] to-[#111625] border-b border-[rgba(168,192,232,0.16)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                                    <div>
                                        <div className="flex items-center gap-2.5">
                                            <CalendarDays size={22} className="text-[#8AB4F8]" />
                                            <h2 className="font-display text-xl sm:text-3xl font-bold heading-gradient">
                                                {day.day}
                                            </h2>
                                        </div>

                                        <p className="mt-2 text-sm sm:text-base text-[#B8D0F8]">
                                            {day.focus}
                                        </p>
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
                                    {/* Warmup */}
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
                                                    className="authkit-card-subtle rounded-2xl p-5 sm:p-6 transition hover:border-[rgba(186,208,245,0.3)]"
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
                )}
            </div>
        </div>
    );
};

export default Workout;
