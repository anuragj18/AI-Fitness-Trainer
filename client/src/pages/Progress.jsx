import { useEffect, useState } from "react";
import axios from "axios";
import { TrendingUp, Ruler, Database, CalendarClock, ClipboardList } from "lucide-react";

import ProgressForm from "../components/ProgressForm";
import BMIWidget from "../components/BMIWidget";
import WeightChart from "../components/WeightChart";

const Progress = () => {

    const [progress, setProgress] = useState([]);

    const [loading, setLoading] = useState(false);

    useEffect(() => {

        fetchProgress();

    }, []);

    const fetchProgress = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await axios.get(

                `${import.meta.env.VITE_API_URL}/progress`,

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            setProgress(response.data.progress);

        } catch (error) {

            console.log(error);

        }

    };

    const saveProgress = async (formData) => {

        try {

            setLoading(true);

            const token = localStorage.getItem("token");

            await axios.post(

                `${import.meta.env.VITE_API_URL}/progress`,

                formData,

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            fetchProgress();

        } catch (error) {

            console.log(error);

            alert("Failed to save progress.");

        } finally {

            setLoading(false);

        }

    };

    const statCards = [

        {
            label: "Current Weight",
            value: progress.length ? `${progress[progress.length - 1].weight} kg` : "--",
            icon: TrendingUp
        },
        {
            label: "Current Height",
            value: progress.length ? `${progress[progress.length - 1].height} cm` : "--",
            icon: Ruler
        },
        {
            label: "Total Records",
            value: progress.length,
            icon: Database
        },
        {
            label: "Latest Update",
            value: progress.length
                ? new Date(progress[progress.length - 1].createdAt).toLocaleDateString()
                : "--",
            icon: CalendarClock
        }

    ];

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

            <div className="max-w-7xl mx-auto px-3 sm:px-4 font-body">

                {/* Header */}

                <div className="flex items-center gap-3 mb-8 sm:mb-10">

                    <div

                        className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center shrink-0"

                        style={{ backgroundColor: "#16423C" }}

                    >

                        <TrendingUp className="text-white" size={22} />

                    </div>

                    <div>

                        <h1

                            className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight"

                            style={{ color: "#16423C" }}

                        >

                            Progress Dashboard

                        </h1>

                        <p className="text-sm sm:text-base mt-1" style={{ color: "#6B7A73" }}>

                            Monitor your fitness journey and track improvements over time.

                        </p>

                    </div>

                </div>

                {/* Stat cards */}

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mb-8">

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

                                <p className="text-xs sm:text-sm" style={{ color: "#6B7A73" }}>

                                    {label}

                                </p>

                                <h2

                                    className="font-display text-xl sm:text-3xl font-bold mt-1"

                                    style={{ color: "#16423C" }}

                                >

                                    {value}

                                </h2>

                            </div>

                        ))

                    }

                </div>

                {/* Form, BMI, History */}

                <div className="grid lg:grid-cols-3 gap-4 sm:gap-6">

                    <div>

                        <ProgressForm

                            onSave={saveProgress}

                            loading={loading}

                        />

                    </div>

                    <div>

                        <BMIWidget />

                    </div>

                    <div

                        className="rounded-2xl shadow-sm p-4 sm:p-6"

                        style={{ backgroundColor: "#FFFFFF", border: "1px solid #E4E9E1" }}

                    >

                        <div

                            className="flex items-center gap-2 rounded-xl p-3 sm:p-4 mb-4"

                            style={{ backgroundColor: "#EFF4EC" }}

                        >

                            <ClipboardList size={18} style={{ color: "#16423C" }} />

                            <h2

                                className="font-display font-semibold text-sm sm:text-base"

                                style={{ color: "#16423C" }}

                            >

                                Weight History

                            </h2>

                        </div>

                        {

                            progress.length === 0 ? (

                                <div className="text-center py-10">

                                    <div

                                        className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"

                                        style={{ backgroundColor: "#EFF4EC" }}

                                    >

                                        <TrendingUp size={24} style={{ color: "#16423C" }} />

                                    </div>

                                    <p style={{ color: "#6B7A73" }}>

                                        No progress records yet.

                                    </p>

                                </div>

                            ) : (

                                progress.map((item) => (

                                    <div

                                        key={item._id}

                                        className="py-3"

                                        style={{ borderBottom: "1px solid #E4E9E1" }}

                                    >

                                        <p className="text-sm sm:text-base" style={{ color: "#1B221F" }}>

                                            <strong style={{ color: "#16423C" }}>

                                                Weight:

                                            </strong>

                                            {" "}

                                            {item.weight} kg

                                        </p>

                                        <p className="text-sm sm:text-base" style={{ color: "#1B221F" }}>

                                            <strong style={{ color: "#16423C" }}>

                                                Height:

                                            </strong>

                                            {" "}

                                            {item.height} cm

                                        </p>

                                        <p className="text-xs sm:text-sm mt-0.5" style={{ color: "#6B7A73" }}>

                                            {

                                                new Date(

                                                    item.createdAt

                                                ).toLocaleDateString()

                                            }

                                        </p>

                                    </div>

                                ))

                            )

                        }

                    </div>

                </div>

                {/* Chart */}

                <div

                    className="rounded-2xl shadow-sm p-4 sm:p-6 mt-6 sm:mt-8"

                    style={{ backgroundColor: "#FFFFFF", border: "1px solid #E4E9E1" }}

                >

                    <div className="flex items-center gap-2 mb-4 sm:mb-6">

                        <TrendingUp size={20} style={{ color: "#16423C" }} />

                        <h2

                            className="font-display text-lg sm:text-2xl font-bold"

                            style={{ color: "#16423C" }}

                        >

                            Weight Progress

                        </h2>

                    </div>

                    <WeightChart progress={progress} />

                </div>

            </div>

        </div>

    );

};

export default Progress;