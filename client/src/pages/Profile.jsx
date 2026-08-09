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

    const inputStyle = {
        backgroundColor: "#F4F7F2",
        border: "1px solid #DCE6D7",
        color: "#1B221F"
    };

    const focusHandlers = {
        onFocus: (e) => (e.target.style.borderColor = "#16423C"),
        onBlur: (e) => (e.target.style.borderColor = "#DCE6D7")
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

            <div className="max-w-6xl mx-auto px-3 sm:px-4 font-body">

                {/* Header */}

                <div

                    className="rounded-3xl shadow-sm p-5 sm:p-8 mb-6 sm:mb-8"

                    style={{ backgroundColor: "#FFFFFF", border: "1px solid #E4E9E1" }}

                >

                    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 sm:gap-8 text-center sm:text-left">

                        {/* Avatar */}

                        <div

                            className="w-24 h-24 sm:w-32 sm:h-32 rounded-full text-white flex items-center justify-center text-3xl sm:text-4xl font-bold shrink-0 font-display"

                            style={{ backgroundColor: "#16423C" }}

                        >

                            {formData.name
                                ? formData.name.charAt(0).toUpperCase()
                                : "U"}

                        </div>

                        <div className="min-w-0">

                            <div className="flex items-center justify-center sm:justify-start gap-2">

                                <User size={20} style={{ color: "#16423C" }} className="shrink-0" />

                                <h1

                                    className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold truncate"

                                    style={{ color: "#16423C" }}

                                >

                                    {formData.name || "My Profile"}

                                </h1>

                            </div>

                            <div className="flex items-center justify-center sm:justify-start gap-2 mt-2">

                                <Mail size={14} style={{ color: "#6B7A73" }} className="shrink-0" />

                                <p className="text-sm sm:text-base" style={{ color: "#6B7A73" }}>

                                    {formData.email}

                                </p>

                            </div>

                            <div

                                className="inline-flex items-center gap-1.5 mt-4 px-3 py-1.5 rounded-full text-sm font-medium"

                                style={{ backgroundColor: "#EFF4EC", color: "#16423C" }}

                            >

                                <Target size={14} />

                                {formData.goal || "Fitness Goal Not Set"}

                            </div>

                        </div>

                    </div>

                </div>

                {/* Form */}

                <div

                    className="rounded-3xl shadow-sm p-5 sm:p-8"

                    style={{ backgroundColor: "#FFFFFF", border: "1px solid #E4E9E1" }}

                >

                    <h2

                        className="font-display text-lg sm:text-xl font-semibold mb-5 sm:mb-6"

                        style={{ color: "#16423C" }}

                    >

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
                            style={inputStyle}
                            {...focusHandlers}
                        />

                        <input
                            type="email"
                            name="email"
                            value={formData.email || ""}
                            disabled
                            className={inputClass}
                            style={{ ...inputStyle, backgroundColor: "#EDEFEC", color: "#6B7A73", cursor: "not-allowed" }}
                        />

                        <input
                            type="number"
                            name="age"
                            placeholder="Age"
                            value={formData.age || ""}
                            onChange={handleChange}
                            className={inputClass}
                            style={inputStyle}
                            {...focusHandlers}
                        />

                        <select
                            name="gender"
                            value={formData.gender || ""}
                            onChange={handleChange}
                            className={inputClass}
                            style={inputStyle}
                            {...focusHandlers}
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
                            style={inputStyle}
                            {...focusHandlers}
                        />

                        <input
                            type="number"
                            name="weight"
                            placeholder="Weight (kg)"
                            value={formData.weight || ""}
                            onChange={handleChange}
                            className={inputClass}
                            style={inputStyle}
                            {...focusHandlers}
                        />

                        <select
                            name="goal"
                            value={formData.goal || ""}
                            onChange={handleChange}
                            className={inputClass}
                            style={inputStyle}
                            {...focusHandlers}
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
                            style={inputStyle}
                            {...focusHandlers}
                        >

                            <option value="">Experience</option>

                            <option>Beginner</option>

                            <option>Intermediate</option>

                            <option>Advanced</option>

                        </select>

                        <button
                            type="submit"
                            disabled={loading}
                            className="md:col-span-2 w-full flex items-center justify-center gap-2 text-white py-3.5 sm:py-4 rounded-xl font-semibold transition disabled:opacity-50"
                            style={{ backgroundColor: "#16423C" }}
                        >

                            <Save size={18} />

                            {

                                loading

                                    ? "Saving..."

                                    : "Update Profile"

                            }

                        </button>

                    </form>

                </div>

            </div>

        </div>

    );

};

export default Profile;