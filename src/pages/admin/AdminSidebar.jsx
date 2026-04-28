import { NavLink, useLocation } from "react-router-dom";
import { useState, useEffect, useMemo } from "react";
import {
  LayoutDashboard,
  Users,
  CalendarCheck,
  Clock,
  BookOpen,
  FileText,
  CreditCard,
  BarChart3,
  Bell,
  ClipboardList,
  LogOut,
  Menu
} from "lucide-react";

import "./AdminSidebar.css";

/* ================= MENU CONFIG ================= */
const menu = [
  { name: "Dashboard", path: "/admin", icon: LayoutDashboard },
  { name: "Students", path: "/admin/students", icon: Users },
  { name: "Attendance", path: "/admin/attendance", icon: CalendarCheck },
  { name: "Timetable", path: "/admin/timetable", icon: Clock },
  { name: "E-Learning", path: "/admin/elearning", icon: BookOpen },
  { name: "Results", path: "/admin/results", icon: FileText },
  { name: "Fees", path: "/admin/fees", icon: CreditCard },
  { name: "Analytics", path: "/admin/analytics", icon: BarChart3 },
  { name: "Notifications", path: "/admin/notifications", icon: Bell },
  { name: "Class Assignment", path: "/admin/class-assign", icon: ClipboardList },
  { name: "Reports", path: "/admin/reports", icon: FileText },
];

export default function AdminSidebar() {
  const location = useLocation();

  /* ================= STATE (Persisted) ================= */
  const [collapsed, setCollapsed] = useState(() => {
    return localStorage.getItem("sidebarCollapsed") === "true";
  });

  /* ================= TOGGLE ================= */
  const toggleSidebar = () => {
    setCollapsed((prev) => {
      localStorage.setItem("sidebarCollapsed", !prev);
      return !prev;
    });
  };

  /* ================= CLOSE ON ROUTE CHANGE ================= */
  useEffect(() => {
    setCollapsed(false);
  }, [location.pathname]);

  /* ================= ESC KEY CLOSE ================= */
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") setCollapsed(false);
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  /* ================= LOGOUT ================= */
  const handleLogout = () => {
    localStorage.clear();
    sessionStorage.clear();
    window.location.href = "/login";
  };

  /* ================= MEMOIZED MENU ================= */
  const renderedMenu = useMemo(() => {
    return menu.map((item) => {
      const Icon = item.icon;

      return (
        <NavLink
          key={item.path}
          to={item.path}
          end={item.path === "/admin"}
          className={({ isActive }) =>
            `sidebar-link ${isActive ? "active-link shadow-lg" : ""}`
          }
        >
          <span className="sidebar-icon">
            <Icon size={18} />
          </span>

          <span
            className="sidebar-text"
            title={collapsed ? item.name : ""}
          >
            {item.name}
          </span>
        </NavLink>
      );
    });
  }, [collapsed]);

  return (
    <>
      {/* ================= MOBILE TOGGLE ================= */}
      <div className="mobile-toggle">
        <button onClick={toggleSidebar} aria-label="Toggle Menu">
          <Menu size={22} />
        </button>
      </div>

      {/* ================= OVERLAY (MOBILE) ================= */}
      {collapsed && (
        <div
          className="sidebar-overlay"
          onClick={toggleSidebar}
        ></div>
      )}

      {/* ================= SIDEBAR ================= */}
      <aside
        className={`admin-sidebar ${collapsed ? "collapsed" : ""}`}
        aria-label="Admin Sidebar"
      >
        {/* HEADER */}
        <div className="sidebar-header">
          <h4>ADMIN PANEL</h4>
        </div>

        {/* NAV */}
        <nav className="sidebar-nav">{renderedMenu}</nav>

        {/* FOOTER */}
        <div className="sidebar-footer">
          <button
            className="logout-btn"
            onClick={handleLogout}
            aria-label="Logout"
          >
            <LogOut size={16} /> Sign Out
          </button>
        </div>
      </aside>
    </>
  );
}