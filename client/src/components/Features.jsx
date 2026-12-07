import { motion } from "framer-motion";
import { Dumbbell, Utensils, Bot, BarChart3 } from "lucide-react";

const features = [
    {
        title: "AI Workout Generator",
        description:
            "Generate personalized workout plans based on your fitness goal, experience, and schedule.",
        icon: Dumbbell
    },
    {
        title: "AI Diet Planner",
        description:
            "Receive AI-powered meal plans with calories and nutrition tailored to your body.",
        icon: Utensils
    },
    {
        title: "AI Fitness Coach",
        description:
            "Ask fitness questions and receive instant AI-powered guidance anytime.",
        icon: Bot
    },
    {
        title: "Progress Tracker",
        description:
            "Track weight, BMI, workouts, and visualize your progress with charts.",
        icon: BarChart3
    }
];

function Features() {
    return (
        <motion.section
            className="py-24 font-body border-t border-[rgba(168,192,232,0.08)]"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
        >
            <div className="max-w-7xl mx-auto px-6">
                {/* Heading */}
                <div className="text-center">
                    <span className="tag-chip">Features</span>

                    <h2 className="font-display mt-6 text-3xl sm:text-4xl md:text-5xl font-bold heading-gradient">
                        Everything You Need. Built In.
                    </h2>

                    <p className="mt-5 text-base sm:text-lg max-w-2xl mx-auto text-[#98A3B8]">
                        AI-powered tools designed to make your fitness journey
                        smarter, easier, and more personalized.
                    </p>
                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mt-16 sm:mt-20">
                    {features.map((feature, index) => {
                        const Icon = feature.icon;

                        return (
                            <motion.div
                                key={feature.title}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.12 }}
                                whileHover={{ y: -8, scale: 1.02 }}
                                className="authkit-card rounded-3xl p-6 sm:p-8 relative"
                            >
                                {/* Subtle corner registration dots matching AuthKit */}
                                <span className="absolute top-3 left-3 w-1 h-1 rounded-full bg-white/25" />
                                <span className="absolute top-3 right-3 w-1 h-1 rounded-full bg-white/25" />

                                <div className="w-14 h-14 rounded-2xl authkit-icon-tile flex items-center justify-center">
                                    <Icon size={26} className="text-[#C8DAF6]" />
                                </div>

                                <h3 className="font-display mt-7 text-xl sm:text-2xl font-bold text-[#EEF2F8]">
                                    {feature.title}
                                </h3>

                                <p className="mt-3 text-sm sm:text-base leading-7 text-[#98A3B8]">
                                    {feature.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </motion.section>
    );
}

export default Features;
