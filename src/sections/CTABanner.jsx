import { motion, AnimatePresence } from "framer-motion";
import { X, Send } from "lucide-react";
import { useState } from "react";

export default function CTABanner() {
  const [contactOpen, setContactOpen] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    setSent(true);

    setTimeout(() => {
      setSent(false);
      setContactOpen(false);
    }, 1800);
  };

  return (
    <>
      {/* =====================================================
          CTA BANNER
      ===================================================== */}

      <section id="contact" className="bg-gold">
        <div
          className="
            container-x
            py-12
            flex
            flex-col
            md:flex-row
            items-center
            justify-between
            gap-6
          "
        >
          <motion.h3
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="
              font-serif
              italic
              text-white/90
              text-3xl
              md:text-[2.75rem]
              text-center
              md:text-left
            "
          >
            Do you have Questions ?
          </motion.h3>

          {/* CONNECT BUTTON */}

          <motion.button
            type="button"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setContactOpen(true)}
            className="
              bg-white
              text-navy
              text-sm
              font-medium
              rounded-xl
              px-10
              py-4
              whitespace-nowrap
              cursor-pointer
            "
          >
            Connect Us Today
          </motion.button>
        </div>
      </section>

      {/* =====================================================
          CONTACT POPUP
      ===================================================== */}

      <AnimatePresence>
        {contactOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="
              fixed
              inset-0
              z-[100]
              bg-black/60
              backdrop-blur-sm
              flex
              items-center
              justify-center
              px-4
            "
            onClick={() => setContactOpen(false)}
          >
            {/* =================================================
                POPUP BOX
            ================================================= */}

            <motion.div
              initial={{
                opacity: 0,
                scale: 0.92,
                y: 20,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.92,
                y: 20,
              }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="
                relative
                w-full
                max-w-[480px]
                bg-white
                rounded-2xl
                shadow-2xl
                p-6
                sm:p-8
              "
            >
              {/* CLOSE BUTTON */}

              <button
                type="button"
                onClick={() => setContactOpen(false)}
                className="
                  absolute
                  top-4
                  right-4
                  w-9
                  h-9
                  rounded-full
                  flex
                  items-center
                  justify-center
                  text-gray-500
                  hover:bg-gray-100
                  hover:text-navy
                  transition-colors
                  cursor-pointer
                "
                aria-label="Close"
              >
                <X size={19} />
              </button>

              {!sent ? (
                <>
                  {/* =================================================
                      TITLE
                  ================================================= */}

                  <div className="mb-6 pr-10">
                    <h2
                      className="
                        font-serif
                        text-navy
                        text-2xl
                        sm:text-3xl
                        font-medium
                      "
                    >
                      Get in Touch
                    </h2>

                    <p className="text-gray-500 text-sm mt-2">
                      Fill in your details and we will get back to you
                      shortly.
                    </p>
                  </div>

                  {/* =================================================
                      FORM
                  ================================================= */}

                  <form
                    onSubmit={handleSubmit}
                    className="space-y-4"
                  >
                    {/* NAME */}

                    <div>
                      <label
                        className="
                          block
                          text-navy
                          text-xs
                          font-medium
                          mb-1.5
                        "
                      >
                        Name
                      </label>

                      <input
                        type="text"
                        required
                        placeholder="Enter your name"
                        className="
                          w-full
                          h-11
                          rounded-lg
                          border
                          border-gray-200
                          px-3
                          text-sm
                          text-navy
                          outline-none
                          focus:border-gold
                          focus:ring-1
                          focus:ring-gold
                          transition-all
                        "
                      />
                    </div>

                    {/* EMAIL */}

                    <div>
                      <label
                        className="
                          block
                          text-navy
                          text-xs
                          font-medium
                          mb-1.5
                        "
                      >
                        Email
                      </label>

                      <input
                        type="email"
                        required
                        placeholder="Enter your email"
                        className="
                          w-full
                          h-11
                          rounded-lg
                          border
                          border-gray-200
                          px-3
                          text-sm
                          text-navy
                          outline-none
                          focus:border-gold
                          focus:ring-1
                          focus:ring-gold
                          transition-all
                        "
                      />
                    </div>

                    {/* MESSAGE */}

                    <div>
                      <label
                        className="
                          block
                          text-navy
                          text-xs
                          font-medium
                          mb-1.5
                        "
                      >
                        Message
                      </label>

                      <textarea
                        required
                        rows="4"
                        placeholder="Write your message..."
                        className="
                          w-full
                          rounded-lg
                          border
                          border-gray-200
                          px-3
                          py-2.5
                          text-sm
                          text-navy
                          outline-none
                          resize-none
                          focus:border-gold
                          focus:ring-1
                          focus:ring-gold
                          transition-all
                        "
                      />
                    </div>

                    {/* SEND BUTTON */}

                    <button
                      type="submit"
                      className="
                        w-full
                        h-11
                        rounded-lg
                        bg-navy
                        text-white
                        text-sm
                        font-medium
                        flex
                        items-center
                        justify-center
                        gap-2
                        hover:bg-navy-light
                        transition-colors
                        cursor-pointer
                      "
                    >
                      <Send size={16} />
                      Send Message
                    </button>
                  </form>
                </>
              ) : (
                /* =================================================
                    SUCCESS MESSAGE
                ================================================= */

                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="
                    min-h-[320px]
                    flex
                    flex-col
                    items-center
                    justify-center
                    text-center
                  "
                >
                  <div
                    className="
                      w-16
                      h-16
                      rounded-full
                      bg-green-100
                      flex
                      items-center
                      justify-center
                      mb-5
                    "
                  >
                    <span className="text-green-600 text-2xl">
                      ✓
                    </span>
                  </div>

                  <h2
                    className="
                      font-serif
                      text-navy
                      text-2xl
                      font-medium
                    "
                  >
                    Message Sent!
                  </h2>

                  <p className="text-gray-500 text-sm mt-2">
                    Thank you for contacting us.
                  </p>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}