import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const WorkoutHistory = () => {

    const [workouts, setWorkouts] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchHistory();
    }, []);

    const fetchHistory = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await axios.get(
                `${import.meta.env.VITE_API_URL}/workout/history`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setWorkouts(response.data.workouts);

        } catch (error) {

            console.log(error);

        }

    };

    const deleteWorkout = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this workout?"
        );

        if (!confirmDelete) return;

        try {

            const token = localStorage.getItem("token");

            await axios.delete(
                `http://localhost:5000/api/workout/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setWorkouts(
                workouts.filter(
                    (workout) => workout._id !== id
                )
            );

            alert("Workout deleted successfully!");

        } catch (error) {

            console.log(error);

            alert("Failed to delete workout.");

        }

    };

    return (

        <div className="max-w-6xl mx-auto p-8">

            <h1 className="text-4xl font-bold mb-8">
                Workout History
            </h1>

            {

                workouts.map((workout) => (

                    <div
                        key={workout._id}
                        className="bg-white rounded-xl shadow p-5 mb-5"
                    >

                        <h2 className="text-xl font-bold">
                            🎯 {workout.goal}
                        </h2>

                        <p className="mt-2">
                            Experience: {workout.experience}
                        </p>

                        <p>
                            Workout Days: {workout.workoutDays}
                        </p>

                        <p className="text-gray-500 mt-2">
                            {new Date(workout.createdAt).toLocaleDateString()}
                        </p>

                        <div className="flex gap-3 mt-5">

                            <button
                                onClick={() =>
                                    navigate("/history/details", {
                                        state: { workout }
                                    })
                                }
                                className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
                            >
                                View Workout
                            </button>

                            <button
                                onClick={() => deleteWorkout(workout._id)}
                                className="bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700"
                            >
                                Delete
                            </button>

                        </div>

                    </div>

                ))

            }

        </div>

    );

};

export default WorkoutHistory;