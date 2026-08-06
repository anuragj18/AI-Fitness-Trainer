import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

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
                "http://localhost:5000/api/diet/history",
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

        <div className="max-w-6xl mx-auto p-8">

            <h1 className="text-4xl font-bold mb-8">
                🥗 Diet History
            </h1>

            {

                diets.length === 0 ? (

                    <div className="text-center text-gray-500 text-xl">

                        No Diet Plans Found

                    </div>

                ) : (

                    diets.map((diet) => (

                        <div
                            key={diet._id}
                            className="bg-white rounded-xl shadow-lg p-5 mb-5"
                        >

                            <h2 className="text-2xl font-bold">
                                🎯 {diet.goal}
                            </h2>

                            <p className="mt-2">
                                Preference : {diet.dietPreference}
                            </p>

                            <p>
                                Meals Per Day : {diet.mealsPerDay}
                            </p>

                            <p className="text-gray-500 mt-2">
                                {new Date(diet.createdAt).toLocaleDateString()}
                            </p>

                            <div className="flex gap-3 mt-5">

                                <button
                                    onClick={() => navigate(`/diet/${diet._id}`)}
                                    className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700"
                                >
                                    View Diet
                                </button>

                                <button
                                    onClick={() => deleteDiet(diet._id)}
                                    className="bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700"
                                >
                                    Delete
                                </button>

                            </div>

                        </div>

                    ))

                )

            }

        </div>

    );

};

export default DietHistory;