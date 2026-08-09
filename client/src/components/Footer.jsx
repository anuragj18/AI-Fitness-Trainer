import { Link } from "react-router-dom";

import {
    FaGithub,
    FaLinkedin,
    FaInstagram,
    FaHeart
} from "react-icons/fa";
import { Dumbbell } from "lucide-react";

function Footer() {

    return (

        <footer className="font-body" style={{ backgroundColor: "#0F2C27", color: "#D7E3D4" }}>

            {/* Font import — move to index.html for production */}

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&display=swap');
                .font-display { font-family: 'Space Grotesk', sans-serif; }
                .font-body { font-family: 'Inter', sans-serif; }
                .footer-link:hover { color: #B4E24B; }
                .footer-social:hover { background-color: #B4E24B; color: #16423C; }
            `}</style>

            <div className="max-w-7xl mx-auto px-6 py-16">

                <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-10">

                    {/* Logo */}

                    <div>

                        <div className="flex items-center gap-2">

                            <div
                                className="w-9 h-9 rounded-lg flex items-center justify-center"
                                style={{ backgroundColor: "#B4E24B" }}
                            >

                                <Dumbbell size={18} style={{ color: "#16423C" }} />

                            </div>

                            <h2 className="font-display text-2xl font-bold text-white">

                                AI Fitness

                            </h2>

                        </div>

                        <p className="mt-6 leading-7 text-sm sm:text-base" style={{ color: "#9FB39A" }}>

                            AI-powered fitness platform that helps users
                            generate personalized workout plans,
                            diet plans,
                            monitor progress,
                            and chat with an intelligent AI Fitness Coach.

                        </p>

                    </div>

                    {/* Quick Links */}

                    <div>

                        <h3 className="font-display text-lg sm:text-xl font-semibold text-white">

                            Quick Links

                        </h3>

                        <div className="flex flex-col gap-4 mt-6 text-sm sm:text-base">

                            <Link
                                to="/"
                                className="footer-link transition"
                            >
                                Home
                            </Link>

                            <Link
                                to="/login"
                                className="footer-link transition"
                            >
                                Login
                            </Link>

                            <Link
                                to="/signup"
                                className="footer-link transition"
                            >
                                Sign Up
                            </Link>

                        </div>

                    </div>

                    {/* Features */}

                    <div>

                        <h3 className="font-display text-lg sm:text-xl font-semibold text-white">

                            Features

                        </h3>

                        <div className="flex flex-col gap-4 mt-6 text-sm sm:text-base" style={{ color: "#9FB39A" }}>

                            <span>🏋 AI Workout Generator</span>

                            <span>🥗 AI Diet Planner</span>

                            <span>🤖 AI Fitness Coach</span>

                            <span>📈 Progress Tracker</span>

                        </div>

                    </div>

                    {/* Social */}

                    <div>

                        <h3 className="font-display text-lg sm:text-xl font-semibold text-white">

                            Connect

                        </h3>

                        <p className="mt-6 text-sm sm:text-base" style={{ color: "#9FB39A" }}>

                            Follow us on social media.

                        </p>

                        <div className="flex gap-4 mt-8">

                            <a
                                href="https://github.com"
                                target="_blank"
                                rel="noreferrer"
                                className="footer-social w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition duration-300"
                                style={{ backgroundColor: "#1B4B43" }}
                            >

                                <FaGithub size={20} />

                            </a>

                            <a
                                href="https://linkedin.com"
                                target="_blank"
                                rel="noreferrer"
                                className="footer-social w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition duration-300"
                                style={{ backgroundColor: "#1B4B43" }}
                            >

                                <FaLinkedin size={20} />

                            </a>

                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noreferrer"
                                className="footer-social w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition duration-300"
                                style={{ backgroundColor: "#1B4B43" }}
                            >

                                <FaInstagram size={20} />

                            </a>

                        </div>

                    </div>

                </div>

                {/* Bottom */}

                <div className="mt-14 pt-8" style={{ borderTop: "1px solid #1B4B43" }}>

                    <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm sm:text-base">

                        <p style={{ color: "#9FB39A" }}>

                            © 2026 AI Fitness Trainer.
                            All Rights Reserved.

                        </p>

                        <p className="flex items-center gap-2" style={{ color: "#9FB39A" }}>

                            Made with

                            <FaHeart style={{ color: "#B4E24B" }} />

                            using React, Node.js & Gemini AI

                        </p>

                    </div>

                </div>

            </div>

        </footer>

    );

}

export default Footer;