import { useEffect, useState } from "react";
import axios from "axios";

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

                "http://localhost:5000/api/progress",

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

    return (

        <div className="min-h-screen bg-gray-100 py-10">

            <div className="max-w-7xl mx-auto px-4">

                <div className="mb-10">

                    <h1 className="text-4xl md:text-5xl font-bold">

                        📈 Progress Dashboard

                    </h1>

                    <p className="text-gray-500 mt-3">

                        Monitor your fitness journey and track improvements over time.

                    </p>

                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">

                    <div className="bg-white rounded-2xl shadow-lg p-6">

                        <p className="text-gray-500">Current Weight</p>

                        <h2 className="text-3xl font-bold text-blue-600">

                            {progress.length
                                ? `${progress[progress.length - 1].weight} kg`
                                : "--"}

                        </h2>

                    </div>

                    <div className="bg-white rounded-2xl shadow-lg p-6">

                        <p className="text-gray-500">Current Height</p>

                        <h2 className="text-3xl font-bold text-green-600">

                            {progress.length
                                ? `${progress[progress.length - 1].height} cm`
                                : "--"}

                        </h2>

                    </div>

                    <div className="bg-white rounded-2xl shadow-lg p-6">

                        <p className="text-gray-500">Total Records</p>

                        <h2 className="text-3xl font-bold text-purple-600">

                            {progress.length}

                        </h2>

                    </div>

                    <div className="bg-white rounded-2xl shadow-lg p-6">

                        <p className="text-gray-500">Latest Update</p>

                        <h2 className="text-lg font-semibold text-orange-600">

                            {progress.length
                                ? new Date(
                                    progress[progress.length - 1].createdAt
                                ).toLocaleDateString()
                                : "--"}

                        </h2>

                    </div>

                </div>

                <div className="grid lg:grid-cols-3 gap-6">

                    <div>

                        <ProgressForm

                            onSave={saveProgress}

                            loading={loading}

                        />

                    </div>

                    <div>

                        <BMIWidget />

                    </div>

                    <div className="bg-white rounded-xl shadow-lg p-6">

                        <h2 className="bg-gray-50 rounded-xl p-4 mb-4">

                            📋 Weight History

                        </h2>

                        {

                            progress.length === 0 ? (

                                <div className="text-center py-10">

                                    <div className="text-5xl">

                                        📉

                                    </div>

                                    <p className="mt-4 text-gray-500">

                                        No progress records yet.

                                    </p>

                                </div>

                            ) : (

                                progress.map((item) => (

                                    <div

                                        key={item._id}

                                        className="border-b py-3"

                                    >

                                        <p>

                                            <strong>

                                                Weight:

                                            </strong>

                                            {" "}

                                            {item.weight} kg

                                        </p>

                                        <p>

                                            <strong>

                                                Height:

                                            </strong>

                                            {" "}

                                            {item.height} cm

                                        </p>

                                        <p className="text-gray-500 text-sm">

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

                <div className="bg-white rounded-2xl shadow-lg p-6 mt-8">

                    <h2 className="text-2xl font-bold mb-6">

                        📊 Weight Progress

                    </h2>

                    <WeightChart progress={progress} />

                </div>

            </div>

        </div>

    );

};

export default Progress;