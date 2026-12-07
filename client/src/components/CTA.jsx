import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle } from "lucide-react";

function CTA() {
    return (
        <motion.section
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="py-24 font-body border-t border-[rgba(168,192,232,0.08)]"
        >
            <div className="max-w-6xl mx-auto px-6">
                <div className="authkit-card rounded-3xl p-10 md:p-16 relative overflow-hidden">
                    {/* Top spotlight glow inside CTA card */}
                    <div
                        className="absolute -top-28 left-1/2 -translate-x-1/2 w-[650px] h-[280px] rounded-full pointer-events-none"
                        style={{
                            background: "radial-gradient(ellipse at center, rgba(138, 180, 248, 0.2), transparent 70%)",
                            filter: "blur(28px)"
                        }}
                    />

                    {/* Corner registration dots */}
                    <span className="absolute top-4 left-4 w-1.5 h-1.5 rounded-full bg-white/30" />
                    <span className="absolute top-4 right-4 w-1.5 h-1.5 rounded-full bg-white/30" />
                    <span className="absolute bottom-4 left-4 w-1.5 h-1.5 rounded-full bg-white/30" />
                    <span className="absolute bottom-4 right-4 w-1.5 h-1.5 rounded-full bg-white/30" />

                    <div className="text-center relative">
                        <h2 className="font-display text-4xl md:text-5xl font-bold heading-gradient">
                            Start Your Fitness Journey Today
                        </h2>

                        <p className="text-lg mt-6 max-w-3xl mx-auto leading-8 text-[#98A3B8]">
                            Join fitness enthusiasts using AI-powered
                            workout plans, personalized diet recommendations,
                            progress tracking, and an intelligent AI Fitness Coach.
                        </p>

                        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">
                            <Link
                                to="/signup"
                                className="btn-authkit-primary px-8 py-3.5 rounded-full font-semibold flex items-center justify-center gap-2"
                            >
                                Get Started Free
                                <ArrowRight size={18} />
                            </Link>

                            <Link
                                to="/login"
                                className="btn-authkit-glass px-8 py-3.5 rounded-full font-semibold"
                            >
                                Login
                            </Link>
                        </div>

                        {/* Trust Points */}
                        <div className="grid md:grid-cols-3 gap-6 mt-14 text-[#DCE6F5] relative">
                            <div className="flex items-center justify-center gap-2">
                                <CheckCircle size={18} className="text-[#8AB4F8]" />
                                <span className="text-sm sm:text-base">Free to Get Started</span>
                            </div>

                            <div className="flex items-center justify-center gap-2">
                                <CheckCircle size={18} className="text-[#8AB4F8]" />
                                <span className="text-sm sm:text-base">AI Powered Recommendations</span>
                            </div>

                            <div className="flex items-center justify-center gap-2">
                                <CheckCircle size={18} className="text-[#8AB4F8]" />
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
