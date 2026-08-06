import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import LoadingSpinner from "../components/LoadingSpinner";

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

    return (

        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-10">

    <div className="max-w-6xl mx-auto px-4">

        {/* Header */}

        <div className="bg-white rounded-3xl shadow-xl p-8 mb-8">

            <div className="flex flex-col md:flex-row items-center gap-8">

                {/* Avatar */}

                <div className="w-36 h-36 rounded-full bg-blue-600 text-white flex items-center justify-center text-5xl font-bold">

                    {formData.name
                        ? formData.name.charAt(0).toUpperCase()
                        : "U"}

                </div>

                <div>

                    <h1 className="text-4xl font-bold">

                        👤 {formData.name || "My Profile"}

                    </h1>

                    <p className="text-gray-500 mt-2">

                        {formData.email}

                    </p>

                    <p className="mt-4 text-blue-600 font-semibold">

                        {formData.goal || "Fitness Goal Not Set"}

                    </p>

                </div>

            </div>

        </div>

        {/* Form */}

        <div className="bg-white rounded-3xl shadow-xl p-8">

            <form 
                    onSubmit={handleSubmit}
                    className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >

                    <input
                        type="text"
                        name="name"
                        placeholder="Name"
                        value={formData.name || ""}
                        onChange={handleChange}
                        className="w-full border rounded-lg p-3"
                    />

                    <input
                        type="email"
                        name="email"
                        value={formData.email || ""}
                        disabled
                        className="w-full border rounded-lg p-3 bg-gray-100"
                    />

                    <input
                        type="number"
                        name="age"
                        placeholder="Age"
                        value={formData.age || ""}
                        onChange={handleChange}
                        className="w-full border rounded-lg p-3"
                    />

                    <select
                        name="gender"
                        value={formData.gender || ""}
                        onChange={handleChange}
                        className="w-full border rounded-lg p-3"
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
                        className="w-full border rounded-lg p-3"
                    />

                    <input
                        type="number"
                        name="weight"
                        placeholder="Weight (kg)"
                        value={formData.weight || ""}
                        onChange={handleChange}
                        className="w-full border rounded-lg p-3"
                    />

                    <select
                        name="goal"
                        value={formData.goal || ""}
                        onChange={handleChange}
                        className="w-full border rounded-lg p-3"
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
                        className="w-full border rounded-lg p-3"
                    >

                        <option value="">Experience</option>

                        <option>Beginner</option>

                        <option>Intermediate</option>

                        <option>Advanced</option>

                    </select>

                    <button
                        type="submit"
                        disabled={loading}
                        className="md:col-span-2 w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-semibold transition disabled:bg-gray-400"
                    >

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