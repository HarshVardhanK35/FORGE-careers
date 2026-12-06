import { Navigate, Outlet } from "react-router-dom";

import Spinner from "../ui/Spinner";

import { useAuth } from "../../context/AuthContext";
import { WorkTimeProvider } from "../../context/WorkTimeContext";

function FullScreenLoader() {
  return (
    <div role="status" aria-label="Loading" className="flex h-full items-center justify-center text-muted">
      <Spinner size={24} />
    </div>
  );
}

// pages inside this guard need a signed-in user; everybody else goes to the sign-in page
export function RequireAuth() {
  const { status } = useAuth();

  if (status === "loading") return <FullScreenLoader />;
  if (status === "signedOut") return <Navigate to="/login" replace />;
  return <WorkTimeProvider><Outlet /></WorkTimeProvider>;
}

// the sign-in and sign-up pages: a user who is already signed in goes to Home instead
export function RedirectIfSignedIn() {
  const { status } = useAuth();

  if (status === "loading") return <FullScreenLoader />;
  if (status === "signedIn") return <Navigate to="/" replace />;
  return <Outlet />;
}
