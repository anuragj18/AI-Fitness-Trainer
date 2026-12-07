import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles, Dumbbell, Apple, LineChart, MessageCircle, Flame, Brain, ArrowRight } from "lucide-react";

const nodes = [
    { Icon: Dumbbell, cls: "left-[6%] top-[18%]" },
    { Icon: Apple, cls: "left-[1%] top-[52%]" },
    { Icon: LineChart, cls: "left-[10%] top-[80%]" },
    { Icon: MessageCircle, cls: "right-[6%] top-[18%]" },
    { Icon: Flame, cls: "right-[1%] top-[52%]" },
    { Icon: Brain, cls: "right-[10%] top-[80%]" }
];

const stats = [
    { value: "AI", label: "Smart Coach" },
    { value: "24/7", label: "Available" },
    { value: "100%", label: "Personalized" }
];

function Hero() {
    return (
        <section className="relative overflow-hidden font-body">
            {/* Overhead theatrical slate-blue spotlight matching AuthKit */}
            <div
                className="absolute -top-36 left-1/2 -translate-x-1/2 w-[900px] h-[520px] rounded-full pointer-events-none"
                style={{
                    background: "radial-gradient(ellipse at center, rgba(145, 178, 232, 0.22), rgba(74, 102, 160, 0.08) 50%, transparent 72%)",
                    filter: "blur(36px)"
                }}
            />

            {/* Architectural grid intersection markers */}
            <div className="hidden lg:block absolute top-14 left-24 text-white/10 text-2xl font-light select-none pointer-events-none">×</div>
            <div className="hidden lg:block absolute top-14 right-24 text-white/10 text-2xl font-light select-none pointer-events-none">×</div>

            <div className="relative max-w-6xl mx-auto px-6 pt-20 pb-14 text-center">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
                    <span className="tag-chip">
                        <Sparkles size={14} className="text-[#8AB4F8]" /> AI Powered Fitness Platform
                    </span>

                    <h1 className="mt-8 text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.06] heading-gradient">
                        Train Smarter,<br />Not Harder
                    </h1>

                    <p className="mt-6 max-w-2xl mx-auto text-lg leading-8 text-[#98A3B8]">
                        Personalized workout plans, AI-powered diet recommendations, progress tracking and your own
                        intelligent fitness coach — all in one platform.
                    </p>

                    <div className="mt-9 flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            to="/signup"
                            className="btn-authkit-primary inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold"
                        >
                            Get started <ArrowRight size={16} />
                        </Link>
                        <Link
                            to="/login"
                            className="btn-authkit-glass px-7 py-3.5 rounded-full font-semibold"
                        >
                            Log in
                        </Link>
                    </div>
                </motion.div>

                {/* AI chip diagram */}
                <motion.div
                    className="relative mt-16 h-[320px] hidden md:block"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.3 }}
                >
                    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1000 320" preserveAspectRatio="none">
                        {[
                            "M 120 70 H 380 L 440 160", "M 40 165 H 440", "M 150 265 H 380 L 440 170",
                            "M 880 70 H 620 L 560 160", "M 960 165 H 560", "M 850 265 H 620 L 560 170"
                        ].map((d, i) => (
                            <path
                                key={i}
                                d={d}
                                fill="none"
                                stroke="#8AB4F8"
                                strokeWidth="1.2"
                                className="trace"
                                style={{ animationDelay: `${i * 0.4}s` }}
                            />
                        ))}
                    </svg>

                    {nodes.map(({ Icon, cls }, i) => (
                        <div key={i} className={`absolute node ${cls}`}>
                            <Icon size={24} className="text-[#C7D7F0]" />
                        </div>
                    ))}

                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 node node-core">AI</div>
                </motion.div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-6 max-w-3xl mx-auto mt-14">
                    {stats.map(({ value, label }) => (
                        <div key={label} className="authkit-card-subtle rounded-2xl py-5 px-3">
                            <h2 className="stat-number text-4xl sm:text-5xl heading-gradient">{value}</h2>
                            <p className="stat-label mt-3">{label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Hero;
