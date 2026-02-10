import { NavLink } from "react-router-dom"

const menu = [
  { name: "Dashboard", path: "/parent" },
  { name: "Student Profile", path: "/parent/student-profile" },
  { name: "Documents", path: "/parent/documents" },
  { name: "E-Learning", path: "/parent/elearning" },
  { name: "Attendance", path: "/parent/attendance" },
  { name: "Results", path: "/parent/results" },
  { name: "Progress", path: "/parent/progress" },
  { name: "Fees", path: "/parent/fees" },
  { name: "Notifications", path: "/parent/notifications" },
]

export default function ParentSidebar() {
  return (
    <div className="w-64 min-h-screen bg-emerald-900 text-white p-4">
      <h2 className="text-xl font-bold mb-6">Parent Panel</h2>

      {menu.map((item) => (
        <NavLink
          key={item.name}
          to={item.path}
          className={({ isActive }) =>
            `block px-3 py-2 rounded mb-2 ${
              isActive ? "bg-emerald-600" : "hover:bg-emerald-700"
            }`
          }
        >
          {item.name}
        </NavLink>
      ))}
    </div>
  )
}
