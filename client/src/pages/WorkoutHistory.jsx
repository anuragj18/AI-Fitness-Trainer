import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { History, Target, Dumbbell, CalendarDays, Eye, Trash2, Activity } from "lucide-react";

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
                `${import.meta.env.VITE_API_URL}/workout/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setWorkouts(workouts.filter((workout) => workout._id !== id));

            toast.success("Workout deleted successfully!");
        } catch (error) {
            console.log(error);
            toast.error("Failed to delete workout.");
        }
    };

    return (
        <div className="min-h-screen py-6 sm:py-10">
            <div className="max-w-4xl mx-auto px-3 sm:px-6 font-body">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                    <div className="flex items-center gap-3">
                        <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl authkit-icon-tile flex items-center justify-center shrink-0">
                            <History className="text-[#C8DAF6]" size={22} />
                        </div>

                        <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold heading-gradient">
                            Workout History
                        </h1>
                    </div>

                    <button
                        onClick={() => navigate("/tracker")}
                        className="btn-authkit-primary px-4 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 self-start sm:self-auto"
                    >
                        <Activity size={16} />
                        Open Workout Tracker
                    </button>
                </div>

                {workouts.length === 0 ? (
                    <div className="authkit-card rounded-2xl p-8 sm:p-10 text-center">
                        <div className="w-14 h-14 rounded-2xl authkit-icon-tile flex items-center justify-center mx-auto mb-4">
                            <Dumbbell size={26} className="text-[#C8DAF6]" />
                        </div>

                        <p className="text-base sm:text-lg text-[#98A3B8]">
                            No workouts found yet.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {workouts.map((workout) => (
                            <div
                                key={workout._id}
                                className="authkit-card-subtle rounded-2xl p-5 sm:p-6 transition hover:border-[rgba(186,208,245,0.3)]"
                            >
                                <div className="flex items-center gap-2">
                                    <Target size={18} className="text-[#8AB4F8]" />

                                    <h2 className="font-display text-lg sm:text-xl font-bold text-[#EEF2F8]">
                                        {workout.goal}
                                    </h2>
                                </div>

                                <div className="flex flex-wrap gap-x-6 gap-y-1 mt-3 text-sm sm:text-base text-[#CBD5E1]">
                                    <span>
                                        <strong className="text-[#EEF2F8]">Experience:</strong> {workout.experience}
                                    </span>

                                    <span>
                                        <strong className="text-[#EEF2F8]">Workout Days:</strong> {workout.workoutDays}
                                    </span>
                                </div>

                                <div className="flex items-center gap-1.5 mt-3 text-xs sm:text-sm text-[#98A3B8]">
                                    <CalendarDays size={13} />
                                    {new Date(workout.createdAt).toLocaleDateString()}
                                </div>

                                <div className="flex gap-3 mt-5">
                                    <button
                                        onClick={() =>
                                            navigate("/history/details", {
                                                state: { workout }
                                            })
                                        }
                                        className="btn-authkit-glass flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg text-sm sm:text-base font-medium"
                                    >
                                        <Eye size={15} />
                                        View Workout
                                    </button>

                                    <button
                                        onClick={() => deleteWorkout(workout._id)}
                                        className="flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg text-sm sm:text-base font-medium transition hover:opacity-90 bg-[rgba(248,113,113,0.12)] text-[#FCA5A5] border border-[rgba(248,113,113,0.25)]"
                                    >
                                        <Trash2 size={15} />
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default WorkoutHistory;
