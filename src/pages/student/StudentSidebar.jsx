import { NavLink } from "react-router-dom"

export default function StudentSidebar() {
  const menu = [
    { name: "Dashboard", path: "/student" },
    { name: "Attendance", path: "/student/attendance" },
    { name: "Results", path: "/student/results" },
    { name: "Fees", path: "/student/fees" },
    { name: "E-Learning", path: "/student/elearning" },
    { name: "Progress", path: "/student/progress" },
    { name: "Notifications", path: "/student/notifications" },
  ]

  return (
    <div className="w-64 min-h-screen bg-indigo-700 text-white p-4">
      <h2 className="text-xl font-bold mb-6">Student Panel</h2>

      <nav className="space-y-2">
        {menu.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end
            className={({ isActive }) =>
              `block px-4 py-2 rounded ${
                isActive ? "bg-indigo-900" : "hover:bg-indigo-600"
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
