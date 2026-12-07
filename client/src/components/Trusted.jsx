import { motion } from "framer-motion";
import { FaReact, FaNodeJs } from "react-icons/fa";
import { SiMongodb, SiGooglegemini } from "react-icons/si";

const technologies = [
    { name: "React", icon: FaReact, color: "text-[#7CC4FA]" },
    { name: "Node.js", icon: FaNodeJs, color: "text-[#8CE0A0]" },
    { name: "MongoDB", icon: SiMongodb, color: "text-[#75D49B]" },
    { name: "Gemini AI", icon: SiGooglegemini, color: "text-[#A7C4F8]" }
];

function Trusted() {
    return (
        <motion.section
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="py-20 font-body border-t border-[rgba(168,192,232,0.08)]"
        >
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-center heading-gradient">
                    Built Using Modern Technologies
                </h2>

                <p className="text-center mt-4 text-sm sm:text-base text-[#98A3B8]">
                    Powered by industry-leading technologies.
                </p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-8 mt-14">
                    {technologies.map((tech) => {
                        const Icon = tech.icon;

                        return (
                            <motion.div
                                key={tech.name}
                                whileHover={{ scale: 1.04, y: -6 }}
                                transition={{ duration: 0.25 }}
                                className="authkit-card-subtle rounded-2xl p-6 sm:p-8 text-center"
                            >
                                <div className="w-16 h-16 rounded-2xl authkit-icon-tile flex items-center justify-center mx-auto">
                                    <Icon className={`text-4xl ${tech.color}`} />
                                </div>

                                <h3 className="font-display mt-5 text-lg sm:text-xl font-semibold text-[#EEF2F8]">
                                    {tech.name}
                                </h3>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </motion.section>
    );
}

export default Trusted;
