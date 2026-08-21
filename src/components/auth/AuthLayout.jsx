import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import brandImage from "../../assets/images/hero/hero-villa.png";
import logo from "../../assets/images/logo/gold-swatch.png";

/**
 * Shared authentication layout
 *
 * Used by:
 * Login
 * Sign Up
 * Forgot Password
 * Reset Password
 */
export default function AuthLayout({
  eyebrow,
  title,
  subtitle,
  children,
}) {
  return (
    <div className="min-h-screen w-full flex bg-cream">

      {/* =====================================================
          LEFT BRAND IMAGE PANEL
      ===================================================== */}

      <div
        className="
          hidden
          lg:block
          relative
          w-[46%]
          xl:w-[48%]
          shrink-0
          overflow-hidden
          bg-navy
        "
      >

        {/* =================================================
            BRIGHT BRAND IMAGE
        ================================================= */}

        <motion.img
          initial={{
            scale: 1.08,
            opacity: 0,
          }}
          animate={{
            scale: 1,
            opacity: 1,
          }}
          transition={{
            duration: 1.2,
            ease: [0.25, 0.1, 0.25, 1],
          }}
          src={brandImage}
          alt="Signature Homes"
          className="
            absolute
            inset-0
            w-full
            h-full
            object-cover

            brightness-[1.08]
            contrast-[1.06]
            saturate-[1.08]
          "
        />

        {/* =================================================
            LIGHT OVERLAY
        ================================================= */}

        <div
          className="
            absolute
            inset-0
            bg-navy/25
          "
        />

        {/* =================================================
            BRAND CONTENT
        ================================================= */}

        <div
          className="
            relative
            h-full
            flex
            flex-col
            justify-between
            p-10
            xl:p-14
          "
        >

          {/* =================================================
              DESKTOP LOGO
          ================================================= */}

          <Link
            to="/"
            aria-label="Go to Home"
            className="
              flex
              items-center
              justify-center
              w-fit
              cursor-pointer
            "
          >
            <img
              src={logo}
              alt="Meneto Logo"
              className="
                h-9
                xl:h-10
                w-auto
                object-contain
              "
            />
          </Link>

          {/* =================================================
              BRAND TEXT
          ================================================= */}

          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.7,
              delay: 0.3,
            }}
            className="translate-y-40"
          >
            <span
              className="
                block
                font-signature
                text-gold
                text-5xl
                xl:text-6xl
                leading-none
                mb-4
              "
            >
              Signature Homes
            </span>

            <h2
              className="
                font-serif
                text-white
                text-3xl
                xl:text-4xl
                leading-tight
                max-w-md
              "
            >
              All homes are for a lifetime.
              This one is once in a lifetime.
            </h2>
          </motion.div>

          {/* =================================================
              COPYRIGHT
          ================================================= */}

          <p className="text-white/50 text-xs">
            © Copyright 2022, All Rights Reserved
          </p>

        </div>
      </div>

      {/* =====================================================
          RIGHT FORM PANEL
      ===================================================== */}

      <div
        className="
          flex-1
          min-h-screen
          flex
          items-center
          justify-center
          px-6
          sm:px-10
          lg:px-12
          xl:px-16
          py-12
        "
      >

        <motion.div
          initial={{
            opacity: 0,
            y: 24,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.5,
          }}
          className="
            w-full
            max-w-[420px]
          "
        >

          {/* =================================================
              MOBILE + TABLET LOGO
          ================================================= */}

          <div
            className="
              lg:hidden
              w-full
              flex
              items-center
              justify-center
              mb-10
            "
          >
            <Link
              to="/"
              aria-label="Go to Home"
              className="
                flex
                items-center
                justify-center
                mx-auto
                cursor-pointer
              "
            >
              <img
                src={logo}
                alt="Meneto Logo"
                className="
                  h-10
                  sm:h-11
                  md:h-12
                  w-auto
                  object-contain

                  brightness-0
                  sepia
                  saturate-[500%]
                  hue-rotate-[355deg]
                  contrast-[90%]
                "
              />
            </Link>
          </div>

          {/* =================================================
              FORM HEADER
          ================================================= */}

          {eyebrow && (
            <span className="script-label block">
              {eyebrow}
            </span>
          )}

          <h1
            className="
              section-heading
              text-3xl
              md:text-[2.25rem]
              -mt-1
            "
          >
            {title}
          </h1>

          {subtitle && (
            <p
              className="
                text-body-gray
                text-sm
                leading-relaxed
                mt-3
              "
            >
              {subtitle}
            </p>
          )}

          {/* =================================================
              FORM CONTENT
          ================================================= */}

          <div className="mt-8">
            {children}
          </div>

        </motion.div>
      </div>
    </div>
  );
}