import { NavLink } from "react-router-dom"

const menu = [
  { name: "Dashboard", path: "/admin" },
  { name: "Students", path: "/admin/students" },
  { name: "Attendance", path: "/admin/attendance" },
  { name: "Timetable", path: "/admin/timetable" },
  { name: "E-Learning", path: "/admin/elearning" },
  { name: "Results", path: "/admin/results" },
  { name: "Fees", path: "/admin/fees" },
  { name: "Analytics", path: "/admin/analytics" },
  { name: "Notifications", path: "/admin/notifications" },
  { name: "Class Assignment", path: "/admin/class-assign" },
  { name: "Reports", path: "/admin/reports" },

]

export default function AdminSidebar() {
  return (
    <aside className="w-64 min-h-screen bg-slate-950 text-slate-200 flex flex-col border-r border-slate-800">

      {/* HEADER */}
      <div className="px-6 py-5 border-b border-slate-600">
        <h1 className="text-lg font-bold tracking-wide text-white">
          ADMIN PANEL
        </h1>
        
      </div>

      {/* NAVIGATION */}
      <nav className="flex-1 px-3 py-6 space-y-1">
        {menu.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            end={item.path === "/admin"}
            className={({ isActive }) =>
              `block px-4 py-2.5 text-sm font-medium rounded-md transition-all
              ${
                isActive
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-slate-400 hover:bg-slate-600 hover:text-white"
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </nav>

      {/* FOOTER */}
      <div className="p-4 border-t border-slate-800">
        <button className="w-full py-2 text-sm font-semibold bg-red-600 hover:bg-red-700 text-white rounded-md transition">
          Sign Out
        </button>
      </div>
    </aside>
  )
}
