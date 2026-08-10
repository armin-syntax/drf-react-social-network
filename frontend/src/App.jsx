import { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate
} from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import { AuthProvider } from "./context/AuthContext";
import Sidebar from "./components/Sidebar/Sidebar";
import AuthGuard from "./components/routes/AuthGuard";
import routes from "./routes";

export default function App() {
  const AuthHandler = () => {
    const navigate = useNavigate();

    useEffect(() => {
      const handleAuthError = () => {
        localStorage.removeItem("userCredentials");
        navigate("/accounts/login/", { replace: true });
      };

      window.addEventListener("auth-error", handleAuthError);

      return () => {
        window.removeEventListener("auth-error", handleAuthError);
      };
    }, [navigate]);

    return null;
  }

  const AppRoutes = () => {
    const { isLoggedIn } = useAuth();

    return (
      <>
        {isLoggedIn && <Sidebar />}

        <div className="content-primary">
          <Routes>
            {routes.map(({ path, element, isAnonymous }, index) => (
              <Route
                key={index}
                path={path}
                element={<AuthGuard isAnonymous={!!isAnonymous} />}
              >
                <Route index element={element} />
              </Route>
            ))}
          </Routes>
        </div>

        <AuthHandler />
      </>
    );
  }

  return (
    <AuthProvider>
      <Router>
        <div className="page-layout">
          <AppRoutes />
        </div>
      </Router>
    </AuthProvider>
  );
}
