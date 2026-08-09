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
        { label: "Workouts", value: stats.workoutCount, icon: Dumbbell },
        { label: "Diet Plans", value: stats.dietCount, icon: Salad },
        { label: "AI Chats", value: stats.chatCount, icon: Bot },
        { label: "BMI", value: stats.bmi || "-", icon: TrendingUp }
    ];

    const quickActions = [
        { to: "/workout", label: "Workout Generator", icon: Dumbbell },
        { to: "/diet", label: "Diet Planner", icon: Salad },
        { to: "/chatbot", label: "AI Coach", icon: Bot },
        { to: "/progress", label: "Progress Tracker", icon: TrendingUp },
        { to: "/history", label: "Workout History", icon: History },
        { to: "/diet/history", label: "Diet History", icon: History }
    ];

    return (

        <div
            className="min-h-screen"
            style={{ backgroundColor: "#F4F7F2" }}
        >

            {/* Font import — move to index.html for production */}

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&display=swap');
                .font-display { font-family: 'Space Grotesk', sans-serif; }
                .font-body { font-family: 'Inter', sans-serif; }
            `}</style>

            <div className="max-w-7xl mx-auto px-3 sm:px-6 py-6 sm:py-10 font-body">

                {/* Welcome */}

                <div

                    className="rounded-3xl shadow-sm p-6 sm:p-8 text-white relative overflow-hidden"

                    style={{ backgroundColor: "#16423C" }}

                >

                    <div

                        className="absolute -right-8 -top-8 w-40 h-40 rounded-full opacity-10"

                        style={{ backgroundColor: "#B4E24B" }}

                    />

                    <div className="relative flex items-center gap-2">

                        <Activity size={22} />

                        <h1 className="font-display text-2xl sm:text-4xl font-bold">

                            Welcome Back

                        </h1>

                    </div>

                    <p className="mt-3 text-sm sm:text-base opacity-90 relative">

                        {email}

                    </p>

                    <p className="mt-1 text-sm sm:text-base relative" style={{ color: "#B4E24B" }}>

                        Stay consistent. Every workout counts!

                    </p>

                </div>

                {/* Statistics */}

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mt-6 sm:mt-10">

                    {

                        statCards.map(({ label, value, icon: Icon }) => (

                            <div

                                key={label}

                                className="rounded-2xl shadow-sm p-4 sm:p-6"

                                style={{ backgroundColor: "#FFFFFF", border: "1px solid #E4E9E1" }}

                            >

                                <div

                                    className="w-9 h-9 rounded-xl flex items-center justify-center mb-3"

                                    style={{ backgroundColor: "#EFF4EC" }}

                                >

                                    <Icon size={18} style={{ color: "#16423C" }} />

                                </div>

                                <h2 className="text-xs sm:text-sm" style={{ color: "#6B7A73" }}>

                                    {label}

                                </h2>

                                <p

                                    className="font-display text-2xl sm:text-4xl font-bold mt-1"

                                    style={{ color: "#16423C" }}

                                >

                                    {value}

                                </p>

                            </div>

                        ))

                    }

                </div>

                {/* Quick Actions */}

                <div className="flex items-center gap-2 mt-10 sm:mt-12 mb-4 sm:mb-6">

                    <Sparkles size={22} style={{ color: "#16423C" }} />

                    <h2

                        className="font-display text-xl sm:text-3xl font-bold"

                        style={{ color: "#16423C" }}

                    >

                        Quick Actions

                    </h2>

                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">

                    {

                        quickActions.map(({ to, label, icon: Icon }) => (

                            <Link
                                key={to}
                                to={to}
                                className="group flex items-center justify-between rounded-2xl shadow-sm p-5 sm:p-6 transition hover:-translate-y-0.5 hover:shadow-md"
                                style={{ backgroundColor: "#FFFFFF", border: "1px solid #E4E9E1" }}
                            >

                                <div className="flex items-center gap-3 min-w-0">

                                    <div

                                        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"

                                        style={{ backgroundColor: "#EFF4EC" }}

                                    >

                                        <Icon size={20} style={{ color: "#16423C" }} />

                                    </div>

                                    <h3

                                        className="text-base sm:text-xl font-bold truncate"

                                        style={{ color: "#16423C" }}

                                    >

                                        {label}

                                    </h3>

                                </div>

                                <ArrowRight

                                    size={18}

                                    className="shrink-0 transition group-hover:translate-x-1"

                                    style={{ color: "#6B7A73" }}

                                />

                            </Link>

                        ))

                    }

                </div>

            </div>

        </div>

    );

};

export default Dashboard;