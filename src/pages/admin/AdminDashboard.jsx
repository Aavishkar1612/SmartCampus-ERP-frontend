import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  Bell,
  Moon,
  Sun,
  Users,
  GraduationCap,
  Wallet
} from "lucide-react";
import "./AdminDashboard.css";

/* ---------------- STAT CARD ---------------- */
const StatCard = ({ icon, title, value, trend }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="stat-card"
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
);

export default function AdminDashboard() {
  const [dark, setDark] = useState(false);

  return (
    <div className={dark ? "dashboard dark-mode" : "dashboard"}>

      {/* MAIN CONTENT ONLY */}
      <main className="main-content">

        {/* HEADER */}
        <div className="dashboard-header">
          <div>
            <h2>Admin Dashboard</h2>
            <p>AI-powered campus control center</p>
          </div>

          <button
            onClick={() => setDark(!dark)}
            className="theme-toggle"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>

        {/* STATS */}
        <div className="stats-grid">
          <StatCard
            icon={<Users size={18} />}
            title="Total Students"
            value="1,248"
            trend="+12%"
          />
          <StatCard
            icon={<GraduationCap size={18} />}
            title="Faculty Strength"
            value="86"
          />
          <StatCard
            icon={<Wallet size={18} />}
            title="Pending Fees"
            value="₹4.5L"
          />
        </div>

        {/* AI INSIGHT */}
        <div className="ai-card">
          <div className="ai-title">
            <Sparkles size={16} /> AI Insight
          </div>
          <p>
            Attendance drops by <strong>18%</strong> on Mondays.
            AI suggests rescheduling practical sessions post-lunch.
          </p>
        </div>

        {/* MODULES + NOTIFICATIONS */}
        <div className="content-grid">

          <div className="modules">
            {[
              "Student Registry",
              "Faculty Management",
              "Timetable Control",
              "Examination Cell",
              "Finance Department",
              "Reports & Insights"
            ].map((module, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="module-card"
              >
                <h5>{module}</h5>
                <span>OPEN →</span>
              </motion.div>
            ))}
          </div>

          <div className="notifications">
            <div className="notif-title">
              <Bell size={16} /> Alerts
            </div>
            <ul>
              <li>32 students pending fees</li>
              <li>Exam timetable approval required</li>
              <li>2 faculty workload conflicts</li>
            </ul>
          </div>

        </div>
      </main>
    </div>
  );
}