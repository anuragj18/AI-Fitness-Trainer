import { useEffect, useState } from "react";
import axios from "axios";
import { Activity, Loader2 } from "lucide-react";

const BMIWidget = () => {
    const [bmi, setBmi] = useState(null);

    useEffect(() => {
        fetchBMI();
    }, []);

    const fetchBMI = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await axios.get(
                `${import.meta.env.VITE_API_URL}/progress/bmi`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setBmi(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    const cardHeader = (
        <div className="flex items-center gap-3 mb-5">
            <div className="w-9 h-9 rounded-xl authkit-icon-tile flex items-center justify-center">
                <Activity size={18} className="text-[#C8DAF6]" />
            </div>

            <h2 className="font-display text-lg sm:text-xl font-bold text-[#EEF2F8]">
                Body Mass Index
            </h2>
        </div>
    );

    if (!bmi) {
        return (
            <div className="authkit-card rounded-2xl p-5 sm:p-6">
                {cardHeader}

                <div className="flex items-center gap-2 py-6 justify-center text-[#98A3B8]">
                    <Loader2 className="animate-spin" size={18} />
                    Loading BMI...
                </div>
            </div>
        );
    }

    let statusStyle = {
        backgroundColor: "rgba(52, 211, 153, 0.12)",
        color: "#6EE7B7",
        border: "1px solid rgba(52, 211, 153, 0.25)"
    };

    if (bmi.status === "Underweight") {
        statusStyle = {
            backgroundColor: "rgba(138, 180, 248, 0.14)",
            color: "#93C5FD",
            border: "1px solid rgba(138, 180, 248, 0.28)"
        };
    } else if (bmi.status === "Overweight") {
        statusStyle = {
            backgroundColor: "rgba(251, 191, 36, 0.12)",
            color: "#FCD34D",
            border: "1px solid rgba(251, 191, 36, 0.25)"
        };
    } else if (bmi.status === "Obese") {
        statusStyle = {
            backgroundColor: "rgba(248, 113, 113, 0.12)",
            color: "#FCA5A5",
            border: "1px solid rgba(248, 113, 113, 0.25)"
        };
    }

    return (
        <div className="authkit-card rounded-2xl p-5 sm:p-6">
            {cardHeader}

            <p className="font-display text-4xl sm:text-5xl font-bold heading-gradient">
                {bmi.bmi}
            </p>

            <span
                className="inline-block mt-4 text-sm sm:text-base font-semibold px-3.5 py-1.5 rounded-full"
                style={statusStyle}
            >
                {bmi.status}
            </span>
        </div>
    );
};

export default BMIWidget;
