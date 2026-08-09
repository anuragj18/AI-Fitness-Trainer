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

            className="py-24 font-body relative"
            style={{ backgroundColor: "#FFFFFF" }}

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

                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full font-medium text-sm sm:text-base mb-4"
                        style={{ backgroundColor: "#FFF8E8", color: "#8A6D1D", border: "1px solid #F3E4B8" }}
                    >

                        <FlaskConical size={15} />

                        Demo Content — illustrative examples, not real reviews

                    </div>

                    <span
                        className="block px-4 py-2 rounded-full font-medium text-sm sm:text-base w-fit mx-auto"
                        style={{ backgroundColor: "#EFF4EC", color: "#16423C" }}
                    >

                        Testimonials

                    </span>

                    <h2 className="font-display mt-6 text-3xl sm:text-4xl md:text-5xl font-bold" style={{ color: "#16423C" }}>

                        What Users Might Say

                    </h2>

                    <p className="mt-5 text-base sm:text-lg max-w-2xl mx-auto" style={{ color: "#6B7A73" }}>

                        Example feedback showing what this section will look like
                        once real testimonials are collected.

                    </p>

                </div>

                {/* Cards */}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mt-16 sm:mt-20">

                    {

                        testimonials.map((t, index) => (

                            <motion.div

                                key={t.name}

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

                                className="rounded-3xl p-6 sm:p-8 shadow-sm relative"
                                style={{ backgroundColor: "#F4F7F2", border: "1px solid #E4E9E1" }}

                            >

                                <Quote
                                    size={28}
                                    style={{ color: "#B4E24B" }}
                                />

                                <p className="mt-4 text-sm sm:text-base leading-7" style={{ color: "#1B221F" }}>

                                    {t.quote}

                                </p>

                                <div className="mt-6 flex items-center gap-3">

                                    <div
                                        className="w-10 h-10 rounded-full flex items-center justify-center font-display font-bold text-white"
                                        style={{ backgroundColor: "#16423C" }}
                                    >

                                        {t.name.charAt(0)}

                                    </div>

                                    <div>

                                        <p className="font-semibold text-sm sm:text-base" style={{ color: "#16423C" }}>

                                            {t.name}

                                        </p>

                                        <p className="text-xs sm:text-sm" style={{ color: "#6B7A73" }}>

                                            {t.role}

                                        </p>

                                    </div>

                                </div>

                            </motion.div>

                        ))

                    }

                </div>

            </div>

        </motion.section>

    );

}

export default Testimonials;