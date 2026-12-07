import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin, FaInstagram, FaHeart } from "react-icons/fa";
import { Sparkles } from "lucide-react";

function Footer() {
    return (
        <footer className="font-body border-t border-[rgba(168,192,232,0.12)] bg-[#06070B]/90 text-[#98A3B8]">
            <div className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-10">
                    {/* Logo */}
                    <div>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl authkit-icon-tile flex items-center justify-center">
                                <Sparkles size={18} className="text-[#C8DAF6]" />
                            </div>

                            <h2 className="font-display text-2xl font-bold text-[#EEF2F8]">
                                AI Fitness
                            </h2>
                        </div>

                        <p className="mt-6 leading-7 text-sm sm:text-base text-[#6C7689]">
                            AI-powered fitness platform that helps users
                            generate personalized workout plans,
                            diet plans,
                            monitor progress,
                            and chat with an intelligent AI Fitness Coach.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-display text-lg sm:text-xl font-semibold text-[#EEF2F8]">
                            Quick Links
                        </h3>

                        <div className="flex flex-col gap-3.5 mt-6 text-sm sm:text-base">
                            <Link to="/" className="text-[#98A3B8] hover:text-[#EEF2F8] transition">
                                Home
                            </Link>

                            <Link to="/login" className="text-[#98A3B8] hover:text-[#EEF2F8] transition">
                                Login
                            </Link>

                            <Link to="/signup" className="text-[#98A3B8] hover:text-[#EEF2F8] transition">
                                Sign Up
                            </Link>
                        </div>
                    </div>

                    {/* Features */}
                    <div>
                        <h3 className="font-display text-lg sm:text-xl font-semibold text-[#EEF2F8]">
                            Features
                        </h3>

                        <div className="flex flex-col gap-3.5 mt-6 text-sm sm:text-base text-[#6C7689]">
                            <span>🏋 AI Workout Generator</span>
                            <span>🥗 AI Diet Planner</span>
                            <span>🤖 AI Fitness Coach</span>
                            <span>📈 Progress Tracker</span>
                        </div>
                    </div>

                    {/* Social */}
                    <div>
                        <h3 className="font-display text-lg sm:text-xl font-semibold text-[#EEF2F8]">
                            Connect
                        </h3>

                        <p className="mt-6 text-sm sm:text-base text-[#6C7689]">
                            Follow us on social media.
                        </p>

                        <div className="flex gap-3 mt-6">
                            <a
                                href="https://github.com"
                                target="_blank"
                                rel="noreferrer"
                                className="w-11 h-11 rounded-xl authkit-icon-tile flex items-center justify-center text-[#C8DAF6] hover:text-white hover:border-[rgba(186,208,245,0.45)] transition"
                            >
                                <FaGithub size={19} />
                            </a>

                            <a
                                href="https://linkedin.com"
                                target="_blank"
                                rel="noreferrer"
                                className="w-11 h-11 rounded-xl authkit-icon-tile flex items-center justify-center text-[#C8DAF6] hover:text-white hover:border-[rgba(186,208,245,0.45)] transition"
                            >
                                <FaLinkedin size={19} />
                            </a>

                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noreferrer"
                                className="w-11 h-11 rounded-xl authkit-icon-tile flex items-center justify-center text-[#C8DAF6] hover:text-white hover:border-[rgba(186,208,245,0.45)] transition"
                            >
                                <FaInstagram size={19} />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom */}
                <div className="mt-14 pt-8 border-t border-[rgba(168,192,232,0.12)]">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm sm:text-base">
                        <p className="text-[#6C7689]">
                            © 2026 AI Fitness Trainer. All Rights Reserved.
                        </p>

                        <p className="flex items-center gap-2 text-[#6C7689]">
                            Made with
                            <FaHeart className="text-[#8AB4F8]" />
                            using React, Node.js & Gemini AI
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
