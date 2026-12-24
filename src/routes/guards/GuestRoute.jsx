import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function GuestRoute() {
  const { status } = useAuth();

  if (status === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p>Verifying your session...</p>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p>Unable to verify your session. Please refresh and try again.</p>
      </div>
    );
  }

  if (status === "authenticated") {
    return <Navigate to="/dailySales" replace />;
  }

  return <Outlet />;
}

export default GuestRoute;
