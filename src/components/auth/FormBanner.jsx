import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, AlertCircle } from "lucide-react";

export default function FormBanner({ type = "error", children }) {
  const isSuccess = type === "success";

  return (
    <AnimatePresence>
      {children && (
        <motion.div
          initial={{ opacity: 0, y: -8, height: 0 }}
          animate={{ opacity: 1, y: 0, height: "auto" }}
          exit={{ opacity: 0, y: -8, height: 0 }}
          transition={{ duration: 0.25 }}
          className={`flex items-start gap-2.5 rounded-xl px-4 py-3 text-sm mb-6 ${
            isSuccess
              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
              : "bg-red-50 text-red-600 border border-red-200"
          }`}
        >
          {isSuccess ? (
            <CheckCircle2 size={17} className="shrink-0 mt-0.5" />
          ) : (
            <AlertCircle size={17} className="shrink-0 mt-0.5" />
          )}
          <span>{children}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
