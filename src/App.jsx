import React from 'react'
import {BrowserRouter as Router,  Route, Routes } from 'react-router-dom';
import Login from './routes/Login';
import Navbar from './components/NavBar';
import Hero from './routes/Hero';
import SignUp from './routes/SignUp';
import Report from './routes/Report';
import TransactionPage from './routes/TransactionPage';
import CustomerManagement from './routes/CustomerManagement';
import DailySales from './routes/DailySales';
import Footer from './components/Footer';
import Spinner from './components/Spinner';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Inventory from './routes/Inventory';


function App() {
  // console.log(React);
  return (
    <div>
      <Router>
        <Navbar />
        <ToastContainer />
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/report" element={<Report />} />
          <Route path="/dailySales" element={<DailySales/>} />
          <Route path="/inventory" element={<Inventory/>} />
          <Route path="/transaction" element={<TransactionPage />} />
          <Route path="/customerManagement" element={<CustomerManagement />} />
          <Route path="/spinner" element={<Spinner />} />
        </Routes>
        {/* <Footer /> */}
      </Router>
    </div>
   
  )
}

export default App