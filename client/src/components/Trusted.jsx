import { motion } from "framer-motion";
import {
    FaReact,
    FaNodeJs
} from "react-icons/fa";

import {
    SiMongodb,
    SiGooglegemini
} from "react-icons/si";

const technologies = [

    {
        name: "React",
        icon: FaReact,
        color: "text-sky-500"
    },

    {
        name: "Node.js",
        icon: FaNodeJs,
        color: "text-green-600"
    },

    {
        name: "MongoDB",
        icon: SiMongodb,
        color: "text-green-500"
    },

    {
        name: "Gemini AI",
        icon: SiGooglegemini,
        color: "text-blue-600"
    }

];

function Trusted() {

    return (

        <motion.section

            initial={{

                opacity: 0,

                y: 80

            }}

            whileInView={{

                opacity: 1,

                y: 0

            }}

            transition={{

                duration: 0.8

            }}

            viewport={{

                once: true

            }}

            className="py-20 font-body"
            style={{ backgroundColor: "#FFFFFF" }}

        >

            {/* Font import — move to index.html for production */}

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&display=swap');
                .font-display { font-family: 'Space Grotesk', sans-serif; }
                .font-body { font-family: 'Inter', sans-serif; }
            `}</style>

            <div className="max-w-7xl mx-auto px-6">

                <h2 className="font-display text-3xl sm:text-4xl font-bold text-center" style={{ color: "#16423C" }}>

                    Built Using Modern Technologies

                </h2>

                <p className="text-center mt-4 text-sm sm:text-base" style={{ color: "#6B7A73" }}>

                    Powered by industry-leading technologies.

                </p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-8 mt-14">

                    {

                        technologies.map((tech) => {

                            const Icon = tech.icon;

                            return (

                                <motion.div

                                    key={tech.name}

                                    whileHover={{

                                        scale: 1.08,

                                        y: -8

                                    }}

                                    transition={{

                                        duration: 0.3

                                    }}

                                    className="rounded-2xl p-6 sm:p-8 shadow-sm text-center transition-shadow hover:shadow-lg"
                                    style={{ backgroundColor: "#F4F7F2", border: "1px solid #E4E9E1" }}

                                >

                                    <Icon

                                        className={`mx-auto text-5xl sm:text-6xl ${tech.color}`}

                                    />

                                    <h3 className="font-display mt-6 text-lg sm:text-xl font-semibold" style={{ color: "#16423C" }}>

                                        {tech.name}

                                    </h3>

                                </motion.div>

                            );

                        })

                    }

                </div>

            </div>

        </motion.section>

    );

}

export default Trusted;