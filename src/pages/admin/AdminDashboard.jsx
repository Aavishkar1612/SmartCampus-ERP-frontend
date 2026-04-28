import React, { useState, useMemo, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  Bell,
  Moon,
  Sun,
  Users,
  GraduationCap,
  Wallet,
} from "lucide-react";
import "./AdminDashboard.css";

/* ---------------- ANIMATION ---------------- */
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

/* ---------------- REUSABLE COMPONENTS ---------------- */

const StatCard = React.memo(({ icon, title, value, trend }) => (
  <motion.div
    variants={fadeUp}
    className="stat-card"
    whileHover={{ y: -4 }}
  >
    <div className="stat-icon">{icon}</div>

    <div>
      <p className="stat-title">{title}</p>

      <div className="stat-value-row">
        <h3>{value}</h3>
        {trend && <span className="stat-trend">{trend}</span>}
      </div>
    </div>
  </motion.div>
));

const ModuleCard = React.memo(({ title }) => (
  <motion.button
    whileHover={{ y: -6 }}
    whileTap={{ scale: 0.97 }}
    className="module-card"
  >
    <h5>{title}</h5>
    <span>OPEN →</span>
  </motion.button>
));

const AlertItem = React.memo(({ text }) => (
  <li className="alert-item">{text}</li>
));

/* ---------------- MAIN ---------------- */

export default function AdminDashboard() {
  const [dark, setDark] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  /* ===== Persist theme ===== */
  useEffect(() => {
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  const toggleTheme = useCallback(() => {
    setDark((prev) => !prev);
  }, []);

  /* ---------------- DATA ---------------- */

  const stats = useMemo(
    () => [
      {
        id: "students",
        icon: <Users size={18} />,
        title: "Total Students",
        value: "1,248",
        trend: "+12%",
      },
      {
        id: "faculty",
        icon: <GraduationCap size={18} />,
        title: "Faculty Strength",
        value: "86",
      },
      {
        id: "fees",
        icon: <Wallet size={18} />,
        title: "Pending Fees",
        value: "₹4.5L",
      },
    ],
    []
  );

  const modules = useMemo(
    () => [
      { id: "students", name: "Student Registry" },
      { id: "faculty", name: "Faculty Management" },
      { id: "timetable", name: "Timetable Control" },
      { id: "exam", name: "Examination Cell" },
      { id: "finance", name: "Finance Department" },
      { id: "reports", name: "Reports & Insights" },
    ],
    []
  );

  const alerts = useMemo(
    () => [
      { id: 1, text: "32 students pending fees" },
      { id: 2, text: "Exam timetable approval required" },
      { id: 3, text: "2 faculty workload conflicts" },
    ],
    []
  );

  /* ---------------- RENDER ---------------- */

  return (
    <div className={`dashboard ${dark ? "dark-mode" : ""}`}>

      <main className="main-content">

        {/* HEADER */}
        <header className="dashboard-header">
          <div>
            <h2>Admin Dashboard</h2>
            <p>AI-powered campus control center</p>
          </div>

          <button
            onClick={toggleTheme}
            className="theme-toggle"
            aria-label="Toggle theme"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </header>

        {/* STATS */}
        <motion.section
          className="stats-grid"
          initial="hidden"
          animate="visible"
          variants={{
            visible: {
              transition: { staggerChildren: 0.1 },
            },
          }}
        >
          {stats.map((item) => (
            <StatCard key={item.id} {...item} />
          ))}
        </motion.section>

        {/* AI INSIGHT */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="ai-card"
        >
          <div className="ai-title">
            <Sparkles size={16} /> AI Insight
          </div>

          <p>
            Attendance drops by <strong>18%</strong> on Mondays.
            AI suggests rescheduling practical sessions post-lunch.
          </p>
        </motion.section>

        {/* CONTENT */}
        <section className="content-grid">

          {/* MODULES */}
          <div className="modules">
            {modules.map((module) => (
              <ModuleCard key={module.id} title={module.name} />
            ))}
          </div>

          {/* ALERTS */}
          <aside className="notifications">
            <div className="notif-title">
              <Bell size={16} /> Alerts
            </div>

            <ul>
              {alerts.map((alert) => (
                <AlertItem key={alert.id} text={alert.text} />
              ))}
            </ul>
          </aside>

        </section>
      </main>
    </div>
  );
}