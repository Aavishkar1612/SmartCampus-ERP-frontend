import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { LogOut } from "lucide-react";

export default function LogoutButton() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <button
      onClick={handleLogout}
      className="
        flex items-center gap-2
        px-5 py-2 rounded-full
        bg-red-500 hover:bg-red-600
        text-white text-sm font-semibold
        shadow-md hover:shadow-lg
        transition-all
      "
    >
      <LogOut size={16} />
      Logout
    </button>
  );
}
