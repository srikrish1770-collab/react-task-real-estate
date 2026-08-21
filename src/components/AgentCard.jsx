import { motion } from "framer-motion";
import { Phone } from "lucide-react";

export default function AgentCard({ agent }) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{
        type: "spring",
        stiffness: 250,
        damping: 20,
      }}
      className="
        relative
        aspect-[4/5]
        rounded-2xl
        overflow-visible
        cursor-pointer
        group
      "
    >
      {/* =================================================
          AGENT IMAGE
      ================================================= */}

      <div
        className="
          absolute
          inset-0
          rounded-2xl
          overflow-hidden
        "
      >
        <img
          src={agent.image}
          alt={agent.name}
          className="
            absolute
            inset-0
            w-full
            h-full
            object-cover
            transition-transform
            duration-500
            group-hover:scale-110
          "
        />
      </div>

      {/* =================================================
          NAVY INFO CARD
          50% IMAGE INSIDE
          50% IMAGE OUTSIDE
      ================================================= */}

      <div
        className="
          absolute
          left-3
          right-3
          bottom-[-32px]
          bg-navy
          rounded-xl
          px-4
          py-3.5
          flex
          flex-col
          items-center
          text-center
          z-10
          shadow-lg
        "
      >
        {/* Agent Name */}

        <h3
          className="
            font-sans
            font-bold
            text-base
            md:text-lg
            leading-tight
            tracking-normal
            text-white
          "
        >
          {agent.name}
        </h3>

        {/* Phone Number */}

        <p
          className="
            flex
            items-center
            justify-center
            gap-1.5
            text-white/60
            text-xs
            mt-1.5
          "
        >
          <Phone size={12} />
          {agent.phone}
        </p>
      </div>
    </motion.div>
  );
}