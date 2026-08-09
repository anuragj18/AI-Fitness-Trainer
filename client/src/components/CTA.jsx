import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle } from "lucide-react";

function CTA() {

    return (

        <motion.section

            initial={{
                opacity: 0,
                y: 60
            }}

            whileInView={{
                opacity: 1,
                y: 0
            }}

            transition={{
                duration: 0.8
            }}

            viewport={{
                once: true
            }}

            className="py-24 font-body"
            style={{ backgroundColor: "#F4F7F2" }}

        >

            {/* Font import — move to index.html for production */}

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&display=swap');
                .font-display { font-family: 'Space Grotesk', sans-serif; }
                .font-body { font-family: 'Inter', sans-serif; }
            `}</style>

            <div className="max-w-6xl mx-auto px-6">

                <div
                    className="rounded-3xl p-10 md:p-16 shadow-2xl relative overflow-hidden"
                    style={{ background: "linear-gradient(135deg, #16423C 0%, #0F2C27 100%)" }}
                >

                    <div
                        className="absolute -left-10 -bottom-10 w-56 h-56 rounded-full opacity-10"
                        style={{ backgroundColor: "#B4E24B" }}
                    />

                    <div className="text-center relative">

                        <h2 className="font-display text-4xl md:text-5xl font-bold text-white">

                            Start Your Fitness Journey Today

                        </h2>

                        <p className="text-lg mt-6 max-w-3xl mx-auto leading-8" style={{ color: "#C7DCC4" }}>

                            Join fitness enthusiasts using AI-powered
                            workout plans, personalized diet recommendations,
                            progress tracking, and an intelligent AI Fitness Coach.

                        </p>

                        <div className="flex flex-col sm:flex-row justify-center gap-5 mt-10">

                            <Link

                                to="/signup"

                                className="px-8 py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition duration-300 hover:-translate-y-0.5"

                                style={{ backgroundColor: "#B4E24B", color: "#16423C" }}

                            >

                                Get Started Free

                                <ArrowRight size={20} />

                            </Link>

                            <Link

                                to="/login"

                                className="px-8 py-4 rounded-xl font-semibold text-white transition duration-300 hover:-translate-y-0.5"

                                style={{ border: "2px solid rgba(255,255,255,0.6)" }}

                                onMouseEnter={(e) => {
                                    e.currentTarget.style.backgroundColor = "#FFFFFF";
                                    e.currentTarget.style.color = "#16423C";
                                }}

                                onMouseLeave={(e) => {
                                    e.currentTarget.style.backgroundColor = "transparent";
                                    e.currentTarget.style.color = "#FFFFFF";
                                }}

                            >

                                Login

                            </Link>

                        </div>

                        {/* Trust Points */}

                        <div className="grid md:grid-cols-3 gap-6 mt-14 text-white relative">

                            <div className="flex items-center justify-center gap-2">

                                <CheckCircle size={20} style={{ color: "#B4E24B" }} />

                                <span className="text-sm sm:text-base">Free to Get Started</span>

                            </div>

                            <div className="flex items-center justify-center gap-2">

                                <CheckCircle size={20} style={{ color: "#B4E24B" }} />

                                <span className="text-sm sm:text-base">AI Powered Recommendations</span>

                            </div>

                            <div className="flex items-center justify-center gap-2">

                                <CheckCircle size={20} style={{ color: "#B4E24B" }} />

                                <span className="text-sm sm:text-base">Personalized Fitness Plans</span>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </motion.section>

    );

}

export default CTA;