import { NavLink } from "react-router-dom";
import "./ParentSidebar.css";

const menu = [
  { name: "Dashboard", path: "/parent" },
  { name: "Student Profile", path: "/parent/student-profile" },
  { name: "Documents", path: "/parent/documents" },
  { name: "Attendance", path: "/parent/attendance" },
  { name: "Results", path: "/parent/results" },
  { name: "Progress", path: "/parent/progress" },
  { name: "Fees", path: "/parent/fees" },
  { name: "Notifications", path: "/parent/notifications" },
];

export default function ParentSidebar() {
  return (
    <div className="parent-sidebar">
      <div className="sidebar-header">
        <h2>Parent Panel</h2>
      </div>

      <nav className="sidebar-menu">
        {menu.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              isActive
                ? "menu-item active"
                : "menu-item"
            }
          >
            {item.name}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}