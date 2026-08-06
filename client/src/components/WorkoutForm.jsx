import { useState } from "react";
import axios from "axios";

import WorkoutForm from "../components/WorkoutForm";
import WorkoutCard from "../components/WorkoutCard";
import LoadingSpinner from "../components/LoadingSpinner";

const Workout = () => {

    const [loading, setLoading] = useState(false);
    const [workout, setWorkout] = useState(null);

    const generateWorkout = async (formData) => {

        if (loading) return;

        try {

            setLoading(true);

            const token = localStorage.getItem("token");

            const response = await axios.post(
                `${import.meta.env.VITE_API_URL}/workout/create`,
                formData,
                {
                    headers: {
                        Authorization: token
                    }
                }
            );

            setWorkout(response.data.workout);

            setTimeout(() => {
                window.scrollTo({
                    top: document.body.scrollHeight,
                    behavior: "smooth"
                });
            }, 200);

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Workout generation failed."
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="min-h-screen bg-gray-100 py-10">

            <div className="max-w-6xl mx-auto px-4">

                <WorkoutForm
                    onGenerate={generateWorkout}
                    loading={loading}
                />

                {loading && <LoadingSpinner />}

                {!loading && !workout && (

                    <div className="bg-white rounded-xl shadow-lg p-10 text-center mt-8">

                        <h2 className="text-5xl">
                            🏋️
                        </h2>

                        <h3 className="text-2xl font-bold mt-4">
                            Ready to Build Your Workout?
                        </h3>

                        <p className="text-gray-500 mt-3">
                            Fill in your details above and let Gemini AI generate
                            your personalized workout plan.
                        </p>

                    </div>

                )}

                {workout?.workoutPlan?.days?.map((day, index) => (

                    <WorkoutCard
                        key={index}
                        day={day}
                    />

                ))}

            </div>

        </div>

    );

};

export default Workout;