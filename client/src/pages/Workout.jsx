import { useState } from "react";
import axios from "axios";
import LoadingSpinner from "../components/LoadingSpinner";
import { toast } from "react-toastify";
import { Dumbbell, Sparkles, CalendarDays, Flame, Wind } from "lucide-react";

const Workout = () => {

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

    const inputStyle = {
        backgroundColor: "#F4F7F2",
        border: "1px solid #DCE6D7",
        color: "#1B221F"
    };

    const focusHandlers = {
        onFocus: (e) => (e.target.style.borderColor = "#16423C"),
        onBlur: (e) => (e.target.style.borderColor = "#DCE6D7")
    };

    return (

        <div
            className="min-h-screen py-6 sm:py-10"
            style={{ backgroundColor: "#F4F7F2" }}
        >

            {/* Font import — move to index.html for production */}

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&display=swap');
                .font-display { font-family: 'Space Grotesk', sans-serif; }
                .font-body { font-family: 'Inter', sans-serif; }
            `}</style>

            <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 font-body">

                <div

                    className="rounded-3xl shadow-sm p-5 sm:p-10"

                    style={{ backgroundColor: "#FFFFFF", border: "1px solid #E4E9E1" }}

                >

                    <div className="flex flex-col items-center text-center">

                        <div

                            className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"

                            style={{ backgroundColor: "#16423C" }}

                        >

                            <Dumbbell className="text-white" size={26} />

                        </div>

                        <h1

                            className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold"

                            style={{ color: "#16423C" }}

                        >

                            AI Workout Generator

                        </h1>

                        <p className="mt-3 text-sm sm:text-lg max-w-xl" style={{ color: "#6B7A73" }}>

                            Generate a personalized workout plan powered by AI.

                        </p>

                    </div>

                    <form

                        onSubmit={handleSubmit}

                        className="mt-8 sm:mt-10"

                    >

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

                                style={inputStyle}

                                {...focusHandlers}

                            />

                            <select

                                name="gender"

                                value={formData.gender}

                                onChange={handleChange}

                                className={inputClass}

                                style={inputStyle}

                                {...focusHandlers}

                            >

                                <option value="">

                                    Select Gender

                                </option>

                                <option>

                                    Male

                                </option>

                                <option>

                                    Female

                                </option>

                            </select>

                            <input

                                type="number"

                                name="height"

                                placeholder="Height (cm)"

                                value={formData.height}

                                onChange={handleChange}

                                className={inputClass}

                                style={inputStyle}

                                {...focusHandlers}

                            />

                            <input

                                type="number"

                                name="weight"

                                placeholder="Weight (kg)"

                                value={formData.weight}

                                onChange={handleChange}

                                className={inputClass}

                                style={inputStyle}

                                {...focusHandlers}

                            />

                            <select

                                name="goal"

                                value={formData.goal}

                                onChange={handleChange}

                                className={inputClass}

                                style={inputStyle}

                                {...focusHandlers}

                            >

                                <option value="">

                                    Select Goal

                                </option>

                                <option>

                                    Muscle Gain

                                </option>

                                <option>

                                    Fat Loss

                                </option>

                                <option>

                                    Strength

                                </option>

                                <option>

                                    General Fitness

                                </option>

                            </select>

                            <select

                                name="experience"

                                value={formData.experience}

                                onChange={handleChange}

                                className={inputClass}

                                style={inputStyle}

                                {...focusHandlers}

                            >

                                <option value="">

                                    Experience

                                </option>

                                <option>

                                    Beginner

                                </option>

                                <option>

                                    Intermediate

                                </option>

                                <option>

                                    Advanced

                                </option>

                            </select>

                            <div className="md:col-span-2">

                                <input

                                    type="number"

                                    name="workoutDays"

                                    placeholder="Workout Days Per Week"

                                    value={formData.workoutDays}

                                    onChange={handleChange}

                                    className={inputClass}

                                    style={inputStyle}

                                    {...focusHandlers}

                                />

                            </div>

                            <div className="md:col-span-2">

                                <button

                                    type="submit"

                                    disabled={loading}

                                    className="w-full flex items-center justify-center gap-2 text-white py-3.5 sm:py-4 rounded-xl font-semibold transition disabled:opacity-50"

                                    style={{ backgroundColor: "#16423C" }}

                                >

                                    <Sparkles size={18} />

                                    {

                                        loading

                                            ?

                                            "Generating Workout..."

                                            :

                                            "Generate AI Workout"

                                    }

                                </button>

                            </div>

                        </fieldset>

                    </form>

                    {

                        loading &&

                        <div className="mt-8">

                            <LoadingSpinner />

                        </div>

                    }

                    {

                        !loading &&

                        !workout &&

                        <div

                            className="mt-8 sm:mt-10 rounded-2xl p-6 sm:p-8 text-center"

                            style={{ backgroundColor: "#EFF4EC", border: "1px solid #DCE6D7" }}

                        >

                            <div

                                className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"

                                style={{ backgroundColor: "#FFFFFF" }}

                            >

                                <Dumbbell size={26} style={{ color: "#16423C" }} />

                            </div>

                            <h2

                                className="font-display text-xl sm:text-2xl font-bold"

                                style={{ color: "#16423C" }}

                            >

                                Ready to Build Your Workout?

                            </h2>

                            <p className="mt-3 text-sm sm:text-base" style={{ color: "#6B7A73" }}>

                                Complete the form above and our AI will generate a personalized workout plan based on your goals.

                            </p>

                        </div>

                    }

                </div>

                {workout && (

                    <div className="mt-10 sm:mt-14">

                        <div className="text-center mb-8 sm:mb-10">

                            <div className="flex items-center justify-center gap-2">

                                <Dumbbell size={24} style={{ color: "#16423C" }} />

                                <h2

                                    className="font-display text-2xl sm:text-4xl font-bold"

                                    style={{ color: "#16423C" }}

                                >

                                    Your Personalized AI Workout Plan

                                </h2>

                            </div>

                            <p className="mt-3 text-sm sm:text-base" style={{ color: "#6B7A73" }}>

                                Generated specifically according to your fitness profile.

                            </p>

                        </div>

                        {

                            workout.workoutPlan.days.map((day, index) => (

                                <div

                                    key={index}

                                    className="rounded-3xl shadow-sm overflow-hidden mb-6 sm:mb-10"

                                    style={{ backgroundColor: "#FFFFFF", border: "1px solid #E4E9E1" }}

                                >

                                    {/* Header */}

                                    <div

                                        className="text-white p-5 sm:p-6"

                                        style={{ backgroundColor: "#16423C" }}

                                    >

                                        <div className="flex items-center gap-2">

                                            <CalendarDays size={22} />

                                            <h2 className="font-display text-xl sm:text-3xl font-bold">

                                                {day.day}

                                            </h2>

                                        </div>

                                        <p className="mt-2 text-sm sm:text-base" style={{ color: "#C7DCC4" }}>

                                            {day.focus}

                                        </p>

                                    </div>

                                    <div className="p-5 sm:p-8">

                                        {/* Warmup */}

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

                                                {

                                                    day.exercises.map((exercise, i) => (

                                                        <div

                                                            key={i}

                                                            className="rounded-2xl p-5 sm:p-6 transition hover:shadow-md"

                                                            style={{ backgroundColor: "#F4F7F2", border: "1px solid #E4E9E1" }}

                                                        >

                                                            <h4

                                                                className="text-base sm:text-xl font-bold"

                                                                style={{ color: "#16423C" }}

                                                            >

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

                                                    ))

                                                }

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

                            ))

                        }

                    </div>

                )}
            </div>
        </div>
    );
};

export default Workout;