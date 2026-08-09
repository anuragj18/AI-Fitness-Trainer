import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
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

            alert("Failed to fetch diet.");

        }

    };

    if (!diet) {

        return (

            <div
                className="min-h-screen flex items-center justify-center"
                style={{ backgroundColor: "#F4F7F2" }}
            >

                <div className="flex items-center gap-3 text-lg sm:text-xl" style={{ color: "#16423C" }}>

                    <Loader2 className="animate-spin" size={22} />

                    Loading Diet...

                </div>

            </div>

        );

    }

    const plan = diet.dietPlan.dietPlan;

    return (

        <div
            className="min-h-screen py-6 sm:py-10"
            style={{ backgroundColor: "#F4F7F2" }}
        >

            {/* Font import — move to index.html for production */}

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&display=swap');
                .font-display { font-family: 'Space Grotesk', sans-serif; }
                .font-body { font-family: 'Inter', sans-serif; }
            `}</style>

            <div className="max-w-6xl mx-auto px-3 sm:px-8 font-body">

                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-white px-4 sm:px-5 py-2 rounded-lg mb-6 sm:mb-8 text-sm sm:text-base font-medium transition hover:opacity-90"
                    style={{ backgroundColor: "#16423C" }}
                >
                    <ArrowLeft size={16} />
                    Back
                </button>

                <div className="flex items-center gap-3 mb-6 sm:mb-8">

                    <div

                        className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center shrink-0"

                        style={{ backgroundColor: "#16423C" }}

                    >

                        <UtensilsCrossed className="text-white" size={22} />

                    </div>

                    <h1

                        className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold"

                        style={{ color: "#16423C" }}

                    >

                        AI Diet Plan

                    </h1>

                </div>

                <div className="grid md:grid-cols-2 gap-4 sm:gap-6">

                    {

                        MEAL_ORDER.map((mealName) => (

                            <div
                                key={mealName}
                                className="rounded-2xl shadow-sm overflow-hidden"
                                style={{ backgroundColor: "#FFFFFF", border: "1px solid #E4E9E1" }}
                            >

                                <div

                                    className="px-5 sm:px-6 py-4"

                                    style={{ backgroundColor: "#16423C" }}

                                >

                                    <h2 className="font-display text-lg sm:text-2xl font-bold text-white">

                                        {MEAL_ICONS[mealName]} {mealName}

                                    </h2>

                                </div>

                                <div className="p-5 sm:p-6">

                                    {

                                        plan[mealName]?.length ? (

                                            <ul className="space-y-3">

                                                {

                                                    plan[mealName].map((item, index) => (

                                                        <li

                                                            key={index}

                                                            className="flex items-start gap-3"

                                                        >

                                                            <span

                                                                className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold"

                                                                style={{ backgroundColor: "#B4E24B", color: "#16423C" }}

                                                            >

                                                                ✓

                                                            </span>

                                                            <span className="text-sm sm:text-base leading-relaxed" style={{ color: "#1B221F" }}>

                                                                {item}

                                                            </span>

                                                        </li>

                                                    ))

                                                }

                                            </ul>

                                        ) : (

                                            <p className="text-sm" style={{ color: "#6B7A73" }}>

                                                No items listed for this meal.

                                            </p>

                                        )

                                    }

                                </div>

                            </div>

                        ))

                    }

                </div>

            </div>

        </div>

    );

};

export default DietDetails;