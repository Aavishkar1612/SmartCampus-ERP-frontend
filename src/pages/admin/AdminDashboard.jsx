import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Bell, Moon, Sun } from "lucide-react";

/* ---------------- SIDEBAR ITEM ---------------- */
const SidebarItem = ({ label, active = false }) => (
  <motion.div
    whileHover={{ x: 6 }}
    className={`px-4 py-3 cursor-pointer text-sm font-semibold transition ${
      active
        ? "bg-blue-700 text-white"
        : "text-slate-300 hover:bg-slate-800 hover:text-white"
    }`}
  >
    {label}
  </motion.div>
);

/* ---------------- STAT CARD ---------------- */
const StatCard = ({ title, value, trend }) => (
  <motion.div
    initial={{ opacity: 0, y: 25 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-white border border-slate-200 p-6 shadow-sm hover:shadow-xl transition"
  >
    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
      {title}
    </p>
    <div className="flex justify-between items-end mt-3">
      <h3 className="text-3xl font-extrabold text-slate-900">{value}</h3>
      {trend && (
        <span className="text-xs font-semibold text-emerald-600">
          {trend}
        </span>
      )}
    </div>
  </motion.div>
);

/* ---------------- AI INSIGHT CARD ---------------- */
const AIInsight = () => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white p-6 rounded-lg shadow-lg mb-10"
  >
    <div className="flex items-center gap-2 font-bold">
      <Sparkles size={18} /> AI Insight
    </div>
    <p className="text-sm mt-2 opacity-90">
      Attendance drops by <b>18%</b> on Mondays. AI suggests rescheduling
      practical sessions post-lunch.
    </p>
  </motion.div>
);

/* ---------------- NOTIFICATIONS ---------------- */
const Notifications = () => (
  <motion.div
    initial={{ x: 30, opacity: 0 }}
    animate={{ x: 0, opacity: 1 }}
    className="bg-white border p-5 rounded-lg shadow-sm"
  >
    <div className="flex items-center gap-2 font-bold mb-3">
      <Bell size={16} /> Alerts
    </div>
    <ul className="text-sm space-y-2 text-slate-600">
      <li>⚠️ 32 students pending fees</li>
      <li>📢 Exam timetable approval required</li>
      <li>🧑‍🏫 2 faculty workload conflicts</li>
    </ul>
  </motion.div>
);

/* ---------------- QUICK ACTIONS ---------------- */
const QuickActions = () => (
  <div className="flex gap-3 flex-wrap mb-10">
    {[
      "➕ Add Student",
      "📤 Export Report",
      "🧠 AI Timetable",
      "📊 View Analytics",
    ].map((action, i) => (
      <motion.button
        key={i}
        whileHover={{ scale: 1.05 }}
        className="px-4 py-2 text-sm font-semibold bg-slate-900 text-white rounded"
      >
        {action}
      </motion.button>
    ))}
  </div>
);

/* ---------------- MAIN DASHBOARD ---------------- */
export default function AdminDashboard() {
  const [dark, setDark] = useState(false);

  const menuItems = [
    { name: "Dashboard", active: true },
    { name: "Students" },
    { name: "Teachers" },
    { name: "Attendance" },
    { name: "Fees" },
    { name: "Exams" },
    { name: "Analytics" },
  ];

  const modules = [
    { title: "Student Registry", desc: "Enrollments & records" },
    { title: "Faculty Management", desc: "Workload & roles" },
    { title: "Timetable Control", desc: "AI-powered scheduling" },
    { title: "Examination Cell", desc: "Results & grading" },
    { title: "Finance Department", desc: "Fees & accounts" },
    { title: "Reports & Insights", desc: "AI analytics" },
  ];

  return (
    <div className={`${dark ? "dark" : ""}`}>
      <div className="flex min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-white">

        {/* SIDEBAR */}
        <aside className="w-64 bg-slate-900 hidden lg:flex flex-col fixed h-full">
          <nav className="flex-1 py-6 space-y-1">
            {menuItems.map((item) => (
              <SidebarItem
                key={item.name}
                label={item.name}
                active={item.active}
              />
            ))}
          </nav>
        </aside>

        {/* MAIN */}
        <main className="flex-1 lg:ml-64 p-10">

          {/* HEADER */}
          <div className="flex justify-between items-center mb-10">
            <div>
              <h1 className="text-3xl font-bold">Admin Dashboard</h1>
              <p className="text-sm text-slate-500">
                AI-powered campus control center
              </p>
            </div>

            <button
              onClick={() => setDark(!dark)}
              className="p-2 rounded bg-slate-200 dark:bg-slate-800"
            >
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <StatCard title="Total Students" value="1,248" trend="+12%" />
            <StatCard title="Faculty Strength" value="86" />
            <StatCard title="Pending Fees" value="₹4.5L" />
          </div>

          <AIInsight />
          <QuickActions />

          {/* MODULES + NOTIFICATIONS */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-3 grid md:grid-cols-2 gap-6">
              {modules.map((module, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -5 }}
                  className="bg-white dark:bg-slate-900 border p-6 shadow hover:shadow-xl cursor-pointer"
                >
                  <h3 className="font-bold text-lg">{module.title}</h3>
                  <p className="text-sm text-slate-500 mt-1">{module.desc}</p>
                  <div className="mt-4 text-xs font-semibold text-blue-600">
                    OPEN →
                  </div>
                </motion.div>
              ))}
            </div>

            <Notifications />
          </div>
        </main>
      </div>
    </div>
  );
}
