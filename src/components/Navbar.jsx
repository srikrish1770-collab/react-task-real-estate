import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Mail, Search, Grid2x2, User } from "lucide-react";
import { Link } from "react-router-dom";

const navLinks = [
  { label: "About", id: "about" },
  { label: "Cities", id: "cities" },
  { label: "Properties", id: "properties" },
  { label: "Agents", id: "agents" },
  { label: "Testimonials", id: "testimonials" },
  { label: "Contact", id: "contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setOpen(false);
  }, []);

  return (
    <>
      {/* Single-row header, exactly matching Figma: Menu | Logo (center) | Phone | divider | Email | Search icon */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          scrolled ? "bg-navy shadow-lg" : "bg-transparent"
        }`}
      >
        <nav className="relative flex items-center justify-between h-[64px] md:h-[70px] px-5 md:px-8">
          {/* LEFT: Menu */}
          <button
            onClick={() => setOpen(true)}
            className="flex items-center gap-2 text-white shrink-0"
            aria-label="Open menu"
          >
            <Grid2x2 size={18} strokeWidth={2} />
            <span className="hidden sm:inline text-sm tracking-wide">Menu</span>
          </button>

          {/* CENTER: Logo - true absolute center */}
          <button
            onClick={() => scrollToSection("home")}
            className="absolute left-1/2 -translate-x-1/2 flex items-center gap-1.5"
          >
            <span className="font-serif text-xl md:text-2xl tracking-[0.12em] text-white font-semibold">
              MENETO
            </span>
            <span className="hidden md:inline-block w-3 h-1.5 bg-gold self-start mt-1.5" />
          </button>

          {/* RIGHT: phone | divider | email | search icon */}
          <div className="hidden lg:flex items-center h-full text-white text-xs">
            <span className="flex items-center gap-2 pl-8 pr-8 border-l border-white/25 h-full">
              <Phone size={12} /> +312 764 8976
            </span>
            <span className="flex items-center gap-2 pr-8 border-l border-white/25 h-full pl-8">
              <Mail size={12} /> contact@realestate.com
            </span>
            <button
              aria-label="Search"
              className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors"
            >
              <Search size={14} />
            </button>
            <Link
              to="/login"
              aria-label="Sign in"
              className="w-8 h-8 ml-3 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors"
            >
              <User size={14} />
            </Link>
          </div>

          {/* Mobile: search + sign in icons */}
          <div className="lg:hidden flex items-center gap-4">
            <button className="text-white" aria-label="Search">
              <Search size={18} />
            </button>
            <Link to="/login" className="text-white" aria-label="Sign in">
              <User size={18} />
            </Link>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black/60 z-[60]"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.35 }}
              className="fixed top-0 left-0 h-full w-[280px] bg-navy z-[70] p-8 flex flex-col gap-8"
            >
              <button
                onClick={() => setOpen(false)}
                className="self-end text-white"
                aria-label="Close menu"
              >
                <X size={24} />
              </button>
              <span className="font-serif text-2xl text-white tracking-[0.15em]">
                MENETO
              </span>
              <ul className="flex flex-col gap-5">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => scrollToSection(link.id)}
                      className={`text-sm tracking-wide transition-colors ${
                        active === link.id
                          ? "text-gold"
                          : "text-white/80 hover:text-gold"
                      }`}
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-6 border-t border-white/15 flex items-center gap-4">
                <Link
                  to="/login"
                  onClick={() => setOpen(false)}
                  className="text-sm text-white/80 hover:text-gold transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setOpen(false)}
                  className="text-sm text-gold hover:text-gold-light transition-colors"
                >
                  Sign Up
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
