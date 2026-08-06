import { useLocation, useNavigate } from "react-router-dom";
const WorkoutDetails = () => {

    const { state } = useLocation();
    const navigate = useNavigate();

    const workout = state?.workout;

    if (!workout) {
        return (
            <div className="text-center mt-10">
                <h2 className="text-2xl font-bold">
                    Workout not found.
                </h2>

                <button
                    onClick={() => navigate("/history")}
                    className="mt-5 bg-blue-600 text-white px-5 py-2 rounded"
                >
                    Back
                </button>
            </div>
        );
    }

    return (

        <div className="max-w-6xl mx-auto py-10">

            <h1 className="text-4xl font-bold mb-8 text-center">
                Your Workout Plan
            </h1>

            {workout.workoutPlan.days.map((day, index) => (

                <div
                    key={index}
                    className="bg-white rounded-xl shadow-lg p-6 mb-8"
                >

                    <h2 className="text-2xl font-bold text-blue-600">
                        📅 {day.day}
                    </h2>

                    <p className="font-semibold mt-2">
                        🎯 {day.focus}
                    </p>

                    <div className="mt-4 bg-yellow-50 p-4 rounded">

                        <h3 className="font-bold">
                            🔥 Warm-up
                        </h3>

                        <p>{day.warmup}</p>

                    </div>

                    <div className="mt-5">

                        <h3 className="text-xl font-bold mb-4">
                            💪 Exercises
                        </h3>

                        {day.exercises.map((exercise, i) => (

                            <div
                                key={i}
                                className="border rounded-lg p-4 mb-3"
                            >

                                <h4 className="font-bold">
                                    {exercise.name}
                                </h4>

                                <p>Sets : {exercise.sets}</p>

                                <p>Reps : {exercise.reps}</p>

                                <p>Rest : {exercise.rest}</p>

                            </div>

                        ))}

                    </div>

                    <div className="bg-green-50 p-4 rounded mt-5">

                        <h3 className="font-bold">
                            🧘 Cooldown
                        </h3>

                        <p>{day.cooldown}</p>

                    </div>

                </div>

            ))}

        </div>

    );

};

export default WorkoutDetails;