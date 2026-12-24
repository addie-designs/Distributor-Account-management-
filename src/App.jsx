import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import PublicLayout from "./layouts/PublicLayout";
import AppLayout from "./layouts/AppLayouts";

import ProtectedRoute from "./routes/guards/ProtectedRoute";
import GuestRoute from "./routes/guards/GuestRoute";

import Hero from "./routes/Hero";
import Login from "./routes/Login";
import SignUp from "./routes/SignUp";

import Report from "./routes/Report";
import DailySales from "./routes/DailySales";
import Inventory from "./routes/Inventory";
import TransactionPage from "./routes/TransactionPage";
import CustomerManagement from "./routes/CustomerManagement";

const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      {
        path: "/",
        element: <Hero />,
      },
      {
        element: <GuestRoute />,
        children: [
          {
            path: "/login",
            element: <Login />,
          },
          {
            path: "/signup",
            element: <SignUp />,
          },
        ],
      },
      {
        path: "*",
        element: <Navigate to="/" replace />,
      },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppLayout />,
        children: [
          {
            path: "/dailySales",
            element: <DailySales />,
          },
          {
            path: "/inventory",
            element: <Inventory />,
          },
          {
            path: "/transaction",
            element: <TransactionPage />,
          },
          {
            path: "/customerManagement",
            element: <CustomerManagement />,
          },
          {
            path: "/report",
            element: <Report />,
          },
        ],
      },
    ],
  },
]);

function App() {
  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        newestOnTop
        closeOnClick
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />

      <RouterProvider router={router} />
    </>
  );
}

export default App;
