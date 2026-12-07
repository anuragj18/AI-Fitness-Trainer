import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { History, Target, Utensils, CalendarDays, Eye, Trash2 } from "lucide-react";

const DietHistory = () => {
    const [diets, setDiets] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchHistory();
    }, []);

    const fetchHistory = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await axios.get(
                `${import.meta.env.VITE_API_URL}/diet/history`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setDiets(response.data.diets);
        } catch (error) {
            console.log(error);
        }
    };

    const deleteDiet = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this diet plan?"
        );

        if (!confirmDelete) return;

        try {
            const token = localStorage.getItem("token");

            await axios.delete(
                `${import.meta.env.VITE_API_URL}/diet/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setDiets(diets.filter((diet) => diet._id !== id));

            toast.success("Diet deleted successfully!");
        } catch (error) {
            console.log(error);
            toast.error("Failed to delete diet.");
        }
    };

    return (
        <div className="min-h-screen py-6 sm:py-10">
            <div className="max-w-4xl mx-auto px-3 sm:px-6 font-body">
                {/* Header */}
                <div className="flex items-center gap-3 mb-8">
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl authkit-icon-tile flex items-center justify-center shrink-0">
                        <History className="text-[#C8DAF6]" size={22} />
                    </div>

                    <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold heading-gradient">
                        Diet History
                    </h1>
                </div>

                {diets.length === 0 ? (
                    <div className="authkit-card rounded-2xl p-8 sm:p-10 text-center">
                        <div className="w-14 h-14 rounded-2xl authkit-icon-tile flex items-center justify-center mx-auto mb-4">
                            <Utensils size={26} className="text-[#C8DAF6]" />
                        </div>

                        <p className="text-base sm:text-lg text-[#98A3B8]">
                            No diet plans found yet.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {diets.map((diet) => (
                            <div
                                key={diet._id}
                                className="authkit-card-subtle rounded-2xl p-5 sm:p-6 transition hover:border-[rgba(186,208,245,0.3)]"
                            >
                                <div className="flex items-center gap-2">
                                    <Target size={18} className="text-[#8AB4F8]" />

                                    <h2 className="font-display text-lg sm:text-xl font-bold text-[#EEF2F8]">
                                        {diet.goal}
                                    </h2>
                                </div>

                                <div className="flex flex-wrap gap-x-6 gap-y-1 mt-3 text-sm sm:text-base text-[#CBD5E1]">
                                    <span>
                                        <strong className="text-[#EEF2F8]">Preference:</strong> {diet.dietPreference}
                                    </span>

                                    <span>
                                        <strong className="text-[#EEF2F8]">Meals/Day:</strong> {diet.mealsPerDay}
                                    </span>
                                </div>

                                <div className="flex items-center gap-1.5 mt-3 text-xs sm:text-sm text-[#98A3B8]">
                                    <CalendarDays size={13} />
                                    {new Date(diet.createdAt).toLocaleDateString()}
                                </div>

                                <div className="flex gap-3 mt-5">
                                    <button
                                        onClick={() => navigate(`/diet/${diet._id}`)}
                                        className="btn-authkit-glass flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg text-sm sm:text-base font-medium"
                                    >
                                        <Eye size={15} />
                                        View Diet
                                    </button>

                                    <button
                                        onClick={() => deleteDiet(diet._id)}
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

export default DietHistory;
