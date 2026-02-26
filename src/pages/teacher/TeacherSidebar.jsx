import { NavLink } from "react-router-dom";
import "./TeacherSidebar.css";

const menu = [
  { name: "Dashboard", path: "/teacher", icon: "📊" },
  { name: "Attendance Marking", path: "/teacher/attendance", icon: "📝" },
  { name: "Monthly Report", path: "/teacher/attendance-report", icon: "📅" },
  { name: "Assignments", path: "/teacher/assignments", icon: "📚" },
  { name: "Messages", path: "/teacher/messages", icon: "💬" },
  { name: "E-Learning", path: "/teacher/elearning", icon: "🎥" },
  { name: "Online Exams", path: "/teacher/online-exam", icon: "🧠" },
  { name: "Timetable", path: "/teacher/timetable", icon: "📅" },
];

export default function TeacherSidebar() {
  return (
    <div className="teacher-sidebar">

      {/* HEADER */}
      <div className="sidebar-header">
        <h2>🎓 Teacher Panel</h2>
        <p>SmartCampus ERP</p>
      </div>

      <div className="sidebar-divider" />

      {/* MENU */}
      <nav className="sidebar-menu">
        {menu.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              isActive ? "menu-item active" : "menu-item"
            }
          >
            <span className="menu-icon">{item.icon}</span>
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      {/* FOOTER */}
      <div className="sidebar-footer">
        © 2026 SmartCampus
      </div>
    </div>
  );
}