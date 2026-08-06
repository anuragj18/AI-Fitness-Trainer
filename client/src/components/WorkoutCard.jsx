import ExerciseCard from "./ExerciseCard";

const WorkoutCard = ({ day }) => {
    return (
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 mb-8">

            {/* Day Header */}
            <div className="border-b pb-4 mb-6">
                <h2 className="text-3xl font-bold text-blue-600">
                    📅 {day.day}
                </h2>

                <p className="text-lg text-gray-600 mt-2">
                    🎯 {day.focus}
                </p>
            </div>

            {/* Warm-up */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6">
                <h3 className="font-bold text-yellow-700 text-lg mb-2">
                    🔥 Warm-up
                </h3>

                <p className="text-gray-700">
                    {day.warmup}
                </p>
            </div>

            {/* Exercises */}
            <div>

                <h3 className="text-2xl font-bold mb-4">
                    💪 Exercises
                </h3>

                <div className="grid md:grid-cols-2 gap-5">

                    {day.exercises.map((exercise, index) => (
                        <ExerciseCard
                            key={index}
                            exercise={exercise}
                        />
                    ))}

                </div>

            </div>

            {/* Cooldown */}
            <div className="bg-green-50 border border-green-200 rounded-xl p-4 mt-8">

                <h3 className="font-bold text-green-700 text-lg mb-2">
                    🧘 Cooldown
                </h3>

                <p className="text-gray-700">
                    {day.cooldown}
                </p>

            </div>

        </div>
    );
};

export default WorkoutCard;