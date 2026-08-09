import { motion } from "framer-motion";
import {
    Dumbbell,
    Utensils,
    Bot,
    BarChart3
} from "lucide-react";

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

            className="py-24 font-body"
            style={{ background: "linear-gradient(to bottom, #F4F7F2, #FFFFFF)" }}

            initial={{ opacity: 0 }}

            whileInView={{ opacity: 1 }}

            viewport={{ once: true }}

            transition={{ duration: 0.8 }}

        >

            {/* Font import — move to index.html for production */}

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&display=swap');
                .font-display { font-family: 'Space Grotesk', sans-serif; }
                .font-body { font-family: 'Inter', sans-serif; }
            `}</style>

            <div className="max-w-7xl mx-auto px-6">

                {/* Heading */}

                <div className="text-center">

                    <span
                        className="px-4 py-2 rounded-full font-medium text-sm sm:text-base"
                        style={{ backgroundColor: "#EFF4EC", color: "#16423C" }}
                    >

                        Features

                    </span>

                    <h2 className="font-display mt-6 text-3xl sm:text-4xl md:text-5xl font-bold" style={{ color: "#16423C" }}>

                        Everything You Need To Stay Fit

                    </h2>

                    <p className="mt-5 text-base sm:text-lg max-w-2xl mx-auto" style={{ color: "#6B7A73" }}>

                        AI-powered tools designed to make your fitness journey
                        smarter, easier, and more personalized.

                    </p>

                </div>

                {/* Cards */}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mt-16 sm:mt-20">

                    {

                        features.map((feature, index) => {

                            const Icon = feature.icon;

                            return (

                                <motion.div

                                    key={feature.title}

                                    initial={{
                                        opacity: 0,
                                        y: 50
                                    }}

                                    whileInView={{
                                        opacity: 1,
                                        y: 0
                                    }}

                                    viewport={{
                                        once: true
                                    }}

                                    transition={{
                                        duration: 0.6,
                                        delay: index * 0.15
                                    }}

                                    whileHover={{
                                        y: -10,
                                        scale: 1.03
                                    }}

                                    className="rounded-3xl p-6 sm:p-8 shadow-sm hover:shadow-xl transition"
                                    style={{ backgroundColor: "#FFFFFF", border: "1px solid #E4E9E1" }}

                                >

                                    <div
                                        className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-md"
                                        style={{ backgroundColor: "#16423C" }}
                                    >

                                        <Icon

                                            size={32}

                                            className="text-white"

                                        />

                                    </div>

                                    <h3 className="font-display mt-8 text-xl sm:text-2xl font-bold" style={{ color: "#16423C" }}>

                                        {feature.title}

                                    </h3>

                                    <p className="mt-4 text-sm sm:text-base leading-7" style={{ color: "#6B7A73" }}>

                                        {feature.description}

                                    </p>

                                </motion.div>

                            );

                        })

                    }

                </div>

            </div>

        </motion.section>

    );

}

export default Features;