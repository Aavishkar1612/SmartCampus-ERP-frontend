import { useState, useCallback, useRef, useEffect, memo } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { motion } from "framer-motion";
import "./Login.css";

/* ================= CONSTANTS ================= */

const ROLES = ["admin", "teacher", "parent"];

const DASHBOARD_ROUTES = {
  admin: "/admin",
  teacher: "/teacher",
  parent: "/parent",
};

const ROLE_THEME = {
  admin: "blue",
  teacher: "orange",
  parent: "green",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* ================= ANIMATIONS ================= */

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.25,
    },
  },
};

const card = {
  hidden: {
    opacity: 0,
    scale: 0.9,
    y: 60,
    filter: "blur(10px)",
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 14,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
};

/* ================= SUB COMPONENTS ================= */

const RoleSwitcher = memo(({ role, setRole }) => (
  <div className="role-switch" role="tablist">
    {ROLES.map((r) => (
      <button
        key={r}
        type="button"
        className={role === r ? "active" : ""}
        onClick={() => setRole(r)}
      >
        {r}
      </button>
    ))}
  </div>
));

const InputField = memo(
  ({ id, label, type = "text", value, onChange, autoFocus }) => (
    <div className="input-group">
      <input
        id={id}
        type={type}
        value={value}
        placeholder=" "
        required
        autoFocus={autoFocus}
        autoComplete={id}
        onChange={onChange}
      />
      <label htmlFor={id}>{label}</label>
    </div>
  )
);

const LoginButton = memo(({ loading, disabled }) => (
  <motion.button
    className="login-btn"
    type="submit"
    disabled={loading || disabled}
    whileTap={{ scale: 0.95 }}
    whileHover={{ scale: 1.02 }}
  >
    {loading ? "Logging in..." : "Enter Platform →"}
  </motion.button>
));

/* ================= MAIN ================= */

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const isMounted = useRef(true);
  const cardRef = useRef(null);

  const [role, setRole] = useState("admin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  /* ================= EFFECT CLEANUP ================= */
  useEffect(() => {
    return () => {
      isMounted.current = false;
    };
  }, []);

  /* ================= TILT HANDLERS ================= */
  const handleMove = useCallback((e) => {
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    setTilt({ x: x * 12, y: y * 12 });
  }, []);

  const handleLeave = useCallback(() => {
    setTilt({ x: 0, y: 0 });
  }, []);

  /* ================= INPUT HANDLERS ================= */
  const handleEmail = useCallback((e) => {
    setEmail(e.target.value);
    setError("");
  }, []);

  const handlePassword = useCallback((e) => {
    setPassword(e.target.value);
    setError("");
  }, []);

  /* ================= SUBMIT ================= */
  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();

      if (loading) return;

      setError("");

      if (!EMAIL_REGEX.test(email)) {
        setError("Enter a valid email");
        return;
      }

      if (password.length < 4) {
        setError("Min 4 characters required");
        return;
      }

      try {
        setLoading(true);

        const res = await login(role, email, password);

        if (!res.success) {
          if (isMounted.current) {
            setError(res.message || "Login failed");
          }
          return;
        }

        // 🎬 cinematic exit
        setSuccess(true);

        setTimeout(() => {
          navigate(DASHBOARD_ROUTES[role]);
        }, 900);

      } catch {
        if (isMounted.current) {
          setError("Server error");
        }
      } finally {
        if (isMounted.current) {
          setLoading(false);
        }
      }
    },
    [role, email, password, login, navigate, loading]
  );

  const isFormInvalid = !email || !password;

  /* ================= RENDER ================= */

  return (
    <motion.div
      className={`glass-wrapper ${ROLE_THEME[role]}`}
      variants={container}
      initial="hidden"
      animate="visible"
    >
      {/* 🎥 blobs */}
      <div className="blob"></div>
      <div className="blob right"></div>

      <motion.div
        ref={cardRef}
        className="glass-card"
        variants={card}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        animate={
          success
            ? { scale: 0.75, opacity: 0, filter: "blur(12px)" }
            : { scale: 1 }
        }
        style={{
          transform: `rotateX(${-tilt.y}deg) rotateY(${tilt.x}deg)`
        }}
      >
        <motion.h1 variants={item}>SmartCampus</motion.h1>

        <motion.div variants={item}>
          <RoleSwitcher role={role} setRole={setRole} />
        </motion.div>

        <motion.form onSubmit={handleSubmit} variants={container}>
          
          <motion.div variants={item}>
            <InputField
              id="email"
              label="Email"
              type="email"
              value={email}
              onChange={handleEmail}
              autoFocus
            />
          </motion.div>

          <motion.div variants={item}>
            <InputField
              id="password"
              label="Password"
              type="password"
              value={password}
              onChange={handlePassword}
            />
          </motion.div>

          {error && (
            <motion.p
              className="error-text"
              initial={{ x: -8, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
            >
              {error}
            </motion.p>
          )}

          <motion.div variants={item}>
            <LoginButton loading={loading} disabled={isFormInvalid} />
          </motion.div>

        </motion.form>
      </motion.div>
    </motion.div>
  );
} 