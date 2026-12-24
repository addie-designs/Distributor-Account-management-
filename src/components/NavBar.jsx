import React, { useEffect, useRef, useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { MdCancel } from "react-icons/md";
import { LogOut } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const navigationLinks = [
  { to: "/transaction", label: "Transaction" },
  { to: "/inventory", label: "Inventory" },
  { to: "/dailySales", label: "Daily Sales" },
  { to: "/customerManagement", label: "Customer Management" },
  { to: "/report", label: "Reports" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef(null);
  const { logout } = useAuth();

  useEffect(() => {
    const handleOutsideInteraction = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideInteraction);
    document.addEventListener("touchstart", handleOutsideInteraction);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideInteraction);
      document.removeEventListener("touchstart", handleOutsideInteraction);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const closeMenu = () => setIsOpen(false);

  const handleLogout = () => {
    closeMenu();
    logout();
  };

  return (
    <nav className="navBar" ref={navRef}>
      <div className="logoContainer">
        <h3 className="logo text-emerald-400">Stock Management</h3>
      </div>

      <button
        type="button"
        className="nav__menu__btn md:hidden"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        aria-controls="app-navigation"
      >
        {isOpen ? (
          <MdCancel aria-hidden="true" />
        ) : (
          <GiHamburgerMenu aria-hidden="true" />
        )}
      </button>

      <div id="app-navigation" className={`nav__links ${isOpen ? "open" : ""}`}>
        {navigationLinks.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end
            className={({ isActive }) => (isActive ? "active" : "")}
            onClick={closeMenu}
          >
            {label}
          </NavLink>
        ))}

        <button type="button" className="nav__logout" onClick={handleLogout}>
          <LogOut size={17} aria-hidden="true" />
          <span>Log Out</span>
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
