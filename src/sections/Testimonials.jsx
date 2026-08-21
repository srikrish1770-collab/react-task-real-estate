import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import TestimonialCard from "../components/TestimonialCard";
import { testimonials } from "../data/testimonials";

export default function Testimonials() {
  const [direction, setDirection] = useState("next");

  return (
    <section id="testimonials" className="bg-cream py-20">
      <div className="container-x">
        <SectionHeading
          script="Explore"
          title="Our Testimonials"
          activeDirection={direction}
          onPrev={() => setDirection("prev")}
          onNext={() => setDirection("next")}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <TestimonialCard testimonial={t} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
