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

        <div className="flex items-center gap-2 mb-5">

            <div

                className="w-9 h-9 rounded-xl flex items-center justify-center"

                style={{ backgroundColor: "#EFF4EC" }}

            >

                <Activity size={18} style={{ color: "#16423C" }} />

            </div>

            <h2

                className="font-display text-lg sm:text-xl font-bold"

                style={{ color: "#16423C" }}

            >

                Body Mass Index

            </h2>

        </div>

    );

    if (!bmi) {

        return (

            <div
                className="rounded-2xl shadow-sm p-5 sm:p-6"
                style={{ backgroundColor: "#FFFFFF", border: "1px solid #E4E9E1" }}
            >

                {cardHeader}

                <div className="flex items-center gap-2 py-6 justify-center" style={{ color: "#6B7A73" }}>

                    <Loader2 className="animate-spin" size={18} />

                    Loading BMI...

                </div>

            </div>

        );

    }

    let statusColor = "#3E8E5A";
    let statusBg = "#EAF5EE";

    if (bmi.status === "Underweight") {

        statusColor = "#8A6D1D";
        statusBg = "#FFF8E8";

    } else if (bmi.status === "Overweight") {

        statusColor = "#B3703C";
        statusBg = "#FBF0E5";

    } else if (bmi.status === "Obese") {

        statusColor = "#B3423C";
        statusBg = "#FBEAEA";

    }

    return (

        <div
            className="rounded-2xl shadow-sm p-5 sm:p-6"
            style={{ backgroundColor: "#FFFFFF", border: "1px solid #E4E9E1" }}
        >

            {cardHeader}

            <p className="font-display text-4xl sm:text-5xl font-bold" style={{ color: "#16423C" }}>

                {bmi.bmi}

            </p>

            <span

                className="inline-block mt-4 text-sm sm:text-base font-semibold px-3 py-1.5 rounded-full"

                style={{ backgroundColor: statusBg, color: statusColor }}

            >

                {bmi.status}

            </span>

        </div>

    );

};

export default BMIWidget;