import { motion } from "framer-motion";
import { Star } from "lucide-react";

export default function TestimonialCard({ testimonial }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 250, damping: 20 }}
      className="bg-white rounded-2xl p-6 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.08)]"
    >
      <div className="flex gap-1 text-star mb-4">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
        ))}
      </div>
      <p className="text-body-gray text-sm leading-relaxed mb-6">
        "{testimonial.quote}"
      </p>
      <div className="flex items-center gap-3">
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          className="w-10 h-10 rounded-full object-cover"
        />
        <div>
          <p className="text-sm font-semibold text-navy">{testimonial.name}</p>
          <p className="text-xs text-body-gray">{testimonial.role}</p>
        </div>
      </div>
    </motion.div>
  );
}
