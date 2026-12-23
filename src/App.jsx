import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import HeroNav from "./components/HeroNav";
import Navbar from "./components/NavBar";
import Footer from "./components/Footer";
import Spinner from "./components/Spinner";

import Hero from "./routes/Hero";
import Login from "./routes/Login";
import SignUp from "./routes/SignUp";
import Report from "./routes/Report";
import DailySales from "./routes/DailySales";
import Inventory from "./routes/Inventory";
import TransactionPage from "./routes/TransactionPage";
import CustomerManagement from "./routes/CustomerManagement";

const hasToken = () => !!localStorage.getItem("token");

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(hasToken);

  // Re-check when the token changes (login, logout, or another browser tab)
  useEffect(() => {
    const sync = () => setIsLoggedIn(hasToken());
    window.addEventListener("storage", sync);
    window.addEventListener("auth-change", sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("auth-change", sync);
    };
  }, []);

  return (
    <Router>
      <ToastContainer />

      {isLoggedIn ? (
        <>
          <Navbar />
          <Routes>
            <Route path="/dailySales" element={<DailySales />} />
            <Route path="/inventory" element={<Inventory />} />
            <Route path="/transaction" element={<TransactionPage />} />
            <Route path="/customerManagement" element={<CustomerManagement />} />
            <Route path="/report" element={<Report />} />
            <Route path="/spinner" element={<Spinner />} />
            {/* Logged-in users never see the landing, login or signup pages */}
            <Route path="/" element={<Navigate to="/dailySales" replace />} />
            <Route path="/login" element={<Navigate to="/dailySales" replace />} />
            <Route path="/signup" element={<Navigate to="/dailySales" replace />} />
            <Route path="*" element={<Navigate to="/dailySales" replace />} />
          </Routes>
        </>
      ) : (
        <>
          <HeroNav />
          <Routes>
            <Route path="/" element={<Hero />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
            {/* Logged-out users trying a private page go to login */}
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
          {/* <Footer /> */}
        </>
      )}
    </Router>
  );
}

export default App;