import { NavLink } from "react-router-dom"

const linkClass = ({ isActive }) =>
  `flex items-center gap-3 px-4 py-2 rounded transition ${
    isActive
      ? "bg-blue-600 text-white"
      : "text-gray-300 hover:bg-gray-700 hover:text-white"
  }`


export default function Sidebar() {
  return (
    <div className="w-64 bg-gray-900 text-white p-4 min-h-screen">
      <h2 className="text-xl font-bold mb-6 text-center">
        🎓 SmartCampus ERP
      </h2>

      <nav className="space-y-2">
        <NavLink to="/admin" className={linkClass}>
          📊 Dashboard
        </NavLink>

        <NavLink to="/admin/students" className={linkClass}>
          👨‍🎓 Students
        </NavLink>

        <NavLink to="/admin/attendance" className={linkClass}>
          📝 Attendance
        </NavLink>

        <NavLink to="/admin/timetable" className={linkClass}>
          🗓 Timetable
        </NavLink>

        <NavLink to="/admin/elearning" className={linkClass}>
          📚 E-Learning
        </NavLink>

        <NavLink to="/admin/results" className={linkClass}>
          📈 Results
        </NavLink>

        <NavLink to="/admin/fees" className={linkClass}>
          💰 Fees
        </NavLink>

        <NavLink to="/admin/notifications" className={linkClass}>
          🔔 Notifications
        </NavLink>
        <NavLink to="/admin/analytics" className={linkClass}>
  📈 Analytics
</NavLink>

      </nav>
    </div>
  )
}

