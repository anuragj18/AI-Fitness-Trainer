import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import heroImage from "../assets/hero.jpg";

function Hero() {

    return (

        <section className="bg-gradient-to-br from-blue-50 via-white to-indigo-50 min-h-screen flex items-center overflow-hidden">

            <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">

                <div className="grid lg:grid-cols-2 gap-14 items-center">

                    {/* Left Section */}

                    <motion.div

                        initial={{
                            opacity: 0,
                            x: -80
                        }}

                        animate={{
                            opacity: 1,
                            x: 0
                        }}

                        transition={{
                            duration: 0.8
                        }}

                    >

                        <span className="inline-flex items-center bg-blue-100 text-blue-700 px-5 py-2 rounded-full text-sm font-semibold">

                            🚀 AI Powered Fitness Platform

                        </span>

                        <h1 className="mt-8 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-gray-900">

                            Transform Your

                            <span className="text-blue-600">

                                {" "}Fitness{" "}

                            </span>

                            Journey With AI

                        </h1>

                        <p className="mt-8 text-lg text-gray-600 leading-8">

                            Generate personalized workout plans,

                            receive AI-powered diet recommendations,

                            monitor your progress,

                            calculate BMI,

                            and chat with your own intelligent AI Fitness Coach —

                            all in one platform.

                        </p>

                        {/* Buttons */}

                        <div className="mt-10 flex flex-col sm:flex-row gap-5">

                            <Link

                                to="/signup"

                                className="bg-blue-600 hover:bg-blue-700 text-white text-center px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"

                            >

                                Get Started

                            </Link>

                            <Link

                                to="/login"

                                className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white text-center px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:-translate-y-1"

                            >

                                Learn More

                            </Link>

                        </div>

                        {/* Statistics */}

                        <div className="grid grid-cols-3 gap-8 mt-14">

                            <div>

                                <h2 className="text-4xl font-bold text-blue-600">

                                    AI

                                </h2>

                                <p className="text-gray-500 mt-2">

                                    Smart Coach

                                </p>

                            </div>

                            <div>

                                <h2 className="text-4xl font-bold text-blue-600">

                                    24/7

                                </h2>

                                <p className="text-gray-500 mt-2">

                                    Available

                                </p>

                            </div>

                            <div>

                                <h2 className="text-4xl font-bold text-blue-600">

                                    100%

                                </h2>

                                <p className="text-gray-500 mt-2">

                                    Personalized

                                </p>

                            </div>

                        </div>

                    </motion.div>

                    {/* Right Section */}

                    <motion.div

                        className="flex justify-center"

                        initial={{
                            opacity: 0,
                            x: 80
                        }}

                        animate={{
                            opacity: 1,
                            x: 0
                        }}

                        transition={{
                            duration: 0.8,
                            delay: 0.2
                        }}

                    >

                        <motion.img

                            src={heroImage}

                            alt="AI Fitness Trainer"

                            whileHover={{
                                scale: 1.05
                            }}

                            transition={{
                                duration: 0.4
                            }}

                            className="w-full max-w-xl rounded-3xl shadow-2xl object-cover"

                        />

                    </motion.div>

                </div>

            </div>

        </section>

    );

}

export default Hero;