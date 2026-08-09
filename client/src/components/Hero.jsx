import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles, Bot, Clock, Target } from "lucide-react";
import heroImage from "../assets/hero.jpg";

function Hero() {

    return (

        <section
            className="min-h-screen flex items-center overflow-hidden font-body"
            style={{ backgroundColor: "#F4F7F2" }}
        >

            {/* Font import — move to index.html for production */}

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700;800&family=Inter:wght@400;500;600&display=swap');
                .font-display { font-family: 'Space Grotesk', sans-serif; }
                .font-body { font-family: 'Inter', sans-serif; }
            `}</style>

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

                        <span
                            className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold"
                            style={{ backgroundColor: "#EFF4EC", color: "#16423C" }}
                        >

                            <Sparkles size={16} />

                            AI Powered Fitness Platform

                        </span>

                        <h1 className="font-display mt-8 text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight" style={{ color: "#16423C" }}>

                            Transform Your{" "}

                            <span
                                className="relative inline-block"
                                style={{ color: "#16423C" }}
                            >

                                <span
                                    className="absolute inset-x-0 bottom-1 sm:bottom-2 h-3 sm:h-4 -z-10 rounded"
                                    style={{ backgroundColor: "#B4E24B", opacity: 0.6 }}
                                />

                                Fitness

                            </span>

                            {" "}Journey With AI

                        </h1>

                        <p className="mt-8 text-lg leading-8" style={{ color: "#4A554F" }}>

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

                                className="text-white text-center px-8 py-4 rounded-xl font-semibold shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"

                                style={{ backgroundColor: "#16423C" }}

                            >

                                Get Started

                            </Link>

                            <Link

                                to="/login"

                                className="text-center px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:-translate-y-1"

                                style={{ border: "2px solid #16423C", color: "#16423C" }}

                                onMouseEnter={(e) => {
                                    e.currentTarget.style.backgroundColor = "#16423C";
                                    e.currentTarget.style.color = "#FFFFFF";
                                }}

                                onMouseLeave={(e) => {
                                    e.currentTarget.style.backgroundColor = "transparent";
                                    e.currentTarget.style.color = "#16423C";
                                }}

                            >

                                Log In

                            </Link>

                        </div>

                        {/* Statistics */}

                        <div className="grid grid-cols-3 gap-6 mt-14">

                            {[
                                { icon: Bot, value: "AI", label: "Smart Coach" },
                                { icon: Clock, value: "24/7", label: "Available" },
                                { icon: Target, value: "100%", label: "Personalized" }
                            ].map(({ icon: Icon, value, label }) => (

                                <div key={label}>

                                    <Icon size={20} style={{ color: "#16423C" }} />

                                    <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2" style={{ color: "#16423C" }}>

                                        {value}

                                    </h2>

                                    <p className="mt-1 text-sm sm:text-base" style={{ color: "#6B7A73" }}>

                                        {label}

                                    </p>

                                </div>

                            ))}

                        </div>

                    </motion.div>

                    {/* Right Section */}

                    <motion.div

                        className="flex justify-center relative"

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

                        <div
                            className="absolute -z-10 -right-6 -top-6 w-40 h-40 rounded-full opacity-30 blur-2xl"
                            style={{ backgroundColor: "#B4E24B" }}
                        />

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

                            style={{ border: "1px solid #E4E9E1" }}

                        />

                    </motion.div>

                </div>

            </div>

        </section>

    );

}

export default Hero;