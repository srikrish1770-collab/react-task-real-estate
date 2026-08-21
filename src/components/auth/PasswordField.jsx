import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, Eye, EyeOff } from "lucide-react";
import { passwordStrength } from "../../utils/validators";

const STRENGTH_COLORS = {
  "": "bg-gray-200",
  "Weak": "bg-red-400",
  "Fair": "bg-yellow-400",
  "Good": "bg-gold",
  "Strong": "bg-emerald-500",
};

export default function PasswordField({
  label = "Password",
  error,
  showStrength = false,
  value = "",
  className = "",
  ...inputProps
}) {
  const [visible, setVisible] = useState(false);
  const { score, label: strengthLabel } = passwordStrength(value);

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
        <span className="w-8 h-8 rounded-full bg-cream flex items-center justify-center text-gold shrink-0">
          <Lock size={15} />
        </span>
        <input
          {...inputProps}
          value={value}
          type={visible ? "text" : "password"}
          className="flex-1 min-w-0 text-sm text-navy placeholder:text-body-gray/60 outline-none bg-transparent"
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
          className="text-body-gray hover:text-gold transition-colors shrink-0"
        >
          {visible ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>

      {showStrength && value.length > 0 && (
        <div className="mt-2">
          <div className="flex gap-1.5">
            {[0, 1, 2, 3, 4].map((i) => (
              <span
                key={i}
                className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
                  i < score ? STRENGTH_COLORS[strengthLabel] : "bg-gray-200"
                }`}
              />
            ))}
          </div>
          <p className="text-[11px] text-body-gray mt-1">{strengthLabel} password</p>
        </div>
      )}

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
