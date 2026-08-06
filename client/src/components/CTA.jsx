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

            className="py-24"

        >

            <div className="max-w-6xl mx-auto px-6">

                <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-3xl p-10 md:p-16 shadow-2xl">

                    <div className="text-center">

                        <h2 className="text-4xl md:text-5xl font-bold text-white">

                            Start Your Fitness Journey Today

                        </h2>

                        <p className="text-blue-100 text-lg mt-6 max-w-3xl mx-auto leading-8">

                            Join thousands of fitness enthusiasts using AI-powered
                            workout plans, personalized diet recommendations,
                            progress tracking, and an intelligent AI Fitness Coach.

                        </p>

                        <div className="flex flex-col sm:flex-row justify-center gap-5 mt-10">

                            <Link

                                to="/signup"

                                className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition duration-300"

                            >

                                Get Started Free

                                <ArrowRight size={20} />

                            </Link>

                            <Link

                                to="/login"

                                className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-xl font-semibold transition duration-300"

                            >

                                Login

                            </Link>

                        </div>

                        {/* Trust Points */}

                        <div className="grid md:grid-cols-3 gap-6 mt-14 text-white">

                            <div className="flex items-center justify-center gap-2">

                                <CheckCircle size={20} />

                                <span>Free to Get Started</span>

                            </div>

                            <div className="flex items-center justify-center gap-2">

                                <CheckCircle size={20} />

                                <span>AI Powered Recommendations</span>

                            </div>

                            <div className="flex items-center justify-center gap-2">

                                <CheckCircle size={20} />

                                <span>Personalized Fitness Plans</span>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </motion.section>

    );

}

export default CTA;