import { useState } from "react";
import axios from "axios";
import LoadingSpinner from "../components/LoadingSpinner";
import { toast } from "react-toastify";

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

    return (

        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-10">

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="bg-white rounded-3xl shadow-xl p-6 md:p-10">

                    <div className="text-center">

                        <h1 className="text-3xl md:text-5xl font-bold text-gray-900">

                            🏋 AI Workout Generator

                        </h1>

                        <p className="text-gray-500 mt-3 text-lg">

                            Generate a personalized workout plan powered by AI.

                        </p>

                    </div>

                    <form

                        onSubmit={handleSubmit}

                        className="mt-10"

                    >

                        <fieldset

                            disabled={loading}

                            className="grid grid-cols-1 md:grid-cols-2 gap-6"

                        >

                            <input

                                type="number"

                                name="age"

                                placeholder="Age"

                                value={formData.age}

                                onChange={handleChange}

                                className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"

                            />

                            <select

                                name="gender"

                                value={formData.gender}

                                onChange={handleChange}

                                className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"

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

                                className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"

                            />

                            <input

                                type="number"

                                name="weight"

                                placeholder="Weight (kg)"

                                value={formData.weight}

                                onChange={handleChange}

                                className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"

                            />

                            <select

                                name="goal"

                                value={formData.goal}

                                onChange={handleChange}

                                className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"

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

                                className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"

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

                                    className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"

                                />

                            </div>

                            <div className="md:col-span-2">

                                <button

                                    type="submit"

                                    disabled={loading}

                                    className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white py-4 rounded-xl font-semibold transition"

                                >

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

                        <div className="mt-10 bg-blue-50 rounded-2xl p-8 text-center border border-blue-100">

                            <div className="text-6xl">

                                🏋

                            </div>

                            <h2 className="text-2xl font-bold mt-5">

                                Ready to Build Your Workout?

                            </h2>

                            <p className="text-gray-600 mt-4">

                                Complete the form above and our AI will generate a personalized workout plan based on your goals.

                            </p>

                        </div>

                    }

                </div>

                {workout && (

                    <div className="mt-14">

                        <div className="text-center mb-10">

                            <h2 className="text-4xl font-bold text-gray-900">

                                💪 Your Personalized AI Workout Plan

                            </h2>

                            <p className="text-gray-500 mt-3">

                                Generated specifically according to your fitness profile.

                            </p>

                        </div>

                        {

                            workout.workoutPlan.days.map((day, index) => (

                                <div

                                    key={index}

                                    className="bg-white rounded-3xl shadow-xl overflow-hidden mb-10"

                                >

                                    {/* Header */}

                                    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6">

                                        <h2 className="text-3xl font-bold">

                                            📅 {day.day}

                                        </h2>

                                        <p className="text-blue-100 mt-2">

                                            {day.focus}

                                        </p>

                                    </div>

                                    <div className="p-8">

                                        {/* Warmup */}

                                        <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6">

                                            <h3 className="text-xl font-bold text-yellow-700">

                                                🔥 Warm-up

                                            </h3>

                                            <p className="mt-3 text-gray-700">

                                                {day.warmup}

                                            </p>

                                        </div>

                                        {/* Exercises */}

                                        <div className="mt-8">

                                            <h3 className="text-2xl font-bold mb-6">

                                                💪 Exercises

                                            </h3>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                                                {

                                                    day.exercises.map((exercise, i) => (

                                                        <div

                                                            key={i}

                                                            className="rounded-2xl border border-gray-200 bg-gray-50 p-6 hover:shadow-lg transition"

                                                        >

                                                            <h4 className="text-xl font-bold text-blue-600">

                                                                {exercise.name}

                                                            </h4>

                                                            <div className="mt-5 space-y-2">

                                                                <p>

                                                                    <span className="font-semibold">

                                                                        Sets:

                                                                    </span>

                                                                    {" "}

                                                                    {exercise.sets}

                                                                </p>

                                                                <p>

                                                                    <span className="font-semibold">

                                                                        Reps:

                                                                    </span>

                                                                    {" "}

                                                                    {exercise.reps}

                                                                </p>

                                                                <p>

                                                                    <span className="font-semibold">

                                                                        Rest:

                                                                    </span>

                                                                    {" "}

                                                                    {exercise.rest}

                                                                </p>

                                                            </div>

                                                        </div>

                                                    ))

                                                }

                                            </div>

                                        </div>

                                        {/* Cooldown */}

                                        <div className="mt-8 bg-green-50 border border-green-200 rounded-2xl p-6">

                                            <h3 className="text-xl font-bold text-green-700">

                                                🧘 Cooldown

                                            </h3>

                                            <p className="mt-3 text-gray-700">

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