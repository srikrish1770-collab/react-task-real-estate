import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="bg-cream pt-24 pb-16 relative"
    >
      <div className="container-x flex flex-col items-center text-center relative">

        {/* About Us */}
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="script-label"
        >
          About Us
        </motion.span>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
            delay: 0.1,
          }}
          className="text-body-gray text-sm leading-relaxed max-w-xl mt-4"
        >
          It is a long established fact that a reader will be distracted by
          the readable content of a page when looking at its layout. The
          point of using Lorem Ipsum is that it has a more-or-less normal
          distribution of letters, as opposed to using Content here, content
          here, making it look like readable English.
        </motion.p>

        {/* Know More Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
            delay: 0.2,
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="
            bg-gold
            hover:bg-gold-light
            transition-colors
            text-white
            text-sm
            font-medium
            rounded-xl
            px-8
            py-3
            mt-8
          "
        >
          Know More
        </motion.button>

        {/* =========================================
            EXPLORE THE CITY
            Single rotating circular text
        ========================================= */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="
            hidden
            lg:flex
            absolute
            right-0
            top-6
            w-44
            h-44
            items-center
            justify-center
          "
        >
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full"
          >
            <defs>
              {/* Circular Text Path */}
              <path
                id="exploreCirclePath"
                d="
                  M 50,50
                  m -37,0
                  a 37,37 0 1,1 74,0
                  a 37,37 0 1,1 -74,0
                "
                fill="none"
              />
            </defs>

            {/* Circular Text */}
            <text
              fill="#c9a15a"
              fontSize="7"
              letterSpacing="2"
            >
              <textPath
                href="#exploreCirclePath"
                startOffset="0%"
                textLength="250"
                lengthAdjust="spacing"
              >
                EXPLORE THE CITY •
              </textPath>
            </text>
          </svg>
        </motion.div>

      </div>
    </section>
  );
}