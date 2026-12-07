import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { ArrowLeft, UtensilsCrossed, Loader2 } from "lucide-react";

const MEAL_ICONS = {
    Breakfast: "🍳",
    Lunch: "🍛",
    Snack: "🍎",
    Dinner: "🌙"
};

const MEAL_ORDER = ["Breakfast", "Lunch", "Snack", "Dinner"];

const DietDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [diet, setDiet] = useState(null);

    useEffect(() => {
        fetchDiet();
    }, []);

    const fetchDiet = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await axios.get(
                `${import.meta.env.VITE_API_URL}/diet/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setDiet(response.data.diet);
        } catch (error) {
            console.log(error);
            toast.error("Failed to fetch diet.");
        }
    };

    if (!diet) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="flex items-center gap-3 text-lg sm:text-xl text-[#EEF2F8]">
                    <Loader2 className="animate-spin text-[#8AB4F8]" size={22} />
                    Loading Diet...
                </div>
            </div>
        );
    }

    const plan = diet.dietPlan.dietPlan;

    return (
        <div className="min-h-screen py-6 sm:py-10">
            <div className="max-w-6xl mx-auto px-3 sm:px-8 font-body">
                <button
                    onClick={() => navigate(-1)}
                    className="btn-authkit-glass flex items-center gap-2 px-4 sm:px-5 py-2 rounded-lg mb-6 sm:mb-8 text-sm sm:text-base font-medium"
                >
                    <ArrowLeft size={16} />
                    Back
                </button>

                <div className="flex items-center gap-3 mb-6 sm:mb-8">
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl authkit-icon-tile flex items-center justify-center shrink-0">
                        <UtensilsCrossed className="text-[#C8DAF6]" size={22} />
                    </div>

                    <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold heading-gradient">
                        AI Diet Plan
                    </h1>
                </div>

                <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
                    {MEAL_ORDER.map((mealName) => (
                        <div
                            key={mealName}
                            className="authkit-card rounded-2xl overflow-hidden"
                        >
                            <div className="px-5 sm:px-6 py-4 bg-gradient-to-r from-[#1A2236] to-[#111625] border-b border-[rgba(168,192,232,0.16)]">
                                <h2 className="font-display text-lg sm:text-2xl font-bold heading-gradient">
                                    {MEAL_ICONS[mealName]} {mealName}
                                </h2>
                            </div>

                            <div className="p-5 sm:p-6">
                                {plan[mealName]?.length ? (
                                    <ul className="space-y-3">
                                        {plan[mealName].map((item, index) => (
                                            <li key={index} className="flex items-start gap-3">
                                                <span className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold bg-[#1A2338] text-[#8AB4F8] border border-[rgba(138,180,248,0.3)]">
                                                    ✓
                                                </span>

                                                <span className="text-sm sm:text-base leading-relaxed text-[#E2EAF5]">
                                                    {item}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="text-sm text-[#98A3B8]">
                                        No items listed for this meal.
                                    </p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default DietDetails;
