import React, { useState, useEffect, useRef } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { MdCancel } from "react-icons/md";
import { NavLink, useLocation } from "react-router-dom";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isAuth, setIsAuth] = useState(true);

  const menuRef = useRef(null); 
  const location = useLocation(); 

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  // Close menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <>
      {isAuth ? (
        // Authenticated User Navigation
        <nav className="navBar">
          <div className="logoContainer">
            <h3 className="logo text-emerald-400">Stock Management</h3>
          </div>

          {/* Hamburger / Cancel button */}
          <div onClick={toggleMenu} className="nav__menu__btn md:hidden">
            {isOpen ? <MdCancel /> : <GiHamburgerMenu />}
          </div>

          {/* Nav Links */}
          <div ref={menuRef} className={`nav__links ${isOpen ? "open" : ""}`}>
            <NavLink to="/transaction" className={({ isActive }) => (isActive ? "active" : "")}>
              Transaction
            </NavLink>
            <NavLink to="/inventory" className={({ isActive }) => (isActive ? "active" : "")}>
              Inventory
            </NavLink>
            <NavLink to="/dailySales" className={({ isActive }) => (isActive ? "active" : "")}>
              Daily Sales
            </NavLink>
            <NavLink to="/customerManagement" className={({ isActive }) => (isActive ? "active" : "")}>
              Customer Management
            </NavLink>
            <NavLink to="/report" className={({ isActive }) => (isActive ? "active" : "")}>
              Reports
            </NavLink>
          </div>
        </nav>
      ) : (
        // Public/Landing Page Navigation
        <header className="sticky top-0 z-50 w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-solid border-slate-200 dark:border-slate-800">
          <div className="max-w-[1200px] mx-auto flex items-center justify-between px-6 py-4">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="bg-violet-600 p-1.5 rounded-lg text-white">
                <span className="material-symbols-outlined">sports_bar</span>
              </div>
              <h2 className="text-xl font-extrabold tracking-tight">BrewAccounting</h2>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-10">
              <a className="text-sm font-semibold hover:text-violet-600 transition-colors cursor-pointer" href="#features">
                Features
              </a>
              <a className="text-sm font-semibold hover:text-violet-600 transition-colors cursor-pointer" href="#pricing">
                Pricing
              </a>
              <a className="text-sm font-semibold hover:text-violet-600 transition-colors cursor-pointer" href="#integrations">
                Integrations
              </a>
            </nav>

            {/* Mobile Menu Button */}
            <div onClick={toggleMenu} className="md:hidden text-2xl cursor-pointer">
              {isOpen ? <MdCancel /> : <GiHamburgerMenu />}
            </div>

            {/* Desktop Auth Buttons */}
            <div className="hidden md:flex items-center gap-4">
              <NavLink to="/login">
                <button className="text-sm font-bold px-4 py-2 hover:text-violet-600 transition-colors">
                  Log In
                </button>
              </NavLink>
              <NavLink to="/signup">
                <button className="bg-violet-600 text-white text-sm font-bold px-5 py-2.5 rounded-lg shadow-sm hover:shadow-md transition-all">
                  Start Free Trial
                </button>
              </NavLink>
            </div>
          </div>

          {/* Mobile Menu */}
          {isOpen && (
            <div 
              ref={menuRef}
              className="md:hidden bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800"
            >
              <div className="flex flex-col px-6 py-4 space-y-4">
                <a 
                  className="text-sm font-semibold hover:text-violet-600 transition-colors py-2" 
                  href="#features"
                  onClick={() => setIsOpen(false)}
                >
                  Features
                </a>
                <a 
                  className="text-sm font-semibold hover:text-violet-600 transition-colors py-2" 
                  href="#pricing"
                  onClick={() => setIsOpen(false)}
                >
                  Pricing
                </a>
                <a 
                  className="text-sm font-semibold hover:text-violet-600 transition-colors py-2" 
                  href="#integrations"
                  onClick={() => setIsOpen(false)}
                >
                  Integrations
                </a>
                <div className="flex flex-col gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                  <NavLink to="/login" onClick={() => setIsOpen(false)}>
                    <button className="w-full text-sm font-bold px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-all">
                      Log In
                    </button>
                  </NavLink>
                  <NavLink to="/signup" onClick={() => setIsOpen(false)}>
                    <button className="w-full bg-violet-600 text-white text-sm font-bold px-5 py-2.5 rounded-lg shadow-sm hover:shadow-md transition-all">
                      Start Free Trial
                    </button>
                  </NavLink>
                </div>
              </div>
            </div>
          )}
        </header>
      )}
    </>
  );
}

export default Navbar;