import { motion } from "framer-motion";
import showcaseImage from "../assets/images/hero/about-villa.png";

export default function Showcase() {
  return (
    <section className="bg-cream pb-16 sm:pb-20 md:pb-24">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="
            relative
            rounded-xl
            overflow-hidden

            /* MOBILE */
            h-[420px]

            /* SMALL TABLET */
            sm:h-[500px]

            /* TABLET */
            md:h-[600px]

            /* DESKTOP */
            lg:h-[600px]
          "
        >
          {/* =================================================
              IMAGE
          ================================================= */}

          <img
            src={showcaseImage}
            alt="Villa showcase"
            className="
              absolute
              inset-0
              w-full
              h-full
              object-cover
              object-center
            "
          />

          {/* =================================================
              IMAGE OVERLAY
          ================================================= */}

          <div
            className="
              absolute
              inset-0
              bg-black/5
            "
          />

          {/* =================================================
              GLASS PLAY BUTTON
          ================================================= */}

          <motion.button
            whileHover={{
              scale: 1.08,
            }}
            whileTap={{
              scale: 0.95,
            }}
            aria-label="Play video"
            className="
              absolute
              top-1/2
              left-1/2
              -translate-x-1/2
              -translate-y-1/2

              /* MOBILE */
              w-20
              h-20

              /* SMALL TABLET */
              sm:w-24
              sm:h-24

              /* TABLET + DESKTOP */
              md:w-32
              md:h-32

              rounded-full

              bg-white/[0.08]
              backdrop-blur-xl

              border
              border-white/60

              shadow-[0_8px_40px_rgba(0,0,0,0.28)]

              flex
              items-center
              justify-center

              transition-all
              duration-300

              hover:bg-white/[0.14]
              hover:border-white/80
            "
          >
            <span
              className="
                w-[78%]
                h-[78%]
                rounded-full

                bg-white/[0.06]
                backdrop-blur-md

                border
                border-white/25

                flex
                items-center
                justify-center
              "
            >
              <span
                className="
                  font-serif
                  text-white

                  /* MOBILE */
                  text-base

                  /* TABLET + DESKTOP */
                  md:text-2xl

                  tracking-wide
                "
              >
                Play
              </span>
            </span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}