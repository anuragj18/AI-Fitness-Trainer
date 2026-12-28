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
                {
                    email: formData.email.trim(),
                    password: formData.password,
                }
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
            const msg = error.response
                ? error.response.data?.message || "Login Failed!"
                : "Cannot reach server. Please check your connection or retry in a few seconds.";
            toast.error(msg);
        } finally {
            setLoading(false);
        }
    };

    const inputClass = "w-full rounded-xl pl-11 pr-4 py-3 text-sm sm:text-base outline-none transition";

    return (
        <div className="min-h-[calc(100vh-70px)] flex items-center justify-center px-4 py-12 relative overflow-hidden font-body">
            {/* Spotlight glow */}
            <div
                className="absolute -top-20 left-1/2 -translate-x-1/2 w-[700px] h-[380px] rounded-full pointer-events-none"
                style={{
                    background: "radial-gradient(ellipse at center, rgba(145, 178, 232, 0.2), transparent 70%)",
                    filter: "blur(36px)"
                }}
            />

            <div className="authkit-card p-7 sm:p-9 rounded-3xl w-full max-w-md relative">
                {/* Signature AuthKit corner registration dots */}
                <span className="absolute top-3.5 left-3.5 w-1 h-1 rounded-full bg-white/35" />
                <span className="absolute top-3.5 right-3.5 w-1 h-1 rounded-full bg-white/35" />
                <span className="absolute bottom-3.5 left-3.5 w-1 h-1 rounded-full bg-white/35" />
                <span className="absolute bottom-3.5 right-3.5 w-1 h-1 rounded-full bg-white/35" />

                <div className="flex flex-col items-center text-center mb-7">
                    <div className="w-12 h-12 rounded-2xl authkit-icon-tile flex items-center justify-center mb-4">
                        <Dumbbell className="text-[#C8DAF6]" size={22} />
                    </div>

                    <h2 className="font-display text-2xl sm:text-3xl font-bold heading-gradient">
                        Sign in to AI Fitness
                    </h2>

                    <p className="mt-1.5 text-sm text-[#98A3B8]">
                        Welcome back — log in to continue your journey.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-xs font-medium text-[#CBD5E1] mb-1.5">
                            Email address
                        </label>
                        <div className="relative">
                            <Mail
                                size={17}
                                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6C7689]"
                            />
                            <input
                                type="email"
                                name="email"
                                placeholder="Your email address"
                                value={formData.email}
                                onChange={handleChange}
                                className={inputClass}
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-[#CBD5E1] mb-1.5">
                            Password
                        </label>
                        <div className="relative">
                            <Lock
                                size={17}
                                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6C7689]"
                            />
                            <input
                                type="password"
                                name="password"
                                placeholder="Your password"
                                value={formData.password}
                                onChange={handleChange}
                                className={inputClass}
                                required
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn-authkit-glass w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold mt-2 disabled:opacity-50"
                    >
                        {loading ? "Signing In..." : "Continue"}
                        {!loading && <ArrowRight size={17} />}
                    </button>
                </form>

                <p className="text-center mt-6 text-sm text-[#98A3B8]">
                    Don&apos;t have an account?{" "}
                    <Link
                        to="/signup"
                        className="font-semibold text-[#EEF2F8] hover:text-[#8AB4F8] transition"
                    >
                        Sign up
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
