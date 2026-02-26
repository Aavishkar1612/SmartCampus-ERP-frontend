import { useState, useCallback, memo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Sparkles } from "lucide-react";
import "./Login.css";

/* -------------------------------------------------------------------------- */
/*                                ROLE CONFIG                                 */
/* -------------------------------------------------------------------------- */

const ROLE_CONFIG = Object.freeze({
  admin: {
    label: "Administration",
    description:
      "Governance, system configuration, and institutional oversight",
    buttonText: "Enter Administrator Portal",
  },
  teacher: {
    label: "Faculty",
    description:
      "Academic delivery, assessment, and student mentorship",
    buttonText: "Enter Faculty Portal",
  },
  parent: {
    label: "Parent / Guardian",
    description:
      "Student progress monitoring and official communication",
    buttonText: "Enter Parent Portal",
  },
});

const ROLE_KEYS = Object.keys(ROLE_CONFIG);

/* -------------------------------------------------------------------------- */
/*                               ROLE CARD UI                                 */
/* -------------------------------------------------------------------------- */

const RoleCard = memo(function RoleCard({ id, activeRole, onSelect }) {
  const isActive = activeRole === id;
  const config = ROLE_CONFIG[id];

  return (
    <div className="col-md-4 mb-4">
      <button
        type="button"
        onClick={() => onSelect(id)}
        className={`role-card ${isActive ? "active-role" : ""}`}
      >
        <h5 className="role-title">{config.label}</h5>
        <p className="role-description">{config.description}</p>
      </button>
    </div>
  );
});

/* -------------------------------------------------------------------------- */
/*                                   LOGIN                                    */
/* -------------------------------------------------------------------------- */

export default function Login() {
  const [role, setRole] = useState("admin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const { login } = useAuth();

  /* -------------------------- KEYBOARD NAVIGATION -------------------------- */
  useEffect(() => {
    const handleKey = (e) => {
      const currentIndex = ROLE_KEYS.indexOf(role);

      if (e.key === "ArrowDown") {
        setRole(ROLE_KEYS[(currentIndex + 1) % ROLE_KEYS.length]);
      }

      if (e.key === "ArrowUp") {
        setRole(
          ROLE_KEYS[
            (currentIndex - 1 + ROLE_KEYS.length) % ROLE_KEYS.length
          ]
        );
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [role]);

  /* ------------------------------- LOGIN ---------------------------------- */
  const handleLogin = useCallback(() => {
    setError("");

    if (!email || !password) {
      setError("Please enter email and password");
      return;
    }

    const result = login(role, email, password);

    if (!result.success) {
      setError(result.message);
      return;
    }

    navigate(`/${role}`);
  }, [login, navigate, role, email, password]);

  return (
    <div className="login-page">
      <div className="container">
        <div className="login-card">

          {/* HEADER */}
          <div className="text-center mb-5">
            <div className="icon-wrapper mb-3">
              <Sparkles size={28} />
            </div>
            <h1 className="brand-title">SmartCampus ERP</h1>
            <p className="brand-subtitle">
              Intelligent Academic Infrastructure for Modern Institutions
            </p>
          </div>

          {/* ROLE SELECTION */}
          <div className="row justify-content-center mb-5">
            {ROLE_KEYS.map((id) => (
              <RoleCard
                key={id}
                id={id}
                activeRole={role}
                onSelect={setRole}
              />
            ))}
          </div>

          {/* LOGIN FORM */}
          <div className="row justify-content-center">
            <div className="col-md-6">
              <input
                type="email"
                className="form-control form-control-lg mb-3"
                placeholder="Institutional Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <input
                type="password"
                className="form-control form-control-lg mb-3"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              {error && (
                <div className="alert alert-danger text-center py-2">
                  {error}
                </div>
              )}

              <button
                onClick={handleLogin}
                className="btn btn-success btn-lg w-100 login-btn"
              >
                {ROLE_CONFIG[role].buttonText}
              </button>
            </div>
          </div>

          <div className="text-center mt-5 footer-text">
            AI-powered • Secure • Enterprise-grade Academic Platform
          </div>

        </div>
      </div>
    </div>
  );
}