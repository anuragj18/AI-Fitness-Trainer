import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import {
    Dumbbell,
    Salad,
    Bot,
    TrendingUp,
    History,
    Sparkles,
    Activity,
    ArrowRight
} from "lucide-react";

const Dashboard = () => {
    const email = localStorage.getItem("email") || "User";

    const [stats, setStats] = useState({
        workoutCount: 0,
        loggedSessionsCount: 0,
        totalVolume: 0,
        dietCount: 0,
        chatCount: 0,
        latestWeight: "-",
        bmi: "-"
    });

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await axios.get(
                `${import.meta.env.VITE_API_URL}/dashboard/stats`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setStats(response.data.stats);
        } catch (error) {
            console.log(error);
        }
    };

    const statCards = [
        { label: "AI Plans", value: stats.workoutCount, sub: `${stats.loggedSessionsCount || 0} sessions logged`, icon: Dumbbell },
        { label: "Diet Plans", value: stats.dietCount, sub: "Personalized meals", icon: Salad },
        { label: "AI Chats", value: stats.chatCount, sub: "Coach conversations", icon: Bot },
        { label: "BMI", value: stats.bmi || "-", sub: stats.totalVolume ? `${Number(stats.totalVolume).toLocaleString()} kg lifted` : "Body mass index", icon: TrendingUp }
    ];

    const quickActions = [
        { to: "/tracker", label: "Workout Tracker", icon: Activity },
        { to: "/workout", label: "Workout Generator", icon: Dumbbell },
        { to: "/diet", label: "Diet Planner", icon: Salad },
        { to: "/chatbot", label: "AI Coach", icon: Bot },
        { to: "/progress", label: "Progress Tracker", icon: TrendingUp },
        { to: "/history", label: "Workout History", icon: History },
        { to: "/diet/history", label: "Diet History", icon: History }
    ];

    return (
        <div className="min-h-screen">
            <div className="max-w-7xl mx-auto px-3 sm:px-6 py-6 sm:py-10 font-body">
                {/* Welcome Banner */}
                <div className="authkit-card rounded-3xl p-6 sm:p-8 relative overflow-hidden">
                    <div
                        className="absolute -right-12 -top-16 w-72 h-72 rounded-full pointer-events-none"
                        style={{
                            background: "radial-gradient(circle, rgba(138, 180, 248, 0.2), transparent 68%)",
                            filter: "blur(24px)"
                        }}
                    />

                    <span className="absolute top-3.5 left-3.5 w-1 h-1 rounded-full bg-white/30" />
                    <span className="absolute top-3.5 right-3.5 w-1 h-1 rounded-full bg-white/30" />
                    <span className="absolute bottom-3.5 left-3.5 w-1 h-1 rounded-full bg-white/30" />
                    <span className="absolute bottom-3.5 right-3.5 w-1 h-1 rounded-full bg-white/30" />

                    <div className="relative flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl authkit-icon-tile flex items-center justify-center">
                            <Activity size={20} className="text-[#C8DAF6]" />
                        </div>
                        <h1 className="font-display text-2xl sm:text-4xl font-bold heading-gradient">
                            Welcome Back
                        </h1>
                    </div>

                    <p className="mt-3 text-sm sm:text-base text-[#EEF2F8] relative">
                        {email}
                    </p>

                    <p className="mt-1 text-sm sm:text-base text-[#8AB4F8] relative">
                        Stay consistent. Every workout counts!
                    </p>
                </div>

                {/* Statistics */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mt-6 sm:mt-10">
                    {statCards.map(({ label, value, sub, icon: Icon }) => (
                        <div
                            key={label}
                            className="authkit-card-subtle rounded-2xl p-4 sm:p-6 transition hover:border-[rgba(186,208,245,0.3)]"
                        >
                            <div className="w-10 h-10 rounded-xl authkit-icon-tile flex items-center justify-center mb-3">
                                <Icon size={18} className="text-[#C8DAF6]" />
                            </div>

                            <h2 className="text-xs sm:text-sm text-[#98A3B8]">
                                {label}
                            </h2>

                            <p className="font-display text-2xl sm:text-4xl font-bold mt-1 heading-gradient">
                                {value}
                            </p>

                            {sub && (
                                <p className="text-xs text-[#6C7689] mt-1">
                                    {sub}
                                </p>
                            )}
                        </div>
                    ))}
                </div>

                {/* Quick Actions */}
                <div className="flex items-center gap-2.5 mt-10 sm:mt-12 mb-4 sm:mb-6">
                    <Sparkles size={20} className="text-[#8AB4F8]" />
                    <h2 className="font-display text-xl sm:text-3xl font-bold heading-gradient">
                        Quick Actions
                    </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
                    {quickActions.map(({ to, label, icon: Icon }) => (
                        <Link
                            key={to}
                            to={to}
                            className="group authkit-card-subtle flex items-center justify-between rounded-2xl p-5 sm:p-6 transition hover:-translate-y-0.5 hover:border-[rgba(186,208,245,0.35)]"
                        >
                            <div className="flex items-center gap-3.5 min-w-0">
                                <div className="w-10 h-10 rounded-xl authkit-icon-tile flex items-center justify-center shrink-0">
                                    <Icon size={19} className="text-[#C8DAF6]" />
                                </div>

                                <h3 className="text-base sm:text-lg font-bold truncate text-[#EEF2F8]">
                                    {label}
                                </h3>
                            </div>

                            <ArrowRight
                                size={18}
                                className="shrink-0 text-[#6C7689] transition group-hover:translate-x-1 group-hover:text-[#C8DAF6]"
                            />
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
