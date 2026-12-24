import { Outlet } from "react-router-dom";
import Navbar from "../components/NavBar";

function AppLayout() {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
    </>
  );
}

export default AppLayout;
