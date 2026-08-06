import { Link } from "react-router-dom";

import {
    FaGithub,
    FaLinkedin,
    FaInstagram,
    FaHeart
} from "react-icons/fa";

function Footer() {

    return (

        <footer className="bg-gray-900 text-white">

            <div className="max-w-7xl mx-auto px-6 py-16">

                <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-10">

                    {/* Logo */}

                    <div>

                        <h2 className="text-3xl font-bold">

                            AI

                            <span className="text-blue-500">

                                Fitness

                            </span>

                        </h2>

                        <p className="text-gray-400 mt-6 leading-7">

                            AI-powered fitness platform that helps users
                            generate personalized workout plans,
                            diet plans,
                            monitor progress,
                            and chat with an intelligent AI Fitness Coach.

                        </p>

                    </div>

                    {/* Quick Links */}

                    <div>

                        <h3 className="text-xl font-semibold">

                            Quick Links

                        </h3>

                        <div className="flex flex-col gap-4 mt-6">

                            <Link
                                to="/"
                                className="hover:text-blue-400 transition"
                            >
                                Home
                            </Link>

                            <Link
                                to="/login"
                                className="hover:text-blue-400 transition"
                            >
                                Login
                            </Link>

                            <Link
                                to="/signup"
                                className="hover:text-blue-400 transition"
                            >
                                Sign Up
                            </Link>

                        </div>

                    </div>

                    {/* Features */}

                    <div>

                        <h3 className="text-xl font-semibold">

                            Features

                        </h3>

                        <div className="flex flex-col gap-4 mt-6 text-gray-300">

                            <span>🏋 AI Workout Generator</span>

                            <span>🥗 AI Diet Planner</span>

                            <span>🤖 AI Fitness Coach</span>

                            <span>📈 Progress Tracker</span>

                        </div>

                    </div>

                    {/* Social */}

                    <div>

                        <h3 className="text-xl font-semibold">

                            Connect

                        </h3>

                        <p className="text-gray-400 mt-6">

                            Follow us on social media.

                        </p>

                        <div className="flex gap-5 mt-8">

                            <a
                                href="https://github.com"
                                target="_blank"
                                rel="noreferrer"
                                className="w-12 h-12 rounded-full bg-gray-800 hover:bg-blue-600 flex items-center justify-center transition duration-300"
                            >

                                <FaGithub size={22} />

                            </a>

                            <a
                                href="https://linkedin.com"
                                target="_blank"
                                rel="noreferrer"
                                className="w-12 h-12 rounded-full bg-gray-800 hover:bg-blue-600 flex items-center justify-center transition duration-300"
                            >

                                <FaLinkedin size={22} />

                            </a>

                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noreferrer"
                                className="w-12 h-12 rounded-full bg-gray-800 hover:bg-pink-500 flex items-center justify-center transition duration-300"
                            >

                                <FaInstagram size={22} />

                            </a>

                        </div>

                    </div>

                </div>

                {/* Bottom */}

                <div className="border-t border-gray-700 mt-14 pt-8">

                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">

                        <p className="text-gray-400">

                            © 2026 AI Fitness Trainer.
                            All Rights Reserved.

                        </p>

                        <p className="flex items-center gap-2 text-gray-400">

                            Made with

                            <FaHeart className="text-red-500" />

                            using React, Node.js & Gemini AI

                        </p>

                    </div>

                </div>

            </div>

        </footer>

    );

}

export default Footer;