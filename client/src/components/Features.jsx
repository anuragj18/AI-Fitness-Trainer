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
        icon: Dumbbell,
        color: "from-blue-500 to-blue-700"
    },

    {
        title: "AI Diet Planner",
        description:
            "Receive AI-powered meal plans with calories and nutrition tailored to your body.",
        icon: Utensils,
        color: "from-green-500 to-emerald-600"
    },

    {
        title: "AI Fitness Coach",
        description:
            "Ask fitness questions and receive instant AI-powered guidance anytime.",
        icon: Bot,
        color: "from-purple-500 to-indigo-600"
    },

    {
        title: "Progress Tracker",
        description:
            "Track weight, BMI, workouts, and visualize your progress with charts.",
        icon: BarChart3,
        color: "from-orange-500 to-red-500"
    }

];

function Features() {

    return (

        <motion.section

            className="py-24 bg-gradient-to-b from-gray-50 to-white"

            initial={{ opacity: 0 }}

            whileInView={{ opacity: 1 }}

            viewport={{ once: true }}

            transition={{ duration: 0.8 }}

        >

            <div className="max-w-7xl mx-auto px-6">

                {/* Heading */}

                <div className="text-center">

                    <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-medium">

                        Features

                    </span>

                    <h2 className="mt-6 text-4xl md:text-5xl font-bold text-gray-900">

                        Everything You Need To Stay Fit

                    </h2>

                    <p className="mt-5 text-lg text-gray-600 max-w-2xl mx-auto">

                        AI-powered tools designed to make your fitness journey
                        smarter, easier, and more personalized.

                    </p>

                </div>

                {/* Cards */}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">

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

                                    className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition"

                                >

                                    <div

                                        className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.color} flex items-center justify-center shadow-lg`}

                                    >

                                        <Icon

                                            size={32}

                                            className="text-white"

                                        />

                                    </div>

                                    <h3 className="mt-8 text-2xl font-bold">

                                        {feature.title}

                                    </h3>

                                    <p className="mt-4 text-gray-600 leading-7">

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