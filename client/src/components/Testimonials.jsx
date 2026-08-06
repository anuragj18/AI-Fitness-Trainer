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

        <section className="py-24 bg-white">

            <div className="max-w-7xl mx-auto px-6">

                {/* Heading */}

                <motion.div

                    initial={{ opacity: 0, y: 40 }}

                    whileInView={{ opacity: 1, y: 0 }}

                    viewport={{ once: true }}

                    transition={{ duration: 0.7 }}

                    className="text-center"

                >

                    <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-medium">

                        Simple Process

                    </span>

                    <h2 className="mt-6 text-4xl md:text-5xl font-bold text-gray-900">

                        How It Works

                    </h2>

                    <p className="mt-5 text-lg text-gray-600 max-w-2xl mx-auto">

                        Start your AI-powered fitness journey in three easy steps.

                    </p>

                </motion.div>

                {/* Timeline */}

                <div className="relative mt-20">

                    {/* Desktop Timeline Line */}

                    <div className="hidden md:block absolute top-10 left-0 w-full h-1 bg-blue-100"></div>

                    <div className="grid md:grid-cols-3 gap-10">

                        {

                            steps.map((step, index) => {

                                const Icon = step.icon;

                                return (

                                    <motion.div

                                        key={step.title}

                                        initial={{
                                            opacity: 0,
                                            y: 60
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
                                            delay: index * 0.2
                                        }}

                                        className="relative text-center"

                                    >

                                        {/* Circle */}

                                        <div className="relative z-10 mx-auto w-20 h-20 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center shadow-xl">

                                            <Icon

                                                className="text-white"

                                                size={36}

                                            />

                                        </div>

                                        {/* Number */}

                                        <div className="mt-6">

                                            <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-blue-600 text-white font-bold">

                                                {index + 1}

                                            </span>

                                        </div>

                                        <h3 className="mt-6 text-2xl font-bold">

                                            {step.title}

                                        </h3>

                                        <p className="mt-4 text-gray-600 leading-7">

                                            {step.description}

                                        </p>

                                    </motion.div>

                                );

                            })

                        }

                    </div>

                </div>

            </div>

        </section>

    );

}

export default HowItWorks;