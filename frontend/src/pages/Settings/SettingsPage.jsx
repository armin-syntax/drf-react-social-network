import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { Edit, Trash2, Activity, UserMinus, ArrowLeft, LogOut } from "lucide-react";
import SettingOptionCard from "./components/SettingOptionCard/SettingOptionCard";

export default function SettingsPage() {
  const settingsOptions = [
    { title: "Edit Account", desc: "Update your profile info", icon: <Edit size={20} />, path: "/settings/edit-account/" },
    { title: "Your Activities", desc: "View your post history", icon: <Activity size={20} />, path: "/settings/my-activities/" },
    { title: "Deactivate", desc: "Temporarily disable access", icon: <UserMinus size={20} />, path: "/settings/deactivate-account/" },
    { title: "Delete Account", desc: "Permanently remove data", icon: <Trash2 size={20} />, path: "/settings/delete-account/" },
  ];

  const { username, logout } = useAuth();
  const navigate = useNavigate();
  const handleLogout = () => {
    logout();
    navigate("/accounts/login/", { replace: true });
  };

  return (
    <div className="container py-5" style={{ maxWidth: '700px' }}>
      <Link to={`/accounts/${username}/`} className="btn btn-link text-dark text-decoration-none p-0 mb-3 d-inline-flex align-items-center">
        <ArrowLeft size={18} strokeWidth={1.5} />
        <span style={{ fontSize: '0.9rem' }}>Back</span>
      </Link>

      <h4 className="fw-bold mb-4">Settings</h4>
      
      <div className="row row-cols-1 row-cols-md-2 g-3">
        {settingsOptions.map((item, index) => (
          <SettingOptionCard item={item} key={index} />
        ))}

        <div className="col">
          <button
            onClick={handleLogout}
            className="w-100 text-start text-decoration-none text-dark d-block p-4 border rounded-0 bg-transparent"
            style={{
              transition: "0.2s",
              border: "1px solid #dee2e6",
            }}
          >
            <div className="d-flex align-items-center mb-2 gap-2">
              <LogOut size={20} />
              <span
                className="fw-bold"
                style={{ fontSize: "1.1rem" }}
              >
                Logout
              </span>
            </div>

            <small className="text-muted">
              Sign out of your account
            </small>
          </button>
        </div>
      </div>
    </div>
  );
};
