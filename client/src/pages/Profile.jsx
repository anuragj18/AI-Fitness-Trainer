import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { User, Mail, Target, Save } from "lucide-react";

const Profile = () => {
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        age: "",
        gender: "",
        height: "",
        weight: "",
        goal: "",
        experience: ""
    });

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await axios.get(
                `${import.meta.env.VITE_API_URL}/profile`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setFormData(response.data.user);
        } catch (error) {
            console.log(error);
            toast.error("Failed to load profile.");
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const token = localStorage.getItem("token");

            await axios.put(
                `${import.meta.env.VITE_API_URL}/profile`,
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            toast.success("Profile Updated Successfully! 🎉");
        } catch (error) {
            console.log(error);
            toast.error("Failed to update profile.");
        } finally {
            setLoading(false);
        }
    };

    const inputClass = "w-full rounded-xl px-4 py-3 text-sm sm:text-base outline-none transition";

    return (
        <div className="min-h-screen py-6 sm:py-10">
            <div className="max-w-6xl mx-auto px-3 sm:px-4 font-body">
                {/* Header */}
                <div className="authkit-card rounded-3xl p-5 sm:p-8 mb-6 sm:mb-8 relative">
                    <span className="absolute top-3.5 left-3.5 w-1 h-1 rounded-full bg-white/30" />
                    <span className="absolute top-3.5 right-3.5 w-1 h-1 rounded-full bg-white/30" />

                    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 sm:gap-8 text-center sm:text-left">
                        {/* Avatar */}
                        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl authkit-icon-tile flex items-center justify-center text-3xl sm:text-4xl font-bold shrink-0 font-display">
                            <span className="heading-gradient">
                                {formData.name
                                    ? formData.name.charAt(0).toUpperCase()
                                    : "U"}
                            </span>
                        </div>

                        <div className="min-w-0">
                            <div className="flex items-center justify-center sm:justify-start gap-2">
                                <User size={20} className="shrink-0 text-[#8AB4F8]" />
                                <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold truncate heading-gradient">
                                    {formData.name || "My Profile"}
                                </h1>
                            </div>

                            <div className="flex items-center justify-center sm:justify-start gap-2 mt-2">
                                <Mail size={14} className="shrink-0 text-[#98A3B8]" />
                                <p className="text-sm sm:text-base text-[#98A3B8]">
                                    {formData.email}
                                </p>
                            </div>

                            <div className="tag-chip mt-4">
                                <Target size={14} className="text-[#8AB4F8]" />
                                {formData.goal || "Fitness Goal Not Set"}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Form */}
                <div className="authkit-card rounded-3xl p-5 sm:p-8">
                    <h2 className="font-display text-lg sm:text-xl font-semibold mb-5 sm:mb-6 text-[#EEF2F8]">
                        Edit Details
                    </h2>

                    <form
                        onSubmit={handleSubmit}
                        className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6"
                    >
                        <input
                            type="text"
                            name="name"
                            placeholder="Name"
                            value={formData.name || ""}
                            onChange={handleChange}
                            className={inputClass}
                        />

                        <input
                            type="email"
                            name="email"
                            value={formData.email || ""}
                            disabled
                            className={`${inputClass} opacity-60 cursor-not-allowed`}
                        />

                        <input
                            type="number"
                            name="age"
                            placeholder="Age"
                            value={formData.age || ""}
                            onChange={handleChange}
                            className={inputClass}
                        />

                        <select
                            name="gender"
                            value={formData.gender || ""}
                            onChange={handleChange}
                            className={inputClass}
                        >
                            <option value="">Select Gender</option>
                            <option>Male</option>
                            <option>Female</option>
                        </select>

                        <input
                            type="number"
                            name="height"
                            placeholder="Height (cm)"
                            value={formData.height || ""}
                            onChange={handleChange}
                            className={inputClass}
                        />

                        <input
                            type="number"
                            name="weight"
                            placeholder="Weight (kg)"
                            value={formData.weight || ""}
                            onChange={handleChange}
                            className={inputClass}
                        />

                        <select
                            name="goal"
                            value={formData.goal || ""}
                            onChange={handleChange}
                            className={inputClass}
                        >
                            <option value="">Select Goal</option>
                            <option>Muscle Gain</option>
                            <option>Fat Loss</option>
                            <option>Strength</option>
                            <option>General Fitness</option>
                        </select>

                        <select
                            name="experience"
                            value={formData.experience || ""}
                            onChange={handleChange}
                            className={inputClass}
                        >
                            <option value="">Experience</option>
                            <option>Beginner</option>
                            <option>Intermediate</option>
                            <option>Advanced</option>
                        </select>

                        <button
                            type="submit"
                            disabled={loading}
                            className="md:col-span-2 btn-authkit-primary w-full flex items-center justify-center gap-2 py-3.5 sm:py-4 rounded-xl font-semibold disabled:opacity-50"
                        >
                            <Save size={18} />
                            {loading ? "Saving..." : "Update Profile"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Profile;
