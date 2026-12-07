import { motion } from "framer-motion";
import { Quote, FlaskConical } from "lucide-react";

// NOTE: These are illustrative example quotes for design/demo purposes only —
// not real user feedback. Replace with genuine testimonials once available,
// and remove the "Demo Content" badge below at that point.
const testimonials = [
    {
        name: "Alex R.",
        role: "Example user",
        quote:
            "The AI workout plan adjusted perfectly to my schedule — three sessions a week was all I could commit to, and it worked with that instead of against it."
    },
    {
        name: "Priya S.",
        role: "Example user",
        quote:
            "I liked being able to ask the AI coach quick questions instead of digging through generic articles. Fast, specific answers."
    },
    {
        name: "Marcus T.",
        role: "Example user",
        quote:
            "The diet planner actually accounted for my preference of being vegetarian, not just filtered it out afterward. Small thing, but it mattered."
    }
];

function Testimonials() {
    return (
        <motion.section
            className="py-24 font-body relative border-t border-[rgba(168,192,232,0.08)]"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
        >
            <div className="max-w-7xl mx-auto px-6">
                {/* Heading */}
                <div className="text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full font-medium text-xs sm:text-sm mb-4 bg-[#131C30]/80 text-[#B8D0F8] border border-[rgba(138,180,248,0.28)]">
                        <FlaskConical size={14} />
                        Demo Content — illustrative examples, not real reviews
                    </div>

                    <span className="tag-chip block w-fit mx-auto">Testimonials</span>

                    <h2 className="font-display mt-6 text-3xl sm:text-4xl md:text-5xl font-bold heading-gradient">
                        What Users Might Say
                    </h2>

                    <p className="mt-5 text-base sm:text-lg max-w-2xl mx-auto text-[#98A3B8]">
                        Example feedback showing what this section will look like
                        once real testimonials are collected.
                    </p>
                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mt-16 sm:mt-20">
                    {testimonials.map((t, index) => (
                        <motion.div
                            key={t.name}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.12 }}
                            className="authkit-card rounded-3xl p-6 sm:p-8 relative"
                        >
                            <span className="absolute top-3 left-3 w-1 h-1 rounded-full bg-white/25" />
                            <span className="absolute top-3 right-3 w-1 h-1 rounded-full bg-white/25" />

                            <Quote size={26} className="text-[#8AB4F8]" />

                            <p className="mt-4 text-sm sm:text-base leading-7 text-[#E8EEF7]">
                                {t.quote}
                            </p>

                            <div className="mt-6 flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full authkit-icon-tile flex items-center justify-center font-display font-bold text-[#EEF2F8]">
                                    {t.name.charAt(0)}
                                </div>

                                <div>
                                    <p className="font-semibold text-sm sm:text-base text-[#EEF2F8]">
                                        {t.name}
                                    </p>
                                    <p className="text-xs sm:text-sm text-[#98A3B8]">
                                        {t.role}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </motion.section>
    );
}

export default Testimonials;
