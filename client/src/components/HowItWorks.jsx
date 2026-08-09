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

        <section className="py-24 font-body" style={{ backgroundColor: "#FFFFFF" }}>

            {/* Font import — move to index.html for production */}

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&display=swap');
                .font-display { font-family: 'Space Grotesk', sans-serif; }
                .font-body { font-family: 'Inter', sans-serif; }
            `}</style>

            <div className="max-w-7xl mx-auto px-6">

                {/* Heading */}

                <motion.div

                    initial={{ opacity: 0, y: 40 }}

                    whileInView={{ opacity: 1, y: 0 }}

                    viewport={{ once: true }}

                    transition={{ duration: 0.7 }}

                    className="text-center"

                >

                    <span
                        className="px-4 py-2 rounded-full font-medium text-sm sm:text-base"
                        style={{ backgroundColor: "#EFF4EC", color: "#16423C" }}
                    >

                        Simple Process

                    </span>

                    <h2 className="font-display mt-6 text-3xl sm:text-4xl md:text-5xl font-bold" style={{ color: "#16423C" }}>

                        How It Works

                    </h2>

                    <p className="mt-5 text-base sm:text-lg max-w-2xl mx-auto" style={{ color: "#6B7A73" }}>

                        Start your AI-powered fitness journey in three easy steps.

                    </p>

                </motion.div>

                {/* Timeline */}

                <div className="relative mt-16 sm:mt-20">

                    {/* Desktop Timeline Line */}

                    <div
                        className="hidden md:block absolute top-10 left-0 w-full h-1"
                        style={{ backgroundColor: "#DCE6D7" }}
                    ></div>

                    <div className="grid md:grid-cols-3 gap-10 sm:gap-10">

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

                                        <div
                                            className="relative z-10 mx-auto w-20 h-20 rounded-full flex items-center justify-center shadow-xl"
                                            style={{ backgroundColor: "#16423C" }}
                                        >

                                            <Icon

                                                className="text-white"

                                                size={36}

                                            />

                                        </div>

                                        {/* Number */}

                                        <div className="mt-6">

                                            <span
                                                className="inline-flex items-center justify-center w-10 h-10 rounded-full font-bold"
                                                style={{ backgroundColor: "#B4E24B", color: "#16423C" }}
                                            >

                                                {index + 1}

                                            </span>

                                        </div>

                                        <h3 className="font-display mt-6 text-xl sm:text-2xl font-bold" style={{ color: "#16423C" }}>

                                            {step.title}

                                        </h3>

                                        <p className="mt-4 text-sm sm:text-base leading-7" style={{ color: "#6B7A73" }}>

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