import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Menu, X, LogOut, Dumbbell } from "lucide-react";

const Navbar = () => {

    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);
    const token = localStorage.getItem("token");
    const logout = () => {

        localStorage.clear();
        navigate("/login");

    };

    const navClass = ({ isActive }) =>

        `block px-4 py-2 rounded-xl transition-all duration-300 ${isActive
            ? "bg-blue-600 text-white shadow-md"
            : "text-gray-700 hover:bg-blue-100 hover:text-blue-700"
        }`;

    return (

        <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-lg shadow-md border-b">

            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

                {/* Logo */}

                <div
                    className="flex items-center gap-3 cursor-pointer"
                    onClick={() => navigate(token ? "/dashboard" : "/")}
                >

                    <div className="bg-blue-600 p-2 rounded-xl">

                        <Dumbbell className="text-white" size={24} />

                    </div>

                    <div>

                        <h1 className="text-2xl font-bold text-gray-800">

                            AI Fitness

                        </h1>

                        <p className="text-xs text-gray-500">

                            Trainer

                        </p>

                    </div>

                </div>

                {/* Desktop Menu */}

                <div className="hidden lg:flex items-center gap-3">

                    {token ? (
                        <>
                            <NavLink to="/dashboard" className={navClass}>
                                Dashboard
                            </NavLink>

                            <NavLink to="/workout" className={navClass}>
                                Workout
                            </NavLink>

                            <NavLink to="/diet" className={navClass}>
                                Diet
                            </NavLink>

                            <NavLink to="/diet/history" className={navClass}>
                                Diet History
                            </NavLink>

                            <NavLink to="/progress" className={navClass}>
                                Progress
                            </NavLink>

                            <NavLink to="/chatbot" className={navClass}>
                                AI Coach
                            </NavLink>

                            <NavLink to="/profile" className={navClass}>
                                Profile
                            </NavLink>

                            <button
                                onClick={logout}
                                className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl transition"
                            >
                                <LogOut size={18} />
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <NavLink
                                to="/login"
                                className="px-5 py-2 rounded-xl text-blue-600 hover:bg-blue-100 transition"
                            >
                                Login
                            </NavLink>

                            <NavLink
                                to="/signup"
                                className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white transition"
                            >
                                Sign Up
                            </NavLink>
                        </>
                    )}

                </div>

                {/* Mobile Menu Button */}

                <button
                    className="lg:hidden"
                    onClick={() => setMenuOpen(!menuOpen)}
                >

                    {

                        menuOpen

                            ? <X size={28} />

                            : <Menu size={28} />

                    }

                </button>

            </div>

            {/* Mobile Menu */}

            {
                menuOpen && (

                    <div className="lg:hidden px-6 pb-6 space-y-3 bg-white border-t">

                        {token ? (

                            <>
                                <NavLink
                                    to="/dashboard"
                                    className={navClass}
                                    onClick={() => setMenuOpen(false)}
                                >
                                    Dashboard
                                </NavLink>

                                <NavLink
                                    to="/workout"
                                    className={navClass}
                                    onClick={() => setMenuOpen(false)}
                                >
                                    Workout
                                </NavLink>

                                <NavLink
                                    to="/diet"
                                    className={navClass}
                                    onClick={() => setMenuOpen(false)}
                                >
                                    Diet
                                </NavLink>

                                <NavLink
                                    to="/diet/history"
                                    className={navClass}
                                    onClick={() => setMenuOpen(false)}
                                >
                                    Diet History
                                </NavLink>

                                <NavLink
                                    to="/progress"
                                    className={navClass}
                                    onClick={() => setMenuOpen(false)}
                                >
                                    Progress
                                </NavLink>

                                <NavLink
                                    to="/chatbot"
                                    className={navClass}
                                    onClick={() => setMenuOpen(false)}
                                >
                                    AI Coach
                                </NavLink>

                                <NavLink
                                    to="/profile"
                                    className={navClass}
                                    onClick={() => setMenuOpen(false)}
                                >
                                    Profile
                                </NavLink>

                                <button
                                    onClick={() => {
                                        setMenuOpen(false);
                                        logout();
                                    }}
                                    className="w-full flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl transition"
                                >
                                    <LogOut size={18} />
                                    Logout
                                </button>
                            </>

                        ) : (

                            <>
                                <NavLink
                                    to="/login"
                                    className={navClass}
                                    onClick={() => setMenuOpen(false)}
                                >
                                    Login
                                </NavLink>

                                <NavLink
                                    to="/signup"
                                    className={navClass}
                                    onClick={() => setMenuOpen(false)}
                                >
                                    Sign Up
                                </NavLink>
                            </>

                        )}

                    </div>

                )
            }

        </nav>

    );

};

export default Navbar;
