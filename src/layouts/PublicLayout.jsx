import { Outlet } from "react-router-dom";
import HeroNav from "../components/HeroNav";

function PublicLayout() {
  return (
    <>
      <HeroNav />
      <main>
        <Outlet />
      </main>
    </>
  );
}

export default PublicLayout;
