import { NavLink } from "react-router-dom"

const menu = [
  { name: "Dashboard", path: "/teacher", icon: "📊" },
  { name: "Attendance Marking", path: "/teacher/attendance", icon: "📝" },
  { name: "Monthly Report", path: "/teacher/attendance-report", icon: "📅" },
  { name: "Absentee Alerts", path: "/teacher/absentee-alerts", icon: "🚨" },
  { name: "Assignments", path: "/teacher/assignments", icon: "📚" },
  { name: "Messages", path: "/teacher/messages", icon: "💬" },
  { name: "E-Learning", path: "/teacher/elearning", icon: "🎥" },
  { name: "Online Exams", path: "/teacher/online-exam", icon: "🧠" },
   { name: "Timetable", path: "/teacher/timetable", icon: "📅" },
]

export default function TeacherSidebar() {
  return (
    <div className="h-full min-h-screen flex flex-col p-4 bg-indigo-800 text-white">
      
      {/* TITLE */}
      <div className="mb-6">
        <h2 className="text-xl font-bold tracking-wide">
          🎓 Teacher Panel
        </h2>
        <p className="text-xs text-indigo-200 mt-1">
          SmartCampus ERP
        </p>
      </div>

      {/* DIVIDER */}
      <div className="border-b border-indigo-600 mb-4" />

      {/* MENU */}
      <nav className="flex-1 space-y-1">
        {menu.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `relative flex items-center gap-3 px-4 py-2 rounded-md text-sm font-medium transition ${
                isActive
                  ? "bg-indigo-600 shadow"
                  : "hover:bg-indigo-700/60"
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <span className="absolute left-0 top-0 h-full w-1 rounded-r bg-indigo-300" />
                )}
                <span className="text-lg">{item.icon}</span>
                <span>{item.name}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* FOOTER */}
      <div className="mt-6 pt-4 border-t border-indigo-600 text-xs text-indigo-200">
        © 2026 SmartCampus
      </div>
    </div>
  )
}
