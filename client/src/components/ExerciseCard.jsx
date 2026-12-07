const ExerciseCard = ({ exercise }) => {
    return (
        <div className="authkit-card-subtle rounded-2xl p-5 transition hover:border-[rgba(186,208,245,0.3)]">
            <h3 className="font-display text-xl font-bold text-[#EEF2F8] mb-4">
                💪 {exercise.name}
            </h3>

            <div className="grid grid-cols-3 gap-4 text-center">
                <div className="bg-[#0A0E17] border border-[rgba(168,192,232,0.12)] rounded-xl p-3">
                    <p className="text-xs uppercase tracking-wider text-[#98A3B8]">Sets</p>
                    <p className="text-lg font-semibold text-[#EEF2F8] mt-0.5">
                        {exercise.sets}
                    </p>
                </div>

                <div className="bg-[#0A0E17] border border-[rgba(168,192,232,0.12)] rounded-xl p-3">
                    <p className="text-xs uppercase tracking-wider text-[#98A3B8]">Reps</p>
                    <p className="text-lg font-semibold text-[#EEF2F8] mt-0.5">
                        {exercise.reps}
                    </p>
                </div>

                <div className="bg-[#0A0E17] border border-[rgba(168,192,232,0.12)] rounded-xl p-3">
                    <p className="text-xs uppercase tracking-wider text-[#98A3B8]">Rest</p>
                    <p className="text-lg font-semibold text-[#EEF2F8] mt-0.5">
                        {exercise.rest}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ExerciseCard;
