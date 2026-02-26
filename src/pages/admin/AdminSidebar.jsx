import { NavLink } from "react-router-dom";
import { useState } from "react";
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

const menu = [
  { name: "Dashboard", path: "/admin", icon: <LayoutDashboard size={18} /> },
  { name: "Students", path: "/admin/students", icon: <Users size={18} /> },
  { name: "Attendance", path: "/admin/attendance", icon: <CalendarCheck size={18} /> },
  { name: "Timetable", path: "/admin/timetable", icon: <Clock size={18} /> },
  { name: "E-Learning", path: "/admin/elearning", icon: <BookOpen size={18} /> },
  { name: "Results", path: "/admin/results", icon: <FileText size={18} /> },
  { name: "Fees", path: "/admin/fees", icon: <CreditCard size={18} /> },
  { name: "Analytics", path: "/admin/analytics", icon: <BarChart3 size={18} /> },
  { name: "Notifications", path: "/admin/notifications", icon: <Bell size={18} /> },
  { name: "Class Assignment", path: "/admin/class-assign", icon: <ClipboardList size={18} /> },
  { name: "Reports", path: "/admin/reports", icon: <FileText size={18} /> },
];

export default function AdminSidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <>
      {/* MOBILE TOGGLE */}
      <div className="mobile-toggle">
        <button onClick={() => setCollapsed(!collapsed)}>
          <Menu size={22} />
        </button>
      </div>

      <aside className={`admin-sidebar ${collapsed ? "collapsed" : ""}`}>
        
        {/* HEADER */}
        <div className="sidebar-header">
          <h4>ADMIN PANEL</h4>
        </div>

        {/* NAVIGATION */}
        <nav className="sidebar-nav">
          {menu.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/admin"}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active-link" : ""}`
              }
            >
              <span className="sidebar-icon">{item.icon}</span>
              <span className="sidebar-text">{item.name}</span>
            </NavLink>
          ))}
        </nav>

        {/* FOOTER */}
        <div className="sidebar-footer">
          <button className="logout-btn">
            <LogOut size={16} /> Sign Out
          </button>
        </div>
      </aside>
    </>
  );
}