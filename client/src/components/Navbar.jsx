import { useState, useEffect } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { Menu, X, LogOut, Dumbbell } from "lucide-react";

const Navbar = () => {

    const navigate = useNavigate();
    const location = useLocation();
    const [menuOpen, setMenuOpen] = useState(false);
    const [token, setToken] = useState(localStorage.getItem("token"));

    // Re-check auth state on every route change, since Navbar persists
    // across navigation and won't otherwise notice login/logout.
    useEffect(() => {

        setToken(localStorage.getItem("token"));

    }, [location]);

    const logout = () => {

        localStorage.clear();
        setToken(null);
        navigate("/login");

    };

    const navClass = () =>

        `block px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300`;

    const navStyle = ({ isActive }) => ({

        backgroundColor: isActive ? "#16423C" : "transparent",
        color: isActive ? "#FFFFFF" : "#4A554F"

    });

    return (

        <nav
            className="sticky top-0 z-50 backdrop-blur-lg shadow-sm border-b font-body"
            style={{ backgroundColor: "rgba(255,255,255,0.9)", borderColor: "#E4E9E1" }}
        >

            {/* Font import — move to index.html for production */}

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&display=swap');
                .font-display { font-family: 'Space Grotesk', sans-serif; }
                .font-body { font-family: 'Inter', sans-serif; }
                .nav-link:hover { background-color: #EFF4EC; color: #16423C; }
            `}</style>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">

                {/* Logo */}

                <div
                    className="flex items-center gap-3 cursor-pointer"
                    onClick={() => navigate(token ? "/dashboard" : "/")}
                >

                    <div className="p-2 rounded-xl" style={{ backgroundColor: "#16423C" }}>

                        <Dumbbell className="text-white" size={24} />

                    </div>

                    <div>

                        <h1 className="font-display text-xl sm:text-2xl font-bold" style={{ color: "#16423C" }}>

                            AI Fitness

                        </h1>

                        <p className="text-xs" style={{ color: "#6B7A73" }}>

                            Trainer

                        </p>

                    </div>

                </div>

                {/* Desktop Menu */}

                <div className="hidden lg:flex items-center gap-2">

                    {token ? (
                        <>
                            <NavLink to="/dashboard" className={`${navClass()} nav-link`} style={navStyle}>
                                Dashboard
                            </NavLink>

                            <NavLink to="/workout" className={`${navClass()} nav-link`} style={navStyle}>
                                Workout
                            </NavLink>

                            <NavLink to="/diet" className={`${navClass()} nav-link`} style={navStyle}>
                                Diet
                            </NavLink>

                            <NavLink to="/progress" className={`${navClass()} nav-link`} style={navStyle}>
                                Progress
                            </NavLink>

                            <NavLink to="/chatbot" className={`${navClass()} nav-link`} style={navStyle}>
                                AI Coach
                            </NavLink>

                            <NavLink to="/profile" className={`${navClass()} nav-link`} style={navStyle}>
                                Profile
                            </NavLink>

                            <button
                                onClick={logout}
                                className="flex items-center gap-2 text-white px-4 py-2 rounded-xl text-sm font-medium transition hover:opacity-90"
                                style={{ backgroundColor: "#B3423C" }}
                            >
                                <LogOut size={16} />
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <NavLink
                                to="/login"
                                className="px-5 py-2 rounded-xl text-sm font-medium transition nav-link"
                                style={{ color: "#16423C" }}
                            >
                                Login
                            </NavLink>

                            <NavLink
                                to="/signup"
                                className="px-5 py-2 rounded-xl text-white text-sm font-medium transition hover:opacity-90"
                                style={{ backgroundColor: "#16423C" }}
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
                    style={{ color: "#16423C" }}
                >

                    {

                        menuOpen

                            ? <X size={26} />

                            : <Menu size={26} />

                    }

                </button>

            </div>

            {/* Mobile Menu */}

            {
                menuOpen && (

                    <div
                        className="lg:hidden px-4 sm:px-6 pb-6 space-y-2 border-t font-body"
                        style={{ backgroundColor: "#FFFFFF", borderColor: "#E4E9E1" }}
                    >

                        {token ? (

                            <>
                                <NavLink
                                    to="/dashboard"
                                    className={`${navClass()} nav-link`}
                                    style={navStyle}
                                    onClick={() => setMenuOpen(false)}
                                >
                                    Dashboard
                                </NavLink>

                                <NavLink
                                    to="/workout"
                                    className={`${navClass()} nav-link`}
                                    style={navStyle}
                                    onClick={() => setMenuOpen(false)}
                                >
                                    Workout
                                </NavLink>

                                <NavLink
                                    to="/diet"
                                    className={`${navClass()} nav-link`}
                                    style={navStyle}
                                    onClick={() => setMenuOpen(false)}
                                >
                                    Diet
                                </NavLink>


                                <NavLink
                                    to="/progress"
                                    className={`${navClass()} nav-link`}
                                    style={navStyle}
                                    onClick={() => setMenuOpen(false)}
                                >
                                    Progress
                                </NavLink>

                                <NavLink
                                    to="/chatbot"
                                    className={`${navClass()} nav-link`}
                                    style={navStyle}
                                    onClick={() => setMenuOpen(false)}
                                >
                                    AI Coach
                                </NavLink>

                                <NavLink
                                    to="/profile"
                                    className={`${navClass()} nav-link`}
                                    style={navStyle}
                                    onClick={() => setMenuOpen(false)}
                                >
                                    Profile
                                </NavLink>

                                <button
                                    onClick={() => {
                                        setMenuOpen(false);
                                        logout();
                                    }}
                                    className="w-full flex items-center justify-center gap-2 text-white py-3 rounded-xl text-sm font-medium transition"
                                    style={{ backgroundColor: "#B3423C" }}
                                >
                                    <LogOut size={16} />
                                    Logout
                                </button>
                            </>

                        ) : (

                            <>
                                <NavLink
                                    to="/login"
                                    className={`${navClass()} nav-link`}
                                    style={navStyle}
                                    onClick={() => setMenuOpen(false)}
                                >
                                    Login
                                </NavLink>

                                <NavLink
                                    to="/signup"
                                    className={`${navClass()} nav-link`}
                                    style={navStyle}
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