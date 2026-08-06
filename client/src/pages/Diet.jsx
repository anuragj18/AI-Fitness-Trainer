import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import LoadingSpinner from "../components/LoadingSpinner";

const Diet = () => {

    const [formData, setFormData] = useState({
        age: "",
        gender: "",
        height: "",
        weight: "",
        goal: "",
        dietPreference: "",
        mealsPerDay: ""
    });

    const [loading, setLoading] = useState(false);
    const [diet, setDiet] = useState(null);

    const handleChange = (e) => {

        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }));

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (
            !formData.age ||
            !formData.gender ||
            !formData.height ||
            !formData.weight ||
            !formData.goal ||
            !formData.dietPreference ||
            !formData.mealsPerDay
        ) {

            toast.warning("Please fill all fields.");
            return;

        }

        if (formData.age < 16 || formData.age > 80) {

            toast.warning("Age should be between 16 and 80.");
            return;

        }

        if (formData.height < 120 || formData.height > 250) {

            toast.warning("Enter a valid height.");
            return;

        }

        if (formData.weight < 30 || formData.weight > 250) {

            toast.warning("Enter a valid weight.");
            return;

        }

        if (formData.mealsPerDay < 2 || formData.mealsPerDay > 8) {

            toast.warning("Meals per day should be between 2 and 8.");
            return;

        }

        try {

            setLoading(true);

            setDiet(null);

            const token = localStorage.getItem("token");

            const response = await axios.post(

                `${import.meta.env.VITE_API_URL}/diet/create`,

                formData,

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            console.log(response.data);

           setDiet(response.data.diet.dietPlan ?? response.data.diet);
            toast.success("Diet generated successfully! 🥗");

        }

        catch (error) {

            console.error(error);

            toast.error(

                error.response?.data?.message ||

                "Failed to generate diet."

            );

        }

        finally {

            setLoading(false);

        }

    };
    return (

    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 py-10">

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

            {/* Form Card */}

            <div className="bg-white rounded-3xl shadow-xl p-6 md:p-10">

                <div className="text-center">

                    <h1 className="text-4xl md:text-5xl font-bold">

                        🥗 AI Diet Planner

                    </h1>

                    <p className="mt-4 text-lg text-gray-500">

                        Generate a personalized AI diet plan based on your body and fitness goals.

                    </p>

                </div>

                <form
                    onSubmit={handleSubmit}
                    className="mt-10"
                >

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        <input
                            type="number"
                            name="age"
                            placeholder="Age"
                            value={formData.age}
                            onChange={handleChange}
                            className="border rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 outline-none"
                            required
                        />

                        <select
                            name="gender"
                            value={formData.gender}
                            onChange={handleChange}
                            className="border rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 outline-none"
                            required
                        >
                            <option value="">Gender</option>
                            <option>Male</option>
                            <option>Female</option>
                        </select>

                        <input
                            type="number"
                            name="height"
                            placeholder="Height (cm)"
                            value={formData.height}
                            onChange={handleChange}
                            className="border rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 outline-none"
                            required
                        />

                        <input
                            type="number"
                            name="weight"
                            placeholder="Weight (kg)"
                            value={formData.weight}
                            onChange={handleChange}
                            className="border rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 outline-none"
                            required
                        />

                        <select
                            name="goal"
                            value={formData.goal}
                            onChange={handleChange}
                            className="border rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 outline-none"
                            required
                        >
                            <option value="">Goal</option>
                            <option>Muscle Gain</option>
                            <option>Fat Loss</option>
                            <option>Maintenance</option>
                        </select>

                        <select
                            name="dietPreference"
                            value={formData.dietPreference}
                            onChange={handleChange}
                            className="border rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 outline-none"
                            required
                        >
                            <option value="">Diet Preference</option>
                            <option>Vegetarian</option>
                            <option>Non-Vegetarian</option>
                            <option>Vegan</option>
                        </select>

                        <div className="md:col-span-2">

                            <input
                                type="number"
                                name="mealsPerDay"
                                placeholder="Meals Per Day"
                                value={formData.mealsPerDay}
                                onChange={handleChange}
                                className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 outline-none"
                                required
                            />

                        </div>

                        <div className="md:col-span-2">

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white py-4 rounded-xl font-semibold transition"
                            >

                                {loading ? "Generating Diet..." : "Generate AI Diet"}

                            </button>

                        </div>

                    </div>

                </form>

                {loading && (

                    <div className="mt-8">

                        <LoadingSpinner />

                    </div>

                )}

                {!loading && !diet && (

                    <div className="mt-10 bg-green-50 border border-green-100 rounded-2xl p-8 text-center">

                        <div className="text-6xl">

                            🥗

                        </div>

                        <h2 className="text-2xl font-bold mt-5">

                            Healthy Eating Starts Here

                        </h2>

                        <p className="mt-4 text-gray-600">

                            Fill in your details above and let AI generate
                            a personalized diet plan for you.

                        </p>

                    </div>

                )}

            </div>

           {diet?.dietPlan && (

    <div className="mt-14">

        <div className="text-center mb-10">

            <h2 className="text-4xl font-bold text-gray-900">

                🍽 Your Personalized AI Diet Plan

            </h2>

            <p className="text-gray-500 mt-3">

                AI generated a healthy meal plan based on your profile.

            </p>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {

                Object.entries(diet.dietPlan).map(([mealName, foods]) => {

                    let icon = "🍽";

                    if (mealName === "Breakfast") icon = "🥣";
                    else if (mealName === "Lunch") icon = "🍚";
                    else if (mealName === "Snack") icon = "🍎";
                    else if (mealName === "Dinner") icon = "🍛";

                    return (

                        <div
                            key={mealName}
                            className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition duration-300"
                        >

                            {/* Header */}

                            <div className="bg-gradient-to-r from-green-600 to-emerald-600 px-6 py-5">

                                <h3 className="text-2xl font-bold text-white">

                                    {icon} {mealName}

                                </h3>

                            </div>

                            {/* Body */}

                            <div className="p-6">

                                {

                                    Array.isArray(foods)

                                        ? (

                                            <ul className="space-y-4">

                                                {

                                                    foods.map((food, index) => (

                                                        <li
                                                            key={index}
                                                            className="flex items-start gap-3"
                                                        >

                                                            <span className="text-green-600 font-bold">

                                                                ✔

                                                            </span>

                                                            <span className="text-gray-700 leading-7">

                                                                {food}

                                                            </span>

                                                        </li>

                                                    ))

                                                }

                                            </ul>

                                        )

                                        : (

                                            <div className="text-gray-700 leading-7">

                                                {String(foods)}

                                            </div>

                                        )

                                }

                            </div>

                        </div>

                    );

                })

            }

        </div>

    </div>

)}

        </div>

    </div>

);

};

export default Diet;