import { useState } from "react";
import { X, Send } from "lucide-react";

const columns = [
  {
    title: "About",
    links: ["About", "Features", "Careers"],
  },
  {
    title: "Company",
    links: [
      "Customer Support",
      "Delivery Details",
      "Terms & Conditions",
      "Privacy Policy",
    ],
  },
  {
    title: "Types",
    links: ["Apartment", "Villa & Condo", "Family House", "House & Villa"],
  },
  {
    title: "Links",
    links: ["Contact Us", "Pricing", "Submission", "Pricing"],
  },
];

export default function Footer() {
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

  const handleLinkClick = (link) => {
    if (link === "Contact Us") {
      setContactOpen(true);
    }
  };

  return (
    <>
      {/* =====================================================
          FOOTER
      ===================================================== */}

      <footer className="bg-navy pt-12 sm:pt-14 md:pt-16 pb-6">
        <div className="container-x">

          {/* FOOTER COLUMNS */}

          <div
            className="
              grid
              grid-cols-2
              gap-x-8
              gap-y-10
              sm:gap-x-12
              sm:gap-y-12
              md:grid-cols-4
              md:gap-10
              mb-10
            "
          >
            {columns.map((col) => (
              <div key={col.title}>
                <h4 className="text-white text-sm font-semibold mb-4">
                  {col.title}
                </h4>

                <ul className="space-y-3">
                  {col.links.map((link, index) => (
                    <li key={`${col.title}-${link}-${index}`}>
                      <button
                        type="button"
                        onClick={() => handleLinkClick(link)}
                        className="
                          inline-block
                          text-left
                          text-white/60
                          text-xs
                          leading-5
                          hover:text-gold
                          transition-colors
                          duration-200
                          cursor-pointer
                        "
                      >
                        {link}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* =================================================
              BOTTOM FOOTER
          ================================================= */}

          <div
            className="
              border-t
              border-white/10
              pt-6
              flex
              flex-col
              items-center
              gap-4
              sm:flex-row
              sm:justify-between
              sm:gap-3
            "
          >
            <p
              className="
                text-white/50
                text-xs
                text-center
                sm:text-left
              "
            >
              © Copyright 2022, All Rights Reserved
            </p>

            <div
              className="
                flex
                items-center
                justify-center
                gap-5
                sm:gap-6
                flex-wrap
              "
            >
              <button
                type="button"
                className="
                  text-white/50
                  text-xs
                  hover:text-gold
                  transition-colors
                  cursor-pointer
                "
              >
                Privacy Policy
              </button>

              <button
                type="button"
                className="
                  text-white/50
                  text-xs
                  hover:text-gold
                  transition-colors
                  cursor-pointer
                "
              >
                Terms of Conditions
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* =====================================================
          CONTACT POPUP
      ===================================================== */}

      {contactOpen && (
        <div
          className="
            fixed
            inset-0
            z-[100]
            flex
            items-center
            justify-center
            bg-black/60
            backdrop-blur-sm
            px-4
          "
          onClick={() => setContactOpen(false)}
        >
          <div
            className="
              relative
              w-full
              max-w-[480px]
              bg-white
              rounded-xl
              p-6
              sm:p-8
              shadow-2xl
            "
            onClick={(e) => e.stopPropagation()}
          >
            {/* CLOSE BUTTON */}

            <button
              type="button"
              onClick={() => setContactOpen(false)}
              className="
                absolute
                top-4
                right-4
                w-8
                h-8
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
              aria-label="Close contact form"
            >
              <X size={18} />
            </button>

            {/* TITLE */}

            {!sent ? (
              <>
                <div className="mb-6 pr-8">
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
                    Fill in your details and we'll get back to you shortly.
                  </p>
                </div>

                {/* FORM */}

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
                        rounded-md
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
                        rounded-md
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
                        rounded-md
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

                  {/* SEND */}

                  <button
                    type="submit"
                    className="
                      w-full
                      h-11
                      rounded-md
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
              /* SUCCESS MESSAGE */

              <div
                className="
                  min-h-[300px]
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
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}