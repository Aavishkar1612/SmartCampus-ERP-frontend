import { useState, useCallback, memo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Sparkles } from "lucide-react";

/* -------------------------------------------------------------------------- */
/*                                ROLE CONFIG                                 */
/* -------------------------------------------------------------------------- */

const ROLE_CONFIG = Object.freeze({
  admin: {
    label: "Administration",
    description:
      "Governance, system configuration, and institutional oversight",
    buttonText: "Enter Administrator Portal",
    activeBg: "from-indigo-700 to-indigo-900",
  },
  teacher: {
    label: "Faculty",
    description:
      "Academic delivery, assessment, and student mentorship",
    buttonText: "Enter Faculty Portal",
    activeBg: "from-blue-700 to-blue-900",
  },
  parent: {
    label: "Parent / Guardian",
    description:
      "Student progress monitoring and official communication",
    buttonText: "Enter Parent Portal",
    activeBg: "from-sky-700 to-sky-900",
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
    <button
      type="button"
      onClick={() => onSelect(id)}
      aria-pressed={isActive}
      className={`
        w-full px-10 py-9 rounded-2xl border text-center
        transition-all duration-300 focus:outline-none
        ${
          isActive
            ? `bg-gradient-to-br ${config.activeBg} text-white border-transparent shadow-2xl scale-105`
            : "bg-white dark:bg-slate-800 border-gray-300 dark:border-slate-700 shadow-md hover:shadow-2xl hover:border-indigo-500 hover:-translate-y-1"
        }
      `}
    >
      <h3
        className={`text-xl font-semibold tracking-wide ${
          isActive ? "text-white" : "text-gray-900 dark:text-gray-100"
        }`}
      >
        {config.label}
      </h3>

      <p
        className={`text-sm mt-4 leading-relaxed ${
          isActive ? "text-indigo-100" : "text-gray-600 dark:text-gray-400"
        }`}
      >
        {config.description}
      </p>
    </button>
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
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-indigo-800 to-slate-900 p-6">
      <div className="min-h-full border-4 border-indigo-300/70 rounded-3xl flex items-center justify-center">

        <div className="bg-white/95 rounded-3xl shadow-2xl px-10 md:px-20 py-16 max-w-7xl w-full text-center">

          {/* BRAND */}
          <header className="mb-16">
            <div className="flex justify-center mb-5 text-indigo-700">
              <Sparkles size={26} />
            </div>
            <h1 className="text-5xl font-extrabold text-gray-900">
              SmartCampus ERP
            </h1>
            <p className="text-gray-600 mt-5 text-lg">
              Intelligent Academic Infrastructure for Modern Institutions
            </p>
          </header>

          {/* ROLE SELECTION */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-y-20 lg:gap-x-12 mb-20">
            {ROLE_KEYS.map((id) => (
              <RoleCard
                key={id}
                id={id}
                activeRole={role}
                onSelect={setRole}
              />
            ))}
          </section>

          {/* CREDENTIALS */}
          <div className="max-w-md mx-auto mb-10 space-y-5">
            <input
              type="email"
              placeholder="Institutional Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-5 py-3 rounded-xl border focus:ring-2 focus:ring-indigo-500"
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-5 py-3 rounded-xl border focus:ring-2 focus:ring-indigo-500"
            />

            {error && (
              <p className="text-red-500 text-sm text-center">{error}</p>
            )}
          </div>

          {/* ACTION */}
          <button
            onClick={handleLogin}
            className="px-24 py-4 rounded-full bg-gradient-to-r from-emerald-600 to-emerald-700 text-white font-semibold text-lg shadow-xl hover:scale-105 transition-all"
          >
            {ROLE_CONFIG[role].buttonText}
          </button>

          <footer className="mt-14">
            <p className="text-sm text-gray-400">
              AI-powered • Secure • Enterprise-grade Academic Platform
            </p>
          </footer>

        </div>
      </div>
    </div>
  );
}
