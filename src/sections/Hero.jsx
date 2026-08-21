import { motion, AnimatePresence } from "framer-motion";
import {
  Phone,
  Mail,
  Search,
  X,
  User,
  LogOut,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect, useCallback } from "react";

import heroImage from "../assets/images/hero/hero-villa.png";
import logo from "../assets/images/logo/gold-swatch.png";
import menuIcon from "../assets/images/icons/menu-icon.png";

import { getSession, logOut } from "../lib/mockAuth";

const navLinks = [
  { label: "About", id: "about" },
  { label: "Cities", id: "cities" },
  { label: "Properties", id: "properties" },
  { label: "Agents", id: "agents" },
  { label: "Testimonials", id: "testimonials" },
  { label: "Contact", id: "contact" },
];

/* =========================================================
   HERO NAVBAR
========================================================= */

function HeroNavbar() {
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  /* SEARCH */
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  /* USER MENU */
  const [userOpen, setUserOpen] = useState(false);

  /* SESSION */
  const [session, setSession] = useState(null);

  /* =========================================================
     LOAD USER SESSION
  ========================================================= */

  useEffect(() => {
    const currentSession = getSession();
    setSession(currentSession);
  }, []);

  /* =========================================================
     SCROLL STATE
  ========================================================= */

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  /* =========================================================
     ACTIVE SECTION
  ========================================================= */

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-40% 0px -50% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  /* =========================================================
     SCROLL TO SECTION
  ========================================================= */

  const scrollToSection = useCallback((id) => {
    const element = document.getElementById(id);

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    setOpen(false);
    setSearchOpen(false);
    setSearchTerm("");
    setUserOpen(false);
  }, []);

  /* =========================================================
     SEARCH
  ========================================================= */

  const handleSearch = () => {
    const value = searchTerm.toLowerCase().trim();

    if (!value) return;

    const matchedSection = navLinks.find((link) =>
      link.label.toLowerCase().includes(value)
    );

    if (matchedSection) {
      scrollToSection(matchedSection.id);
    }
  };

  /* =========================================================
     CLOSE SEARCH
  ========================================================= */

  const closeSearch = () => {
    setSearchOpen(false);
    setSearchTerm("");
  };

  /* =========================================================
     LOGOUT
  ========================================================= */

  const handleLogout = () => {
    logOut();

    setSession(null);
    setUserOpen(false);
    setOpen(false);

    navigate("/");
  };

  return (
    <>
      {/* =====================================================
          NAVBAR
      ===================================================== */}

      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className={`
          fixed
          top-0
          left-0
          right-0
          z-50
          transition-colors
          duration-300
          ${scrolled ? "bg-navy" : "bg-transparent"}
        `}
      >
        <nav
          className="
            relative
            flex
            items-center
            justify-between
            h-[64px]
            md:h-[70px]
            px-5
            md:px-8
            border-t
            border-b
            border-white/25
          "
        >
          {/* =================================================
              MENU BUTTON
          ================================================= */}

          <button
            onClick={() => {
              setOpen(true);
              setUserOpen(false);
            }}
            className="
              flex
              items-center
              gap-2
              text-white
              shrink-0
              cursor-pointer
            "
            aria-label="Open menu"
          >
            <img
              src={menuIcon}
              alt="Menu"
              className="
                w-[50px]
                h-[50px]
                object-contain
                shrink-0
              "
            />

            <span
              className="
                hidden
                sm:inline
                text-sm
                tracking-wide
              "
            >
              Menu
            </span>
          </button>

          {/* =================================================
              DESKTOP LOGO
          ================================================= */}

          <button
            onClick={() => scrollToSection("home")}
            className="
              hidden
              lg:flex
              absolute
              left-1/2
              -translate-x-1/2
              items-center
              justify-center
              gap-1.5
              h-full
              border-l
              border-r
              border-white/25
              px-8
              cursor-pointer
            "
          >
            <img
              src={logo}
              alt="Meneto Logo"
              className="
                h-8
                md:h-9
                w-auto
                object-contain
              "
            />
          </button>

          {/* =================================================
              MOBILE + TABLET LOGO
          ================================================= */}

          <button
            onClick={() => scrollToSection("home")}
            className="
              lg:hidden
              absolute
              left-1/2
              -translate-x-1/2
              flex
              items-center
              justify-center
              cursor-pointer
            "
          >
            <img
              src={logo}
              alt="Meneto Logo"
              className="
                h-7
                sm:h-8
                md:h-9
                w-auto
                object-contain
              "
            />
          </button>

          {/* =================================================
              RIGHT SIDE DESKTOP
          ================================================= */}

          <div
            className="
              hidden
              lg:flex
              items-center
              h-full
              text-white
              text-xs
            "
          >
            {/* PHONE */}

            <span
              className="
                flex
                items-center
                gap-2
                pr-8
              "
            >
              <Phone size={12} />
              +312 764 8976
            </span>

            {/* EMAIL */}

            <span
              className="
                flex
                items-center
                gap-2
                h-full
                border-l
                border-white/25
                pl-8
                pr-8
              "
            >
              <Mail size={12} />
              contact@realestate.com
            </span>

            {/* SEARCH */}

            <button
              type="button"
              aria-label="Search"
              onClick={() => {
                setSearchOpen((prev) => !prev);
                setUserOpen(false);
              }}
              className="
                flex
                items-center
                h-full
                border-l
                border-white/25
                pl-8
                cursor-pointer
              "
            >
              <span
                className="
                  w-8
                  h-8
                  rounded-full
                  bg-white/20
                  flex
                  items-center
                  justify-center
                  hover:bg-white/30
                  transition-colors
                  -translate-x-4
                "
              >
                <Search size={14} />
              </span>
            </button>

            {/* =================================================
                USER ICON
            ================================================= */}

            <button
              type="button"
              onClick={() => {
                setUserOpen((prev) => !prev);
                setSearchOpen(false);
              }}
              aria-label="User account"
              className="
                flex
                items-center
                h-full
                border-l
                border-white/25
                pl-4
                cursor-pointer
              "
            >
              <span
                className="
                  w-8
                  h-8
                  rounded-full
                  bg-white/20
                  flex
                  items-center
                  justify-center
                  hover:bg-white/30
                  transition-colors
                "
              >
                <User size={14} />
              </span>
            </button>
          </div>

          {/* =================================================
              MOBILE + TABLET RIGHT SIDE
          ================================================= */}

          <div
            className="
              lg:hidden
              flex
              items-center
              gap-4
            "
          >
            {/* SEARCH */}

            <button
              type="button"
              onClick={() => {
                setSearchOpen((prev) => !prev);
                setUserOpen(false);
              }}
              className="
                text-white
                cursor-pointer
                flex
                items-center
                justify-center
              "
              aria-label="Search"
            >
              <Search size={18} />
            </button>

            {/* USER */}

            <button
              type="button"
              onClick={() => {
                setUserOpen((prev) => !prev);
                setSearchOpen(false);
              }}
              className="
                text-white
                cursor-pointer
                flex
                items-center
                justify-center
              "
              aria-label="User account"
            >
              <User size={18} />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* =====================================================
          USER DROPDOWN
      ===================================================== */}

      <AnimatePresence>
        {userOpen && (
          <>
            {/* BACKDROP */}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setUserOpen(false)}
              className="
                fixed
                inset-0
                z-[45]
                bg-black/10
              "
            />

            {/* USER PANEL */}

            <motion.div
              initial={{
                opacity: 0,
                y: -10,
                scale: 0.96,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: -10,
                scale: 0.96,
              }}
              transition={{
                duration: 0.2,
              }}
              className="
                fixed
                top-[72px]
                right-4
                sm:right-6
                md:right-8
                lg:right-8
                z-[55]
                w-[260px]
                sm:w-[280px]
                bg-white
                rounded-xl
                shadow-2xl
                overflow-hidden
              "
            >
              {session ? (
                <>
                  {/* USER INFO */}

                  <div className="px-5 py-4 border-b border-gray-100">
                    <div className="flex items-center gap-3">
                      <div
                        className="
                          w-10
                          h-10
                          rounded-full
                          bg-navy
                          flex
                          items-center
                          justify-center
                          shrink-0
                        "
                      >
                        <User
                          size={17}
                          className="text-white"
                        />
                      </div>

                      <div className="min-w-0">
                        <p
                          className="
                            text-sm
                            font-semibold
                            text-navy
                            truncate
                          "
                        >
                          {session.name}
                        </p>

                        <p
                          className="
                            text-xs
                            text-gray-500
                            truncate
                            mt-0.5
                          "
                        >
                          {session.email}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* LOGOUT */}

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="
                      w-full
                      flex
                      items-center
                      gap-3
                      px-5
                      py-3.5
                      text-sm
                      text-red-500
                      hover:bg-red-50
                      transition-colors
                      cursor-pointer
                    "
                  >
                    <LogOut size={16} />
                    <span>Logout</span>
                  </button>
                </>
              ) : (
                /* LOGGED OUT */

                <div className="p-5">
                  <p className="text-sm text-navy font-medium mb-1">
                    Welcome to Meneto
                  </p>

                  <p className="text-xs text-gray-500 mb-4">
                    Sign in to save properties and continue your search.
                  </p>

                  <div className="flex items-center gap-3">
                    <Link
                      to="/login"
                      onClick={() => setUserOpen(false)}
                      className="
                        flex-1
                        text-center
                        bg-navy
                        text-white
                        text-xs
                        font-medium
                        rounded-lg
                        py-2.5
                        hover:bg-navy-light
                        transition-colors
                      "
                    >
                      Sign In
                    </Link>

                    <Link
                      to="/signup"
                      onClick={() => setUserOpen(false)}
                      className="
                        flex-1
                        text-center
                        border
                        border-gold
                        text-gold
                        text-xs
                        font-medium
                        rounded-lg
                        py-2.5
                        hover:bg-gold
                        hover:text-white
                        transition-colors
                      "
                    >
                      Sign Up
                    </Link>
                  </div>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* =====================================================
          SEARCH BOX
      ===================================================== */}

      <AnimatePresence>
        {searchOpen && (
          <>
            {/* SEARCH BACKDROP */}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeSearch}
              className="
                fixed
                inset-0
                bg-black/20
                z-[45]
              "
            />

            {/* SEARCH PANEL */}

            <motion.div
              initial={{
                opacity: 0,
                y: -15,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: -15,
              }}
              transition={{
                duration: 0.25,
              }}
              className="
                fixed
                top-[76px]
                right-4
                sm:right-6
                md:right-8
                z-[55]
                w-[280px]
                sm:w-[320px]
                bg-white
                shadow-2xl
                rounded-sm
                p-3
              "
            >
              <div
                className="
                  flex
                  items-center
                  gap-3
                  border
                  border-navy/15
                  px-3
                  py-2.5
                "
              >
                <Search
                  size={18}
                  className="text-navy shrink-0"
                />

                <input
                  type="text"
                  autoFocus
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleSearch();
                    }

                    if (e.key === "Escape") {
                      closeSearch();
                    }
                  }}
                  placeholder="Search..."
                  className="
                    w-full
                    bg-transparent
                    outline-none
                    text-navy
                    text-sm
                    placeholder:text-gray-400
                  "
                />

                <button
                  type="button"
                  onClick={closeSearch}
                  className="
                    text-navy
                    cursor-pointer
                    shrink-0
                  "
                  aria-label="Close search"
                >
                  <X size={18} />
                </button>
              </div>

              {/* SEARCH RESULTS */}

              {searchTerm.trim() && (
                <div className="mt-2">
                  {navLinks
                    .filter((link) =>
                      link.label
                        .toLowerCase()
                        .includes(searchTerm.toLowerCase().trim())
                    )
                    .map((link) => (
                      <button
                        key={link.id}
                        type="button"
                        onClick={() =>
                          scrollToSection(link.id)
                        }
                        className="
                          block
                          w-full
                          text-left
                          px-3
                          py-2
                          text-sm
                          text-navy
                          hover:bg-navy/5
                          hover:text-gold
                          transition-colors
                          cursor-pointer
                        "
                      >
                        {link.label}
                      </button>
                    ))}

                  {navLinks.filter((link) =>
                    link.label
                      .toLowerCase()
                      .includes(
                        searchTerm.toLowerCase().trim()
                      )
                  ).length === 0 && (
                    <p
                      className="
                        px-3
                        py-2
                        text-xs
                        text-gray-500
                      "
                    >
                      No results found
                    </p>
                  )}
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* =====================================================
          MOBILE MENU DRAWER
      ===================================================== */}

      <AnimatePresence>
        {open && (
          <>
            {/* OVERLAY */}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="
                fixed
                inset-0
                bg-black/60
                z-[60]
              "
            />

            {/* DRAWER */}

            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{
                type: "tween",
                duration: 0.35,
              }}
              className="
                fixed
                top-0
                left-0
                h-full
                w-[280px]
                sm:w-[320px]
                bg-navy
                z-[70]
                p-8
                flex
                flex-col
                gap-8
                overflow-y-auto
              "
            >
              {/* CLOSE */}

              <button
                onClick={() => setOpen(false)}
                className="
                  self-end
                  text-white
                  cursor-pointer
                "
                aria-label="Close menu"
              >
                <X size={24} />
              </button>

              {/* LOGO */}

              <img
                src={logo}
                alt="Meneto Logo"
                className="
                  h-9
                  w-auto
                  object-contain
                  self-start
                "
              />

              {/* NAVIGATION */}

              <ul className="flex flex-col gap-5">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() =>
                        scrollToSection(link.id)
                      }
                      className={`
                        text-sm
                        tracking-wide
                        transition-colors
                        cursor-pointer
                        ${
                          active === link.id
                            ? "text-gold"
                            : "text-white/80 hover:text-gold"
                        }
                      `}
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>

              {/* =================================================
                  MOBILE DRAWER USER
              ================================================= */}

              {session ? (
                <div
                  className="
                    mt-auto
                    pt-6
                    border-t
                    border-white/15
                  "
                >
                  {/* NAME + EMAIL */}

                  <div className="flex items-center gap-3 mb-5">
                    <div
                      className="
                        w-10
                        h-10
                        rounded-full
                        bg-white/15
                        flex
                        items-center
                        justify-center
                        shrink-0
                      "
                    >
                      <User
                        size={17}
                        className="text-white"
                      />
                    </div>

                    <div className="min-w-0">
                      <p
                        className="
                          text-sm
                          text-white
                          font-medium
                          truncate
                        "
                      >
                        {session.name}
                      </p>

                      <p
                        className="
                          text-[11px]
                          text-white/50
                          truncate
                          mt-0.5
                        "
                      >
                        {session.email}
                      </p>
                    </div>
                  </div>

                  {/* LOGOUT */}

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="
                      flex
                      items-center
                      gap-3
                      text-sm
                      text-red-300
                      hover:text-red-200
                      transition-colors
                      cursor-pointer
                    "
                  >
                    <LogOut size={16} />
                    Logout
                  </button>
                </div>
              ) : (
                /* LOGGED OUT */

                <div
                  className="
                    mt-auto
                    pt-6
                    border-t
                    border-white/15
                    flex
                    items-center
                    gap-5
                  "
                >
                  <Link
                    to="/login"
                    onClick={() => setOpen(false)}
                    className="
                      text-sm
                      text-white/80
                      hover:text-gold
                      transition-colors
                    "
                  >
                    Sign In
                  </Link>

                  <Link
                    to="/signup"
                    onClick={() => setOpen(false)}
                    className="
                      text-sm
                      text-gold
                      hover:text-gold-light
                      transition-colors
                    "
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

/* =========================================================
   HERO SECTION
========================================================= */

export default function Hero() {
  return (
    <section
      id="home"
      className="
        relative
        h-[640px]
        md:h-[760px]
        lg:h-[820px]
        overflow-hidden
        bg-navy
      "
    >
      {/* NAVBAR */}

      <HeroNavbar />

      {/* =====================================================
          HERO CONTENT
      ===================================================== */}

      <div className="relative h-full flex">

        {/* =================================================
            LEFT CONTENT
        ================================================= */}

        <div
          className="
            relative
            w-full
            md:w-[30%]
            shrink-0
            bg-transparent
            md:bg-navy
            flex
            flex-col
            justify-center
            px-5
            sm:px-6
            md:px-10
            pt-16
            z-10
          "
        >
          {/* SLIDER INDICATOR */}

          <div
            className="
              hidden
              md:flex
              absolute
              left-9
              top-[73%]
              -translate-y-1/2
              flex-col
              items-center
              gap-3
              text-white/70
              z-10
            "
          >
            <svg
              width="10"
              height="7"
              viewBox="0 0 10 7"
              fill="none"
            >
              <path
                d="M1 6L5 1L9 6"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <span className="w-px h-16 bg-white/25" />

            <span className="text-[11px] tracking-wide">
              1/5
            </span>

            <span className="w-px h-16 bg-white/25" />

            <svg
              width="10"
              height="7"
              viewBox="0 0 10 7"
              fill="none"
            >
              <path
                d="M1 1L5 6L9 1"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* HERO TEXT */}

          <div
            className="
              relative
              z-10
              w-full
              max-w-full
              ml-0
              translate-y-20
              pr-2
              sm:translate-y-20
              sm:pr-4
              md:ml-50
              md:translate-y-50
              md:pr-0
              lg:ml-70
              lg:translate-y-40
            "
          >
            {/* SIGNATURE */}

            <motion.span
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
                delay: 0.4,
              }}
              className="
                block
                font-signature
                text-gold
                text-[48px]
                sm:text-[54px]
                md:text-7xl
                lg:text-[45px]
                leading-[0.95]
                whitespace-normal
                md:whitespace-nowrap
                max-w-full
              "
            >
              Signature Homes
            </motion.span>

            {/* MAIN HEADING */}

            <motion.h1
              initial={{
                opacity: 0,
                y: 30,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.8,
                delay: 0.6,
              }}
              className="
                font-serif
                text-white
                text-[27px]
                sm:text-[30px]
                md:text-[2.6rem]
                lg:text-[62px]
                leading-[1.08]
                font-medium
                whitespace-normal
                md:whitespace-nowrap
                max-w-full
              "
            >
              All homes are for a lifetime.
              <br />
              This one is once in a lifetime.
            </motion.h1>
          </div>
        </div>

        {/* =================================================
            DESKTOP HERO IMAGE
        ================================================= */}

        <div
          className="
            hidden
            md:block
            relative
            flex-1
            overflow-hidden
          "
        >
          <motion.img
            initial={{
              scale: 1.15,
              opacity: 0,
            }}
            animate={{
              scale: 1,
              opacity: 1,
            }}
            transition={{
              duration: 1.4,
              ease: [0.25, 0.1, 0.25, 1],
            }}
            src={heroImage}
            alt="Signature Homes"
            className="
              absolute
              inset-0
              w-full
              h-full
              object-cover
              brightness-[1.08]
              contrast-[1.05]
              saturate-[1.08]
            "
            style={{
              objectPosition: "75% center",
            }}
          />

          {/* BRIGHT OVERLAY */}

          <div
            className="
              absolute
              inset-0
              bg-navy/[0.08]
            "
          />
        </div>

        {/* =================================================
            MOBILE HERO IMAGE
        ================================================= */}

        <div
          className="
            md:hidden
            absolute
            inset-0
            z-0
          "
        >
          <img
            src={heroImage}
            alt="Signature Homes"
            className="
              w-full
              h-full
              object-cover
              brightness-[1.08]
              contrast-[1.05]
              saturate-[1.08]
            "
            style={{
              objectPosition: "75% center",
            }}
          />

          <div
            className="
              absolute
              inset-0
              bg-navy/45
            "
          />
        </div>
      </div>
    </section>
  );
}