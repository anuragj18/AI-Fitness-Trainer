import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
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

            setDiets(
                diets.filter((diet) => diet._id !== id)
            );

            alert("Diet deleted successfully!");

        } catch (error) {

            console.log(error);

            alert("Failed to delete diet.");

        }

    };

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

            <div className="max-w-4xl mx-auto px-3 sm:px-6 font-body">

                {/* Header */}

                <div className="flex items-center gap-3 mb-8">

                    <div

                        className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center shrink-0"

                        style={{ backgroundColor: "#16423C" }}

                    >

                        <History className="text-white" size={22} />

                    </div>

                    <h1

                        className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold"

                        style={{ color: "#16423C" }}

                    >

                        Diet History

                    </h1>

                </div>

                {

                    diets.length === 0 ? (

                        <div

                            className="rounded-2xl p-8 sm:p-10 text-center"

                            style={{ backgroundColor: "#FFFFFF", border: "1px solid #E4E9E1" }}

                        >

                            <div

                                className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"

                                style={{ backgroundColor: "#EFF4EC" }}

                            >

                                <Utensils size={26} style={{ color: "#16423C" }} />

                            </div>

                            <p className="text-base sm:text-lg" style={{ color: "#6B7A73" }}>

                                No diet plans found yet.

                            </p>

                        </div>

                    ) : (

                        <div className="space-y-4">

                            {

                                diets.map((diet) => (

                                    <div
                                        key={diet._id}
                                        className="rounded-2xl shadow-sm p-5 sm:p-6"
                                        style={{ backgroundColor: "#FFFFFF", border: "1px solid #E4E9E1" }}
                                    >

                                        <div className="flex items-center gap-2">

                                            <Target size={18} style={{ color: "#16423C" }} />

                                            <h2

                                                className="font-display text-lg sm:text-xl font-bold"

                                                style={{ color: "#16423C" }}

                                            >

                                                {diet.goal}

                                            </h2>

                                        </div>

                                        <div

                                            className="flex flex-wrap gap-x-6 gap-y-1 mt-3 text-sm sm:text-base"

                                            style={{ color: "#1B221F" }}

                                        >

                                            <span>

                                                <strong style={{ color: "#16423C" }}>Preference:</strong> {diet.dietPreference}

                                            </span>

                                            <span>

                                                <strong style={{ color: "#16423C" }}>Meals/Day:</strong> {diet.mealsPerDay}

                                            </span>

                                        </div>

                                        <div

                                            className="flex items-center gap-1.5 mt-3 text-xs sm:text-sm"

                                            style={{ color: "#6B7A73" }}

                                        >

                                            <CalendarDays size={13} />

                                            {new Date(diet.createdAt).toLocaleDateString()}

                                        </div>

                                        <div className="flex gap-3 mt-5">

                                            <button
                                                onClick={() => navigate(`/diet/${diet._id}`)}
                                                className="flex items-center gap-1.5 text-white px-4 sm:px-5 py-2 rounded-lg text-sm sm:text-base font-medium transition hover:opacity-90"
                                                style={{ backgroundColor: "#16423C" }}
                                            >
                                                <Eye size={15} />
                                                View Diet
                                            </button>

                                            <button
                                                onClick={() => deleteDiet(diet._id)}
                                                className="flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg text-sm sm:text-base font-medium transition hover:opacity-90"
                                                style={{ backgroundColor: "#FBEAEA", color: "#B3423C" }}
                                            >
                                                <Trash2 size={15} />
                                                Delete
                                            </button>

                                        </div>

                                    </div>

                                ))

                            }

                        </div>

                    )

                }

            </div>

        </div>

    );

};

export default DietHistory;