import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import BrewpizeLogo from "../assets/BrewpizeLogo.png";
import { IoMdMenu } from "react-icons/io";
import { IoClose } from "react-icons/io5";

const links = [
  { label: "Features", hash: "#features" },
  { label: "Benefits", hash: "#benefits" },
  { label: "Testimonials", hash: "#testimonials" },
  { label: "Contact", hash: "#contact" },
];

function HeroNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  // Darken the bar once the page scrolls
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on desktop size
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Close the menu after any navigation (page change or section link)
  useEffect(() => {
    setOpen(false);
  }, [location.key]);

  // Close with the Escape key
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Stop the page behind the menu from scrolling while it is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 text-white transition-all duration-300 ${
        scrolled || open
          ? "bg-green-900/95 backdrop-blur-md shadow-lg border-b border-white/10"
          : "bg-green-800 border-b border-transparent"
      }`}
    >
      <nav className="max-w-[1200px] mx-auto h-[70px] px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-full overflow-hidden bg-white flex items-center justify-center">
            <img
              src={BrewpizeLogo}
              alt="Brewpize logo"
              className="w-full h-full object-contain"
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-xl font-extrabold tracking-tight">Brewpize</span>
            <span className="text-[9px] tracking-[0.3em] uppercase text-white/70">
              Accounting
            </span>
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.label}>
              <Link
                to={`/${l.hash}`}
                className="relative text-xs font-bold uppercase tracking-widest text-white/80 hover:text-white transition-colors after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-white after:transition-all hover:after:w-full"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop actions */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            to="/login"
            className="text-xs font-bold uppercase tracking-widest text-white/90 hover:text-white transition-colors"
          >
            Log in
          </Link>
          <Link
            to="/signup"
            className="bg-white text-green-800 text-sm font-bold px-5 py-2.5 rounded-xl shadow-md hover:bg-green-50 hover:-translate-y-0.5 transition-all"
          >
            Start Free Trial
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="md:hidden w-10 h-10 rounded-lg flex items-center justify-center hover:bg-white/10 transition-colors"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          <span className="material-symbols-outlined text-3xl">
            {open ? <IoClose /> : <IoMdMenu />}
          </span>
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div
          id="mobile-menu"
          className="md:hidden bg-green-900 border-t border-white/10 px-6 pb-6 pt-2 max-h-[calc(100vh-70px)] overflow-y-auto"
        >
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.label} className="border-b border-white/10">
                <Link
                  to={`/${l.hash}`}
                  className="block py-4 text-sm font-bold uppercase tracking-widest text-white/90"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-3 mt-6">
            <Link
              to="/login"
              className="text-center border-2 border-white/60 text-white text-sm font-bold py-3 rounded-xl hover:bg-white/10 transition-colors"
            >
              Log in
            </Link>
            <Link
              to="/signup"
              className="text-center bg-white text-green-800 text-sm font-bold py-3 rounded-xl shadow-md hover:bg-green-50 transition-colors"
            >
              Start Free Trial
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export default HeroNav;