import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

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

    return (

        <div className="min-h-screen bg-gray-100">

            <div className="max-w-7xl mx-auto px-6 py-10">

                {/* Welcome */}

                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl shadow-lg p-8">

                    <h1 className="text-4xl font-bold">

                        👋 Welcome Back

                    </h1>

                    <p className="mt-3">

                        {email}

                    </p>

                    <p className="mt-2 opacity-90">

                        Stay consistent. Every workout counts!

                    </p>

                </div>

                {/* Statistics */}

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">

                    <div className="bg-white rounded-xl shadow-lg p-6">

                        <h2 className="text-gray-500">

                            🏋 Workouts

                        </h2>

                        <p className="text-4xl font-bold mt-3">

                            {stats.workoutCount}

                        </p>

                    </div>

                    <div className="bg-white rounded-xl shadow-lg p-6">

                        <h2 className="text-gray-500">

                            🥗 Diet Plans

                        </h2>

                        <p className="text-4xl font-bold mt-3">

                            {stats.dietCount}

                        </p>

                    </div>

                    <div className="bg-white rounded-xl shadow-lg p-6">

                        <h2 className="text-gray-500">

                            🤖 AI Chats

                        </h2>

                        <p className="text-4xl font-bold mt-3">

                            {stats.chatCount}

                        </p>

                    </div>

                    <div className="bg-white rounded-xl shadow-lg p-6">

                        <h2 className="text-gray-500">

                            📈 BMI

                        </h2>

                        <p className="text-4xl font-bold mt-3">

                            {stats.bmi || "-"}

                        </p>

                    </div>

                </div>

                {/* Quick Actions */}

                <h2 className="text-3xl font-bold mt-12 mb-6">

                    🚀 Quick Actions

                </h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

                    <Link
                        to="/workout"
                        className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition hover:-translate-y-1"
                    >
                        <h2 className="text-2xl font-bold">

                            🏋 Workout Generator

                        </h2>

                    </Link>

                    <Link
                        to="/diet"
                        className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition hover:-translate-y-1"
                    >
                        <h2 className="text-2xl font-bold">

                            🥗 Diet Planner

                        </h2>

                    </Link>

                    <Link
                        to="/chatbot"
                        className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition hover:-translate-y-1"
                    >
                        <h2 className="text-2xl font-bold">

                            🤖 AI Coach

                        </h2>

                    </Link>

                    <Link
                        to="/progress"
                        className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition hover:-translate-y-1"
                    >
                        <h2 className="text-2xl font-bold">

                            📈 Progress Tracker

                        </h2>

                    </Link>

                    <Link
                        to="/history"
                        className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition hover:-translate-y-1"
                    >
                        <h2 className="text-2xl font-bold">

                            📜 Workout History

                        </h2>

                    </Link>

                    <Link
                        to="/diet/history"
                        className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition hover:-translate-y-1"
                    >
                        <h2 className="text-2xl font-bold">

                            🥗 Diet History

                        </h2>

                    </Link>

                </div>

            </div>

        </div>

    );

};

export default Dashboard;