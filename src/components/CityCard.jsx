import { motion } from "framer-motion";

export default function CityCard({ city }) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{
        type: "spring",
        stiffness: 250,
        damping: 20,
      }}
      className="
        rounded-2xl
        overflow-hidden
        shadow-md
        cursor-pointer
        group
        flex
        flex-col
      "
    >
      {/* IMAGE */}

      <div className="h-[340px] overflow-hidden">
        <img
          src={city.image}
          alt={city.name}
          className="
            w-full
            h-full
            object-cover
            transition-transform
            duration-500
            group-hover:scale-110
          "
        />
      </div>

      {/* NAVY FOOTER */}

      <div className="bg-navy px-5 py-4">
        <h3
          className="
            font-serif
            text-lg
            font-semibold
            text-white
          "
        >
          {city.name}
        </h3>

        <p className="text-xs text-white/60 mt-0.5">
          {city.country}
        </p>
      </div>
    </motion.div>
  );
}