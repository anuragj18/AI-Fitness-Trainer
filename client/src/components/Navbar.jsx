import { useState, useEffect } from "react";
import { NavLink, Link, useNavigate, useLocation } from "react-router-dom";
import { Menu, X, LogOut, Sparkles } from "lucide-react";

const privateLinks = [
    { to: "/dashboard", label: "Dashboard" },
    { to: "/workout", label: "Workout" },
    { to: "/tracker", label: "Tracker" },
    { to: "/diet", label: "Diet" },
    { to: "/progress", label: "Progress" },
    { to: "/chatbot", label: "AI Coach" },
    { to: "/profile", label: "Profile" }
];

const Navbar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [menuOpen, setMenuOpen] = useState(false);
    const [token, setToken] = useState(localStorage.getItem("token"));

    // Navbar persists across routes, so re-check auth and close the menu on navigation.
    useEffect(() => {
        setToken(localStorage.getItem("token"));
        setMenuOpen(false);
    }, [location]);

    const logout = () => {
        localStorage.clear();
        setToken(null);
        navigate("/login");
    };

    const pill = ({ isActive }) =>
        `px-5 py-2 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 ${
            isActive
                ? "bg-[#1C2336]/90 text-[#F4F7FC] shadow-[inset_0_0_0_1px_rgba(186,208,245,0.28),0_2px_12px_rgba(0,0,0,0.4)]"
                : "text-[#98A3B8] hover:text-[#EEF2F8] hover:bg-white/[0.04]"
        }`;

    return (
        <nav className="sticky top-0 z-50 font-body backdrop-blur-md bg-[#06070B]/70 border-b border-[rgba(168,192,232,0.08)]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
                {/* Logo */}
                <div
                    className="flex items-center gap-3 cursor-pointer group"
                    onClick={() => navigate(token ? "/dashboard" : "/")}
                >
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center authkit-icon-tile transition group-hover:border-[rgba(186,208,245,0.4)]">
                        <Sparkles className="text-[#C8DAF6]" size={21} />
                    </div>
                    <div className="hidden sm:block leading-tight">
                        <h1 className="text-lg font-bold text-[#EEF2F8]">AI Fitness</h1>
                        <p className="text-[11px] tracking-[0.22em] text-[#8AB4F8] uppercase font-semibold">Trainer</p>
                    </div>
                </div>

                {/* Desktop pill menu */}
                <div
                    className="hidden lg:flex items-center gap-1 px-2 py-1.5 rounded-full backdrop-blur-xl"
                    style={{
                        background: "linear-gradient(180deg, rgba(19, 24, 37, 0.8), rgba(10, 13, 21, 0.9))",
                        border: "1px solid rgba(168, 192, 232, 0.16)",
                        boxShadow: "0 10px 35px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.08)"
                    }}
                >
                    {token ? (
                        privateLinks.map((l) => (
                            <NavLink key={l.to} to={l.to} className={pill}>{l.label}</NavLink>
                        ))
                    ) : (
                        <>
                            <NavLink to="/" end className={pill}>Home</NavLink>
                            <NavLink to="/login" className={pill}>Login</NavLink>
                            <NavLink to="/signup" className={pill}>Sign Up</NavLink>
                        </>
                    )}
                </div>

                {/* Right action */}
                <div className="hidden lg:block">
                    {token ? (
                        <button
                            onClick={logout}
                            className="btn-authkit-glass flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold"
                        >
                            <LogOut size={15} /> Logout
                        </button>
                    ) : (
                        <Link
                            to="/signup"
                            className="btn-authkit-primary inline-block px-5 py-2.5 rounded-full text-sm font-semibold"
                        >
                            Get Started
                        </Link>
                    )}
                </div>

                {/* Mobile toggle */}
                <button
                    className="lg:hidden p-2 rounded-xl text-[#EEF2F8] btn-authkit-outline"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                >
                    {menuOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </div>

            {/* Mobile menu */}
            {menuOpen && (
                <div className="lg:hidden mx-4 mb-3 p-3 rounded-2xl authkit-card flex flex-col gap-1">
                    {(token ? privateLinks : [{ to: "/", label: "Home" }, { to: "/login", label: "Login" }, { to: "/signup", label: "Sign Up" }]).map((l) => (
                        <NavLink key={l.to} to={l.to} end={l.to === "/"} className={(s) => `block text-center ${pill(s)}`}>{l.label}</NavLink>
                    ))}
                    {token && (
                        <button onClick={logout} className="mt-2 btn-authkit-glass flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold">
                            <LogOut size={16} /> Logout
                        </button>
                    )}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
