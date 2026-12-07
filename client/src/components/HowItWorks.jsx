import { motion } from "framer-motion";
import { UserPlus, Sparkles, TrendingUp } from "lucide-react";

const steps = [
    {
        title: "Create Your Account",
        description:
            "Sign up securely and complete your fitness profile with your goals and preferences.",
        icon: UserPlus
    },
    {
        title: "Generate Your AI Plan",
        description:
            "Receive personalized workout and diet plans powered by AI within seconds.",
        icon: Sparkles
    },
    {
        title: "Track Your Progress",
        description:
            "Monitor your weight, BMI, workouts, and stay motivated throughout your journey.",
        icon: TrendingUp
    }
];

function HowItWorks() {
    return (
        <section className="py-24 font-body border-t border-[rgba(168,192,232,0.08)]">
            <div className="max-w-7xl mx-auto px-6">
                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="text-center"
                >
                    <span className="tag-chip">Simple Process</span>

                    <h2 className="font-display mt-6 text-3xl sm:text-4xl md:text-5xl font-bold heading-gradient">
                        How It Works
                    </h2>

                    <p className="mt-5 text-base sm:text-lg max-w-2xl mx-auto text-[#98A3B8]">
                        Start your AI-powered fitness journey in three easy steps.
                    </p>
                </motion.div>

                {/* Timeline */}
                <div className="relative mt-16 sm:mt-20">
                    {/* Desktop Timeline Line */}
                    <div
                        className="hidden md:block absolute top-10 left-[12%] right-[12%] h-[1px]"
                        style={{
                            background: "linear-gradient(90deg, transparent, rgba(138, 180, 248, 0.35), transparent)"
                        }}
                    />

                    <div className="grid md:grid-cols-3 gap-10">
                        {steps.map((step, index) => {
                            const Icon = step.icon;

                            return (
                                <motion.div
                                    key={step.title}
                                    initial={{ opacity: 0, y: 50 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, delay: index * 0.15 }}
                                    className="relative text-center"
                                >
                                    {/* Tile */}
                                    <div className="relative z-10 mx-auto w-20 h-20 rounded-2xl authkit-icon-tile flex items-center justify-center">
                                        <Icon className="text-[#C8DAF6]" size={32} />
                                    </div>

                                    {/* Number */}
                                    <div className="mt-6">
                                        <span className="inline-flex items-center justify-center w-9 h-9 rounded-full font-bold text-sm bg-[#161D2F] text-[#B8D0F8] border border-[rgba(176,202,242,0.28)]">
                                            {index + 1}
                                        </span>
                                    </div>

                                    <h3 className="font-display mt-5 text-xl sm:text-2xl font-bold text-[#EEF2F8]">
                                        {step.title}
                                    </h3>

                                    <p className="mt-3 text-sm sm:text-base leading-7 text-[#98A3B8]">
                                        {step.description}
                                    </p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default HowItWorks;
