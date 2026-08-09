import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Dumbbell, Mail, Lock, ArrowRight } from "lucide-react";

const Login = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });


    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };
    const [loading, setLoading] = useState(false);
    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            const response = await axios.post(
                `${import.meta.env.VITE_API_URL}/auth/login`,
                formData
            );

            localStorage.setItem("token", response.data.token);
            localStorage.setItem("user", JSON.stringify(response.data.user));

            if (response.data.user?.email) {
                localStorage.setItem("email", response.data.user.email);
            }

            toast.success(response.data.message || "Login Successful! 🎉");

            setTimeout(() => {
                navigate("/dashboard");
            }, 1000);

        } catch (error) {

            toast.error(
                error.response?.data?.message || "Login Failed!"
            );

        } finally {

            setLoading(false);

        }

    };

    const inputClass = "w-full rounded-xl pl-11 pr-4 py-3 text-sm sm:text-base outline-none transition";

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
            className="min-h-screen flex items-center justify-center px-4"
            style={{ backgroundColor: "#F4F7F2" }}
        >

            {/* Font import — move to index.html for production */}

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&display=swap');
                .font-display { font-family: 'Space Grotesk', sans-serif; }
                .font-body { font-family: 'Inter', sans-serif; }
            `}</style>

            <div
                className="p-6 sm:p-8 rounded-3xl shadow-sm w-full max-w-md font-body"
                style={{ backgroundColor: "#FFFFFF", border: "1px solid #E4E9E1" }}
            >

                <div className="flex flex-col items-center text-center mb-6 sm:mb-8">

                    <div
                        className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
                        style={{ backgroundColor: "#16423C" }}
                    >

                        <Dumbbell className="text-white" size={26} />

                    </div>

                    <h2
                        className="font-display text-2xl sm:text-3xl font-bold"
                        style={{ color: "#16423C" }}
                    >

                        Welcome Back

                    </h2>

                    <p className="mt-1 text-sm sm:text-base" style={{ color: "#6B7A73" }}>

                        Log in to continue your fitness journey.

                    </p>

                </div>

                <form onSubmit={handleSubmit} className="space-y-4">

                    <div className="relative">

                        <Mail
                            size={18}
                            className="absolute left-3.5 top-1/2 -translate-y-1/2"
                            style={{ color: "#6B7A73" }}
                        />

                        <input
                            type="email"
                            name="email"
                            placeholder="Enter Email"
                            value={formData.email}
                            onChange={handleChange}
                            className={inputClass}
                            style={inputStyle}
                            {...focusHandlers}
                            required
                        />

                    </div>

                    <div className="relative">

                        <Lock
                            size={18}
                            className="absolute left-3.5 top-1/2 -translate-y-1/2"
                            style={{ color: "#6B7A73" }}
                        />

                        <input
                            type="password"
                            name="password"
                            placeholder="Enter Password"
                            value={formData.password}
                            onChange={handleChange}
                            className={inputClass}
                            style={inputStyle}
                            {...focusHandlers}
                            required
                        />

                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full flex items-center justify-center gap-2 text-white py-3 rounded-xl font-semibold transition disabled:opacity-50"
                        style={{ backgroundColor: "#16423C" }}
                    >

                        {loading ? "Signing In..." : "Login"}

                        {!loading && <ArrowRight size={18} />}

                    </button>

                </form>

                <p className="text-center mt-6 text-sm sm:text-base" style={{ color: "#6B7A73" }}>

                    Don't have an account?{" "}

                    <Link
                        to="/signup"
                        className="font-semibold hover:underline"
                        style={{ color: "#16423C" }}
                    >

                        Signup

                    </Link>

                </p>

            </div>

        </div>
    );
};

export default Login;