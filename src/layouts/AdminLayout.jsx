import { Outlet, useLocation } from "react-router-dom"
import { useState } from "react"
import AdminSidebar from "../pages/admin/AdminSidebar"

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const location = useLocation()

  // Dynamic page titles
  const getPageTitle = () => {
    if (location.pathname.includes("students")) return "Student Management"
    if (location.pathname.includes("attendance")) return "Attendance Management"
    if (location.pathname.includes("fees")) return "Fees Management"
    if (location.pathname.includes("results")) return "Results"
    if (location.pathname.includes("analytics")) return "Analytics"
    if (location.pathname.includes("timetable")) return "Timetable"
    if (location.pathname.includes("notifications")) return "Notifications"
    if (location.pathname.includes("elearning")) return "E-Learning"

    return "Admin Dashboard"
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      
      {/* Sidebar */}
      <div
        className={`bg-slate-900 text-white transition-all duration-300 ${
          sidebarOpen ? "w-64" : "w-20"
        }`}
      >
        <AdminSidebar />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        
        {/* Top Bar */}
        <div className="sticky top-0 z-10 h-14 bg-white shadow flex items-center justify-between px-6">
          
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-gray-600 hover:text-gray-900 text-xl"
            >
              ☰
            </button>

            {/* Dynamic title */}
            <h1 className="text-lg font-semibold text-gray-700">
              {getPageTitle()}
            </h1>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">Welcome, Admin</span>

            <div className="w-9 h-9 flex items-center justify-center rounded-full bg-blue-100">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5 text-blue-700"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4l7 4v4c0 5-3.5 9-7 10-3.5-1-7-5-7-10V8l7-4z"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Page Content */}
        <main className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
