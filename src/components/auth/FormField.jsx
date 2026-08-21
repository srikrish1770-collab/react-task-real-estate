import { motion, AnimatePresence } from "framer-motion";

/**
 * Text input styled to match the existing card / search-bar language:
 * rounded-xl, cream icon chip, gold focus ring, small navy label.
 */
export default function FormField({
  icon: Icon,
  label,
  error,
  className = "",
  ...inputProps
}) {
  return (
    <div className={className}>
      <label className="text-xs font-semibold text-navy mb-1.5 block">
        {label}
      </label>
      <div
        className={`flex items-center gap-3 rounded-xl border bg-white px-4 py-3 transition-colors focus-within:border-gold ${
          error ? "border-red-400" : "border-gray-200"
        }`}
      >
        {Icon && (
          <span className="w-8 h-8 rounded-full bg-cream flex items-center justify-center text-gold shrink-0">
            <Icon size={15} />
          </span>
        )}
        <input
          {...inputProps}
          className="flex-1 min-w-0 text-sm text-navy placeholder:text-body-gray/60 outline-none bg-transparent"
        />
      </div>
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -4, height: 0 }}
            transition={{ duration: 0.2 }}
            className="text-red-500 text-xs mt-1.5"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
