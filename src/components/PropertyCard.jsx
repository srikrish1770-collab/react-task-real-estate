import { motion } from "framer-motion";
import {
  BedDouble,
  Bath,
  Move,
  Share2,
  Heart,
  Plus,
} from "lucide-react";

export default function PropertyCard({ property }) {
  return (
    <motion.div
      whileHover={{
        y: -8,
        boxShadow: "0 20px 35px -15px rgba(11,26,51,0.2)",
      }}
      transition={{
        type: "spring",
        stiffness: 220,
        damping: 22,
      }}
      className="
        w-full
        max-w-[297px]
        mx-auto
        rounded-xl
        overflow-hidden
        bg-white
      "
    >
      {/* =====================================================
          PROPERTY IMAGE
      ===================================================== */}

      <div
        className="
          w-full
          aspect-[250/255]
          overflow-hidden
          rounded-t-xl
        "
      >
        <img
          src={property.image}
          alt={property.title}
          className="
            w-full
            h-full
            object-cover
            transition-transform
            duration-500
            hover:scale-110
          "
        />
      </div>

      {/* =====================================================
          PROPERTY CONTENT
      ===================================================== */}

      <div className="px-5 pt-3.5 pb-3">

        {/* TITLE */}

        <h3
          className="
            font-serif
            text-lg
            font-semibold
            leading-tight
            text-navy
          "
        >
          {property.title}
        </h3>

        {/* PRICE */}

        <p
          className="
            text-body-gray
            text-sm
            mt-1
          "
        >
          {property.price}
        </p>

        {/* DESCRIPTION */}

        <p
          className="
            text-body-gray
            text-[13px]
            leading-[1.55]
            mt-2
          "
        >
          {property.description}
        </p>

        {/* =================================================
            PROPERTY DETAILS
        ================================================= */}

        <div
          className="
            flex
            items-center
            gap-4
            text-body-gray
            text-xs
            mt-3
          "
        >
          {/* BEDROOM */}

          <span className="flex items-center gap-1.5 whitespace-nowrap">
            <BedDouble size={15} strokeWidth={1.7} />
            {property.beds}
          </span>

          {/* BATHROOM */}

          <span className="flex items-center gap-1.5 whitespace-nowrap">
            <Bath size={15} strokeWidth={1.7} />
            {property.baths}
          </span>

          {/* AREA */}

          <span className="flex items-center gap-1.5 whitespace-nowrap">
            <Move size={15} strokeWidth={1.7} />
            {property.area}
          </span>
        </div>

        {/* =================================================
            FOOTER
        ================================================= */}

        <div
          className="
            flex
            items-center
            justify-between
            mt-3
            pt-3
            border-t
            border-gray-100
          "
        >
          {/* AGENT */}

          <div className="flex items-center gap-2 min-w-0">
            <img
              src={property.agent.avatar}
              alt={property.agent.name}
              className="
                w-8
                h-8
                rounded-full
                object-cover
                shrink-0
              "
            />

            <span
              className="
                text-xs
                font-medium
                text-navy
                whitespace-nowrap
              "
            >
              {property.agent.name}
            </span>
          </div>

          {/* ACTION BUTTONS */}

          <div className="flex items-center gap-1.5 text-body-gray">

            {/* SHARE */}

            <button
              aria-label="Share"
              className="
                w-7
                h-7
                rounded-md
                border
                border-gray-200
                flex
                items-center
                justify-center
                hover:border-gold
                hover:text-gold
                transition-colors
              "
            >
              <Share2 size={12} strokeWidth={1.5} />
            </button>

            {/* LIKE */}

            <button
              aria-label="Like"
              className="
                w-7
                h-7
                rounded-md
                border
                border-gray-200
                flex
                items-center
                justify-center
                hover:border-gold
                hover:text-gold
                transition-colors
              "
            >
              <Heart size={12} strokeWidth={1.5} />
            </button>

            {/* ADD */}

            <button
              aria-label="Add"
              className="
                w-7
                h-7
                rounded-md
                border
                border-gray-200
                flex
                items-center
                justify-center
                hover:border-gold
                hover:text-gold
                transition-colors
              "
            >
              <Plus size={12} strokeWidth={1.5} />
            </button>

          </div>
        </div>
      </div>
    </motion.div>
  );
}