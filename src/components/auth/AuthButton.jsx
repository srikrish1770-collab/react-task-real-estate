import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

export default function AuthButton({ loading, children, className = "", ...props }) {
  return (
    <motion.button
      whileHover={!loading ? { scale: 1.02 } : {}}
      whileTap={!loading ? { scale: 0.98 } : {}}
      disabled={loading}
      className={`w-full bg-gold hover:bg-gold-light transition-colors text-white text-sm font-medium rounded-xl px-8 py-3.5 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed ${className}`}
      {...props}
    >
      {loading && <Loader2 size={16} className="animate-spin" />}
      {children}
    </motion.button>
  );
}
