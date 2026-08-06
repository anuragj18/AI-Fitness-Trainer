import { useEffect, useState } from "react";
import axios from "axios";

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

    if (!bmi) {

        return (

            <div className="bg-white rounded-xl shadow-lg p-6">

                Loading BMI...

            </div>

        );

    }

    let statusColor = "text-green-600";

    if (bmi.status === "Underweight") {

        statusColor = "text-yellow-500";

    } else if (bmi.status === "Overweight") {

        statusColor = "text-orange-500";

    } else if (bmi.status === "Obese") {

        statusColor = "text-red-600";

    }

    return (

        <div className="bg-white rounded-xl shadow-lg p-6">

            <h2 className="text-2xl font-bold mb-4">

                📊 Body Mass Index

            </h2>

            <p className="text-5xl font-bold text-blue-600">

                {bmi.bmi}

            </p>

            <p className={`text-xl mt-4 font-semibold ${statusColor}`}>

                {bmi.status}

            </p>

        </div>

    );

};

export default BMIWidget;