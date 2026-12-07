import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { Salad, Sparkles, UtensilsCrossed } from "lucide-react";
import LoadingSpinner from "../components/LoadingSpinner";

const MEAL_ICONS = {
    Breakfast: "🥣",
    Lunch: "🍚",
    Snack: "🍎",
    Dinner: "🍛"
};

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

            setDiet(response.data.diet.dietPlan ?? response.data.diet);
            toast.success("Diet generated successfully! 🥗");
        } catch (error) {
            console.error(error);
            toast.error(
                error.response?.data?.message ||
                "Failed to generate diet."
            );
        } finally {
            setLoading(false);
        }
    };

    const inputClass = "rounded-xl px-4 py-3 text-sm sm:text-base outline-none transition";

    return (
        <div className="min-h-screen py-6 sm:py-10">
            <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 font-body">
                {/* Form Card */}
                <div className="authkit-card rounded-3xl p-5 sm:p-10 relative">
                    <span className="absolute top-3.5 left-3.5 w-1 h-1 rounded-full bg-white/30" />
                    <span className="absolute top-3.5 right-3.5 w-1 h-1 rounded-full bg-white/30" />

                    <div className="flex flex-col items-center text-center">
                        <div className="w-14 h-14 rounded-2xl authkit-icon-tile flex items-center justify-center mb-4">
                            <Salad className="text-[#C8DAF6]" size={26} />
                        </div>

                        <h1 className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold heading-gradient">
                            AI Diet Planner
                        </h1>

                        <p className="mt-3 text-sm sm:text-lg max-w-xl text-[#98A3B8]">
                            Generate a personalized AI diet plan based on your body and fitness goals.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="mt-8 sm:mt-10">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                            <input
                                type="number"
                                name="age"
                                placeholder="Age"
                                value={formData.age}
                                onChange={handleChange}
                                className={inputClass}
                                required
                            />

                            <select
                                name="gender"
                                value={formData.gender}
                                onChange={handleChange}
                                className={inputClass}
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
                                className={inputClass}
                                required
                            />

                            <input
                                type="number"
                                name="weight"
                                placeholder="Weight (kg)"
                                value={formData.weight}
                                onChange={handleChange}
                                className={inputClass}
                                required
                            />

                            <select
                                name="goal"
                                value={formData.goal}
                                onChange={handleChange}
                                className={inputClass}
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
                                className={inputClass}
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
                                    className={`w-full ${inputClass}`}
                                    required
                                />
                            </div>

                            <div className="md:col-span-2">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="btn-authkit-primary w-full flex items-center justify-center gap-2 py-3.5 sm:py-4 rounded-xl font-semibold disabled:opacity-50"
                                >
                                    <Sparkles size={18} />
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
                        <div className="mt-8 sm:mt-10 authkit-card-subtle rounded-2xl p-6 sm:p-8 text-center">
                            <div className="w-14 h-14 rounded-2xl authkit-icon-tile flex items-center justify-center mx-auto mb-4">
                                <Salad size={26} className="text-[#C8DAF6]" />
                            </div>

                            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#EEF2F8]">
                                Healthy Eating Starts Here
                            </h2>

                            <p className="mt-3 text-sm sm:text-base text-[#98A3B8]">
                                Fill in your details above and let AI generate
                                a personalized diet plan for you.
                            </p>
                        </div>
                    )}
                </div>

                {diet?.dietPlan && (
                    <div className="mt-10 sm:mt-14">
                        <div className="text-center mb-8 sm:mb-10">
                            <div className="flex items-center justify-center gap-2">
                                <UtensilsCrossed size={24} className="text-[#8AB4F8]" />

                                <h2 className="font-display text-2xl sm:text-4xl font-bold heading-gradient">
                                    Your Personalized AI Diet Plan
                                </h2>
                            </div>

                            <p className="mt-3 text-sm sm:text-base text-[#98A3B8]">
                                AI generated a healthy meal plan based on your profile.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8">
                            {Object.entries(diet.dietPlan).map(([mealName, foods]) => {
                                const icon = MEAL_ICONS[mealName] ?? "🍽";

                                return (
                                    <div
                                        key={mealName}
                                        className="authkit-card rounded-3xl overflow-hidden transition hover:border-[rgba(186,208,245,0.3)]"
                                    >
                                        {/* Header */}
                                        <div className="px-5 sm:px-6 py-4 sm:py-5 bg-gradient-to-r from-[#1A2236] to-[#111625] border-b border-[rgba(168,192,232,0.16)]">
                                            <h3 className="font-display text-xl sm:text-2xl font-bold heading-gradient">
                                                {icon} {mealName}
                                            </h3>
                                        </div>

                                        {/* Body */}
                                        <div className="p-5 sm:p-6">
                                            {Array.isArray(foods) ? (
                                                <ul className="space-y-3 sm:space-y-4">
                                                    {foods.map((food, index) => (
                                                        <li key={index} className="flex items-start gap-3">
                                                            <span className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold bg-[#1A2338] text-[#8AB4F8] border border-[rgba(138,180,248,0.3)]">
                                                                ✓
                                                            </span>

                                                            <span className="text-sm sm:text-base leading-relaxed text-[#E2EAF5]">
                                                                {food}
                                                            </span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            ) : (
                                                <div className="text-sm sm:text-base leading-relaxed text-[#E2EAF5]">
                                                    {String(foods)}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Diet;
