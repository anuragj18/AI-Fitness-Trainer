import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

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

            <div className="text-center mt-10 text-2xl">

                Loading Diet...

            </div>

        );

    }

    const plan = diet.dietPlan.dietPlan;

    return (

        <div className="max-w-6xl mx-auto p-8">

            <button
                onClick={() => navigate(-1)}
                className="bg-gray-700 text-white px-5 py-2 rounded-lg mb-8"
            >
                ← Back
            </button>

            <h1 className="text-4xl font-bold mb-8">
                🥗 AI Diet Plan
            </h1>

            <div className="grid md:grid-cols-2 gap-6">

                <div className="bg-white rounded-xl shadow-lg p-6">
                    <h2 className="text-2xl font-bold mb-4">
                        🍳 Breakfast
                    </h2>

                    <ul className="list-disc ml-6">

                        {plan.Breakfast?.map((item, index) => (

                            <li key={index}>
                                {item}
                            </li>

                        ))}

                    </ul>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-6">
                    <h2 className="text-2xl font-bold mb-4">
                        🍛 Lunch
                    </h2>

                    <ul className="list-disc ml-6">

                        {plan.Lunch?.map((item, index) => (

                            <li key={index}>
                                {item}
                            </li>

                        ))}

                    </ul>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-6">
                    <h2 className="text-2xl font-bold mb-4">
                        🍎 Snack
                    </h2>

                    <ul className="list-disc ml-6">

                        {plan.Snack?.map((item, index) => (

                            <li key={index}>
                                {item}
                            </li>

                        ))}

                    </ul>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-6">
                    <h2 className="text-2xl font-bold mb-4">
                        🌙 Dinner
                    </h2>

                    <ul className="list-disc ml-6">

                        {plan.Dinner?.map((item, index) => (

                            <li key={index}>
                                {item}
                            </li>

                        ))}

                    </ul>
                </div>

            </div>

        </div>

    );

};

export default DietDetails;