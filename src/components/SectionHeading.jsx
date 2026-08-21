import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function SectionHeading({
  script,
  title,
  onPrev,
  onNext,
  activeDirection = "next",
  dark = false,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6 }}
      className="flex items-end justify-between mb-10"
    >
      <div>
        <span className="script-label block">{script}</span>
        <h2
          className={`section-heading text-3xl md:text-4xl -mt-2 ${
            dark ? "text-white" : "text-navy"
          }`}
        >
          {title}
        </h2>
      </div>

      {(onPrev || onNext) && (
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={onPrev}
            aria-label="Previous"
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
              activeDirection === "prev"
                ? "bg-gold text-white"
                : "bg-gray-100 text-navy hover:bg-gray-200"
            }`}
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={onNext}
            aria-label="Next"
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
              activeDirection === "next"
                ? "bg-gold text-white"
                : "bg-gray-100 text-navy hover:bg-gray-200"
            }`}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      )}
    </motion.div>
  );
}
