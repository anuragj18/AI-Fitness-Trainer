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

            className="py-20 bg-white"

        >

            <div className="max-w-7xl mx-auto px-6">

                <h2 className="text-4xl font-bold text-center">

                    Built Using Modern Technologies

                </h2>

                <p className="text-gray-500 text-center mt-4">

                    Powered by industry-leading technologies.

                </p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-14">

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

                                    className="bg-gray-50 rounded-2xl p-8 shadow-lg text-center hover:shadow-2xl"

                                >

                                    <Icon

                                        className={`mx-auto text-6xl ${tech.color}`}

                                    />

                                    <h3 className="mt-6 text-xl font-semibold">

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