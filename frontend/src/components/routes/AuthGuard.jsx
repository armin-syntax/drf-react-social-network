import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

export default function AuthGuard({ isAnonymous }) {
  const { isLoggedIn } = useAuth();

  if (isAnonymous) {
    return isLoggedIn ? <Navigate to="/" replace /> : <Outlet />;
  }

  return isLoggedIn ? <Outlet /> : <Navigate to="/accounts/login/" replace />;
}
