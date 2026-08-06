const ExerciseCard = ({ exercise }) => {
    return (
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition p-5">

            <h3 className="text-xl font-bold text-blue-600 mb-4">
                💪 {exercise.name}
            </h3>

            <div className="grid grid-cols-3 gap-4 text-center">

                <div className="bg-blue-50 rounded-lg p-3">
                    <p className="text-sm text-gray-500">Sets</p>
                    <p className="text-lg font-semibold">
                        {exercise.sets}
                    </p>
                </div>

                <div className="bg-green-50 rounded-lg p-3">
                    <p className="text-sm text-gray-500">Reps</p>
                    <p className="text-lg font-semibold">
                        {exercise.reps}
                    </p>
                </div>

                <div className="bg-yellow-50 rounded-lg p-3">
                    <p className="text-sm text-gray-500">Rest</p>
                    <p className="text-lg font-semibold">
                        {exercise.rest}
                    </p>
                </div>

            </div>

        </div>
    );
};

export default ExerciseCard;