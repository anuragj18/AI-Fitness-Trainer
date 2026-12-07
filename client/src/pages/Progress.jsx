import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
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
            toast.error("Failed to save progress.");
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
        <div className="min-h-screen py-6 sm:py-10">
            <div className="max-w-7xl mx-auto px-3 sm:px-4 font-body">
                {/* Header */}
                <div className="flex items-center gap-3 mb-8 sm:mb-10">
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl authkit-icon-tile flex items-center justify-center shrink-0">
                        <TrendingUp className="text-[#C8DAF6]" size={22} />
                    </div>

                    <div>
                        <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight heading-gradient">
                            Progress Dashboard
                        </h1>

                        <p className="text-sm sm:text-base mt-1 text-[#98A3B8]">
                            Monitor your fitness journey and track improvements over time.
                        </p>
                    </div>
                </div>

                {/* Stat cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mb-8">
                    {statCards.map(({ label, value, icon: Icon }) => (
                        <div
                            key={label}
                            className="authkit-card-subtle rounded-2xl p-4 sm:p-6 transition hover:border-[rgba(186,208,245,0.3)]"
                        >
                            <div className="w-10 h-10 rounded-xl authkit-icon-tile flex items-center justify-center mb-3">
                                <Icon size={18} className="text-[#C8DAF6]" />
                            </div>

                            <p className="text-xs sm:text-sm text-[#98A3B8]">
                                {label}
                            </p>

                            <h2 className="font-display text-xl sm:text-3xl font-bold mt-1 heading-gradient">
                                {value}
                            </h2>
                        </div>
                    ))}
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

                    <div className="authkit-card rounded-2xl p-4 sm:p-6">
                        <div className="flex items-center gap-2.5 rounded-xl p-3 sm:p-4 mb-4 bg-[#0D121E] border border-[rgba(168,192,232,0.14)]">
                            <ClipboardList size={18} className="text-[#8AB4F8]" />

                            <h2 className="font-display font-semibold text-sm sm:text-base text-[#EEF2F8]">
                                Weight History
                            </h2>
                        </div>

                        {progress.length === 0 ? (
                            <div className="text-center py-10">
                                <div className="w-14 h-14 rounded-2xl authkit-icon-tile flex items-center justify-center mx-auto mb-4">
                                    <TrendingUp size={24} className="text-[#C8DAF6]" />
                                </div>

                                <p className="text-[#98A3B8]">
                                    No progress records yet.
                                </p>
                            </div>
                        ) : (
                            progress.map((item) => (
                                <div
                                    key={item._id}
                                    className="py-3 border-b border-[rgba(168,192,232,0.12)] last:border-none"
                                >
                                    <p className="text-sm sm:text-base text-[#CBD5E1]">
                                        <strong className="text-[#EEF2F8]">Weight:</strong>{" "}
                                        {item.weight} kg
                                    </p>

                                    <p className="text-sm sm:text-base text-[#CBD5E1]">
                                        <strong className="text-[#EEF2F8]">Height:</strong>{" "}
                                        {item.height} cm
                                    </p>

                                    <p className="text-xs sm:text-sm mt-0.5 text-[#98A3B8]">
                                        {new Date(item.createdAt).toLocaleDateString()}
                                    </p>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* Chart */}
                <div className="authkit-card rounded-2xl p-4 sm:p-6 mt-6 sm:mt-8">
                    <div className="flex items-center gap-2 mb-4 sm:mb-6">
                        <TrendingUp size={20} className="text-[#8AB4F8]" />

                        <h2 className="font-display text-lg sm:text-2xl font-bold heading-gradient">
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
